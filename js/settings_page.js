// Replaces core's Setup dropdown (index.html, li[has-permission="Admin"]) with a tile grid.
// The grid is built from that menu at click time, so pages core adds or removes appear here
// without a theme change. A hardcoded tile list silently dropped #AccessTokens when core
// added it.
const mSettings = $("#appnavbar").find("li[has-permission='Admin']");
if (mSettings.length > 0) {
    mSettings.removeClass("dropdown");
    // Bootstrap's document-level dropdown handler keys on the data-toggle attribute, not the
    // class. Leaving the attribute would let a click toggle .open on the li again.
    mSettings.children("a").removeClass("dropdown-toggle").removeAttr("data-toggle");
    mSettings.find("a > b").remove();
    // CONTRACT: the menu ul stays in the DOM, hidden, and is the source the grid is built
    // from. Angular must compile it, so hrefs interpolate ({{config.language}} on the
    // Security Panel link) and ng-show resolves (#Update vs Check for Update). Removing it
    // instead would freeze the grid to whatever was in the markup at load.
    mSettings.children("ul").hide();

    // Problem Devices tile: #/ProblemDevices is a theme-registered Angular route
    // (src/js/problems.js, custom.js), not one of core's own Setup-dropdown items, so core's
    // menu markup carries no entry for it and harvestMenu() below would never surface one on
    // its own. Seed a synthetic <li> into the same hidden ul instead, mirroring the Theme
    // hub's own insertion (src/js/theme-hub.js dzBuildHubMenuLi/dzInsertHubMenuEntry): an
    // <a href> holding an icon and a label span, so the grid keeps harvesting every tile from
    // the one ul. This gives the page a reachable entry point even when the header badge is
    // hidden at zero (everything healthy). Unlike Theme, #/ProblemDevices has NO fallback
    // (unrouted) build path at all, so a bare href is NOT enough: the tile is built once,
    // when the grid is opened, but window.dzRoutesActive can flip back to false at any later
    // point (custom.js's $routeChangeError handler), leaving an already-rendered tile
    // pointing at a route that no longer exists. The anchor therefore also carries an
    // onclick (src/js/problems.js dzOpenProblemDevices, harvested and copied onto the tile
    // the same way theme-hub.js's onclick takes precedence over href in buildTile below),
    // which re-checks dzRoutesActive at the moment of the click rather than trusting the
    // state from when the tile was built. Guarded by id so re-running this file (feature
    // toggle off/on) never duplicates the entry.
    if (!document.getElementById("dzSetupMenuProblems")) {
        // No data-i18n on the label span (unlike Theme's "Theme", which happens to already be
        // a real core dictionary entry): "problems.title" is a theme-only dzT() key core's own
        // i18n() knows nothing about, and $("#machinoSettings").i18n() below still overwrites
        // a data-i18n'd element with the raw, untranslated key text when the key is not
        // found -- it does not leave unmatched text alone. Resolving via dzT() up front and
        // carrying no data-i18n attribute keeps that call from ever touching this label.
        const problemsLabel = (typeof dzT === "function") ? dzT("problems.title") : "Problem Devices";
        // href stays for TILE_ICONS' href-keyed lookup below (tileIcon() reads it
        // independently of buildTile()'s navigation branch); onclick is what actually
        // drives the click, taking precedence over the href/data-target path.
        const problemsLink = $("<a>", { href: "#/ProblemDevices", onclick: "dzOpenProblemDevices()" });
        $("<img>", { src: "images/settings/problems.png" }).appendTo(problemsLink);
        problemsLink.append(" ");
        $("<span>", { text: problemsLabel }).appendTo(problemsLink);
        const problemsLi = $("<li>", { id: "dzSetupMenuProblems" }).append(problemsLink);
        // Owner placement (2026-09-08): the tile sits directly after Theme. Queried by
        // the Theme entry's documented href contract, not theme-hub.js's internal id
        // constant, to keep the two files decoupled; a placement nicety, not a
        // correctness requirement, so a missing Theme entry (feature off) still gets
        // Problem Devices appended rather than dropped.
        const themeLi = mSettings.children("ul").find("a[href='#/Theme']").first().closest("li");
        if (themeLi.length) themeLi.after(problemsLi); else problemsLi.appendTo(mSettings.children("ul"));
    }

    // Tile icons for the pages the theme skins, keyed by menu href. A page not listed here
    // (new upstream, or renamed) still gets a tile, with the default icon.
    const TILE_ICONS = {
        "#/ProblemDevices": "problems.png",
        "#Hardware": "hardware.png",
        "#Devices": "devices.png",
        "#Setup": "setup.png",
        "#Energy": "energy.png",
        "#EnergyWeather": "energyweather.png",
        "#Update": "update.png",
        "#Cam": "cam.png",
        "#Users": "users.png",
        "#Events": "events.png",
        "#CustomIcons": "customicons.png",
        "#Applications": "app.png",
        "#AccessTokens": "accesstokens.png",
        "#Mobile": "mobile.png",
        "#UserVariables": "variables.png",
        "#Notification": "notification.png",
        "#MyProfile": "userprofile.png",
        "#Log": "log.png",
        "#About": "about.png"
    };
    // For tiles without an href: submenu tiles and action items, keyed by data-i18n label.
    const LABEL_ICONS = {
        "Plans": "plan.png",
        "Data push": "contact.png",
        "Check for Update": "update.png",
        "SecurityPanel": "security.png",
        // Theme hub (src/js/theme-hub.js): the hub menu <li> carries an href
        // ("#/Theme") but buildTile below keys the tile on onclick instead (its
        // href is Angular-routed, not in TILE_ICONS), so this keys on the label.
        // "Theme" is also a real core dictionary entry, which is what lets this
        // label safely ride $("#machinoSettings").i18n() below; a theme-only key
        // would not (see the Problem Devices tile's TILE_ICONS entry and comment above).
        "Theme": "paint-palette.png"
    };
    const DEFAULT_ICON = "setup.png";

    function readLabel(a) {
        const span = a.children("span").last();
        return {
            i18n: (span.length ? span : a).attr("data-i18n") || null,
            text: (span.length ? span : a).text().trim()
        };
    }

    // Walks one dropdown ul. A submenu holding only links becomes a dropdown tile; a submenu
    // holding further submenus (More options) is a container, so its entries are flattened
    // into the grid. Keyed on structure, not on menu names, so renames cost nothing.
    function harvestMenu(ul) {
        let entries = [];
        ul.children("li").each(function () {
            const li = $(this);
            // Skip what core itself is not showing: ng-hide from ng-show bindings, inline
            // display:none from core's permission code (can-Logout items).
            if (li.hasClass("divider") || li.hasClass("ng-hide") || this.style.display === "none") return;
            const sub = li.children("ul");
            if (sub.length) {
                const nested = harvestMenu(sub);
                if (nested.some(function (e) { return e.links; })) {
                    entries = entries.concat(nested);
                } else if (nested.length) {
                    entries.push({ label: readLabel(li.children("a")), links: nested });
                }
                return;
            }
            const a = li.children("a");
            if (!a.length) return;
            const href = a.attr("href") || null;
            const onclick = a.attr("onclick") || null;
            if (href && href.indexOf("javascript:") === 0) return; // Restart/Shutdown: header buttons
            if (href === "#Logout") return;                        // header button
            if (!href && !onclick) return;
            entries.push({ label: readLabel(a), href: href, onclick: onclick });
        });
        return entries;
    }

    function appendLabel(parent, label, cls) {
        const div = $("<div>", { "class": cls, text: label.text });
        if (label.i18n) div.attr("data-i18n", label.i18n);
        div.appendTo(parent);
    }

    function tileIcon(entry) {
        return TILE_ICONS[entry.href] || LABEL_ICONS[entry.label.i18n] || DEFAULT_ICON;
    }

    // Core's own menu hrefs are bare in-app route hashes ("#Devices", copied
    // verbatim from index.html's Setup dropdown), but $routeProvider registers
    // routes as "/Devices" and $locationProvider.hashPrefix('') means the bare
    // form does not match. Angular "corrects" it on the resulting hashchange by
    // writing the slash-prefixed hash back to the browser -- a SECOND raw hash
    // write, which pushes its own history entry. A single tile click therefore
    // pushes two entries instead of one, and that correction fires again on
    // whatever hashchange browser Back produces too, re-pushing the same target
    // and making Back a no-op. Writing the already-normalized hash up front
    // avoids the correction entirely. Links
    // that are not bare in-app routes (Security Panel's
    // "secpanel/index.html#...") don't start with "#" and pass through
    // untouched.
    function normalizeRouteHash(href) {
        return (href && href.charAt(0) === "#" && href.charAt(1) !== "/")
            ? "#/" + href.slice(1)
            : href;
    }

    function buildTile(entry) {
        const li = $("<li>", { "class": "rectangle-8" });
        $("<img>", { src: "images/settings/" + tileIcon(entry) }).appendTo(li);
        appendLabel(li, entry.label, "machinoText");
        // onclick takes precedence over href when an entry carries both (only the
        // Theme hub entry does, src/js/theme-hub.js ENTRY LINK POLICY): its href
        // is mode-dependent (only a real route once Angular's routes are live),
        // while onclick="dzOpenThemeHub()" is the one open path that already
        // knows which mode it is in, so the tile must go through it too instead
        // of navigating the href directly (that would 404 into core's .otherwise
        // -> Dashboard redirect whenever routes are not live). Every other entry
        // still carries exactly one of the two, so this is behavior-preserving
        // for them.
        if (entry.onclick) {
            // Copied verbatim from core's own anchor markup (Check for Update), not built here.
            li.attr("onclick", entry.onclick);
        } else if (entry.href) {
            li.attr("data-target", normalizeRouteHash(entry.href));
        }
        return li;
    }

    function buildDropdownTile(entry) {
        const li = $("<li>", { "class": "rectangle-8-dropdown" });
        $("<img>", { src: "images/settings/" + tileIcon(entry) }).appendTo(li);
        appendLabel(li, entry.label, "machinoText");
        const content = $("<div>", { "class": "dropdown-content rectangle-8" }).appendTo(li);
        entry.links.forEach(function (link) {
            const span = $("<span>", { text: link.label.text });
            if (link.label.i18n) span.attr("data-i18n", link.label.i18n);
            $("<p>").append(
                $("<a>", { href: normalizeRouteHash(link.href) }).append(
                    $("<div>", { "class": "mDropdown-Text" }).append(span)))
                .appendTo(content);
        });
        return li;
    }

    // Build the grid into `host`. Routed (#/SetupMenu), the host is the routed
    // template's div inside core's ng-view; unrouted, it is #main-view itself,
    // emptied by the click handler below. Either way the tiles are harvested
    // from the LIVE hidden ul on every build (see CONTRACT above), never cloned.
    function buildSettingsGrid(host) {
        $("#machinoSettings").remove();
        $("#search").addClass("readonly");
        $("body").css("overflow", "auto");
        $(host).append('<div id="machinoSettings" class="container-fluid">');
        $("#machinoSettings").append('<ul class="mHeaderBtn">').append('<div class="page-header-small"><h1 data-i18n="Settings">Settings</h2></div>').append('<ul class="machinon_ul">');
        // Logout's onclick is a static string, not a harvested entry.href, so it
        // can't run through normalizeRouteHash() above; written pre-normalized by
        // hand instead ("#/Logout", not core's bare "#Logout") for the same reason:
        // /Logout is a registered Angular route, and the bare form desyncs from it
        // the same way #Devices did (see normalizeRouteHash's comment).
        $("#machinoSettings ul.mHeaderBtn").append('<li class="btn btn-danger" onclick="javascript:SwitchLayout(\'Restart\')"><i class="ion-ios-refresh"></i><div data-i18n="Restart System">Restart System</div></li><li class="btn btn-danger" onclick="javascript:SwitchLayout(\'Shutdown\')"><i class="ion-ios-power"></i><div data-i18n="Shutdown System">Shutdown System</div></li><li class="btn btn-danger" onclick="dzThemeNavigate(\'#/Logout\')"><i class="ion-ios-log-out"></i><div data-i18n="Logout">Logout</div></li>');

        const grid = $("#machinoSettings ul.machinon_ul");
        harvestMenu(mSettings.children("ul")).forEach(function (entry) {
            grid.append(entry.links ? buildDropdownTile(entry) : buildTile(entry));
        });
        // In-app routes go through dzThemeNavigate: on iOS/iPadOS 27 over http core routes by
        // pushState, because a fragment navigation there reloads the whole app. A target that
        // is a real page (Security Panel's "secpanel/index.html#...") still loads as one.
        grid.on("click", "li[data-target]", function () {
            const target = $(this).attr("data-target");
            if (target.indexOf("#/") === 0) dzThemeNavigate(target);
            else location.href = target;
        });

        $("#machinoSettings").i18n();
        if (!dzIsAdmin()) $("#machinoSettings").remove();
    }

    mSettings.click(function (event) {
        // Clicks that originate inside the hidden source ul (the Theme hub entry
        // is one of its <li>s) are that entry's own navigation bubbling up, not a
        // request for the grid: let them through untouched.
        if ($(event.target).closest(mSettings.children("ul")).length) return;
        $(".navbar-inner").removeClass("slide");
        if (window.dzRoutesActive) {
            dzThemeNavigate("#/SetupMenu"); // the route builds the grid; one open path
            return;
        }
        $("#appnavbar li").removeClass("current_page_item");
        mSettings.addClass("current_page_item");
        buildSettingsGrid($("#holder #main-view").empty());
    });

    // Routed mode: the grid page belongs to this feature file, which core's menu
    // markup knows nothing about, so mirror core's
    // ng-class="{'current_page_item':getClass(...)}" on the Setup entry by hand.
    function syncSettingsMenuActive() {
        mSettings.toggleClass("current_page_item",
            window.dzRoutesActive === true && location.hash.indexOf("#/SetupMenu") === 0);
    }

    // Registered unconditionally: this file can execute before Angular has
    // booted, so dzRoutesActive is not settled yet; the handler re-checks it per
    // call and is a no-op without routes. Re-enabling the feature re-executes
    // this whole file (feature-loader), so drop the previous registration
    // first: the stale closure held a dead mSettings node and the duplicates
    // accumulated once per toggle cycle.
    if (window.dzSyncSettingsMenuActive) {
        window.removeEventListener("hashchange", window.dzSyncSettingsMenuActive);
    }
    window.dzSyncSettingsMenuActive = syncSettingsMenuActive;
    window.addEventListener("hashchange", syncSettingsMenuActive);
    syncSettingsMenuActive();

    // The #/SetupMenu route controller (custom.js) waits for this milestone:
    // this file is a feature file loaded through RequireJS, so it can execute
    // long after the route has already rendered its empty host.
    window.dzBuildSettingsGrid = buildSettingsGrid;
    if (typeof dzRouteMilestone === "function") dzRouteMilestone("settingsGrid");
}
