// What Pantry Craft knows about food. One line each:
//   name | other names | aisle | grams in a cup | grams for one | grams in a usual package | parent, with ~ or ^
// "~parent": the kinds stand in for each other (any onion will do). "^parent": close, offered as a swap. "<parent": counts when a recipe only asks for the parent.
const TEXT = `
# Produce
onion | med onion, sweet onion, vidalia onion | P | 160 | 150 | 150 |
yellow onion | brown onion, spanish onion | P | 160 | 150 | 150 | ~onion
white onion | | P | 160 | 150 | 150 | ~onion
red onion | purple onion | P | 160 | 150 | 150 | ~onion
pearl onion | | P | 160 | 15 | 280 |
green onion | scallion, spring onion | P | 60 | 15 | 100 |
shallot | | P | 160 | 40 | 120 |
leek | | P | 90 | 200 | 400 |
garlic | garlic clove, clove garlic, garlic bulb, head garlic, bulb garlic, peeled garlic, minced garlic | P | 136 | 5 | 50 |
ginger | ginger root, gingerroot, fresh ginger, inch ginger | P | 96 | 15 | 100 |
carrot | baby carrot, matchstick carrot, shredded carrot, sliced carrot | P | 120 | 61 | 454 |
celery | celery stalk, celery rib, rib celery, stalk celery, celery stick | P | 101 | 40 | 450 |
bell pepper | sweet pepper, mini sweet pepper, capsicum | P | 149 | 150 | 150 |
green bell pepper | green pepper | P | 149 | 150 | 150 | ~bell pepper
red bell pepper | red pepper, sweet red pepper | P | 149 | 150 | 150 | ~bell pepper
yellow bell pepper | orange bell pepper, yellow pepper, orange pepper | P | 149 | 150 | 150 | ~bell pepper
jalapeno | jalapeno pepper | P | 90 | 14 | 60 |
poblano | poblano pepper | P | 149 | 65 | 130 |
serrano pepper | serrano, serrano chile | P | 105 | 6 | 50 |
tomato | roma tomato, plum tomato, vine tomato, beefsteak tomato, slicing tomato, fresh tomato | P | 180 | 100 | 300 |
cherry tomato | grape tomato | P | 149 | 15 | 280 | ^tomato
potato | gold potato, white potato | P | 150 | 200 | 2268 |
russet potato | baking potato, idaho potato | P | 150 | 210 | 2268 | ~potato
red potato | red skin potato | P | 150 | 150 | 2268 | ~potato
yukon gold potato | yukon potato, yellow potato | P | 150 | 170 | 2268 | ~potato
baby potato | new potato, small potato, fingerling potato, whole new potato | P | 150 | 45 | 680 | ~potato
sweet potato | yam | P | 133 | 200 | 900 |
broccoli | broccoli floret, broccoli crown, crown broccoli, head broccoli, crowns broccoli | P | 91 | 350 | 350 |
cauliflower | cauliflower floret, head cauliflower | P | 107 | 600 | 600 |
cauliflower rice | riced cauliflower | P | 107 | | 340 |
spinach | baby spinach, leaf spinach, spinach leaf, cut leaf spinach, chopped spinach | P | 30 | | 280 |
kale | kale leaf, swiss chard, chard, rainbow chard, mustard green, turnip green, baby kale, curly kale | P | 25 | 200 | 280 |
collard greens | collard, collard green | P | 36 | | 450 |
mixed greens | spring mix, salad greens, leafy greens, mixed lettuce, salad mix | P | 30 | | 140 |
lettuce | iceberg lettuce, romaine, romaine lettuce, butter lettuce, lettuce leaf, leaf lettuce, iceberg lettuce leaf | P | 47 | 500 | 500 |
arugula | baby arugula | P | 20 | | 140 |
cabbage | green cabbage, head cabbage, shredded cabbage | P | 89 | 900 | 900 |
red cabbage | purple cabbage | P | 89 | 900 | 900 | ^cabbage
napa cabbage | chinese cabbage | P | 76 | 900 | 900 | ^cabbage
bok choy | baby bok choy | P | 70 | 150 | 450 |
coleslaw mix | coleslaw, slaw mix, broccoli slaw | P | 85 | | 400 |
brussels sprout | brussel sprout | P | 88 | 19 | 450 |
zucchini | courgette | P | 124 | 200 | 400 |
yellow squash | summer squash, crookneck squash | P | 113 | 200 | 400 |
butternut squash | | P | 140 | 1000 | 1000 |
acorn squash | | P | 140 | 600 | 600 |
spaghetti squash | | P | 101 | 1200 | 1200 |
cucumber | english cucumber, persian cucumber | P | 119 | 300 | 300 |
eggplant | aubergine | P | 82 | 450 | 450 |
mushroom | button mushroom, white mushroom, baby bella mushroom, cremini mushroom, cremini, portobello mushroom, baby bella, portobello, shiitake mushroom, shiitake | P | 70 | 18 | 227 |
asparagus | asparagus spear | P | 134 | 16 | 450 |
green bean | string bean, snap bean, cut green bean, french cut green bean, haricot vert | P | 125 | 5 | 400 |
corn | corn kernel, sweet corn, kernel corn, whole kernel corn, ear corn, corn cob, corn on cob, super sweet corn, ears corn, golden corn | P | 154 | 100 | 400 |
cream style corn | creamed corn, cream style sweet corn | C | 250 | | 418 |
pea | green pea, sweet pea, english pea, petite pea | P | 145 | | 340 |
snow pea | sugar snap pea, snap pea | P | 63 | | 227 |
pea and carrot | pea & carrot | F | 140 | | 340 |
mixed vegetable | frozen vegetable, vegetable medley, vegetable, california blend, mixed veggie, veggie | F | 140 | | 340 |
stir fry vegetable | stir fry vegetable mix, pepper stir fry, asian vegetable | F | 120 | | 400 | ^mixed vegetable
pepper and onion | pepper & onion blend, pepper onion blend, peppers and onions, pepper & onion | F | 120 | | 400 |
beet | | P | 136 | 82 | 450 |
radish | | P | 116 | 5 | 227 |
turnip | | P | 130 | 122 | 450 |
parsnip | | P | 133 | 100 | 450 |
okra | | P | 100 | 12 | 340 |
fennel bulb | bulb fennel, fennel | P | 87 | 234 | 234 |
bean sprout | sprout, mung bean sprout | P | 104 | | 227 |
edamame | shelled edamame | F | 155 | | 340 |
avocado | hass avocado | P | 150 | 150 | 150 |
lemon | juice of lemon, lemon wedge, zest of lemon, lemon slice | P | | 85 | 85 |
lime | juice of lime, juice from lime, zest from lime, lime wedge | P | | 65 | 65 |
lemon zest | | P | 96 | | 85 | <lemon
lime zest | | P | 96 | | 65 | <lime
lemon juice | fresh lemon juice, bottled lemon juice | S | 244 | 45 | 444 |
lime juice | fresh lime juice, key lime juice | S | 246 | 30 | 444 | ^lemon juice
orange | navel orange, clementine, mandarin orange, mandarin | P | 180 | 140 | 900 |
orange zest | | P | 96 | | 140 | <orange
apple | granny smith apple, honeycrisp apple, gala apple, fuji apple, honey crisp apple, green apple, red apple, apple slice | P | 120 | 180 | 1360 |
banana | ripe banana | P | 150 | 118 | 600 |
strawberry | | P | 150 | 12 | 454 |
blueberry | | P | 148 | | 312 |
raspberry | | P | 123 | | 170 |
blackberry | | P | 144 | | 170 |
mixed berry | berry, berries | P | 145 | | 340 |
cranberry | fresh cranberry | P | 100 | | 340 |
grape | red grape, green grape | P | 151 | 5 | 900 |
peach | peach slice, sliced peach, nectarine | P | 154 | 150 | 600 |
plum | | P | 165 | 66 | 450 |
pear | | P | 140 | 178 | 600 |
cherry | sweet cherry, tart cherry | P | 138 | 8 | 450 |
pineapple | pineapple tidbit, pineapple chunk, pineapple slice, crushed pineapple, pineapple ring | P | 165 | 900 | 567 |
mango | mango chunk | P | 165 | 200 | 400 |
watermelon | | P | 152 | 4500 | 4500 |
rhubarb | rhubarb slice | P | 122 | 51 | 450 |
date | medjool date, pitted date | K | 147 | 24 | 227 |
pomegranate | pomegranate seed, pomegranate aril | P | 174 | 280 | 280 |
tofu | extra firm tofu, firm tofu, silken tofu | P | 252 | 400 | 400 |
# Fresh or dried herbs
parsley | italian parsley, flat leaf parsley, parsley leaf, parsley flake, flat leaf italian parsley | H | 60 | | 60 |
cilantro | cilantro leaf, fresh cilantro, coriander leaf | H | 16 | | 60 |
basil | basil leaf, fresh basil, sweet basil | H | 24 | 0.5 | 28 |
oregano | oregano leaf, mexican oregano | H | 48 | | 28 |
thyme | thyme leaf, ground thyme | H | 43 | 1 | 28 |
rosemary | rosemary leaf | H | 53 | 2 | 28 |
sage | sage leaf, rubbed sage, ground sage | H | 32 | 0.5 | 28 |
dill | dill weed, fresh dill, dillweed | H | 50 | | 28 |
chive | | H | 48 | 1 | 28 |
mint | mint leaf, fresh mint | H | 45 | | 28 |
tarragon | | H | 29 | | 28 |
marjoram | | H | 27 | | 28 |
bay leaf | bay leaves, bay | H | | 0.2 | 10 |
# Spices
salt | table salt, sea salt, kosher salt, iodized salt, coarse salt, fine salt, pinch salt, himalayan salt, fine sea salt, coarse sea salt, flaky salt, flaky sea salt | H | 288 | | 737 |
black pepper | pepper, peppercorn, black peppercorn, cracked pepper, cracked black pepper, ground pepper, freshly ground pepper, ground black pepper, ground white pepper, white pepper | H | 110 | | 85 |
garlic powder | granulated garlic | H | 155 | | 85 |
onion powder | granulated onion | H | 110 | | 85 |
dried onion | dried minced onion, onion flake, dehydrated onion, dehydrated chopped onion, dried chopped onion, minced onion | H | 80 | | 85 |
garlic salt | | H | 250 | | 100 |
onion salt | | H | 250 | | 100 |
celery salt | celery seed | H | 200 | | 100 |
seasoned salt | seasoning salt, lawry seasoned salt | H | 240 | | 225 |
paprika | sweet paprika, hungarian paprika | H | 109 | | 60 |
smoked paprika | | H | 109 | | 60 | ~paprika
chili powder | mild chili powder, chile powder | H | 128 | | 70 |
ancho chili powder | ancho powder | H | 128 | | 70 | ^chili powder
chipotle powder | chipotle chili powder, ground chipotle | H | 128 | | 70 | ^chili powder
cayenne pepper | cayenne, ground red pepper, ground cayenne | H | 85 | | 50 |
crushed red pepper | red pepper flake, crushed red pepper flake, chili flake, red chili flake, hot pepper flake, crushed chili flake | H | 85 | | 45 |
cumin | ground cumin, cumin seed, cumin powder | H | 96 | | 60 |
coriander | ground coriander, coriander seed | H | 80 | | 50 |
turmeric | ground turmeric, turmeric powder | H | 150 | | 60 |
curry powder | madras curry powder, yellow curry powder | H | 100 | | 60 |
garam masala | | H | 100 | | 50 |
cinnamon | ground cinnamon, cinnamon stick | H | 125 | 3 | 67 |
cinnamon sugar | sugar and cinnamon blend, cinnamon sugar blend | H | 190 | | 100 |
nutmeg | ground nutmeg | H | 112 | | 45 |
clove | ground clove, whole clove | H | 105 | | 40 |
allspice | ground allspice | H | 96 | | 45 |
ground ginger | ginger powder, powdered ginger, dried ginger | H | 83 | | 45 |
cardamom | ground cardamom, cardamom pod | H | 93 | | 40 |
fennel seed | | H | 93 | | 40 |
caraway seed | | H | 107 | | 40 |
mustard powder | dry mustard, ground mustard, mustard seed | H | 100 | | 50 |
pumpkin pie spice | pumpkin spice | H | 90 | | 50 |
apple pie spice | | H | 90 | | 50 | ^pumpkin pie spice
italian seasoning | italian herb, italian seasoning blend, italian herb seasoning, herbs de provence, herbes de provence | H | 48 | | 30 |
taco seasoning | taco seasoning mix, taco seasoning packet, recipe taco seasoning | H | 130 | 28 | 28 |
fajita seasoning | fajita seasoning mix | H | 130 | 28 | 28 | ^taco seasoning
cajun seasoning | creole seasoning, tony chachere creole seasoning, cajun spice, blackening seasoning | H | 130 | | 80 |
old bay seasoning | old bay, seafood seasoning | H | 130 | | 75 |
poultry seasoning | | H | 60 | | 40 |
steak seasoning | montreal steak seasoning, grill seasoning | H | 160 | | 96 |
lemon pepper | lemon pepper seasoning | H | 130 | | 80 |
everything bagel seasoning | everything seasoning | H | 140 | | 64 |
jerk seasoning | | H | 110 | | 60 |
adobo seasoning | adobo | H | 200 | | 225 |
sazon | sazon seasoning | H | 150 | 5 | 40 |
garlic herb seasoning | garlic and herb seasoning, onion and herb blend, herb seasoning | H | 80 | | 70 |
chili seasoning | chili seasoning mix, chili seasoning packet, chili mix | H | 130 | 35 | 35 |
beef stew seasoning | beef stew seasoning mix | H | 130 | 42 | 42 |
ranch seasoning | dry ranch seasoning, ranch dressing mix, ranch seasoning packet, ranch seasoning mix, dry ranch dressing mix, ranch packet | H | 120 | 28 | 28 |
onion soup mix | beefy onion soup mix, beefy onion recipe soup & dip mix, lipton onion soup mix, beefy onion recipe soup and dip mix | C | 130 | 39 | 62 |
five spice | chinese five spice, five spice powder | H | 100 | | 45 |
sesame seed | toasted sesame seed, black sesame seed | H | 144 | | 60 |
poppy seed | | H | 141 | | 60 |
# Baking
all purpose flour | flour, ap flour, white flour, plain flour, unbleached flour, enriched flour | B | 125 | | 2268 |
bread flour | | B | 127 | | 2268 | ^all purpose flour
wheat flour | whole wheat flour, white whole wheat flour, whole wheat pastry flour | B | 120 | | 2268 | ^all purpose flour
cake flour | | B | 114 | | 900 | ^all purpose flour
self rising flour | | B | 125 | | 2268 | ^all purpose flour
almond flour | almond meal, blanched almond flour, superfine almond flour | B | 96 | | 454 |
coconut flour | | B | 112 | | 454 |
oat flour | | B | 92 | | 454 |
rice flour | | B | 158 | | 454 |
cornmeal | yellow cornmeal, corn meal, yellow corn meal, white cornmeal, enriched yellow corn meal | B | 157 | | 2268 |
corn starch | cornstarch, corn flour | B | 128 | | 454 |
arrowroot | arrowroot powder, arrowroot starch | B | 128 | | 200 | ^corn starch
xanthan gum | | B | 130 | | 227 |
tapioca | tapioca starch, tapioca flour | B | 120 | | 454 |
sugar | granulated sugar, white sugar, cane sugar, granulated white sugar, pure sugar, superfine sugar, pure cane sugar | B | 200 | | 1814 |
brown sugar | light brown sugar, dark brown sugar, packed brown sugar, packed light brown sugar, packed dark brown sugar, golden brown sugar | B | 213 | | 907 | ^sugar
powdered sugar | confectioner sugar, icing sugar, confectioners sugar | B | 120 | | 907 |
turbinado sugar | raw sugar, demerara sugar, coarse sugar | B | 200 | | 680 | ^sugar
sweetener | swerve, monkfruit, monk fruit sweetener, erythritol, stevia, golden monkfruit, swerve sweetener, granulated swerve, monkfruit sweetener, brown sugar swerve, brown sugar swerve sweetener, granular sweetener, keto sweetener, brown sugar monkfruit, confectioners sweetener, confectioners swerve, powdered swerve, golden monkfruit sweetener, confectioners swerve sweetener, powdered monkfruit, powdered erythritol, allulose, granulated erythritol, sugar substitute, splenda, liquid stevia, liquid monk fruit sweetener | B | 200 | | 340 |
baking powder | | B | 192 | | 227 |
baking soda | pinch baking soda | B | 220 | | 454 |
yeast | instant yeast, active dry yeast, dry yeast, rapid rise yeast, bread machine yeast, active dry | B | 136 | 7 | 21 |
vanilla extract | vanilla, pure vanilla extract, drop vanilla, vanilla essence, vanilla flavoring | B | 208 | | 59 |
almond extract | | B | 208 | | 59 |
extract | coconut extract, rum extract, maple extract, peppermint extract, lemon extract | B | 208 | | 59 |
cocoa powder | unsweetened cocoa powder, cocoa, unsweetened cocoa, dutch process cocoa powder, dark cocoa powder, cacao powder | B | 85 | | 227 |
chocolate chip | semi sweet chocolate chip, milk chocolate chip, mini chocolate chip, dark chocolate chip, semisweet chocolate chip, chocolate chunk, sugar free chocolate chip | B | 170 | | 340 |
white chocolate chip | white chocolate, melting chocolate, candy melt | B | 170 | | 312 | ^chocolate chip
baking chocolate | semi sweet chocolate, dark chocolate, bittersweet chocolate, semisweet chocolate, unsweetened chocolate, milk chocolate, chocolate, chocolate bar | B | 170 | | 113 | ^chocolate chip
sprinkle | rainbow sprinkle | B | 192 | | 90 |
marshmallow | mini marshmallow | B | 50 | 7 | 283 |
marshmallow fluff | marshmallow creme | B | 100 | | 198 |
gelatin | unflavored gelatin, gelatin powder | B | 150 | 7 | 28 |
jello | flavored gelatin, gelatin dessert, jello mix, gelatin mix, sugar free gelatin dessert | B | | 85 | 85 |
pudding mix | instant pudding, instant pudding mix, vanilla pudding mix, instant pudding & pie filling, pudding & pie filling, pudding pie filling mix, vanilla instant pudding, chocolate pudding mix, pudding, instant vanilla pudding mix, chocolate fudge pudding | B | | 96 | 96 |
cake mix | yellow cake mix, white cake mix, chocolate cake mix, devils food cake mix, super moist cake mix, golden yellow cake mix, box cake mix | B | | 432 | 432 |
pound cake mix | | B | | 454 | 454 | ^cake mix
brownie mix | | B | | 510 | 510 |
muffin mix | blueberry muffin mix | B | | 200 | 200 |
corn muffin mix | cornbread mix, jiffy mix, jiffy corn muffin mix, corn bread mix | B | | 240 | 240 |
pancake mix | pancake & waffle mix, complete pancake & waffle mix buttermilk, pancake & waffle mix buttermilk, complete pancake mix, pancake and waffle mix, buttermilk pancake mix, bisquick, baking mix | B | 130 | | 907 |
biscuit mix | buttermilk biscuit mix | B | 130 | | 907 | ^pancake mix
pie crust | pie shell, pie dough, refrigerated pie crust, pie crust mix, pastry crust, unbaked pie crust | F | | 215 | 430 |
graham cracker crust | | B | | 170 | 170 |
puff pastry | puff pastry sheet, sheet puff pastry, puff unbaked pastry | F | | 245 | 490 |
pie filling | cherry pie filling, apple pie filling | C | 260 | | 595 |
frosting | vanilla frosting, chocolate frosting | B | 280 | | 454 |
coconut | shredded coconut, coconut flake, sweetened coconut, unsweetened coconut, unsweetened shredded coconut, sweetened shredded coconut, unsweetened coconut flake, desiccated coconut | B | 85 | | 198 |
corn syrup | light corn syrup, dark corn syrup | B | 328 | | 473 |
molasses | blackstrap molasses | B | 337 | | 355 |
cream of tartar | | B | 144 | | 45 |
food coloring | gel food coloring | B | | | 10 |
protein powder | vanilla protein powder, whey protein, whey protein powder, collagen powder, collagen | K | 100 | | 900 |
nutritional yeast | | B | 60 | | 140 |
powdered milk | dry milk, nonfat dry milk, dry milk powder, milk powder, instant dry milk, instant nonfat dry milk, nonfat instant dry milk, nonfat dry milk powder, powdered nonfat milk, country fresh instant nonfat dry milk | B | 68 | | 725 |
buttermilk powder | | B | 120 | | 340 |
butter powder | powdered butter, real butter powder | B | 96 | | 454 |
egg powder | dried egg powder, whole egg powder, dried whole egg powder, powdered egg, scrambled egg mix, dried whole egg | B | 85 | | 935 |
cream powder | heavy cream powder, powdered heavy cream | B | 110 | | 454 |
cheese powder | cheese blend powder, cheddar cheese powder, cheddar powder | B | 113 | | 454 |
tomato powder | | B | 120 | | 454 |
# Nuts, seeds, dried fruit
walnut | walnut piece, chopped walnut, walnut half | K | 117 | 4 | 227 |
pecan | pecan half, chopped pecan, pecan piece | K | 109 | 3 | 227 |
almond | sliced almond, slivered almond, whole almond, raw almond | K | 95 | 1.2 | 227 |
peanut | roasted peanut, unsalted peanut, roasted unsalted peanut | K | 146 | 1 | 454 |
cashew | raw cashew | K | 137 | 1.6 | 227 |
macadamia nut | macadamia | K | 134 | 2.5 | 113 |
brazil nut | raw brazil nut, whole raw brazil nut unsalted, whole raw brazil nut | K | 133 | 5 | 340 |
pine nut | | K | 135 | | 57 |
pistachio | | K | 123 | | 227 |
nut | mixed nut, chopped nut | K | 120 | | 227 |
sunflower seed | sunflower kernel | K | 140 | | 227 |
pumpkin seed | pepita | K | 129 | | 227 |
chia seed | | K | 163 | | 340 |
flaxseed | flax meal, flaxseed meal, ground flaxseed, flax seed, golden flaxseed, ground flax, golden flaxseed meal | K | 110 | | 454 |
hemp seed | hemp heart, hulled hemp seed | K | 160 | | 227 |
raisin | golden raisin, sultana | K | 145 | | 340 |
dried cranberry | craisin | K | 120 | | 170 |
dried apricot | | K | 130 | 8 | 170 |
dried apple | dehydrated apple slice, dried apple slice, dehydrated apple | K | 86 | | 340 |
banana chip | dried banana | K | 72 | | 227 |
dried cherry | dried blueberry, dried fruit | K | 140 | | 142 |
peanut butter | creamy peanut butter, natural peanut butter, natural style peanut butter, chunky peanut butter, smooth peanut butter, crunchy peanut butter | S | 258 | | 454 |
almond butter | cashew butter, nut butter | S | 256 | | 340 | ^peanut butter
tahini | sesame paste | S | 240 | | 454 |
# Dairy
milk | whole milk, 2% milk, skim milk, 1% milk, low fat milk, vitamin d milk | D | 244 | | 3785 |
almond milk | unsweetened almond milk, unsweetened vanilla almond milk, oat milk, soy milk, non dairy milk, plant milk, unsweetened almondmilk, almondmilk | D | 240 | | 1893 | ^milk
buttermilk | | D | 245 | | 946 |
evaporated milk | | C | 252 | | 354 |
sweetened condensed milk | condensed milk | C | 306 | | 397 |
coconut milk | full fat coconut milk, light coconut milk, canned coconut milk, unsweetened coconut milk | C | 226 | | 400 |
coconut cream | cream of coconut | C | 240 | | 400 |
half and half | half & half, half n half | D | 242 | | 473 |
heavy cream | heavy whipping cream, whipping cream, cream, double cream | D | 238 | | 473 |
whipped cream | whipped topping, cool whip, vanilla whipped cream, whipped cream topping | D | 60 | | 227 |
sour cream | creme fraiche, light sour cream | D | 230 | | 454 |
yogurt | plain yogurt, vanilla yogurt, full fat yogurt, plain full fat yogurt | D | 245 | | 907 |
greek yogurt | plain greek yogurt, full fat greek yogurt, vanilla greek yogurt, nonfat greek yogurt | D | 245 | | 907 | ~yogurt
butter | salted butter, unsalted butter, stick butter, butter stick, sweet cream butter, cold butter, sticks butter | D | 227 | 113 | 454 |
garlic butter | garlic & herb butter, garlic and herb butter, herb butter | D | 227 | 100 | 100 |
margarine | vegan butter, buttery spread | D | 227 | 113 | 454 | ^butter
ghee | clarified butter | S | 205 | | 227 | ^butter
shortening | crisco, vegetable shortening | S | 191 | | 1360 |
lard | beef tallow, tallow, bacon fat, bacon grease, bacon dripping | S | 205 | | 454 | ^shortening
egg | egg beaten, beaten egg, raw egg, fried egg, beaten raw egg, hard boiled egg, boiled egg, eggs beaten, poached egg | D | 243 | 50 | 600 |
egg white | liquid egg white, beaten egg white | D | 243 | 33 | 600 | <egg
egg yolk | beaten egg yolk, yolk | D | 243 | 18 | 600 | <egg
cream cheese | neufchatel, cream cheese block, whipped cream cheese, room temp cream cheese, cream cheese room temp | D | 232 | | 227 |
cottage cheese | curd cottage cheese, full fat cottage cheese, small curd cottage cheese | D | 226 | | 680 |
ricotta | ricotta cheese, milk ricotta cheese, milk ricotta, whole milk ricotta | D | 246 | | 425 |
cheese | shredded cheese, cheese of choice, melting cheese, cheese any variety | D | 113 | 21 | 227 |
cheddar | cheddar cheese, sharp cheddar, sharp cheddar cheese, mild cheddar, mild cheddar cheese, medium cheddar cheese, medium cheddar, white cheddar, extra sharp cheddar, extra sharp cheddar cheese, cheese cheddar, white cheddar cheese, sharp cheddar cheese sharp cheddar | D | 113 | 21 | 227 | ^cheese
mozzarella | mozzarella cheese, low moisture mozzarella, part skim mozzarella, low moisture part skim mozzarella cheese, low moisture part skim mozzarella, fresh mozzarella, mozzarella cheese bar, milk mozzarella, whole milk mozzarella | D | 113 | 28 | 227 | ^cheese
monterey jack | monterey jack cheese, monterrey jack cheese, monterrey jack, jack cheese | D | 113 | 21 | 227 | ^cheese
colby jack | colby jack cheese, colby cheese, colby, colby jack cheese bar, cheddar jack, cheddar jack cheese | D | 113 | 21 | 227 | ^cheese
mexican cheese | mexican cheese blend, mexican blend cheese, shredded mexican cheese, mexican style cheese, fiesta blend cheese | D | 113 | | 227 | ^cheese
italian cheese blend | italian cheese, italian blend cheese, italian style cheese, italian style finely shredded cheese, italian style shredded cheese | D | 113 | | 227 | ^cheese
pepper jack | pepper jack cheese | D | 113 | 21 | 227 | ^cheese
swiss cheese | swiss, gruyere, gruyere cheese, baby swiss | D | 108 | 21 | 227 | ^cheese
provolone | provolone cheese | D | 113 | 21 | 227 | ^cheese
gouda | smoked gouda, gouda cheese, smoked gouda cheese | D | 113 | 21 | 198 | ^cheese
american cheese | american, white american cheese, american cheese slice, kraft single, cheese slice | D | 113 | 21 | 340 | ^cheese
velveeta | processed cheese, velveeta cheese, velveeta cheese sauce, cheese sauce, cheese sauce original | D | 245 | | 454 |
parmesan | parmesan cheese, parmigiano reggiano, pecorino, pecorino romano, romano cheese, parm | D | 100 | | 227 |
feta | feta cheese, crumbled feta, crumbled feta cheese | D | 150 | | 170 |
blue cheese | gorgonzola, blue cheese crumble | D | 135 | | 142 |
goat cheese | chevre | D | 150 | | 113 |
queso fresco | crumbled queso fresco, cotija, cotija cheese | D | 122 | | 283 |
brie | brie cheese | D | 144 | | 227 |
halloumi | paneer | D | 130 | | 227 |
# Meat and fish
chicken | raw boneless chicken, chicken piece, chicken meat, whole chicken, boneless chicken | M | 140 | 1800 | 1360 |
chicken breast | boneless skinless chicken breast, boneless chicken breast, raw boneless chicken breast, chicken breast half, boneless skinless breast, chicken tender, chicken tenderloin, chicken cutlet, chicken breast thin breast | M | 140 | 227 | 1134 | <chicken
chicken thigh | boneless skinless chicken thigh, bone in chicken thigh, boneless chicken thigh, raw boneless chicken thigh, chicken leg, chicken drumstick, drumstick | M | 140 | 130 | 1134 | <chicken
chicken wing | wing, chicken wingette, chicken wing and drumette | M | 140 | 90 | 1360 |
cooked chicken | shredded chicken, rotisserie chicken, cooked shredded chicken, cooked chicken breast, leftover chicken, pre cooked chicken, cooked and shredded chicken, cubed cooked chicken, chicken dice | M | 140 | | 454 |
canned chicken | chunk chicken, chunk chicken breast, chunk white chicken, white premium chunk chicken breast, premium chunk chicken breast, chunk white chicken in water, all natural chicken, canned chicken breast | C | 140 | | 354 | <cooked chicken
ground chicken | | M | 226 | | 454 |
chicken sausage | chicken sausage link, fully cooked chicken sausage link, fully chicken sausage link | M | 138 | 85 | 340 | ^smoked sausage
ground turkey | lean ground turkey, taco seasoned ground turkey | M | 226 | | 454 |
turkey | cooked turkey, turkey breast, bone in turkey breast, leftover turkey, shredded turkey, whole turkey | M | 140 | | 1360 |
deli turkey | sliced turkey, turkey slice, smoked turkey | M | 140 | 28 | 227 |
beef | raw beef, cooked beef, raw tender beef | M | 140 | | 454 |
ground beef | lean ground beef, hamburger, hamburger meat, ground chuck, ground sirloin, grass fed ground beef, beef mince, extra lean ground beef, beef 80/20 | M | 226 | | 454 | <beef
stew beef | beef stew meat, stew meat, cubed beef | M | 226 | | 680 | <beef
beef roast | chuck roast, beef chuck, beef chuck roast, pot roast, rump roast, brisket, beef brisket, boneless beef shoulder roast, beef shoulder roast, london broil | M | 226 | 1360 | 1360 | <beef
steak | flank steak, skirt steak, sirloin steak, ribeye steak, beef sirloin, raw beef sirloin, sirloin, sirloin tender steak, flat iron steak, beef steak, strip steak, ribeye | M | 226 | 227 | 454 | <beef
beef bone | beef marrow bone, marrow bone, soup bone | M | | 227 | 900 |
corned beef | | M | 140 | | 340 |
pork | raw pork, cooked pork | M | 140 | | 454 |
pork chop | boneless pork chop, thick cut pork chop, pork center cut loin chop, bone in pork chop, center cut pork chop | M | 140 | 170 | 680 | <pork
pork shoulder | pork butt, pork butt roast, boston butt, pork shoulder roast, pork roast | M | 226 | | 1814 | <pork
pork tenderloin | pork loin, raw pork tenderloin, pork loin roast | M | 226 | 454 | 680 | <pork
pulled pork | shredded pork | M | 140 | | 454 |
ground pork | | M | 226 | | 454 |
pork sausage | breakfast sausage, sausage, ground sausage, bulk sausage, regular premium pork sausage, premium pork sausage, sweet ground sausage, bulk pork sausage, country sausage, turkey breakfast sausage, original fully cooked sausage link, breakfast sausage link, sausage patty, turkey sausage, ground breakfast sausage, sausage link, brown n serve original fully cooked sausage link | M | 226 | 45 | 454 |
italian sausage | sweet italian sausage, hot italian sausage, mild italian sausage, italian sausage link, link italian sausage, links italian sausage | M | 226 | 85 | 454 | ^pork sausage
smoked sausage | kielbasa, andouille sausage, andouille, andouille smoked sausage, johnsonville andouille smoked sausage, polish sausage, bratwurst, brat | M | 135 | 85 | 397 |
chorizo | mexican chorizo, pork chorizo, original chorizo, spanish chorizo, beef chorizo | M | 226 | | 255 |
bacon | thick cut bacon, bacon slice, strip bacon, strips bacon, slice bacon, hardwood smoked bacon, applewood thick cut bacon, crumbled bacon, turkey bacon, bacon bit, uncured bacon, no sugar uncured bacon organic, sugar uncured bacon, bacon crumble, bacon strip, center cut bacon | M | 112 | 28 | 340 |
pancetta | prosciutto | M | 112 | 15 | 113 | ^bacon
ham | deli ham, cooked ham, ham steak, smoked ham, black forest ham, cubed ham, leftover ham, honey ham, ham slice | M | 140 | 28 | 454 |
pepperoni | pepperoni slice, deli pepperoni, mini pepperoni, turkey pepperoni | M | 138 | 2 | 170 |
salami | genoa salami, hard salami | M | 138 | 10 | 170 |
hot dog | frank, hot dog frank, beef frank, classic frank, chicken frank, hotdog, weiner, wiener | M | 150 | 45 | 340 |
meatball | frozen meatball, italian meatball, cooked meatball | F | 150 | 14 | 680 |
shrimp | raw shrimp, large shrimp, peeled shrimp, jumbo shrimp, medium shrimp, cooked shrimp | M | 145 | 15 | 454 |
salmon | salmon fillet, raw boneless salmon, salmon filet, skinless salmon | M | 136 | 170 | 454 |
white fish | tilapia, cod, cod fillet, white fish fillet, tilapia fillet, halibut, haddock, catfish, catfish fillet, mahi mahi, pollock, swai, fish fillet | M | 136 | 140 | 454 |
tuna | chunk light tuna, canned tuna, albacore tuna, tuna in water, solid white tuna, tuna fish, can tuna, light tuna | C | 154 | | 142 |
canned salmon | pink salmon | C | 154 | | 142 |
crab | crab meat, lump crab meat, imitation crab | M | 118 | | 227 |
anchovy | anchovy paste, anchovy fillet | C | 240 | 4 | 56 |
# Grains and pasta
rice | white rice, long grain white rice, long grain rice, enriched rice, long grain enriched rice, uncooked rice, uncooked white rice, cooked rice, cooked white rice, steamed rice, uncooked long grain white rice, medium grain rice | G | 190 | | 907 |
jasmine rice | long grain jasmine rice, jasmine, uncooked jasmine rice, cooked jasmine rice | G | 190 | | 907 | ~rice
basmati rice | authentic basmati rice, white basmati rice, cooked basmati rice | G | 190 | | 907 | ~rice
brown rice | long grain brown rice, cooked brown rice, short grain brown rice, uncooked brown rice, brown basmati rice, instant brown rice | G | 190 | | 907 | ^rice
instant rice | minute rice, boil in bag rice | G | 95 | | 397 | ^rice
arborio rice | sushi rice, short grain rice, short grain white rice | G | 200 | | 454 | ^rice
wild rice | wild rice blend | G | 160 | | 227 | ^rice
rice mix | rice pilaf mix, rice a roni, rice & pasta blend, rice and pasta blend, rice & pasta blend in creamy chicken flavored sauce, yellow rice mix, adobo rice | G | | 160 | 160 |
quinoa | cooked quinoa, uncooked quinoa | G | 170 | | 454 |
barley | pearl barley, pearled barley | G | 200 | | 454 |
farro | bulgur, bulgur wheat | G | 180 | | 454 |
couscous | israeli couscous, pearl couscous | G | 173 | | 283 |
millet | buckwheat, buckwheat groat, kasha | G | 200 | | 454 |
grits | quick cooking grits, corn grits, instant grits | G | 160 | | 680 |
polenta | dry polenta, polenta cornmeal | G | 160 | | 510 | ^grits
oat | rolled oat, old fashioned oat, old fashioned rolled oat, oatmeal, quick oat, quick cooking oat, instant oat, rolled oat old fashioned | G | 85 | | 1190 |
steel cut oat | | G | 170 | | 680 | ^oat
oat bran | wheat bran, wheat germ, bran | G | 94 | | 454 |
pasta | pasta noodle, noodle, short pasta, pasta of choice, dry pasta, cooked pasta, dried pasta, small pasta, uncooked pasta | G | 100 | | 454 |
spaghetti | thin spaghetti, angel hair, angel hair pasta, vermicelli, spaghetti noodle, capellini, spaghetti pasta | G | 100 | | 454 | ^pasta
fettuccine | linguine, fettuccine pasta, fettuccini, fettuccine noodle, linguine pasta | G | 100 | | 454 | ^pasta
penne | penne pasta, ziti, rigatoni, mostaccioli, rigatoni pasta | G | 95 | | 454 | ^pasta
rotini | rotini pasta, rotini noodle, fusilli, gluten free rotini, fusilli pasta, cavatappi | G | 85 | | 454 | ^pasta
bowtie pasta | farfalle, bow tie pasta, farfalle bowtie, bowtie, farfalle pasta | G | 75 | | 454 | ^pasta
elbow macaroni | macaroni, elbow pasta, macaroni noodle, elbow, elbow noodle, dry elbow macaroni | G | 125 | | 454 | ^pasta
pasta shell | medium shell, small shell, shell pasta, jumbo pasta shell, jumbo shell, shell | G | 95 | | 454 | ^pasta
orzo | orzo pasta, ditalini | G | 170 | | 454 | ^pasta
lasagna noodle | lasagna, oven ready lasagna noodle, lasagna sheet, no boil lasagna noodle | G | | 22 | 454 |
egg noodle | wide egg noodle, extra wide egg noodle, cooked egg noodle | G | 45 | | 340 | ^pasta
ramen | instant ramen, ramen noodle, instant ramen noodle, ramen noodle packet, package instant ramen | G | | 85 | 85 |
rice noodle | wide rice noodle, rice vermicelli, rice stick, thin rice noodle, pad thai noodle | G | 100 | | 227 |
udon noodle | soba noodle, lo mein noodle, chow mein noodle, soba, udon | G | 100 | | 227 |
ravioli | cheese ravioli, frozen ravioli | F | 130 | | 567 |
tortellini | cheese tortellini, frozen tortellini | F | 130 | | 539 | ^ravioli
gnocchi | potato gnocchi | G | 150 | | 454 |
mac and cheese | macaroni & cheese, boxed mac and cheese, macaroni and cheese, boxed macaroni and cheese, mac & cheese, macaroni & cheese spiral, macaroni & cheese original cheddar, kraft dinner | G | | 206 | 206 |
stuffing mix | stuffing, stove top stuffing, leftover stuffing, herb stuffing mix, cornbread stuffing mix | G | 50 | | 170 |
# Beans
black bean | | C | 172 | | 425 |
pinto bean | | C | 171 | | 425 |
kidney bean | dark red kidney bean, light red kidney bean, red kidney bean | C | 177 | | 425 |
red bean | small red bean | C | 177 | | 425 | ~kidney bean
white bean | | C | 179 | | 425 |
cannellini bean | | C | 179 | | 425 | ~white bean
great northern bean | | C | 177 | | 425 | ~white bean
navy bean | | C | 182 | | 425 | ~white bean
butter bean | lima bean, baby lima bean | C | 170 | | 425 |
chickpea | garbanzo bean, garbanzo, chick pea | C | 164 | | 425 |
black eyed pea | | C | 165 | | 425 |
split pea | green split pea, yellow split pea, dried split pea, dry split pea | G | 197 | | 454 |
lentil | brown lentil, green lentil, dry lentil, dry brown lentil, cooked lentil, french lentil, uncooked brown lentil, french green lentil | G | 192 | | 454 |
red lentil | dry red lentil, yellow lentil, split red lentil | G | 192 | | 454 | ^lentil
bean | mixed bean, tri bean blend, 15 bean soup, bean soup mix, 15 bean soup mix, cajun 15 bean soup, hambeens 15 bean soup, hursts hambeens 15 bean soup | C | 175 | | 425 |
chili bean | mixed chili bean, chili starter, chili bean in sauce, mixed chili bean dark red kidney bean, chili starter bean | C | 250 | | 425 |
baked bean | pork and bean | C | 254 | | 425 |
refried bean | vegetarian refried bean, refried black bean | C | 250 | | 454 |
hummus | | P | 246 | | 283 |
# Cans and jars
canned tomato | tomato in juice, stewed tomato, petite tomato, petite tomato in tomato juice, petite diced tomato, diced tomato, diced tomato in tomato juice, tomato in tomato juice, chili ready tomato, italian style diced tomato, whole peeled tomato, canned whole tomato, canned diced tomato, canned dice tomato, whole tomato, petite diced tomato in tomato juice, italian style petite diced tomato, san marzano tomato, whole canned tomato | C | 240 | | 411 |
fire roasted tomato | fire roasted diced tomato | C | 240 | | 411 | ~canned tomato
crushed tomato | crushed tomato with tomato puree, crushed tomato with puree | C | 245 | | 794 | ^canned tomato
tomato with green chile | rotel, diced tomato with green chile, tomato with green chili, tomato and green chile, diced tomato and green chile, tomato & green chili, rotel tomato, tomato with green chilies, petite diced tomato with green chile | C | 240 | | 283 |
tomato sauce | | C | 245 | | 425 |
tomato paste | | C | 262 | | 170 |
tomato puree | passata, strained tomato | C | 250 | | 425 | ^crushed tomato
pasta sauce | marinara, marinara sauce, spaghetti sauce, jarred pasta sauce, red pasta sauce, pasta sauce traditional, pasta sauce garlic & herb, low carb marinara, jar marinara, tomato basil sauce, low carb marinara sauce, rao marinara sauce | C | 250 | | 680 |
pizza sauce | low carb pizza sauce | C | 245 | | 397 | ^pasta sauce
alfredo sauce | | C | 245 | | 425 |
sun dried tomato | sun dried tomato in oil | C | 110 | 3 | 198 |
roasted red pepper | jarred roasted red pepper, roasted red bell pepper, fire roasted red pepper | C | 140 | 140 | 340 |
green chile | diced green chile, mild green chile, green chili, canned green chile, hatch green chile, chopped green chile, green chilies, green chilis, fire roasted green chile, fire roasted diced green chile, mild green chili, diced green chili | C | 240 | | 113 |
chipotle in adobo | chipotle pepper in adobo sauce, chipotle pepper in adobo, chipotle pepper, chipotle in adobo sauce, adobo sauce, chipotle chili in adobo, chipotle | C | 240 | 10 | 198 |
enchilada sauce | red enchilada sauce, green enchilada sauce | C | 245 | | 283 |
salsa | chunky salsa, red salsa, jarred salsa, pico de gallo, recipe pico de gallo, fresh salsa, picante sauce | C | 260 | | 454 |
salsa verde | green salsa, tomatillo salsa | C | 250 | | 454 | ^salsa
taco sauce | mild taco sauce | C | 250 | | 227 | ^salsa
olive | black olive, green olive, kalamata olive, sliced black olive, pitted kalamata olive, spanish olive | C | 135 | 4 | 170 |
caper | | C | 136 | | 100 |
pickle | dill pickle, pickle chip, pickle slice, dill pickle slice, dill pickle chip, pickle spear | C | 155 | 35 | 473 |
pickle relish | dill relish, dill pickle relish, sweet relish, sweet pickle relish, relish | C | 245 | | 284 |
pickled jalapeno | jalapeno slice | C | 136 | | 340 | ^jalapeno
banana pepper | pepperoncini, pepperoncini pepper | C | 136 | | 454 |
pickled ginger | | C | 136 | | 190 |
artichoke heart | marinated artichoke heart, artichoke | C | 168 | | 397 |
water chestnut | bamboo shoot, baby corn | C | 140 | | 227 |
sauerkraut | kimchi | C | 142 | | 397 |
pumpkin puree | pumpkin, 100% pure pumpkin, pure pumpkin, pure pumpkin puree, canned pumpkin | C | 245 | | 425 |
applesauce | unsweetened applesauce, apple sauce, sweetened applesauce, unsweetened apple sauce, applesauce apple | C | 244 | 113 | 680 |
cranberry sauce | whole berry cranberry sauce, jellied cranberry sauce | C | 277 | | 397 |
cream of mushroom soup | condensed cream of mushroom soup, cream of mushroom | C | 248 | | 298 |
cream of chicken soup | condensed cream of chicken soup, cream of chicken | C | 248 | | 298 | ^cream of mushroom soup
tomato soup | condensed tomato soup | C | 248 | | 305 |
chicken noodle soup | | C | 248 | | 411 |
potato soup mix | cheddar potato soup mix, creamy potato soup mix | C | | 326 | 326 |
chili | canned chili, chunky chili mac, chili no bean, keto chili | C | 250 | | 425 |
chili sauce for hot dog | hotdog chili sauce, hot dog chili sauce, hotdog chili sauce with onion | C | 250 | | 283 |
chicken broth | chicken stock, low sodium chicken broth, chicken bone broth, reduced sodium chicken broth, broth, carton chicken broth, stock, bone broth, low sodium chicken stock | C | 240 | | 946 |
beef broth | beef stock, carton beef broth, low sodium beef broth, beef bone broth | C | 240 | | 946 | ^chicken broth
vegetable broth | vegetable stock, veggie broth, low sodium vegetable broth | C | 240 | | 946 | ^chicken broth
bouillon | chicken bouillon, beef bouillon, bouillon cube, bouillon powder, better than bouillon, chicken base, beef base, chicken bouillon cube, chicken flavor bouillon, beef bouillon cube, vegetable bouillon, bouillon paste, chicken bouillon powder, chicken bouillon granule, beef bouillon powder, vegetable base | C | 230 | 4 | 227 |
gravy mix | brown gravy mix, brown gravy, turkey gravy mix, gravy, gravy packet, au jus mix, au jus gravy mix, beef gravy | C | 130 | 24 | 24 |
# Oils, vinegars, sauces
cooking oil | oil, neutral oil, neutral baking oil, high heat cooking oil, neutral cooking oil, frying oil, high heat oil, cooking oil of choice | S | 218 | | 1420 |
vegetable oil | soybean oil | S | 218 | | 1420 | ~cooking oil
canola oil | | S | 218 | | 1420 | ~cooking oil
avocado oil | sunflower oil, grapeseed oil, peanut oil, avocado oil for frying, safflower oil | S | 218 | | 500 | ~cooking oil
olive oil | extra virgin olive oil, light olive oil, evoo | S | 216 | | 500 | ~cooking oil
coconut oil | | S | 218 | | 414 | ^cooking oil
sesame oil | toasted sesame oil, dark sesame oil | S | 218 | | 148 |
cooking spray | nonstick cooking spray, nonstick spray, non stick cooking spray, non stick spray, oil spray, cooking oil spray | S | | | 170 |
apple cider vinegar | cider vinegar | S | 239 | | 473 | ^vinegar
vinegar | white vinegar, distilled white vinegar, distilled vinegar | S | 238 | | 946 |
red wine vinegar | white wine vinegar, champagne vinegar, sherry vinegar | S | 239 | | 355 | ^vinegar
rice vinegar | seasoned rice vinegar, rice wine vinegar, unseasoned rice vinegar | S | 239 | | 355 | ^vinegar
balsamic vinegar | | S | 255 | | 355 | ^vinegar
balsamic glaze | balsamic reduction | S | 320 | | 250 |
soy sauce | low sodium soy sauce, tamari, gluten free soy sauce, liquid amino, coconut amino, reduced sodium soy sauce, shoyu | S | 255 | | 444 |
fish sauce | | S | 288 | | 200 |
oyster sauce | | S | 288 | | 255 |
hoisin sauce | hoisin | S | 256 | | 240 |
teriyaki sauce | | S | 288 | | 300 |
stir fry sauce | | S | 270 | | 340 | ^teriyaki sauce
worcestershire sauce | worcestershire | S | 275 | | 296 |
sriracha | sriracha hot sauce, sriracha sauce | S | 250 | | 482 |
hot sauce | frank redhot sauce, frank redhot, tabasco, tabasco sauce, louisiana hot sauce, franks redhot, franks redhot sauce, franks red hot sauce | S | 240 | | 354 |
buffalo sauce | buffalo wing sauce, wing sauce | S | 240 | | 354 |
chili garlic sauce | sambal, sambal oelek, chili paste, garlic chili sauce | S | 260 | | 226 | ^sriracha
gochujang | | S | 300 | | 227 |
sweet chili sauce | thai sweet chili sauce | S | 290 | | 296 |
curry paste | red curry paste, thai red curry paste, green curry paste | S | 250 | | 113 |
miso | miso paste, white miso paste, white miso | S | 275 | | 227 |
ketchup | catsup, sugar free ketchup | S | 272 | | 907 |
mustard | yellow mustard, prepared mustard, spicy brown mustard, brown mustard | S | 249 | | 396 |
dijon mustard | dijon, whole grain mustard, stone ground mustard, grainy mustard | S | 249 | | 227 | ~mustard
honey mustard | honey mustard sauce | S | 260 | | 340 | ^mustard
mayonnaise | mayo, miracle whip, kewpie mayo | S | 220 | | 850 |
bbq sauce | barbecue sauce, barbeque sauce, sugar free bbq sauce | S | 280 | | 510 |
steak sauce | a1 sauce, steak marinade, a1 steak sauce | S | 270 | | 283 |
horseradish | prepared horseradish | S | 240 | | 227 |
ranch dressing | ranch, low carb ranch dressing, buttermilk ranch dressing | S | 240 | | 473 |
italian dressing | vinaigrette, caesar dressing, thousand island dressing, blue cheese dressing, salad dressing, greek dressing | S | 240 | | 473 |
pesto | basil pesto, jarred pesto, parsley pesto, recipe basil pesto | S | 240 | | 190 |
liquid smoke | | S | 240 | | 103 |
honey | raw honey, hot honey | S | 336 | | 340 |
maple syrup | pure maple syrup, real maple syrup | S | 315 | | 250 |
pancake syrup | butter syrup, keto syrup, sugar free syrup, keto simple syrup, keto maple syrup, sugar free maple syrup | S | 315 | | 710 | ^maple syrup
agave | agave nectar, agave syrup, simple syrup | S | 330 | | 333 | ^honey
jam | raspberry jam, strawberry jam, jelly, grape jelly, apricot preserve, preserve, marmalade, orange marmalade, apricot jam, strawberry preserve, raspberry preserve, blackberry jam, fig jam, sugar free jam | S | 320 | | 510 |
nutella | chocolate hazelnut spread | S | 296 | | 371 |
caramel sauce | caramel, caramel syrup, dulce de leche | S | 300 | | 340 |
chocolate syrup | chocolate sauce, hot fudge | S | 300 | | 680 |
# Bread
bread | white bread, sandwich bread, bread slice, whole wheat bread, honey wheat bread, wheat bread, stale bread, bread of choice, slice bread, bread cube, day old bread, bread piece, texas toast, rye bread | W | 45 | 28 | 567 |
french bread | baguette, italian bread, crusty bread, french loaf, ciabatta, hearty bread, sourdough bread, sourdough, artisan bread, ciabatta bread, rustic bread, sourdough loaf | W | 45 | 400 | 400 | ^bread
hamburger bun | bun, burger bun, sandwich bun, brioche bun, slider bun, hoagie roll, hoagie bun, sub roll, kaiser roll | W | | 50 | 400 |
hot dog bun | | W | | 43 | 340 | ^hamburger bun
dinner roll | hawaiian sweet roll, hawaiian roll, roll, sweet hawaiian roll, king hawaiian roll | W | | 28 | 340 |
flour tortilla | tortilla, burrito size flour tortilla, taco size flour tortilla, soft taco tortilla, soft taco size flour tortilla, fajita size flour tortilla, whole wheat tortilla, wrap, low carb tortilla, large flour tortilla, small flour tortilla, medium flour tortilla, burrito size tortilla, soft flour tortilla, 8 inch flour tortilla, 10 inch flour tortilla, tortilla wrap | W | | 45 | 454 |
corn tortilla | small corn tortilla, 6 inch corn tortilla, street taco tortilla | W | | 26 | 780 | ^flour tortilla
taco shell | tostada shell, tostada, hard taco shell, crunchy taco shell | W | | 13 | 130 |
pita | pita bread, whole wheat pita bread, whole wheat pita, naan, naan bread, flatbread, lavash | W | | 60 | 360 |
english muffin | | W | | 57 | 340 |
bagel | plain bagel, mini bagel | W | | 95 | 567 |
croissant | | W | | 57 | 340 |
pizza crust | pizza dough, ball pizza dough, original pizza crust, pre made pizza crust, refrigerated pizza dough, recipe pizza dough | W | | 350 | 350 |
biscuit | refrigerated biscuit, refrigerated biscuit dough, biscuit dough, raw refrigerated biscuit dough, canned biscuit, buttermilk biscuit, country biscuit | D | | 45 | 454 |
crescent roll | crescent dough, crescent roll dough, refrigerated crescent roll, raw refrigerated crescent dough, refrigerated crescent dough | D | | 28 | 227 |
breadcrumb | bread crumb, plain breadcrumb, italian breadcrumb, plain bread crumb, italian bread crumb, seasoned bread crumb, seasoned breadcrumb, italian seasoned breadcrumb, fine breadcrumb, dry breadcrumb | B | 108 | | 425 |
panko | panko breadcrumb, panko bread crumb | B | 60 | | 227 | ~breadcrumb
pork rind | pork rind crumb, pork rind panko, crushed pork rind, ground pork rind, pork panko | K | 40 | | 142 |
crouton | | W | 40 | | 142 |
cornbread | brown bread in can, brown bread | W | | 60 | 454 |
waffle | frozen waffle | F | | 35 | 280 |
# Snacks, sweets, cereal
graham cracker | graham cracker crumb, sheet graham cracker, honey graham cracker, sheet of graham cracker, crushed graham cracker | K | 84 | 15 | 408 |
saltine | saltine cracker, cracker, soda cracker, oyster cracker | K | 60 | 3 | 454 |
butter cracker | ritz cracker, ritz, round butter cracker, club cracker | K | 60 | 3.3 | 388 | ^saltine
tortilla chip | corn chip, frito, crushed tortilla chip, dorito | K | 35 | 2 | 340 |
potato chip | | K | 25 | 2 | 227 |
pretzel | pretzel stick, pretzel twist | K | 40 | 3 | 454 |
popcorn kernel | popcorn, popping corn, unpopped popcorn | K | 200 | | 900 |
chocolate sandwich cookie | oreo, oreo cookie | K | 100 | 11 | 370 |
vanilla wafer | nilla wafer, vanilla cookie, shortbread cookie, gingersnap | K | 80 | 3.5 | 311 |
candy | gummy worm, chocolate kiss, peanut butter chip, butterscotch chip, reese cup, m and m, m&m, m and ms, peanut butter cup, candy cane, candy corn, peppermint candy | K | 200 | | 300 |
corn flake | cornflake, crushed corn flake | K | 28 | | 510 |
cereal | rice krispies, crispy rice cereal, chex cereal, chex, rice cereal, rice krispies cereal, crisp rice cereal, bran flake | K | 30 | | 340 |
granola | toasted almond granola, maple pecan crumble | K | 110 | | 340 |
fried onion | crispy fried onion, french fried onion, crispy onion | K | 56 | | 170 |
masa harina | corn masa flour, masa, masa flour | B | 114 | | 2000 |
# Frozen prepared
hash brown | frozen hash brown, shredded hash brown, diced hash brown, southern style hash brown, frozen shredded hash brown, hashbrown, frozen diced hash brown | F | 105 | | 907 |
tater tot | tater crown, frozen tater tot, tot, potato puff | F | 120 | 9 | 907 |
french fry | frozen french fry, frozen fry | F | 85 | | 907 |
mashed potato | leftover mashed potato, prepared mashed potato, loaded baked mashed potato | P | 210 | | 680 |
instant potato | instant mashed potato, potato flake, mashed potato flake, instant potato flake, dehydrated potato flake, potatoes mashed dehydrated flake | G | 60 | | 375 | ^mashed potato
dried potato | dehydrated potato slice, dehydrated potato shred, dehydrated potato, dried potato slice, potato shred | G | 80 | | 454 |
scalloped potato mix | au gratin potato mix, boxed scalloped potato | G | | 133 | 133 |
ice cream | vanilla ice cream, keto ice cream | F | 133 | | 1000 |
pierogi | frozen pierogi, dumpling, potsticker, frozen dumpling, frozen potsticker, gyoza | F | | 38 | 453 |
wonton wrapper | egg roll wrapper, rice paper, rice paper wrapper, spring roll wrapper | P | | 8 | 340 |
sofrito | | F | 240 | | 340 |
ice | ice cube, crushed ice | Z | 240 | | 0 |
# Drinks
water | warm water, hot water, cold water, boiling water, chilled water, ice water, lukewarm water, tap water, filtered water, pasta water, reserved pasta water, cool water, room temperature water, very hot water, starchy pasta water | Z | 237 | | 0 |
orange juice | fresh orange juice | J | 248 | | 1890 |
apple juice | apple cider, unfiltered apple juice | J | 248 | | 1890 |
pineapple juice | | J | 250 | | 1360 |
cranberry juice | grape juice, pomegranate juice | J | 253 | | 1890 |
tomato juice | v8, clamato | J | 243 | | 1890 |
coffee | brewed coffee, strong coffee, cold brew, brewed espresso, espresso | J | 237 | | 340 |
instant coffee | espresso powder, instant espresso powder, instant coffee granule, instant espresso | J | 60 | | 100 |
tea | tea bag, green tea, black tea, sweet tea, chai tea bag | J | 237 | 2 | 100 |
matcha | matcha powder | J | 100 | | 30 |
white wine | dry white wine, cooking wine, white cooking wine | J | 235 | | 750 |
red wine | dry red wine, burgundy | J | 235 | | 750 |
rice wine | mirin, sake, shaoxing wine, chinese cooking wine | S | 240 | | 300 |
beer | | J | 240 | 355 | 2130 |
liquor | rum, vodka, bourbon, tequila, whiskey, brandy, triple sec, kahlua | J | 230 | | 750 |
soda | cola, coke, sprite, ginger ale, club soda, sparkling water, lemon lime soda, root beer, seltzer | J | 240 | 355 | 2000 |
drink mix | orange delight flavored drink mix, lemonade mix, kool aid, energy formula, gfuel | J | 200 | | 500 |
`;
// Foods that can stand in for each other when you don't have the one a recipe asks for.
const SWAPS = `
onion = dried onion, shallot, leek, green onion, pepper and onion
green onion = onion, chive
garlic = garlic powder
garlic powder = garlic
onion powder = onion, dried onion
ginger = ground ginger
ground ginger = ginger
bell pepper = pepper and onion
tomato = canned tomato
canned tomato = tomato, tomato sauce
tomato sauce = tomato paste, tomato powder, crushed tomato
tomato paste = tomato powder, tomato sauce
crushed tomato = tomato sauce, canned tomato
milk = powdered milk, evaporated milk, half and half
powdered milk = milk
evaporated milk = half and half, milk
buttermilk = buttermilk powder, milk
half and half = heavy cream, evaporated milk, milk
heavy cream = half and half, evaporated milk, cream powder
butter = butter powder
egg = egg powder
sour cream = greek yogurt, yogurt
yogurt = sour cream
mayonnaise = greek yogurt
cream cheese = greek yogurt
cheddar = cheese powder
chicken broth = bouillon
beef broth = bouillon
vegetable broth = bouillon
bouillon = chicken broth, beef broth, vegetable broth
ground beef = ground turkey, ground pork, ground chicken
ground turkey = ground beef, ground chicken
ground pork = ground beef, ground turkey, pork sausage
ground chicken = ground turkey
chicken = turkey
chicken breast = chicken thigh, cooked chicken
chicken thigh = chicken breast
cooked chicken = turkey, chicken
turkey = cooked chicken
lemon juice = lemon
lemon = lemon juice
lime = lime juice, lemon
lime juice = lime
honey = maple syrup
maple syrup = honey
sugar = sweetener
corn starch = all purpose flour
breadcrumb = saltine, corn flake, stuffing mix
kidney bean = pinto bean, black bean, chili bean
black bean = pinto bean, kidney bean
pinto bean = black bean, kidney bean
white bean = butter bean, chickpea
chickpea = white bean
chili bean = kidney bean, pinto bean
potato = dried potato, hash brown
hash brown = potato, dried potato
mashed potato = potato
apple = dried apple
raisin = dried cranberry
dried cranberry = raisin
walnut = pecan, almond, nut
pecan = walnut, almond, nut
almond = walnut, pecan, nut
nut = walnut, pecan, almond, peanut, cashew
chili powder = chili seasoning, taco seasoning
cajun seasoning = old bay seasoning
italian seasoning = oregano, basil
hamburger bun = bread
french bread = hamburger bun
flour tortilla = pita
spinach = kale
kale = spinach, collard greens
zucchini = yellow squash
yellow squash = zucchini
broccoli = cauliflower
cauliflower = broccoli
vegetable oil = butter
hot sauce = sriracha, buffalo sauce
sriracha = hot sauce
`;
export const AISLES = { P: 'Produce', M: 'Meat & fish', D: 'Dairy & eggs', F: 'Frozen', C: 'Cans & jars', G: 'Rice, pasta & grains', B: 'Baking', H: 'Spices & herbs', S: 'Oils, sauces & spreads', W: 'Bread', K: 'Nuts, snacks & cereal', J: 'Drinks', Z: 'Not bought', O: 'Everything else' };
// "Salt and pepper" is really two things.
export const PAIRS = { 'salt and pepper': ['salt', 'black pepper'], 'salt & pepper': ['salt', 'black pepper'], 'salt and black pepper': ['salt', 'black pepper'], 'salt pepper': ['salt', 'black pepper'], 'sea salt and pepper': ['salt', 'black pepper'], 'salt and freshly cracked black pepper': ['salt', 'black pepper'] };
const BEANS = new Set(['black bean', 'pinto bean', 'kidney bean', 'red bean', 'white bean', 'cannellini bean', 'great northern bean', 'navy bean', 'butter bean', 'chickpea', 'black eyed pea', 'bean']);
// Opened from a can or straight from the freezer, these are just as good in a recipe that doesn't say.
const CAN_OK = new Set([...BEANS, 'corn', 'pineapple', 'olive', 'mushroom', 'peach', 'cherry', 'beet', 'artichoke heart', 'coconut milk', 'baby potato', 'pear', 'tuna']);

export const FOODS = new Map();
export const ALIAS = new Map();
const num = s => (s && s.trim() ? Number(s) : 0);
for (const line of TEXT.split('\n')) {
  if (!line.trim() || line[0] === '#') continue;
  const [name, also, aisle, cup, each, pack, up = ''] = line.split('|').map(s => s.trim()), link = up[0] || '', parent = up.slice(1);
  const f = { id: name, aisle, cup: num(cup), each: num(each), pack: num(pack), parent: parent || null, link, kids: [], swaps: [], bean: BEANS.has(name), canOk: CAN_OK.has(name), herb: aisle === 'H' && num(cup) < 65 };
  FOODS.set(name, f); f.names = [name, ...also.split(',').map(s => s.trim()).filter(Boolean)];
}
for (const f of FOODS.values()) if (f.parent) FOODS.get(f.parent).kids.push(f.id);
for (const line of SWAPS.split('\n')) { const [a, b] = line.split(' = '); if (b) FOODS.get(a).swaps = b.split(', '); }
export const food = id => FOODS.get(id);
