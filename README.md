<p align="center"><img src="assets/icon.png" width="96" alt=""></p>
<h1 align="center">Pantry Craft</h1>
<p align="center">What's in the house, what you can cook with it, and what it costs.</p>

<p align="center"><img src="docs/pictures/recipe.webp" alt="A recipe, with the ingredients you have and the ones you're missing"></p>

## Download

| | Windows | Linux | Android |
| --- | --- | --- | --- |
| **Pantry Craft**, the app | [**Download**](https://github.com/cells2cancer/PantryCraft/releases/latest/download/Pantry-Craft-Setup.exe) | [**.deb**](https://github.com/cells2cancer/PantryCraft/releases/latest/download/Pantry-Craft.deb) or [AppImage](https://github.com/cells2cancer/PantryCraft/releases/latest/download/Pantry-Craft.AppImage) | [**Download the APK**](https://github.com/cells2cancer/PantryCraft/raw/main/downloads/Pantry-Craft.apk) |
| **Pantry Craft Server**, optional, for the one computer that stays on | [**Download**](https://github.com/cells2cancer/PantryCraft/releases/latest/download/Pantry-Craft-Server-Setup.exe) | [**.deb**](https://github.com/cells2cancer/PantryCraft/releases/latest/download/Pantry-Craft-Server.deb) or [AppImage](https://github.com/cells2cancer/PantryCraft/releases/latest/download/Pantry-Craft-Server.AppImage) | |

- **Windows** 10 or later. Windows may say it protected your PC, because the app has no paid certificate. Click **More info**, then **Run anyway**.
- **Linux**, 64-bit. Use the .deb on Ubuntu, Mint, Pop!_OS and Debian: open it, or run `sudo apt install ./Pantry-Craft.deb`. On anything else, use the AppImage: allow it to run in its Properties, then open it.
- **Android** 8 or later. Open the file on the phone. Android asks once if your browser may install apps.
- **iPhone**: open the address in the server window in Safari.

Each one tells you when there's a new version and has an **Update** button.

The guide is built in: **Settings**, then **Open the guide**.

## Pantry

A tab for every freezer, closet and shelf, with − and + next to each food. It shows what to use soon and what's running low.

<p align="center"><img src="docs/pictures/pantry.webp" alt="The Pantry page"></p>

## Recipes

Every recipe says what you have, what you're missing and what it costs. Add one from a web address, from copied text, or by typing it. One click puts what's missing on the shopping list.

## Meal plan and shopping

Plan the month and see what the groceries will cost after what you already have. Put the groceries away and the pantry fills itself.

<p align="center"><img src="docs/pictures/plan.webp" alt="The Meal plan page"></p>

## The whole house, if you want

The app works on its own. With Pantry Craft Server, every PC and phone on your home network shares the same kitchen. Each PC and Android phone keeps its own copy, so the shopping list is there at the store too.

<p align="center"><img src="docs/pictures/server.webp" alt="The server window"></p>

Pictures show a made-up kitchen.

## For developers

- `main/` runs the app and the server: storage, syncing, imports, backups
- `ui/core/` reads ingredient lines, matches them to the pantry, and works out prices and plans
- `ui/` is the screens, shared by the app, the phone app and browsers
- `android/` is the phone app: the same screens, with its own storage and syncing. `tools/build-android.js` builds it without Gradle
- `npm test` checks matching, costs and syncing. `npm run dist` builds the Windows installers and `npm run dist:linux` the Linux ones. `node tools/make-update.js "What changed"` publishes an update.
