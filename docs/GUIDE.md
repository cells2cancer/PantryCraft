# PantryCraft user guide

Everything PantryCraft does, how to put it on each computer and phone, and what to do when something goes wrong.

The same guide is built into the app: open **Settings**, then **Open the guide**. The pictures show a made-up kitchen.

## Contents

**Set it up**

- [Which download do I need?](#which-download-do-i-need)
- [Windows](#windows)
- [Linux](#linux)
- [Android phones and tablets](#android-phones-and-tablets)
- [iPhone and iPad](#iphone-and-ipad)
- [Mac, Chromebook and anything else](#mac-chromebook-and-anything-else)
- [The first time you open it](#the-first-time-you-open-it)

**Share one kitchen**

- [The server](#the-server)
- [Connect each device](#connect-each-device)
- [Away from home](#away-from-home)

**What everything does**

- [Home](#home)
- [Pantry](#pantry)
- [Recipes](#recipes)
- [Canning](#canning)
- [Menus](#menus)
- [Meal plan](#meal-plan)
- [Shopping](#shopping)
- [Swaps and tools](#swaps-and-tools)
- [Settings](#settings)
- [Where the prices come from](#where-the-prices-come-from)

**Keep it running**

- [Updates](#updates)
- [Backups](#backups)
- [Move to a new computer or phone](#move-to-a-new-computer-or-phone)
- [Uninstall](#uninstall)
- [Privacy](#privacy)
- [Shortcuts](#shortcuts)

**[If something goes wrong](#if-something-goes-wrong)**

## Which download do I need?

| You have | Get this |
| --- | --- |
| One Windows PC | [PantryCraft-Setup.exe](https://github.com/cells2cancer/PantryCraft/raw/main/downloads/PantryCraft-Setup.exe). That's all. |
| A Linux computer | [PantryCraft.deb](https://github.com/cells2cancer/PantryCraft/raw/main/downloads/PantryCraft.deb) for Ubuntu, Mint, Pop!_OS or Debian. [PantryCraft.AppImage](https://github.com/cells2cancer/PantryCraft/raw/main/downloads/PantryCraft.AppImage) for any other Linux. |
| An Android phone or tablet | [PantryCraft.apk](https://github.com/cells2cancer/PantryCraft/raw/main/downloads/PantryCraft.apk) |
| An iPhone or iPad | Nothing to download. It opens in Safari, and needs the server. |
| More than one of these, and you want them to match | The app on each one, plus the **server** on the one computer that stays on: [for Windows](https://github.com/cells2cancer/PantryCraft/raw/main/downloads/PantryCraft-Server-Setup.exe), [.deb](https://github.com/cells2cancer/PantryCraft/raw/main/downloads/PantryCraft-Server.deb) or [AppImage](https://github.com/cells2cancer/PantryCraft/raw/main/downloads/PantryCraft-Server.AppImage) for Linux. |

You only ever need **one** server for the house. Windows, Linux and Android all connect to the same one, whichever system it runs on. The computer with the server can have the app on it too.

## Windows

You need Windows 10 or 11, 64-bit.

1. Download [PantryCraft-Setup.exe](https://github.com/cells2cancer/PantryCraft/raw/main/downloads/PantryCraft-Setup.exe).
2. If the browser holds it back:
   - **Edge:** point at the download, click **…**, then **Keep**. If it asks again, click **Show more**, then **Keep anyway**.
   - **Chrome:** open the downloads list and click **Keep** or **Download anyway**.
   - **Firefox:** click the arrow next to the download, then **Allow download**.
3. Open the file. If a blue box says **Windows protected your PC**, click **More info**, then **Run anyway**. It appears because the app has no paid certificate.
4. It installs by itself and opens. You'll find it on the desktop and in the Start menu.

Want it on the taskbar? Right-click its icon while it's open and choose **Pin to taskbar**.

If it's blocked and there's no **Run anyway**, see [Windows won't let me install it](#if-something-goes-wrong).

## Linux

You need a 64-bit (x86-64) computer. There's no version for a Raspberry Pi or other ARM computers.

**Ubuntu, Mint, Pop!_OS, Debian**

1. Download [PantryCraft.deb](https://github.com/cells2cancer/PantryCraft/raw/main/downloads/PantryCraft.deb).
2. Double-click it and press **Install**. If nothing opens, use a terminal:

   ```
   cd ~/Downloads
   sudo apt install ./PantryCraft.deb
   ```

3. Open **PantryCraft** from your apps.

**Fedora, Arch, openSUSE and others**

1. Download [PantryCraft.AppImage](https://github.com/cells2cancer/PantryCraft/raw/main/downloads/PantryCraft.AppImage) and move it somewhere it can stay, like your home folder.
2. Right-click it, choose **Properties**, and allow it to run as a program. The wording differs: **Executable as Program**, **Is executable** or **Allow executing file as program**. In a terminal it's `chmod +x PantryCraft.AppImage`.
3. Double-click it.

The server installs the same way, from [PantryCraft-Server.deb](https://github.com/cells2cancer/PantryCraft/raw/main/downloads/PantryCraft-Server.deb) or [PantryCraft-Server.AppImage](https://github.com/cells2cancer/PantryCraft/raw/main/downloads/PantryCraft-Server.AppImage).

## Android phones and tablets

You need Android 8 or later. The app isn't in the Play Store, so you download it and tell the phone once that it's OK.

1. **On the phone**, open [PantryCraft.apk](https://github.com/cells2cancer/PantryCraft/raw/main/downloads/PantryCraft.apk) in its browser.
2. If it says the file might be harmful, tap **Download anyway**.
3. Tap **Open** when it's done. If that's gone, open the **Files** app (**My Files** on Samsung), then **Downloads**, then **PantryCraft.apk**.
4. The phone says your browser isn't allowed to install apps. Tap **Settings**, turn on **Allow from this source**, and go back.
5. Tap **Install**. If Play Protect doesn't know the app, tap **More details**, then **Install anyway**.
6. Tap **Open**.

You can turn **Allow from this source** off again afterwards.

### If step 4 doesn't come up, or Install is gray

The quickest way on any phone: open **Settings**, tap the search box, and type **install unknown**. Pick your browser from the list and allow it. Menus move around between versions, but this is where they usually are:

| Phone | Where the setting is |
| --- | --- |
| **Samsung Galaxy** | **Settings → Security and privacy → More security settings → Install unknown apps**. See Auto Blocker below too. |
| **Google Pixel** | **Settings → Apps → Special app access → Install unknown apps** |
| **Motorola** | **Settings → Apps → Special app access → Install unknown apps** |
| **OnePlus, Oppo, Realme** | **Settings → Apps → Special app access → Install unknown apps** |
| **Xiaomi, Redmi, Poco** | **Settings → Security & privacy → More security & privacy → Special permissions → Install unknown apps** |
| **Amazon Fire tablet** (Fire OS 7 or later) | **Settings → Security & Privacy → Apps from Unknown Sources → Silk Browser** |
| **GrapheneOS** | **Settings → Apps → Special app access → Install unknown apps → Vanadium**. See GrapheneOS below too. |

### Samsung: Auto Blocker

Newer Galaxy phones have Auto Blocker turned on, and it stops every app that isn't from a store.

1. Open **Settings**, then **Security and privacy**, then **Auto Blocker**, and turn it off.
2. Install PantryCraft.
3. Turn Auto Blocker back on.

PantryCraft keeps working with it on. Only updates are blocked, so turn it off for a minute when you update PantryCraft.

### GrapheneOS

- When you install PantryCraft, leave **Network** allowed. Without it, the app can't see the server, look up barcodes or get recipes from web pages.
- If you turned it off by accident: **Settings → Apps → PantryCraft → Permissions → Network → Allow**.
- Each user profile has its own apps. Install PantryCraft in the profile you use every day.
- The app doesn't need Google Play, and it doesn't ask for your location, contacts or files.

### "From an unverified developer"

Google is adding a check for apps from outside the Play Store. So far it's required only in Brazil, Indonesia, Singapore and Thailand, and it's due everywhere else during 2027. If your phone stops you because the developer isn't verified:

1. Open **Settings → About phone** and tap **Build number** seven times, until it says you're a developer.
2. Go to **Settings → System → Developer options** and turn on **Allow apps from unverified developers**.
3. Follow what it asks. It restarts the phone and makes you wait **24 hours**, but only the first time.
4. Open the file again and install it.

Updates go through the same check, so choose to allow it indefinitely if it offers that.

### Good to know

- **Keep the phone's browser parts up to date.** If PantryCraft opens to an empty screen, update **Android System WebView** and **Chrome** in the Play Store.
- **Back** closes whatever is open, then goes back a page, then leaves the app.
- **Press and hold** a food or recipe to see what you can do with it.
- The app talks to the server while it's open. Leave it open for a few minutes the first time so the recipe photos can copy over.

<p align="center"><img src="pictures/phone.webp" alt="PantryCraft on a phone: Home, Recipes and Pantry"></p>

**Getting around on a phone:** Home, Recipes and Pantry are at the bottom. Shopping, the meal plan, canning, swaps and settings are under **More**. On a recipe, the three dots have Print, Archive and the rest.

## iPhone and iPad

Apple doesn't allow apps from outside its store, so on an iPhone PantryCraft runs in Safari. It needs [the server](#the-server) running on a computer at home, and the phone on your home Wi-Fi.

1. Put the phone on the same Wi-Fi as the server.
2. Open the **Camera** and point it at the square code in the PantryCraft Server window. Tap the link that appears. You can also type the address under the code into Safari, like `http://192.168.1.20:8480`.
3. Type the 6 numbers from the server window and tap **Connect**.

<p align="center"><img src="pictures/phone-browser.webp" alt="The page that asks for the 6 numbers"></p>

**Put it on the Home Screen**

1. In Safari, tap the **Share** button. On newer iPhones, tap **•••** first, then **Share**.
2. Scroll down and tap **Add to Home Screen**.
3. Leave **Open as Web App** on if you see it, and tap **Add**.

The new icon may ask for the 6 numbers once more. That's normal.

**What's different on an iPhone**

- It only works at home with the server on. Before you shop, take a screenshot of your list, or tap **Print** and save it as a PDF.
- If Safari says the connection isn't secure, that's because it's going straight to your own computer and never leaves your house. Choose to continue.
- The screen may go dark while you cook. To stop that: **Settings → Display & Brightness → Auto-Lock**.
- In **Chrome** on an iPhone, allow **Local Network** when it asks. Later on it's in **Settings → Privacy & Security → Local Network**.
- Backups and updates are done on the computers. The phone always has the server's version.

## Mac, Chromebook and anything else

Anything with a browser works the same way as an iPhone: open the address from the server window, like `http://192.168.1.20:8480`, and type the 6 numbers. That covers Macs, Chromebooks, smart displays and older phones.

Many Chromebooks can also run the Android app or the Linux .deb, but that depends on the model.

## The first time you open it

<p align="center"><img src="pictures/welcome.webp" alt="The first page"></p>

- **Bring over my old PantryCraft** shows up if the older app is on this computer. It copies your recipes, photos, food and prices. The old app isn't changed.
- **Connect to my server** uses the kitchen that's already on another computer at home.
- **Start with an empty kitchen** makes a Pantry, a Fridge and a Freezer, and you fill them.
- **Open a file** brings in a PantryCraft backup, or recipes exported from Paprika.

Then do these two things, and the rest works much better:

1. **Pick my basics.** It's on the Home page at first, and in Settings later. Tap what's nearly always in your kitchen, like salt, eggs and milk. Type anything that isn't listed. Recipes stop calling those missing.
2. **Set up your places.** In Settings, name each freezer, closet and shelf.

## The server

You need the server only if you want more than one device to share the same kitchen. Put it on a computer that stays on.

1. Install it: [Windows](https://github.com/cells2cancer/PantryCraft/raw/main/downloads/PantryCraft-Server-Setup.exe), [.deb](https://github.com/cells2cancer/PantryCraft/raw/main/downloads/PantryCraft-Server.deb) or [AppImage](https://github.com/cells2cancer/PantryCraft/raw/main/downloads/PantryCraft-Server.AppImage).
2. Its window opens and shows a 6-number code, a square code for phones, and an address.
3. If Windows asks whether to let it use the network, tick **Private networks** and click **Allow**.
4. Connect the device **that has your recipes** first. See [Connect each device](#connect-each-device). Everything on it is copied to the server.

<p align="center"><img src="pictures/server.webp" alt="The server window"></p>

| In the server window | What it does |
| --- | --- |
| **The 6 numbers** | What you type on each new device. Devices that are already connected don't need them again. |
| **Make a new code** | Changes the numbers. Connected devices stay connected. |
| **Connected** | Every device and when it was last here. **Remove** cuts one off until it gets the code again. |
| **Check for updates** | Looks for a new version right away. |
| **Rename** | The name your devices show for this server. |
| **Start when Windows starts**, or **Start when I log in** | Leave it ticked so the server comes back after a restart. |
| **Let Windows allow it** | Lets your home network through the Windows firewall. On Linux it's **Copy the command**. |
| **Save a backup** | One file with everything, photos included. |
| **Stop the server** | Really stops it. |

**Closing the window doesn't stop it.** On Windows it keeps running by the clock: click its icon there to open the window again, or right-click it to stop the server. If you don't see the icon, click the **^** next to the clock. On Linux, open PantryCraft Server from your apps to see the window again.

The server only talks to devices on your home network.

**Keep the computer awake.** On Windows: **Settings → System → Power**, then set sleep to **Never** when plugged in. On Linux, look under **Power** in your settings.

## Connect each device

**On a computer or Android phone**

1. Make sure it's on the same network as the server.
2. Open PantryCraft. The first time, choose **Connect to my server**. Later on it's **Settings → Connect to a server**.
3. Pick the server from the list. If it isn't there, tap **Look again**, or type the address from the server window.
4. Type the 6 numbers and tap **Connect**.

<p align="center"><img src="pictures/phone-connect.webp" alt="Connecting a phone: the first page, finding the server, and typing the numbers"></p>

**If there's already a kitchen on both**, it asks what to do:

- **Put them together** keeps everything from both.
- **Use the server's** forgets what's only on this device.

**On an iPhone, or in any browser:** see [iPhone and iPad](#iphone-and-ipad).

From then on there's nothing to do. Change something on one device and it shows up on the others in a second or two.

**To stop sharing:** **Settings → Stop using the server**. The device keeps its own copy of everything.

**Moving the server to another computer**

1. Install the server on the new computer.
2. On a computer that has everything, go to **Settings → Stop using the server**, then **Connect to a server**, and pick the new one. Your kitchen is copied to it.
3. Connect the other devices to it. Choose **Use the server's** if it asks.
4. Stop the old server, and untick **Start when Windows starts** on it.

## Away from home

| | At home, server on | Server off, or away from home |
| --- | --- | --- |
| **Windows and Linux app** | Shares with every device | Works with its own copy |
| **Android app** | Shares with every device | Works with its own copy, so your shopping list is there at the store |
| **iPhone and other browsers** | Shares with every device | Doesn't work |

Changes you make while you're away are kept, and sent when you're back on your home network with the app open. If two people changed different things, both are kept. If both changed the very same thing, one of the two wins.

Open the app at home before you leave so the phone has the latest list.

## Home

<p align="center"><img src="pictures/home.webp" alt="The Home page"></p>

- **Your food is worth** adds up everything with a price. Switch between **Money** and **How many**, and between **By kind** and **By place**. Click a color to see that food.
- **Today's plan** shows the meals on today's date.
- **You can make these now** are recipes where you have everything.
- **Only one or two things missing** says what each one needs.
- **Use these soon** lists food that's close to its date. **Recipes** next to a food shows what uses it.
- **Groceries** shows what you've spent this month, what the planned meals still need, and the likely total.

### What the little squares mean

Every recipe has a row of squares, one for each ingredient.

- 🟩 You have it
- 🟨 You have something close that could work
- 🟥 You don't have it, or don't have enough

## Pantry

<p align="center"><img src="pictures/pantry.webp" alt="The Pantry page"></p>

**Look around**

- The **places** across the top are your freezers, closets and shelves. Click one to see only what's in it. **No place yet** holds food you haven't put anywhere.
- **All of it** shows everything. **Use soon** sorts by date, up to 60 days ahead. **Low or out** shows what ran out or dropped below what you like to keep. **Price changes** lists foods that went up or down. **No price** lists foods without one, with a box to type it in.
- **Find food** searches names, brands and barcodes.

**Change how many**

- **−** and **+** next to each food. If you have several dates, **−** takes the one to use first.
- At zero, the food moves to **Low or out**, so it's quick to add again.

**Move, freeze or delete**

<p align="center"><img src="pictures/menu.webp" alt="The menu on a food"></p>

- **Right-click** a food, or **press and hold** it on a phone or tablet. You can open it, mark it frozen, move it, put it on the shopping list or delete it.
- On a computer you can also **drag** a food onto a place at the top.
- **Choose several** lets you tick a lot of food, then move, freeze or delete it all at once.

**Frozen food** shows in blue with a snowflake, and its date is on hold. Everything in a freezer counts as frozen by itself. Food kept elsewhere can be marked by hand.

### Add food

<p align="center"><img src="pictures/add1.webp" alt="Adding food you've had before"></p>

1. Click **Add food**.
2. Type a name. If you've had it before, pick it from the list and say how many.
3. Or use the barcode:
   - **Android phone:** tap **Scan food** on Home, or **Scan** on the Pantry page. The first time, let PantryCraft use the camera. Point it at the barcode and it reads it by itself. Tap **Light** in a dark closet.
   - **iPhone:** tap **Take a photo of the barcode**. Hold it close, with the lines sharp.
   - **Computer:** use a USB barcode scanner, or type the numbers under the lines.
4. Fill in how many, where it goes, the date, the price and the size of one package. Only the name is needed, but the **size** lets recipes know whether there's enough, and the **price** gives you costs.
5. On a phone, tap the picture to add a photo of the food, and tap **1 month**, **1 year** and so on to fill in the date.
6. **Save**, or **Save and add another** to keep going. When you're scanning, it's **Save and scan next**, and the camera comes right back.

A barcode you've had before works without the internet. A new one is looked up online. If nobody has listed it, type the name once and PantryCraft remembers it.

### One food

<p align="center"><img src="pictures/food.webp" alt="One food opened"></p>

Click any food to open it. Everything you change is saved right away.

- **Add a photo** takes or picks one. On a computer, **Paste photo** uses a picture you copied.
- **How many, and where** can hold several dates and places for the same food. Use **Add some with another date or place**.
- **Price tracker** keeps every price with its date and store, and shows the lowest and highest. The **x** removes one that was a mistake.
- **It comes in a** can, jar, bag and so on.
- **Keep at least** tells you when you're running low, here and on the Shopping page.
- **Recipes use this as** shows which ingredient it counts as. If that's wrong, click **That's wrong** and type the plain name, like "onion".
- **Don't count this for recipes** is for food you're saving for something else.

## Recipes

<p align="center"><img src="pictures/recipes.webp" alt="The Recipes page"></p>

- **I have everything**, **Missing 1 or 2** and **Uses food going off** look at what's in the house.
- **Favorites** are the ones with a heart. **Archived** are the ones you put out of sight.
- **Kind of food** lists every kind, like Soups & stews, Chicken or Slow cooker. Click as many as you like, then click **Filter**. Two from the same row means either one, like Beef or Chicken. From different rows, a recipe has to fit both, like Chicken and Slow cooker. The line by the button says what you'll get. To take one off later, click its **x** above the recipes.
- The list can be sorted by best match, cheapest, quickest, newest, best rated or name.
- **Search** looks at names first, then ingredients.

**Right-click** a recipe, or **press and hold** it on a phone, to open, favorite, plan, shop for, edit, archive or delete it. Archived recipes stay out of searches, suggestions and meal planning until you choose **Bring back**.

### Add a recipe

<p align="center"><img src="pictures/newrecipe.webp" alt="Adding a recipe"></p>

Click **Add recipe**, then one of these:

- **From a web page:** paste the address and click **Get recipe**. Check it, then save. Some sites block this. If one does, copy the text instead.
- **From copied text:** paste the whole recipe. PantryCraft sorts out the ingredients and steps.
- **Write it yourself:** put one ingredient on each line and one step on each line.

Write amounts the usual way, like `1 1/2 cups flour` or `2 (15 oz) cans black beans`. End a line with a colon to make it a heading, like `For the sauce:`.

### One recipe

<p align="center"><img src="pictures/recipe.webp" alt="A recipe with its ingredients"></p>

- **− and +** next to the servings change every amount, the cost, and whether you have enough.
- A check means you have it, two arrows mean a swap, a minus means there isn't enough, and an x means you don't have it. Under each one it says which food it found and where that is.
- **Use it**, next to a swap, counts that food from now on.
- The small **cart** puts one ingredient on the shopping list. **Add to shopping list** shows all of them, with what's missing already ticked.
- **Plan it** puts it on the calendar.
- **Print** prints it. On a phone you can also save it as a PDF.
- **Archive** puts it out of sight without deleting it.

**Click any ingredient** to fix it: choose a different food from your pantry, stop it using the wrong one, say you always have it, or type what you pay for it.

<p align="center"><img src="pictures/ingredient.webp" alt="One ingredient opened"></p>

**Stars and notes** are at the bottom of the recipe. Tap the stars to rate it. Tap the box, type, and press **Save note**. If you leave without pressing it, your note is kept anyway.

<p align="center"><img src="pictures/notes.webp" alt="Rating a recipe and writing a note"></p>

### Cook it

<p align="center"><img src="pictures/cook.webp" alt="Cooking, one step at a time"></p>

**Start cooking** shows one big step at a time and, in the app, keeps the screen on. Tick ingredients off as you add them. When a step has a time in it, a button starts a timer, and you can run several. Use **Next step** and **Before**, or the arrow keys.

### I made this

<p align="center"><img src="pictures/made.webp" alt="After cooking"></p>

This takes the food you used out of your pantry. Check the amounts, and change any that aren't right. If you have leftovers, say how many servings and where you put them. They show up in your pantry under **Cooked meals**.

**It says you don't have something, but you do?** Click that ingredient. Under **I do have this**, say how many and where it is, then click **Add to my pantry**.

## Canning

Ball's canning and preserving recipes, with their photos, ingredients, jars and steps.

- The first time you open **Canning** on your PC, it reads the recipes from Ball's website. That takes a few minutes. After that they work without the internet, and your server passes them to your other devices.
- Pick **Water bath**, **Pressure**, **Freezer**, **Fermented** or **No canner** at the top, or a kind such as jams or pickles on the right.
- Click **Set yours** and type how many feet above sea level you live. Each recipe then says how many minutes to add, or how many pounds of pressure to use.
- **Canning safety**, next to the list of kinds, says which canner to use, how to check a seal, when to throw a jar out and how to do it safely. It works without the internet.
- **Check Ball for new recipes** brings in anything new. It leaves your notes, stars and changes alone, and doesn't bring back recipes you deleted.
- Canning recipes stay out of your everyday recipes and what you can make now, unless you search for one.

## Menus

A menu keeps recipes together under one name, like Thanksgiving, Christmas morning or a birthday.

1. Open **Menus** (on a phone, it's under **More**) and click **New menu**.
2. Give it a name and say how long it is. **Just one day** is for something like Thanksgiving. **More than one day** asks how many, and which weekday it starts on.
3. Tick the recipes you want and click **Add**. For several days, each day has its own **Add**.

- **Add recipes** adds more any time. Or open a recipe and choose **Add to a menu**. On a phone, that's behind the three dots.
- **Servings** can be changed for each recipe, and the menu remembers it.
- **Shop for this menu** lists what's missing for all of it together, after what's in your pantry.
- **Pots, pans & tools** is a list of what to have out: the food chopper, the small pan, the metal strainer. Type anything, or several with commas between them. It also suggests what your recipes' steps mention. Tick things off as you get them out, and **Untick all** for next time.
- **More than one recipe needs these** warns you when recipes share the oven, the food processor or a pan, with each oven temperature, so you can decide what goes first. It goes by what the steps say.
- **Ingredients** lists every ingredient for the whole menu, added up, with how much each recipe takes and whether you have it. **To buy** shows only what's missing. **Print** puts it on paper.
- **Put it on the meal plan** puts everything on the day you pick.
- **Change sections** is where you decide how the menu looks. Rename Breakfast, Lunch, Dinner and Snack, add your own like Appetizers or Pies, remove any, and put them in order. Or choose one plain list.
- **Move a recipe** by picking a section next to it, dragging it, or using the arrows. It stays where you put it.
- **Edit** changes the name, how many days it is, and your notes.

Weeks you've saved off the meal plan show up here too.

## Meal plan

<p align="center"><img src="pictures/plan.webp" alt="The Meal plan page"></p>

- **Add a meal:** click **+** on a day, or **Plan a meal**. Choose the day, the meal and the recipe.
- **Move it:** drag it to another day on a computer. On a phone, tap it and change the day.
- **Change it:** click it to change the servings, open the recipe, say you made it, or take it off.
- A **green edge** means you'll have everything that day, counting what the meals before it use up. A **red edge** means something will be missing.
- **Copy a week:** the small copy button at the start of a week repeats it the next week.
- **What the month costs** shows the meals, what your pantry already covers, and what's left to buy.
- **Shop for …** shows everything that's missing. Tick what you want on the list.
- **Clear meals** empties a week, the month, everything from today on, or the whole calendar. Your recipes stay.
- **Menus** has its own page, for Thanksgiving, a birthday or any meal. See [Menus](#menus).
- **Saved menus** keep a week to use again. **Save a week as a menu** makes one, and **Use** puts it back on the calendar for as many weeks as you like.

## Shopping

<p align="center"><img src="pictures/shop.webp" alt="The Shopping page"></p>

1. **Add things** by typing, like `2 lb ground beef`, or from a recipe or the meal plan. They're sorted by aisle.
2. **Tick** each thing as it goes in the cart. Click a name to change how many, or the price.
3. At home, click **Put away**. Say where each thing goes, what it cost and its date, then **Put it all away**. That fills your pantry, updates your prices, and adds to what you've spent.

<p align="center"><img src="pictures/putaway.webp" alt="Putting the groceries away"></p>

If the receipt says something different from the total, type it under **Receipt total**. The store name is remembered for next time.

- **Running low** lists foods below what you like to keep, and adds them with one click.
- **What you've spent** shows six months. **Add a receipt total** counts a trip you didn't put away here.
- **Empty the list** takes off everything that isn't ticked yet.
- **Print** makes a paper list, or a PDF on a phone.

## Swaps and tools

<p align="center"><img src="pictures/swaps.webp" alt="The Swaps and tools page"></p>

A kitchen library for when you're out of something, or need to know how much, how hot or how long. All of it is inside the app, so it works with no internet. It stays on this page and never shows up in your recipes or your pantry. On a phone, tap **More** at the bottom, then **Swaps & tools**.

**Search everything at once.** Type a food, a tool or a problem, like `buttermilk`, `rolling pin` or `cookies too flat`. Or ask a question:

- `how many ml in 2 cups`
- `1 cup flour in grams`
- `350 F to C`
- `3/4 cup butter in sticks`

<p align="center"><img src="pictures/phone-swaps.webp" alt="Searching for egg on a phone, and what to use in its place"></p>

### Swaps

More than 370 ingredients and what to use in their place.

<p align="center"><img src="pictures/swap.webp" alt="What to use in place of an egg"></p>

1. Click an ingredient to see everything that can stand in for it, what each one is good for, and how to do it.
2. Change **I need** to the amount your recipe calls for. Every swap changes with it.
3. **You have this** marks a swap that's already in your pantry.
4. Click **Dairy**, **Egg**, **Gluten**, **Nuts**, **Soy**, **Meat** or **Fish** at the top to hide swaps that have it.

**For an allergy, read the label every time.** The marks say what a food usually has in it, not what's in your package.

### Calculators

<p align="center"><img src="pictures/calculators.webp" alt="The calculators"></p>

**Convert a measure** turns cups, spoons, ounces, grams and milliliters into each other. Pick a food to go between cups and grams, because a cup of flour weighs less than a cup of honey. It also shows half, a third, double and triple.

| Calculator | What it does |
|---|---|
| **Oven temperature** | Fahrenheit, Celsius, gas mark, convection and air fryer |
| **Make more or less of a recipe** | Paste the ingredients and change the servings |
| **Use a different pan** | How much to make when your pan doesn't match |
| **When to start the roast** | When it goes in, so it's ready when you want to eat |
| **Turkey planner** | What size, how long to thaw, when to put it in |
| **Thawing time** | In the fridge or in cold water |
| **Rice, grains and beans** | Water, time and how much you get |
| **Feeding a crowd** | How much to buy for any number of people |
| **Fresh and dried herbs**, **Kinds of salt**, **Kinds of yeast**, **Egg sizes** | One kind into another |
| **High altitude** | Baking changes and the boiling point where you live |
| **Which is the better buy** | Two packages, by the ounce or each |
| **Coffee, tea and brine** | How much for how much water |

### Ways to cook

- **Change how it's cooked** takes a recipe's time and heat and gives you the time for another way, like oven to slow cooker, or oven to air fryer.
- **Every way to cook a food** has more than 80 foods, sorted into meat, vegetables, beans, rice and the rest, with the heat and time for the oven, air fryer, grill, pressure cooker, microwave and more.
- **Beans, peas, lentils and rice** have step-by-step directions for every way: how to sort, rinse and soak them, then the stovetop, Instant Pot (soaked or not), slow cooker, oven, rice cooker, microwave and pasta-style. There are 19 kinds of beans, peas and lentils and 13 kinds of rice. Tap a way in the table at the top to jump to its steps.
- **When you don't have the tool** says what to use in place of a rolling pin, a Dutch oven, a steamer, parchment paper and about 50 more.

### Look it up

More than forty lists: safe cooking temperatures, soaking beans, rice of every kind, how long food keeps, what to do when the power goes out, how to fix a dish that went wrong, candy stages, how much is in a can, cooking words, basic recipes, what freezes well, and more.

### Where the numbers come from

Anything with a source says so under it, like the USDA, a state university extension or King Arthur Baking. Anything without one is ordinary kitchen practice. Ovens, pans and cuts of meat differ, so use a thermometer for meat and go by that, not the clock.

This page isn't for canning. For that, follow a tested recipe from the USDA or your state's extension office.

## Settings

<p align="center"><img src="pictures/settings.webp" alt="The Settings page"></p>

- **Places you keep food:** add, rename, reorder and delete them. The kind matters, because food in a **Freezer** counts as frozen. Untick **Use for recipes** for a place you're saving, like camping or emergency food. Deleting a place doesn't delete its food. It moves to **No place yet**.
- **What you always have:** your basics.
- **Share with the rest of the house:** connect to a server, or stop using it.
- **Backup and bringing things in:** on computers only. See [Backups](#backups).
- **Look:** light or dark. Each device remembers its own.
- **About:** your version, **Check for updates** and this guide.

## Where the prices come from

1. **Your own prices** come first: what you typed on a food, or when you put groceries away.
2. **Prices written in your saved recipes** come next. Some recipe sites list one next to each ingredient, and PantryCraft learns from those.
3. With neither, the ingredient has no price, and the recipe's cost says **at least**.

**Got it for free?** Type **0**. It says **Free** and counts as $0, not as missing a price. If you already have some you paid for, adding more for $0 leaves the usual price alone.

These are estimates. PantryCraft doesn't read store websites. They get better each time you put groceries away with real prices. What's left to buy counts whole packages, so it can be more than the meals use.

## Updates

PantryCraft looks for a new version when it opens, and every few hours after that.

**Windows and Linux app**

1. An **Update** button shows up at the top. Click it.
2. When it's done, click **Restart to update**.

**The server** has its own **Update** button, at the top of its window and under Updates. Click it, then **Restart to update**. Update the server and the apps separately, in any order. If it doesn't seem to have updated, click **Stop the server** and open it again, because closing the window isn't enough.

If the server is somewhere hard to get to, tick **Update this server by itself** under Updates. It looks every hour, installs what's new and starts again in a few seconds.

**Android**

1. Tap **Update** at the top, then **Install the update**.
2. The first time, allow PantryCraft to install apps. Then tap **Update**. Nothing you've saved is lost.

**iPhone and browsers** get the new version from the server. Reload the page.

To look right away: **Settings → Check for updates**. After a new version comes out, GitHub can take a few minutes to show it.

## Backups

**Save one:** on a computer, **Settings → Save a backup**. On the server, **Save a backup** in its window. You get one `.pantrycraft` file with your food, recipes, plans and photos. Keep it on a USB stick or another drive.

**Bring it back:** on a computer, **Settings → Bring in a file**, then choose the backup. Foods and recipes in the file replace the ones here that match, and anything else you have stays. If that computer uses a server, the rest of the house gets it too.

**Bring in a file** also reads recipes exported from Paprika (`.paprikarecipes`) and backups from the older PantryCraft (`.json`).

**Automatic copies:** each computer also keeps a copy of your lists, without the photos, from each of the last seven days it was open. They're for emergencies, on a computer that **doesn't** use a server:

1. Close PantryCraft.
2. Open its folder. On Windows, press **Windows+R**, type `%APPDATA%\Pantry Craft` and press Enter. On Linux it's `~/.config/Pantry Craft`. The folder still has a space in its name, so older kitchens keep working.
3. Delete `kitchen.db-wal` and `kitchen.db-shm` if they're there. Rename `kitchen.db` to `kitchen-old.db`.
4. Open the `copies` folder, copy the day you want back into the first folder, and rename the copy `kitchen.db`.
5. Open PantryCraft.

If you use a server, bring in a backup file instead.

**On a phone** there's no backup button. Connect it to the server, and the server has everything.

## Move to a new computer or phone

- **With a server:** install the app on the new one and connect it. Everything comes over.
- **Without a server:** save a backup on the old computer, copy the file over, and choose **Open a file** on the new one.
- **A new Android phone:** install the app and connect it to the server. If you've never used a server, set one up and connect the old phone first.
- **If you lose a phone:** in the server window, click **Remove** next to it, then **Make a new code**.

## Uninstall

- **Windows:** **Settings → Apps → Installed apps → PantryCraft → Uninstall**. Your kitchen stays on the computer, in case you install it again. To erase it too, delete `%APPDATA%\Pantry Craft`, and `%APPDATA%\Pantry Craft Server` for the server.
- **Linux:** `sudo apt remove pantrycraft`, and `pantrycraft-server` for the server, or delete the AppImage. Your kitchen stays in `~/.config/Pantry Craft`.
- **Android:** press and hold the icon and choose **Uninstall**. This **does** erase the kitchen on that phone. The server and your other devices keep theirs.
- **iPhone:** press and hold the icon and delete it.

## Privacy

There's no account and no cloud. Your kitchen is on your own devices, and moves only between them, on your home network.

PantryCraft goes online for four things:

- **Recipes from web pages:** it opens the address you paste.
- **Canning:** it reads the recipes and photos from Ball's website, plus one from Live Eat Learn.
- **New barcodes:** it looks the number up at [Open Food Facts](https://world.openfoodfacts.org).
- **Updates:** it asks GitHub whether there's a new version.

Between your devices it's plain, unencrypted traffic, like most things inside a home network. Don't open the server's ports on your router or use it on public Wi-Fi.

## Shortcuts

| Keys | What they do |
| --- | --- |
| **Ctrl+F** | Find on the Pantry and Recipes pages |
| **Ctrl and + or −** | Make everything bigger or smaller. **Ctrl+0** puts it back |
| **Alt+←** | Back. The back button on a mouse works too |
| **Esc** | Close what's open |
| **→, ← or Space** | Next step and the one before, while cooking |
| **Ctrl+Enter** | Save your note on a recipe |
| **Enter** | Go to the next food while typing prices under **No price** |

Most messages at the bottom of the screen have an **Undo** button for a few seconds. Tap or click the message to close it sooner.

## If something goes wrong

<details><summary>Windows won't let me install it</summary>

- **Windows protected your PC:** click **More info**, then **Run anyway**.
- **There's no Run anyway, and it mentions Smart App Control:** that setting blocks every app without a paid certificate, and it can't make an exception for one app. You can turn it off in **Windows Security → App & browser control → Smart App Control settings**, but that lowers the protection for everything on the PC. If it warns you that you'd have to reset Windows to turn it back on, install the Windows updates first, because newer ones let you turn it back on. You can also leave it on and use PantryCraft in the browser of that PC, with the server on another computer.
- **Antivirus removed it:** open your antivirus, find it under quarantine or history, and allow it.
- **It says it's in use:** close PantryCraft. For the server, right-click its icon by the clock and choose **Stop the server**. Then run the setup again.

</details>

<details><summary>The AppImage does nothing on Linux</summary>

- Check that it's allowed to run as a program. See [Linux](#linux).
- It may need an extra piece called FUSE 2: `sudo dnf install fuse-libs` on Fedora, `sudo pacman -S fuse2` on Arch.
- To run it without that: `./PantryCraft.AppImage --appimage-extract-and-run`
- On Ubuntu, Mint, Pop!_OS and Debian, use the .deb instead.

</details>

<details><summary>Android says "App not installed"</summary>

- Check that it's Android 8 or later: **Settings → About phone**.
- On Samsung, turn off Auto Blocker. See [Samsung: Auto Blocker](#samsung-auto-blocker).
- The download may be broken. Delete it and download it again.
- Free up some space on the phone.
- If it says it **conflicts with another package**, uninstall the PantryCraft that's there and install again. That erases the kitchen on the phone, so make sure the server has everything first.

</details>

<details><summary>There are two PantryCraft icons on my phone</summary>

One is an older app. Open both. The right one shows **Connect to my server** or your kitchen, and has its version under **Settings → About**. Uninstall the other one.

</details>

<details><summary>My device can't find the server</summary>

Go through these in order:

1. **Is the server on?** Its window should say **Running**. Check that the computer isn't asleep.
2. **Same network?** The phone has to be on your home Wi-Fi, not mobile data and not a **guest** network. Guest networks can't see your computers.
3. **Is a VPN on?** Turn it off and try again, on both devices. If that fixes it, look in the VPN's settings for something like **Allow LAN connections**. In Proton VPN on Android it's **Settings → Connection → Advanced settings → LAN connections**. If **Block connections without VPN** is on in Android's VPN settings, turn that off too.
4. **Is the firewall in the way?** In the server window on Windows, click **Let Windows allow it** and say yes. On Linux, click **Copy the command**, paste it in a terminal and press Enter. That command is for `ufw`. On Fedora and others that use `firewalld`: `sudo firewall-cmd --permanent --add-port=8480/tcp --add-port=8481/udp && sudo firewall-cmd --reload`
5. **Another security program?** Norton, McAfee and others have their own firewall. Allow PantryCraft Server in it.
6. **Type the address.** Under **Or type its address**, type the numbers from the server window, like `192.168.1.20`.
7. **Test it.** On the device, open the address in a browser, like `http://192.168.1.20:8480`. If the PantryCraft page opens, the network is fine, so connect by typing the address. If it doesn't, something in steps 1 to 5 is blocking it.
8. **Look at the router.** If every device fails, look for **AP isolation** or **client isolation** in the router's Wi-Fi settings and turn it off.

</details>

<details><summary>The code doesn't work</summary>

- Use the numbers showing in the server window right now. They change if someone clicked **Make a new code**.
- After 10 wrong tries, the server takes no codes for ten minutes.
- If you have two servers, check that you picked the right one.

</details>

<details><summary>It says "Server is off", or the server isn't in reach</summary>

Your device still works, and sends its changes later. If you're at home, go through **My device can't find the server** above. The apps find the server again by themselves, even if its address changed. On an iPhone or in a browser, scan the square code again if the address changed. To stop it changing, reserve the server's address in your router.

</details>

<details><summary>It says the server no longer knows this device</summary>

Someone clicked **Remove** next to it. Click **Connect again** and type the code. Nothing is lost.

</details>

<details><summary>A change didn't show up on my other device</summary>

- Both need to be on your home network with PantryCraft open.
- In **Settings**, check that it says **Everything is up to date**. If it's still getting photos, give it a few minutes.
- Check that both are connected to the **same** server.

</details>

<details><summary>Photos are missing on my phone</summary>

They copy over while the app is open and you're at home. With a lot of recipes that takes a few minutes. **Settings** shows how many are left.

</details>

<details><summary>The app opens to an empty screen</summary>

- **Android:** update **Android System WebView** and **Chrome** in the Play Store, then open PantryCraft again.
- **Computer:** close it and open it again. If it happened right after an update, PantryCraft goes back to the version before by itself.
- **Browser:** reload the page.

</details>

<details><summary>A recipe says something is missing, but I have it</summary>

- Click that ingredient, find the food in your pantry, and click **Use this**.
- Is it in a place that isn't used for recipes? Open **Settings**, or click **Count it** on that place's page.
- **Not enough** can mean the package has no size. Open the food and fill in **Size of one package**.
- For things you always have, add them to your basics.

</details>

<details><summary>A recipe uses the wrong food</summary>

Click the ingredient and choose **Don't use** next to the food. If a food is taken for the wrong thing everywhere, open it and click **That's wrong**.

</details>

<details><summary>A price looks wrong</summary>

Click the ingredient to see where the price came from. If it's from a food, open that food and check both the price and the **size of one package**, because a wrong size gives a wrong price. If it's worked out from your recipes, type what you paid and the size on the package, then click **Save price**. PantryCraft does the math.

</details>

<details><summary>A web page wouldn't give its recipe</summary>

Some sites block it. On the site, select the recipe's text and copy it. Then go to **Add recipe** and paste it under **From copied text**.

</details>

<details><summary>The barcode photo can't be read</summary>

Hold the phone closer, keep the lines sharp and flat, and avoid glare. You can also type the numbers under the lines.

</details>

<details><summary>There's no Update button</summary>

- Click **Check for updates** in Settings. If it says you have the newest version, you do.
- It needs the internet. If GitHub doesn't answer, try again in a few minutes.
- If the button opens a web page instead, that version needs a fresh install. Download the setup file and run it. Your kitchen stays.

</details>

<details><summary>I deleted something by accident</summary>

Click **Undo** in the message at the bottom right after. Later on, use a [backup](#backups).

</details>

<details><summary>The text is too small or too big</summary>

On a computer, hold **Ctrl** and press **+** or **−**. In a browser it works the same way. On a phone, change the text size in the phone's settings.

</details>

<details><summary>Something else</summary>

Check **Settings → About** for a newer version, in case it's already fixed. If not, you're the chef now: this app comes with no support and no follow-ups.

</details>
