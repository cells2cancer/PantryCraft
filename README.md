<p align="center"><img src="assets/icon.png" width="96" alt=""></p>
<h1 align="center">Pantry Craft</h1>
<p align="center">What's in the house, what you can cook with it, and what it costs.</p>

<p align="center"><img src="docs/pictures/recipe.webp" alt="A recipe, with the ingredients you have and the ones you're missing"></p>

## Download

| | For | |
| --- | --- | --- |
| **Pantry Craft** | Every PC you want to use it on | [**Download the app**](https://github.com/cells2cancer/PantryCraft/raw/main/downloads/Pantry-Craft-Setup.exe) |
| **Pantry Craft Server** | Optional. The one computer that stays on | [**Download the server**](https://github.com/cells2cancer/PantryCraft/raw/main/downloads/Pantry-Craft-Server-Setup.exe) |

Windows 10 or later. Windows may say it protected your PC, because the app has no paid certificate. Click **More info**, then **Run anyway**.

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

The app works on its own. With Pantry Craft Server, every PC and phone on your home network shares the same kitchen, and each PC keeps working when the server is off.

<p align="center"><img src="docs/pictures/server.webp" alt="The server window"></p>

Pictures show a made-up kitchen.

## For developers

- `main/` runs the app and the server: storage, syncing, imports, backups
- `ui/core/` reads ingredient lines, matches them to the pantry, and works out prices and plans
- `ui/` is the screens, shared by the app and by phones
- `npm test` checks matching, costs and syncing. `npm run dist` builds both installers. `node tools/make-update.js "What changed"` publishes an update.
