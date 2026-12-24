<p align="center"><img src="assets/icon.png" width="96" alt=""></p>
<h1 align="center">PantryCraft</h1>
<p align="center">What's in the house, what you can cook with it, and what it costs.</p>

<p align="center"><img src="docs/pictures/recipe.webp" alt="A recipe, with the ingredients you have and the ones you're missing"></p>

## Download

| | Windows | Linux | Android |
| --- | --- | --- | --- |
| **PantryCraft**, the app | [**Download**](https://github.com/cells2cancer/PantryCraft/raw/main/downloads/PantryCraft-Setup.exe) | [**.deb**](https://github.com/cells2cancer/PantryCraft/raw/main/downloads/PantryCraft.deb) or [AppImage](https://github.com/cells2cancer/PantryCraft/raw/main/downloads/PantryCraft.AppImage) | [**Download the APK**](https://github.com/cells2cancer/PantryCraft/raw/main/downloads/PantryCraft.apk) |
| **PantryCraft Server**, optional, for the one computer that stays on | [**Download**](https://github.com/cells2cancer/PantryCraft/raw/main/downloads/PantryCraft-Server-Setup.exe) | [**.deb**](https://github.com/cells2cancer/PantryCraft/raw/main/downloads/PantryCraft-Server.deb) or [AppImage](https://github.com/cells2cancer/PantryCraft/raw/main/downloads/PantryCraft-Server.AppImage) | |

On an **iPhone, iPad, Mac or Chromebook** there's nothing to download. They open the server's address in a browser.

**[Read the user guide](docs/GUIDE.md)** for installing on each kind of device, connecting them, what every page does, and fixing problems.

## Quick start

1. Install the app. On Windows, if it says it protected your PC, click **More info**, then **Run anyway**.
2. Click **Pick my basics** and tap what you always have, like salt and eggs.
3. Add your food and a few recipes. PantryCraft does the rest.

To share one kitchen with the rest of the house:

1. Install the server on a computer that stays on. It shows a 6-number code.
2. On each device, choose **Connect to my server** and type the code. Connect the one that has your recipes first.

More help: [Windows](docs/GUIDE.md#windows), [Linux](docs/GUIDE.md#linux), [Android, with steps for Samsung, Pixel, GrapheneOS and others](docs/GUIDE.md#android-phones-and-tablets), [iPhone](docs/GUIDE.md#iphone-and-ipad), [connecting](docs/GUIDE.md#connect-each-device), [troubleshooting](docs/GUIDE.md#if-something-goes-wrong).

## What it does

**Pantry.** A tab for every freezer, closet and shelf, with − and + next to each food. It shows what it's all worth, what to use soon, what's running low, and how each price has changed.

<p align="center"><img src="docs/pictures/pantry.webp" alt="The Pantry page"></p>

**Recipes.** Every recipe says what you have, what you're missing and what it costs. Add one from a web address, from copied text, or by typing it. One click puts what's missing on the shopping list.

<p align="center"><img src="docs/pictures/recipes.webp" alt="The Recipes page"></p>

**Menus.** Keep everything for Thanksgiving or a birthday together: the recipes, the pots, pans and tools to get out, and one ingredient list for all of it.

**Meal plan.** Plan the month and see what the groceries will cost, after what you already have.

<p align="center"><img src="docs/pictures/plan.webp" alt="The Meal plan page"></p>

**Shopping.** Sorted by aisle, with prices. Put the groceries away and the pantry fills itself.

<p align="center"><img src="docs/pictures/shop.webp" alt="The Shopping page"></p>

**Swaps & tools.** Out of eggs? Search more than 370 ingredients for what to use instead, and how. There are calculators for measures, pans, roasts and more, other ways to cook things, and lists to look things up in. It all works without the internet.

<p align="center"><img src="docs/pictures/swaps.webp" alt="The Swaps and tools page"></p>

**On your phone.** The Android app keeps its own copy, so the shopping list is there at the store. Changes are shared when you're home again.

<p align="center"><img src="docs/pictures/phone.webp" alt="PantryCraft on a phone"></p>

**The whole house, if you want.** With the server, every computer and phone on your home network shares one kitchen. There's no account and no cloud.

<p align="center"><img src="docs/pictures/server.webp" alt="The server window"></p>

Each app tells you when there's a new version and has an **Update** button.

The pictures show a made-up kitchen. Its food photos are public domain, from [mdn/learning-area](https://github.com/mdn/learning-area).

<p align="center"><img src="docs/pictures/ai-badge.webp" width="760" alt="100% AI vibe coded. No support, no follow-ups, no refunds. Bon appétit!"></p>

## For developers

- `main/` runs the app and the server: storage, syncing, imports, backups
- `ui/core/` reads ingredient lines, matches them to the pantry, and works out prices and plans
- `ui/` is the screens, shared by the app, the phone app and browsers
- `android/` is the phone app: the same screens, with its own storage and syncing
- `npm test` checks matching, costs and syncing
- `npm run dist` builds the Windows installers, `npm run dist:linux` the Linux ones, and `tools/build-android.js` the phone app, without Gradle
- `tools/pictures.js` takes the pictures, and `tools/build-guide.js` makes the guide inside the app from `docs/GUIDE.md`
- `node tools/make-update.js "What changed"` publishes an update
