// Visitor statistics: self-hosted Matomo, reached through a first-party
// proxy so no request carries the tracker's own name. No cookies are set.
//
// Loaded with extra_javascript, after the theme bundle. With
// navigation.instant a click swaps the page without a reload and document$
// emits again; it emits once on first load, so one subscription counts every
// page. Without document$ (no theme bundle) the page is counted once.
//
// Besides page views it reports time on page (heartbeat), the theme's
// "404 - Not found" page with the missing address, and what visitors search
// for in the docs.
(function () {
  var tracker = "https://codstats.nl/a/p.php";
  // Always push through window._paq: once the tracker has loaded it replaces
  // the array with its own object, and pushes to a saved array reference are
  // silently lost, which drops every page after the first.
  function paq(command) {
    window._paq.push(command);
  }
  window._paq = window._paq || [];
  paq(["disableCookies"]);
  paq(["setTrackerUrl", tracker]);
  paq(["setSiteId", "7"]);
  paq(["enableLinkTracking"]);
  // Pings while the tab is visible, so time on page is measured rather than
  // guessed from the next page view.
  paq(["enableHeartBeatTimer"]);

  // The search result links add ?h=<search term> to highlight it on the page;
  // the term is reported as a site search, so keep it out of page addresses.
  function pageUrl() {
    var url = new URL(location.href);
    url.hash = "";
    url.searchParams.delete("h");
    return url.href;
  }

  // Matomo's convention for missing pages: a title starting with 404 groups
  // them in the page titles report, with where the visitor came from. Only
  // the referring site's origin is kept, never its path or query.
  function title() {
    var heading = document.querySelector(".md-content h1");
    if (!heading || !/^404\b/.test(heading.textContent.trim())) return document.title;
    var origin = document.referrer.match(/^[a-z][a-z0-9+.-]*:\/\/[^/?#]+/i);
    var from = origin ? origin[0] : "";
    return "404/URL = " + encodeURIComponent(location.pathname) + "/From = " + encodeURIComponent(from);
  }

  var last = null;
  function track() {
    var url = pageUrl();
    if (url === last) return;
    if (last) paq(["setReferrerUrl", last]);
    last = url;
    paq(["setCustomUrl", url]);
    paq(["setDocumentTitle", title()]);
    paq(["trackPageView"]);
  }
  // The theme creates document$ while its bundle starts up, which can be after
  // this file runs, so choose only once the document has finished parsing.
  function start() {
    if (window.document$ && typeof window.document$.subscribe === "function") {
      window.document$.subscribe(track);
    } else {
      track();
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }

  // Docs search. Zensical draws its search box inside a shadow root, Material
  // in the page, so listen for input on the whole document and look at the
  // element that was really typed into. A term is reported once the visitor
  // stops typing, with the number of results the theme shows.
  var searchTimer = null;
  var lastTerm = "";
  function searchBox(event) {
    var target = event.composedPath ? event.composedPath()[0] : event.target;
    if (!target || target.tagName !== "INPUT") return null;
    // Zensical's search is the only combobox it renders inside a shadow root.
    var zensical = target.getAttribute("role") === "combobox" && target.getRootNode() !== document;
    var material = target.getAttribute("data-md-component") === "search-query";
    return zensical || material ? target : null;
  }
  function resultCount(input) {
    var root = input.getRootNode();
    if (root !== document) {
      // Zensical 0.1: the listbox the input controls; every option states
      // the total. Zensical 0.0: only a "11 results" line, and no line at
      // all when nothing matches.
      var listId = input.getAttribute("aria-controls");
      var list = listId && root.getElementById ? root.getElementById(listId) : null;
      if (list) {
        var option = list.querySelector("[aria-setsize]");
        return option ? Number(option.getAttribute("aria-setsize")) : 0;
      }
      // The next label follows without a space ("11 resultsSettings").
      var line = root.textContent.match(/(\d+)\s+result/i);
      return line ? Number(line[1]) : 0;
    }
    // Material: "16 matching documents", "No matching documents".
    var meta = document.querySelector(".md-search-result__meta");
    if (meta) {
      var number = meta.textContent.match(/\d+/);
      return number ? Number(number[0]) : 0;
    }
    return false;
  }
  function reportSearch(input) {
    var term = input.value.trim().toLowerCase().replace(/\s+/g, " ").slice(0, 100);
    if (term.length < 2 || term === lastTerm) return;
    // Something that looks like an e-mail address or a long number is
    // personal more often than it is a docs question: never send it.
    if (/@|\d{6,}/.test(term)) return;
    lastTerm = term;
    paq(["trackSiteSearch", term, false, resultCount(input)]);
  }
  document.addEventListener(
    "input",
    function (event) {
      var input = searchBox(event);
      if (!input) return;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(function () {
        reportSearch(input);
      }, 1500);
    },
    true
  );

  var script = document.createElement("script");
  script.async = true;
  script.src = tracker;
  document.head.appendChild(script);
})();
