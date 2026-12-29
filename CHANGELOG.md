# Changelog

User-visible changes to the Machinon theme. New entries go under Unreleased as one-liners when a change lands; at release time they move into a version section, which also becomes the GitHub release notes. Format follows [Keep a Changelog](https://keepachangelog.com/).

## [Unreleased]

- In the Theme Hub, the Custom card and its seven colour fields show the standard Machinon colours until you set your own, instead of a blank card and black fields

## [2.14.0] - 2026-12-29

- A search carried over from another page now filters the Dynamic Dashboard too, and the Dynamic Dashboard says so when nothing matches
- The Energy vs Weather widget on the Dynamic Dashboard shows all its text at its smallest size, and its change figure is readable in light mode
- The dropdowns on the Energy vs Weather page follow the theme in light and dark mode, and dates in its table stay on one line on phones
- On a phone, the delete button of a heat pump or airco meter in the Energy Dashboard settings is no longer off the screen
- The Evohome mode icon no longer drops when you hover over it
- Energy vs Weather has its own icon in the menu and on the Setup page, instead of the Energy Dashboard one
- The login page's passkey and two-factor views show Machinon icons instead of an emoji key and a plain shield
- The login page uses your colour scheme's background instead of a fixed dark animation, its fields and Login button line up, and it shows "styled by machinon" under the Domoticz title
- The Remember me tick on the login page sits centred in its box
- The red and green axis labels and the change figure on the Energy vs Weather page keep their colour and are readable in every colour scheme
- Compact Device tiles on the Dynamic Dashboard no longer cut off long text or alert values or push the icon out of the tile; long names and values end in "..." instead
- On an iPhone or iPad with Domoticz over http, tapping a tile on the Setup page or Logout no longer reloads the whole app
- On the Restore Database page in light mode, the file label, the chosen file name and the progress bar are now readable, and an error now looks like the rest of the theme
- Information and warning boxes (for example the setup notice on Energy vs Weather and on the Shelly page) now match the theme in light and dark mode instead of a pale yellow box with faint text
- The Shelly hardware page shows its "Auth Required" and "Added" labels in their own warning and success colours
- The house consumption panel on the Energy page, and the same view opened from the Dynamic Dashboard, now follow the theme in light mode
- The hover popup on the Energy vs Weather charts is now readable in dark mode

## [2.13.0] - 2026-12-22

- On a phone or tablet, scrolling with your finger on a dimmer or blinds slider now just scrolls the page instead of changing the level; tap the slider or drag it sideways to set it
- On touch screens, small controls are easier to hit: the menu button, search, the problem badge, the switch toggles, the three-dot menu on a card, the close button and links of messages, and the checkboxes in the Theme Hub all respond to a finger-sized area, while everything looks the same (#225)
- On a phone, the tabs in the Theme Hub fade out at the edge when there are more to swipe to (#225)
- Picking a theme colour is clearer: tapping a colour now opens Machinon's own colour wheel on every device, with a new brightness slider so you can also pick dark colours and greys, instead of your browser's picker, which on some Android phones offered only seven colours
- While you edit your own theme colours, the warning about hard-to-read text is shorter, with one line per problem, and is now a single message that follows your changes and disappears once the colours are readable, instead of a new message for every change

## [2.12.0] - 2026-11-27

- The "everything is fine" banner no longer hides behind the menu bar when menu-bar icons are on.
- The browser tab now keeps the Location name from Setup, for example "Domoticz PROD - Theme", instead of always saying "Domoticz" (#281)
- On a device's Log page, the Report button's text is readable again and matches the Back button beside it (#289)
- Downloaded charts (PNG, JPEG, PDF, SVG) now use your colour scheme, light or dark, instead of always coming out in Domoticz's dark purple style

## [2.11.0] - 2026-10-31

- Coming back to a Domoticz tab that was in the background no longer makes the device cards flash and catch up one by one; the page now catches up at once (#274)
- On the Events page, the menu of open scripts (Close, Close Others, Close All) and the new-script menu are now readable in dark colour schemes and match the other menus
- The Machinon logo now works like the Domoticz logo it replaces: clicking it goes to the Dashboard, and double-clicking it shows the hidden "everything is fine" easter egg, with a little extra in the logo, which follows the Easter eggs switch in My Profile

## [2.10.2] - 2026-10-23

- On Domoticz 2026.4 or newer, Reset theme to defaults now sticks instead of bringing back the settings from an older Domoticz; on any other browser you used before the reset, use Clear cached settings (Theme Hub, About tab) once (#262)
- On the phone dashboard, the On and Off buttons of a switch or dimmer with a long name now stay side by side instead of stacking, and the name wraps beside them
- Messages that Domoticz or a plugin sends to the browser now appear as a Machinon notification instead of being hidden behind the header, and the same message sent twice within a second shows once

## [2.10.1] - 2026-10-22

- When people take turns logging in on the same browser, each now gets their own colours and settings as a page opens: no moment of the previous person's light or dark colours, a light/dark switch made by one person no longer carries over to the next, and one person's own themes no longer show up for, or get saved by, the next
- Logging in as another user on the same browser now shows that user's colours and settings straight away, without reloading the page; a change made in another tab still open from before is no longer saved into the new user's settings, and that tab says so

## [2.10.0] - 2026-10-22

- On Domoticz 2026.1, the sensor timeout and low battery warnings and the RGBW colour popup are back on after updating Machinon: settings added in a newer version no longer switch themselves off when your saved settings predate them
- On the Energy page, the outside temperature is now readable in the light colour schemes instead of white on a light background
- On the Energy page, the icons inside the bubbles are now readable in the light colour schemes instead of white on a pale background
- On a phone, the Energy page now shows its diagram large enough to read; swipe sideways to see all of it
- On the Energy page in the light colour schemes, the bubble outlines and the lines between them are now clearly visible, each in its own colour (gold for solar, green for the battery, teal for the grid, purple for your home)
- On the Energy page, the prices and the leaf next to the self-sufficiency figure are no longer faded in any colour scheme, and in the light colour schemes the smaller kWh and wattage labels are easier to read
- On the phone dashboard with Domoticz 2026.4 or newer, a switch that is off lights up its Off button again, so every switch shows whether it is on or off (#259)
- The Theme Hub's Colors and schemes tab now shows each theme as one card with its light and dark version, and you choose Light, Dark or Follow device; Follow device switches along with your phone or computer's own light/dark setting, on each device separately
- After updating, your colours stay as they were (the mode is set to Light or Dark to match them); new installations start in Follow device
- A sun/moon switch in the header (in the menu on a phone) flips the screen between your theme's light and dark version on that device only, without changing your settings; turn it off with Light/dark toggle on the Colors and schemes tab
- Dark colour schemes no longer flash light while a page loads (from the second visit in each browser)
- On phones, the icons-only menu opens wider so its icons have room

## [2.9.0] - 2026-10-20

- Machinon now needs Domoticz 2026.1 or newer. From now on it supports every Domoticz stable release from the last 12 months plus the current beta, so Domoticz 2025.2 is no longer supported; if you stay on 2025.2, keep Machinon 2.8.1 (see Supported Domoticz versions in the installation guide)
- The star on a scene or group card now shows whether it is on the Dashboard, and clicking it on a favourite removes it again (#248)
- The diagnostics report now names Safari, Chrome and Firefox on iPhone and iPad instead of listing the browser as "other"
- On a phone, the Backup, Restore and Vacuum Database buttons on Setup's Backup/Restore tab no longer touch each other and line up evenly
- In a floorplan's device popup, the expand arrow, favourite star and camera icons now use the theme's icon style and colours (#212)
- The dashboard's Cameras section now appears together with the rest of the dashboard instead of pushing everything below it down, no longer sometimes goes missing, and no longer leaves an empty Cameras heading on the phone layout (#201)

## [2.8.1] - 2026-10-19

- On a phone, tapping Custom in the side menu now opens your custom pages instead of closing the menu (#243)
- On a phone, choosing a level in a selector switch's dropdown now sets that level instead of switching the device back to Off right after (#245)

## [2.8.0] - 2026-10-15

- A device card's menu now copies the device's details: click the Idx row to copy its number, a dzVents line, its JSON API address, or a details block ready for a forum or GitHub post. Works on scene and group cards too
- On iPhone and iPad, pinch-to-zoom works again on every page. Tapping a small field may zoom the page in again, as it did before 2.7.2; pinch out to return (#233)

## [2.7.3] - 2026-10-14

- On iPhone, the Settings page now shows its Apply Settings button, in a bar along the bottom of the screen, so settings can be saved without zooming out (#233)

## [2.7.2] - 2026-10-14

- On iPhone and iPad, tapping a field no longer zooms the page in and leaves it zoomed, which pushed the Apply Settings button on the Settings page out of view so settings could not be saved. Pinch-zoom still works as before (#233)

## [2.7.1] - 2026-10-12

- Devices on disabled hardware stand out again, on the dashboards and on every device page: a grey glow and a "blocked" sign next to the name, with the icon, name and controls dimmed like a device that stopped reporting. Domoticz only shows these devices when "Hide disabled hardware sensors" is turned off in its settings (#229)
- The "Wind arrow direction" setting now also turns the wind arrow on floorplans, so a wind device points the same way on its card and on the plan (#190)
- With "Relative times" on, a floorplan device popup now shows when the device was last seen as "5 minutes ago", like the device cards, instead of the raw date and time (#212)
- Search now filters as soon as you paste, drop or dictate text into the box, instead of only after you click away from it
- The Theme Hub now tells you when it can't use a custom logo or device photo name (for example a web address), instead of saving it and quietly showing the default
- If your device is set to reduce motion, the on/off toggles on device cards now switch at once instead of sliding
- Swedish translation improvements

## [2.7.0] - 2026-10-11

- Security fix: the custom page button name and address can no longer run code in your browser. The address must now be a web address (http or https) or a page on your Domoticz server; anything else opens a blank page
- Security fix: a custom logo or device photo name can no longer make your browser send requests to Domoticz. Names must point to a file in the theme's images folder (subfolders are fine); anything else shows the default logo or the device's normal icon
- Keyboard users can now reach and switch the on/off toggles on device cards, open and close the menu on phones and zoomed-in screens (Enter to open, Escape to close), and read a focused menu link in the light colour schemes. Screen readers announce each toggle with its device name (#224)
- In the Theme Hub, colour schemes can be chosen and deleted with the keyboard, the scheme in use is marked even if you never picked one, the tabs work with the arrow keys, and "Create a theme" keeps keyboard focus inside its window until you close it. The problem badge now tells screen readers what its number counts (#224)
- A search that matches nothing on the current page now says so, with a button to clear it, instead of leaving the page blank. This includes a search carried over from the previous page (#226)
- The custom page button now shows the name you set on a browser's first visit, and a new name shows straight away instead of after a reload (#228)
- Easier to read: the Log page status bar, the Theme Hub setting descriptions and scope tags, and the last reading on a device that stopped reporting, which now stays at full strength while only its icon and name are dimmed. The diagnostics texts in German, French, Polish and Swedish have their accents back (and German "press" no longer says "print"), and the Icon Library page is now translated (#227)
- Pages left open, such as on a wall tablet, use noticeably less processor time: the theme no longer reworks every device card each time the clock in the top bar ticks
- Faster on slower devices and wall tablets: pages no longer jump from a narrow column to full width right after they open, the Theme Hub no longer downloads the whole icon library unless you open its Icons tab, and returning to the Dashboard no longer makes camera previews refresh more often each time

## [2.6.4] - 2026-10-09

- Users without admin rights get the full theme again on Domoticz 2026.4. They were left without a menu on phones and without any of the theme's features (#223)
- On an iPhone or iPad running the latest Domoticz beta, the theme now keeps up when you move between pages. After tapping a menu item, the search box and other page features could stay set for the page you came from

## [2.6.3] - 2026-10-03

- On a phone, one tap on the search icon now puts you straight into the search field, ready to type. It used to need a second tap inside the field before the keyboard came up
- The dimmed search icon on pages with nothing to search, such as Problem Devices, no longer opens an empty search field when tapped. F3 and Ctrl+F on those pages now open your browser's own find bar
- On a phone, tapping the search result count now opens the search field with your search in it, and tapping the X inside clears it. Before, neither tap did anything, so a search could not be cleared or changed on a phone
- Pages with nothing to search no longer show a leftover result count from the previous page, just the dimmed search icon

## [2.6.2] - 2026-09-10

- New **Diagnostic logging** setting in the Theme Hub, off by default. Switch it on, reproduce a problem, then press **Copy diagnostics** below it to get something you can paste straight into a bug report. Everything stays in your browser, nothing is sent anywhere, and your device names are left out so it is safe to post publicly
- Sensor timeout and low battery warnings no longer count or list the same device more than once. A warning could say "4 sensors timed out" for two devices, repeat their names, and keep climbing the longer a page stayed open

## [2.6.1] - 2026-09-09

- The Problem Devices page, warning buttons and filter bar are now translated in German, French, Dutch, Polish and Swedish
- The bar that clears a filtered view now positions itself correctly when Menu images is turned on

## [2.6.0] - 2026-09-09

- Typing in search no longer makes the device cards shift and resize on wide screens
- On the Temperature and Weather pages, the favorite star no longer appears inside a card's 3-dot menu, and the star in the card corner actually adds or removes the device from the dashboard again. A change in recent Domoticz builds had altered the star's internals on those two pages, so the theme missed it in the menu and the corner star silently stopped working. (#213)
- Search on the classic dashboard now matches a device's number, hardware name and type as well as its name, the same as every other page. It used to check only the name there, so searching for anything else found nothing on that page. (#215)
- Search now matches multiple words in any order instead of one exact phrase, so typing "bedroom lamp" finds a device named "Lamp Bedroom". This applies on the Switches, Scenes, Temperature, Utility, Weather and Dynamic Dashboard pages; the classic dashboard is searched by Domoticz itself and still treats what you type as one phrase. (#215)
- The search box now shows how many devices matched, with a button to clear the search, right inside the box. (#215)
- The search term you typed now stays in place when you move to another page, instead of being cleared on every navigation. (#215)
- The camera previews on the classic dashboard are searched too now. Typing part of a camera's name keeps that camera on screen and hides the others; a search that matches no camera hides the Cameras section altogether, instead of leaving every camera sitting above a filtered dashboard. (#215)
- On the Dynamic Dashboard, clearing the search now also clears the match count in the search box. It used to keep showing the number the last search found. (#215)
- Device warning toasts (sensor timeout, battery low) gain a "Show these devices" button that filters the page to just the affected devices; a chip above the page clears the view again
- A warning badge in the header shows how many devices are timed out or low on battery, and opens the new Problem Devices page
- New Problem Devices page listing every device that is timed out or low on battery, with a click-through that shows the device on its own page
- Problem rows now carry the same warning icons as the toasts
- The search box now shows as disabled on pages it cannot search, including the new Problem Devices page, even when the page is opened directly
- The Settings menu gains a Problem Devices tile, so the Problem Devices page stays reachable even when the header badge is hidden because everything is healthy
- On phones, the small bar that clears a filtered view now sits at the bottom of the screen where it never covers the page header or cards
- On phones, opening the search no longer makes the page content jump

## [2.5.0] - 2026-09-03

- The Theme Hub, its settings and all theme notifications now follow the Domoticz language.
- The About tab now describes the built-in icon library correctly instead of calling it an "icon pack installer".
- When several sensors warn at once, the combined message now lists each device on its own line instead of one long comma-separated sentence.
- The "Apply Settings" button on the Setup pages stays red when you point at it. It used to turn blue with a red outline, which read as a different button.
- On both dashboards, the "x ago" last-seen line now lines up with the rest of the card instead of stopping short of its right edge. (#211)
- The camera previews on the dashboard are full size again. In 2.4.0 they collapsed to a thin strip showing little more than the camera name.
- The media remote popup (Kodi, Logitech Media Server, HEOS) opens at full size on a phone again instead of collapsing to just its title bar. (#192)
- With "Center popup dialogs" turned on, the media remote popup no longer opens as a 200px sliver with the remote cut off. (#192)

## [2.4.0] - 2026-09-02

- Every setting in the Theme Hub had its name and explanation reviewed and rewritten for clarity; what each setting does is unchanged.
- The brightness slider in the floorplan device popup is now themed like the card sliders: no more hard black outline, a slimmer bar and an accent-colored handle in your scheme colours.
- The brightness/position slider on dimmer and blinds cards is fully rounded again. The filled portion used to cut a square corner into the track's rounded end.
- The slider-style on/off toggles on switch cards are back. A change in recent Domoticz builds moved the internal marker the theme used to recognise a plain switch, so the "Toggles instead of status text" setting silently stopped producing toggles; the theme now recognises both the old and new markup.
- On a phone, the Theme Hub's row of tabs now scrolls to show the tab you are actually on. Opening a link straight to one of the later tabs used to leave the row parked at the start with the wrong tab underlined.
- If "Reset theme to defaults" only partly works, the theme now says so instead of looking like nothing happened. An administrator resets two sets of settings at once, the shared ones and their own; if one of the two failed, the page used to keep showing the old settings even though the other had already been reset. It now refreshes and tells you to press Reset again to finish.
- On older Domoticz versions, a user without administrator rights no longer sees a Theme Hub that looks editable but silently throws every change away. The settings are shown locked, with a line explaining that the account cannot change them on this Domoticz version.
- Themes you build yourself now get readable status and energy colours. The warning glow on a card, the icon beside the device name and the energy icons on the dashboard were fixed colours picked for the schemes that ship, so on a colour scheme of your own they could end up almost invisible against your card. They are now checked against your actual colours and adjusted only when they would not read. The schemes that ship with the theme are unchanged.
- The Gruvbox schemes' warning, success and error colours are readable now. On Gruvbox light the warning colour was too pale against its own buttons and pop-up messages to read; warning is now Gruvbox's orange instead of its yellow, in both the light and dark scheme, and two other colours were nudged. The other colour schemes are unchanged.
- The warning icon on a device card, shown when a sensor has stopped reporting or a battery is low, now uses your colour scheme's own warning colours instead of a fixed red. On the Gruvbox dark scheme that red was too close to the card colour to read properly.
- The name on a camera card is readable again. It was painted straight onto the camera picture with nothing behind it, so it disappeared against a bright sky, and only the standard Machinon dark scheme had ever had a backing. The name now sits on a small rounded plate in your colour scheme, on every scheme including ones you build yourself.
- Links inside a device's readings are readable again on the light colour schemes. A link in a device's Log table showed as white text on a white row, so it was there but impossible to read. The fix covers every place a device's value can show a link, including places that were never covered before. (#210)
- Error and confirmation messages from Domoticz now appear again. They were being hidden by the theme, so failures like "you do not have permission to do that" and a theme settings save that did not work were silently invisible.
- The "new version available" notice now reads as information rather than a success message, and keeps its clickable download link instead of showing "Click here to download" as plain, unclickable text.
- Sensor-timeout and low-battery warnings no longer repeat every time you leave a page and come back. Each device now warns once until the problem actually clears, and several warnings at once merge into a single summary instead of a flood of separate messages.
- Pop-up messages (like sensor warnings and save confirmations) now match your theme's colours, in every colour scheme and in dark mode, instead of the old fixed style.
- Pop-up messages no longer cover the top menu, and on mobile no longer cover the search field when it is open.
- Low-battery and protected markers are now readable in every colour scheme, with more contrast margin than before. Low-battery also moved from a plain yellow to a warmer amber, so it no longer stands out as the one mismatched colour in the palette.
- The single "Device warnings" switch is now two: one for sensor-timeout warnings and one for low-battery warnings, so you can keep the one you care about and silence the other. Your existing setting is applied to both, so nothing changes until you change it.
- New "How often warnings repeat" setting: choose whether a device that already warned you may warn you again on your next visit, once a day (the default), or only once the problem clears and comes back.
- "Center popup dialogs" now really centers every dialog. The common message and confirmation popups were left near the top of the screen; only the edit-style dialogs were centered. Both kinds now center, and the setting's description finally matches what it does.
- The small expand arrow on floorplan device popups is hidden again by default, and the setting that reveals it works once more; a Domoticz update had changed the arrow's internals so the theme's rules no longer applied.
- The settings documentation was rewritten in plain language: every Theme Hub setting now has its own short explanation of what you see and what changes, instead of a technical table.

## [2.3.0] - 2026-08-31

### Added

- New "Create a theme" button in Settings > Theme > Colors: pick one or two colours and a look, and Machinon generates a matching light and dark theme with readable, contrast-checked colours throughout.
- Colours can now be picked with a colour wheel or by typing a hex value, in the theme wizard and the custom colour editor, which previously depended on the browser's own picker and was very limited in some mobile browsers.

### Fixed

- On a Domoticz version that predates Domoticz's own built-in theme-settings storage, theme settings no longer silently fail to save once you have saved several custom colour themes or a lot of custom icons. It looked like a normal save, until the settings disappeared the next time you opened the theme in another browser or cleared your cache. Saves now use a method with no such limit.
- If a save of your theme settings to Domoticz fails for any reason, including a permissions problem, you are shown a message instead of losing your settings silently.
- With **Icon style** set to Font Awesome glyphs, the device icon on each row of **Setup > Devices** is readable on the dark colour schemes. For a device you can switch on or off, that icon was drawn almost black against the dark row.
- The small icon preview beside the **Change...** button, when you edit a device's icon, follows your colour scheme instead of staying Domoticz's fixed blue.
- The arrows that page between floorplans are readable on the light colour schemes and follow your accent. They were a white chevron on a translucent grey panel that all but vanished over a light floorplan; they are now a solid accent button with a soft shadow, matching the floating menu button.
- The icon picker Domoticz opens when you assign an icon to a device follows your colour scheme. On the light schemes not one icon in it had a readable name: the names under the icons, the counts beside each icon source, the search box and the window title were all drawn in colours meant for a dark dialog. The picker now matches the theme's other dialogs, and its icons, chips and selected source take your scheme's accent. (#209)

## [2.2.1] - 2026-08-29

### Fixed

- The icons Domoticz now draws as glyphs rather than pictures follow your colour scheme again. Device, blinds and scene icons, the action buttons in the Devices and Users tables, the trend arrows, the battery indicator and the favourite star kept Domoticz's own fixed blue, grey, green, amber and red whichever scheme you had chosen, and several were too faint to read on the light schemes. (#207)
- The coloured icons on the Dynamic Dashboard follow your colour scheme. On the light schemes the energy arrows, sun, bolt, plug, flame and water drop kept the colours meant for a dark background and were washed out against the white card, and the sunrise and sunset icons had the same problem. The icons in the widget library, which were close to invisible on a light scheme, and the show/hide and kiosk buttons in the dashboard toolbar are readable too. (#208)
- With the new **Settings > System > Icon style** set to "Font Awesome glyphs", every entry in the menu bar drew two icons at once, the classic picture and the new glyph side by side. Each entry shows a single icon again, in both icon styles. (#207)
- Your custom page button in the menu bar now follows the **Icon style** setting like every other entry. With Font Awesome glyphs chosen it was the one picture icon left in a row of glyphs. Turning the theme's own **Navbar icons** setting off now also hides the menu icons in that style; it was only hiding them in the classic one.

### Changed

- The manual explains the new **Icon style** setting: what picking Font Awesome glyphs instead of classic images changes, and that an icon you assigned to a device yourself keeps showing either way. The steps for assigning an icon are updated for Domoticz's new icon picker.

## [2.2.0] - 2026-08-27

### Fixed

- Submenu links on the Settings page (the tiles with a fly-out list, such as Data Push) are now readable when you hover them. On a dark theme the hovered link used to turn dark and disappear; it now highlights the whole row like the device card menu, in both light and dark themes. (#205)
- The "Create Virtual Sensors" button on the Setup > Hardware page no longer shows a shadow on its text, and now matches the size and shape of the theme's other buttons. (#204)
- A text device that has a custom icon now shows its text on the Dynamic Dashboard. It was appearing as an on/off switch with no text at all, on the Device, Favorites and Room widgets. Text devices using the standard icon were never affected, and the Utility page, the dashboard and the mobile cards always showed the text correctly. (#203)
- Selected table rows now use a soft accent tint with an accent edge, so in-row buttons stay readable. (#206)

### Changed

- The Theme Hub tab for device icons is now called **Icons** (previously "Icon packs"), with clearer wording throughout: it is a library you browse to install individual icons onto individual devices, not an all-or-nothing pack. What it does is unchanged.
- The top header has a new look: a coloured brand bar carrying the refreshed Machinon logo, above the menu, instead of the old blue gradient. The logo takes on your colour scheme, and the search box and menu button read clearly on the bar in both light and dark. Scrolling down lifts the menu button into a tidy floating button. A custom logo you have uploaded is unchanged, and Hide logo still works.
- The theme downloads about 600 KB less. It shipped its icon font in five different file formats, kept for browsers that predate the theme's own requirements by years, and now ships only the one every browser actually uses. Nothing looks different.
- The theme's images and icon pack are about 3.2 MB smaller. 0.4 MB of that is the images every page uses, which is what makes the theme load quicker; the other 2.8 MB is the icon pack, which only downloads when you open the Icon packs tab or install an icon. Nothing looks different: every icon is the same picture, stored more efficiently.
- Icons you already installed from the pack now show a blue refresh button on their card in the Icon packs tab. Install / update all brings them all up to date in one go. Refreshing is optional and changes nothing you can see.
- Dynamic Dashboard widget panels now carry the same soft drop shadow as the device cards, so both dashboards look consistent. Add-ons that follow the Domoticz theme, such as the PyPluginStore plugin manager, also pick up Machinon's card surface, elevation and hover colours now instead of falling back to their own palette.
- Table rows now highlight when you hover over them.

## [2.1.2] - 2026-08-24

### Added

- The icon pack gains 17 new icons: power plant, renewable energy, geothermal, ceiling fan, desk fan, ceiling light, electric teapot, BBQ grill, fire alarm, Apple TV, Disney Plus, Amazon, Amazon Music, YouTube, YouTube Music, Spotify and Netflix. Fourteen come in both the Blue UI and Color styles; ceiling light, Amazon Music and YouTube Music are Blue UI only. Install them from the Icons tab under Setup > Settings.

### Changed

- The manual is now built with [Zensical](https://zensical.org/) instead of MkDocs and Material for MkDocs, which entered maintenance mode in November 2025. Every page renders identically; the no-external-requests guarantee and its CI guard are unchanged.
- The manual gains an anchor link on every heading, breadcrumbs inside Using the theme, previous/next links at the foot of each page, and click-to-zoom on every screenshot. Screenshots on the Color schemes page no longer navigate away to the raw image; they open in the same overlay as the rest.

### Fixed

- A link inside a Text or Alert device's data is now visible on the light color schemes. It was being drawn in white on a white card, so the link text disappeared while the rest of the device's text read fine. Fixed everywhere such a device is shown: the dashboard, the Utility page, the mobile cards and the Dynamic Dashboard's text, note and gauge widgets.
- The barometer reading on the Dynamic Dashboard's Barometer widget is readable on the light color schemes. It was drawn in white on a white card, unlike the temperature reading next to it.
- The Events page now follows the active color scheme. On the dark schemes its script list, open-file tabs and editor toolbar stayed a fixed light grey, and anything drawn on top of them disappeared: the round Expand all and Collapse all buttons showed no plus or minus at all, and the Disabled, A-, A+ and Help buttons showed no label. The code editor itself is unchanged: it keeps whatever editor theme you picked from the dropdown, so a light editor inside dark surroundings is still yours to choose.
- The arrow that collapses the device list on the Devices page is visible again on the dark color schemes. It was drawn in a dark grey on a dark background.
- The sun in the sunrise and sunset line is now the same color everywhere. Domoticz draws that line two different ways, and on the Events page the sun was a fixed bright yellow that was all but invisible on the light color schemes, instead of the themed sun the device pages show.
- Counter chips, such as the number of scripts in a folder on the Events page, are readable again. They were drawn in the page's normal text color on top of the accent color, which left dark text on a mid-blue chip in the light schemes and light text on it in the dark ones.
- On phones, the colored bar at the top of each dashboard section now reaches the top edge of its card. A thin strip of page background used to show above it, so the bar looked detached from the card it belongs to.
- On phones, the soft shadow around each dashboard card is no longer sliced off down its left and right sides. The card sat in a container exactly its own width, so only the shadow below it had room to show, which left a hard vertical edge beside every card.
- The Icon packs tab is now shown only to administrators. Installing an icon changes it for everyone using this Domoticz, so it is an administrator action, and other users were being offered an installer that could only fail. The rest of the Theme Hub is unchanged for them, and icons an administrator has installed still show on their devices.

## [2.1.1] - 2026-08-19

### Fixed

- Bar Ranges now show up on temperature, humidity and weather cards too, not only on utility cards. The colored strip was being wiped off those cards as the theme drew the "last seen" line.
- Dynamic Dashboard widgets and the mobile dashboard cards now have the same rounded corners as every other card in the theme; they were a shade squarer than the rest.
- The "Range bands in log graphs" setting now works on temperature, humidity and weather graphs as well, not just utility ones. On a device that has bands for more than one reading, each one is drawn against its own scale.
- Dial widgets on the Dynamic Dashboard are readable on the light color schemes: the scale numbers and tick marks around the dial were being drawn in white on a white card, so they were invisible. The dial face now follows your color scheme too.
- Small text on Dynamic Dashboard widgets that was invisible on light color schemes now reads properly: RSS excerpts, the weather forecast day names and labels, log times and calendar times.

## [2.1.0] - 2026-08-18

### Added

- Three new icon families in both Blue UI and Color: Automatic (a framed gear, for auto-mode switches), Settings (a single gear) and Gears (a three-gear cluster).
- Three more icon families in both Blue UI and Color: Curtains (for curtain motors, alongside the existing Blinds), CO2 Gauge (for CO2 sensors) and Humidity Gauge (a dial reading, alongside the existing Hygrometer droplet).
- A Machinon-styled color picker dialog for color lights: it opens next to the device card (centered when the Center popup dialogs setting is on), with mode tabs, a color wheel, warmth, brightness and white-mix sliders and On/Off buttons (new theme feature, on by default; turn it off in the Theme Hub to get the original picker back).

### Changed

- Icon-pack icons you have already installed will offer a refresh in the Theme Hub. Every icon was re-cut from its original artwork, so the pictures are a touch cleaner (the difference is hard to see) and the corrected descriptions come with them. Refreshing is optional and nothing changes until you do.

### Fixed

- The battery voltage now shows up in the Dynamic Dashboard's Energy and Battery Status tiles; it was being drawn in white on a white card, so it looked like the reading was missing.
- On the Dynamic Dashboard, values like `0.809 m3` and `440 Liter` are no longer cut off in the Energy Dashboard's tiles: the tiles get the full page width, and a value that would not fit is drawn slightly smaller instead of being clipped.
- The device edit window is usable on a phone again: the fields fit, the Sensor Icon picker opens, and you can scroll down to the buttons.
- On a narrow dynamic dashboard tile, a selector device's dropdown no longer sits on top of the device icon: it now stays in its own half of the card.
- On a narrow dynamic dashboard tile, the device's value no longer prints on top of its name: the name gets the full first line and the value sits on the line below it, so both are readable and long names are no longer cut short.
- On a phone, a selector switch with enough levels to wrap onto a second line no longer loses the corner where the two lines meet; the rounded shape is drawn properly again.
- Icon pack descriptions match the icons again: twenty-one entries (Gate, Mood, Safe, Pet Bowl, Router and more) still promised green or red states that the redrawn icons no longer use, and another twenty-three read inconsistently or said nothing about their on and off states.
- The Color Mailbox icon now matches the Blue UI one: its empty state showed an open mailbox and its mail-waiting state showed a closed one, the wrong way round.

## [2.0.3] - 2026-08-16

### Added

- Machinon now has a website with a full manual at https://domoticz.github.io/Machinon/, covering installation, the Theme Hub, color schemes, icon packs, mobile layouts, every setting, and troubleshooting.
- The manual gained a Bar ranges guide (setting colored value bands on utility devices, and the theme's range bands on Log charts), and the README, manual, and website now show the floorplan and weather pages.
- The website's demo cards are more alive: the kitchen lights toggle, the hallway dimmer drags (its bulb switches off at 0%), and the card icons sit on the same left gutter as the real theme.

### Changed

- Device cards get their toggles, fade and icons right as they render instead of in one late redraw about a second after the page loads; options menus and "time ago" text follow within a beat.

### Fixed

- The Theme entry no longer intermittently disappears from the Setup and Other menus after a slow page load; the same fix restores the distinct Setup dropdown icons on those loads.
- Fresh installs no longer request three non-existent example icon images on every load (the custom-icons default list is now empty; your own stored icon settings are untouched).
- Device popups (color picker, setpoint, thermostat) now move back into view when the window is resized while they are open.

## [2.0.2] - 2026-08-14

### Fixed

- The theme now reports the version you actually have installed. After updating, the Theme Hub kept showing the previous version and you were repeatedly told a newer version was available, even though you already had it. Clearing your browser data was the only way around it.
- The update notice now only appears when the newer version has actually been released, and no longer appears if you are running a build newer than the latest release.

## [2.0.1] - 2026-08-14

### Fixed

- Dashboard device cards no longer run together into one continuous block in Chrome and Edge; they are spaced the same way in every browser.
- Selector switches with several options now fit on one row in Chrome and Edge instead of spilling onto a second line.

## [2.0.0] - 2026-08-14

Machinon returns with a full modernization. This release is a relaunch: new look, new settings experience, and a new, leaner way to install.

### Added

- Color schemes: Gruvbox, Magenta, and Paper, each in light and dark variants.
- Custom color picker with save-as-preset in the Theme Hub's "Colors and schemes" tab.
- Theme Hub: every theme setting on one page inside Domoticz, reachable from the Setup menu.
- Refreshed icon set with a built-in tabbed icon-pack installer (Blue UI, Color, Fun).
- Lean `dist` branch and release zip, built by CI on every release.

### Changed

- Mobile-polished layouts for dashboards, menus, and dialogs.
- Releases are packaged so the theme loads in one go, noticeably faster on slow connections.
- The in-app update notification now links to the Releases page.
- Repository slimmed: legacy server app and unused imagery removed from the tree and its history.

### Breaking

- The repository history was rewritten for this release: `git pull` in a pre-2.0 install fails. Delete the old `machinon` folder and reinstall (see the README's install options); Theme Manager installs need a remove and re-add. Theme settings are stored in Domoticz and the browser, so nothing is lost.
