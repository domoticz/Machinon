<p align="center">
  <img alt="Machinon: a modern theme for Domoticz" src="site/assets/social-preview.png">
</p>

A modern, responsive theme for [Domoticz](https://www.domoticz.com/).

**[domoticz.github.io/Machinon](https://domoticz.github.io/Machinon/)**: screenshots, a live
color scheme preview, and the full manual.

![Version](https://img.shields.io/badge/dynamic/json.svg?label=Version&url=https%3A%2F%2Fraw.githubusercontent.com%2Fdomoticz%2FMachinon%2Fmaster%2Ftheme.json&query=version&colorB=blue)

![Machinon dashboard, light scheme](docs/screenshots/dashboard-light.png)

## What is Machinon

Machinon gives your Domoticz dashboard a clean, modern look, with matching light and dark modes, a choice of color schemes, a refreshed icon set, and one Theme Hub settings page inside Domoticz where you control all of it.

It works with current Domoticz beta and stable releases.

## Highlights

- **Color schemes**: Machinon's own plus Gruvbox, Magenta, and Paper, each with a light and a dark version. Want your own? The Theme Hub's "Colors and schemes" tab has a wizard that turns one or two colors into a matching light and dark theme in a few clicks, plus a manual color editor for full creative control over every swatch.

  ![Dark magenta color scheme](docs/screenshots/dashboard-magenta-dark.png)

- **Theme Hub**: every theme setting lives on one dedicated settings page, reachable from Domoticz's Setup menu once the theme is active.

  ![Theme Hub settings page](docs/screenshots/theme-hub.png)

- **Refreshed icon set**: a library of over 250 device icons, install just the ones you want onto individual devices straight from the Theme Hub's built-in icon library.

  ![The Icon Library in the Theme Hub](docs/screenshots/icon-packs.png)

- **Mobile-polished layouts**: dashboards, menus, and dialogs adapt to small screens instead of just shrinking the desktop layout.

  <details>
  <summary>Machinon on a phone</summary>

  ![Machinon dashboard on a mobile screen](docs/screenshots/mobile-dashboard.png)

  The dashboard on a phone, with the cards stacked into a single column.

  ![Machinon compact mobile dashboard](docs/screenshots/mobile-dashboard-compact.png)

  Domoticz's compact mobile dashboard, which lists your favorite devices as rows with their controls beside them. Domoticz picks this layout automatically on a phone.

  ![Switches page on a mobile screen](docs/screenshots/mobile-switches.png)

  The Switches page.

  ![Temperature page on a mobile screen](docs/screenshots/mobile-temperature.png)

  The Temperature page.

  ![Utility page on a mobile screen](docs/screenshots/mobile-utility.png)

  The Utility page.

  ![Device graph on a mobile screen](docs/screenshots/mobile-device-graph.png)

  A device's Log page, with the chart scaled to fit the screen.

  </details>

- **Light and dark modes**: every built-in color scheme comes in a light and a dark version. Pick Light, Dark, or Follow device to match your phone or computer's own setting, and flip between them with the sun/moon switch in the header.

  ![Machinon dashboard, dark scheme](docs/screenshots/dashboard-dark.png)

- **Search that finds things**: type in the header's search box and the page narrows as you type. It matches a device's name, description, number, type, or the hardware it comes from, so searching for a type such as "blind" pulls every blind onto one screen. Several words count in any order, and what you typed follows you from page to page instead of being cleared on every navigation. Each device card's menu can also copy the device's idx, a dzVents line, its API address, or a details block for support posts. See [Finding devices](https://domoticz.github.io/Machinon/docs/finding-devices/) in the manual.

  ![The Switches page filtered to eight blinds by a search for "blind"](docs/screenshots/search.png)

- **Problem alerts**: a warning icon in the header shows how many devices are currently timed out or low on battery, and disappears the moment none are. Click it, or open Problem Devices from the Setup menu, for the full list, each row showing an icon for the problem and when the device was last seen. A warning about one of these devices also offers a "Show these devices" button, which filters the page down to just them; a small tag appears near the top of the page so you can clear the filter and see everything again.

  ![Two device warning notifications, one for a sensor timeout and one for a low battery](docs/screenshots/warning-toasts.png)

- **Fast loading**: releases are packaged so the theme loads quickly, especially on slower connections.

<details>
<summary>More screenshots</summary>

![Switches page](docs/screenshots/switches.png)

The Switches page, showing lights, sensors, and other on/off devices as cards.

![Utility page](docs/screenshots/utility.png)

The Utility page, listing counters and usage devices like electricity, gas, and water. The colored strips along the card tops are Bar Ranges, per-device thresholds you set yourself; see [Bar ranges](https://domoticz.github.io/Machinon/docs/bar-ranges/) in the manual.

![Energy Dashboard page](docs/screenshots/energy-dashboard.png)

The Energy Dashboard, showing how power, gas, and water flow through your home. This page comes with Domoticz; Machinon styles it to match your color scheme.

![Energy vs Weather page](docs/screenshots/energy-weather.png)

The Energy vs Weather page, which compares your heating or cooling use with the outside temperature. It needs a recent Domoticz beta; stable releases up to and including 2026.4 do not have it.

![Floorplan page](docs/screenshots/floorplan.png)

The Floorplan page, with live device icons and readings placed on your home's plans.

![Weather page](docs/screenshots/weather.png)

The Weather page, with wind, rain, pressure, and sun readings.

![Problem Devices page, listing a timed-out sensor and a device with a low battery](docs/screenshots/problem-devices.png)

The Problem Devices page, listing every device that is currently timed out or low on battery.

![Device graph](docs/screenshots/device-graph.png)

A device's Log page. The colored background zones are the device's Bar Ranges, which Machinon draws on the charts as well, something the standard interface only shows on the cards.

![Login page](docs/screenshots/login.png)

The login page, for a Domoticz that asks people to log in.

</details>

## Requirements

- A running Domoticz installation: Domoticz 2026.1 or newer, latest beta recommended. The theme is developed against the beta. Machinon supports every Domoticz stable release from the last 12 months plus the current beta; see [Supported Domoticz versions](https://domoticz.github.io/Machinon/docs/installation/#supported-domoticz-versions) for what happens when a release drops out. The Setup menu, and the Theme Hub entry inside it, is visible to admin users only, on both stable and beta; non-admin logins have a separate path to it, see [Theme Hub](https://domoticz.github.io/Machinon/docs/theme-hub/) in the manual.
- A browser you can hard-refresh (Ctrl+Shift+R) after installing or updating the theme.
- A current browser: Chrome or Edge 111, Firefox 121, Safari 16.2 or newer (all from 2023). The theme uses modern CSS such as `:has()` and `color-mix()`, so an older browser, for example on an old wall tablet, may not show it correctly.

## Installation

Pick one of the five options below. Option 1 is recommended for most users; Option 3 installs and updates from inside Domoticz with no terminal.

### Option 1: dist branch (recommended)

The leanest install: just the built theme, no source files.

```
cd domoticz/www/styles
git clone -b dist --single-branch https://github.com/domoticz/Machinon.git machinon
```

In Domoticz, go to Setup > Settings, open the System tab, and find the Theme dropdown under User Interface. Pick `machinon`, then click Apply Settings (top right next to the row of tabs on a desktop screen, or a bar along the bottom of the screen on a phone) to save the choice, and hard-refresh your browser (Ctrl+Shift+R) so it picks up the new files. No Domoticz restart is needed.

To update later, run `git pull` inside the `machinon` folder.

### Option 2: release zip

Download `machinon-<version>.zip` from the [GitHub Releases page](https://github.com/domoticz/Machinon/releases) and unzip it into `domoticz/www/styles/` (the zip already contains a `machinon/` folder, so you don't need to create one). Select the theme in Domoticz and hard-refresh your browser, as in Option 1.

To update, download and unzip the next release the same way.

### Option 3: PyPluginStore

[PyPluginStore](https://github.com/adrighem/PyPluginStore) installs themes and plugins from a catalogue inside Domoticz, and Machinon is listed in it, so you can install and update the theme without a terminal. Install PyPluginStore following its own instructions, then find Machinon in its list and install it. It resets to the published branch rather than a plain `git pull`, so it keeps working across releases (including the v2.0.0 history rewrite).

### Option 4: Theme Manager plugin (optional)

The [Theme Manager plugin](https://github.com/galadril/domoticz-theme-manager) can also install Machinon. It installs the full source repository rather than the lean dist build, so Option 1 loads faster if you don't need the plugin for other themes. Machinon's listing in Theme Manager is still being finalised, so you may need to point it at this repository manually for now.

### Option 5: full source (developers)

```
cd domoticz/www/styles
git clone https://github.com/domoticz/Machinon.git machinon
```

The source loads its CSS as many separate files rather than one flattened file. That's fine for development, where you want to edit and reload individual files, but it's slower than the dist build for everyday use.

## Updating from 1.x

Machinon's repository history was rewritten for the v2.0.0 release. If you have a pre-2.0 clone, `git pull` inside it will fail because the histories no longer share a common base.

To update, delete the old `machinon` folder and reinstall using Option 1 or Option 2 above. The Theme Manager plugin (Option 4) also installs a git clone under the hood, so it breaks the same way; remove and reinstall through Theme Manager too. PyPluginStore (Option 3) resets to the published branch, so it updates cleanly across the rewrite.

Nothing needs migrating: all of your theme settings live in Domoticz itself and your browser, not in the theme folder, so a clean reinstall picks them up automatically. The in-app update notification links to the [Releases page](https://github.com/domoticz/Machinon/releases) whenever a newer version is available.

## Theme settings

Once Machinon is active, open the Theme Hub from the Domoticz Setup menu to configure it. From there you can choose a color scheme, set custom colors in the "Colors and schemes" tab, and turn individual features on or off.

This README only covers the basics. See the [settings reference](https://domoticz.github.io/Machinon/docs/settings-reference/) in the full manual for every setting explained in detail.

## Cache problems

Most issues after updating Domoticz or the theme go away after a hard refresh (Ctrl+Shift+R) or clearing your browser's cache. If you want a quick way to check whether caching is the culprit, open the site in an incognito or private window first.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for issue and contribution guidelines.

The theme's source CSS is modular, split into feature files under `css/` and assembled through a one-level `@import` rule (see the top of `custom.css`). Guard scripts under `scripts/` check things like token usage and typography, and CI runs them on every push. The styling itself is driven by a design-token system (the `--dz-*` custom properties) documented in [DESIGN.md](DESIGN.md).

## Credits and license

Machinon was originally created by [EdddieN](https://github.com/domoticz/Machinon) and is now maintained by the Domoticz community.

Icons by [Icons8](https://icons8.com); see [NOTICE](NOTICE) for full attribution. Fonts: Inter, JetBrains Mono, and Ionicons (see [NOTICE](NOTICE) for licenses).

Machinon is licensed under the GPL v3; see [LICENSE.txt](LICENSE.txt).
