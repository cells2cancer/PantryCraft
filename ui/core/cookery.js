// Cooking without the internet: each food with every way to cook it, what to use when a tool is missing, and things to look up.
// Sources are named where a number was taken from one. The rest is ordinary kitchen practice.
const FOODTEXT = `
# Meat, fish and eggs
chicken breast, boneless | chicken breasts | 165°F | Pound thick ones even, or cut them in half sideways, so they cook in the same time.
- Oven | 350°F | 20 to 30 min | For about 4 oz each. Bigger ones take longer. | U
- Air fryer | 375°F | 18 to 23 min | Turn halfway. Don't let them touch.
- Skillet | Medium | 6 to 8 min a side | A little oil, and leave it alone until it lets go of the pan.
- Grill | Medium, 400 to 450°F | 5 to 7 min a side | Oil the grates first.
- Pressure cooker | High, 1 cup liquid | 6 to 8 min | Let it rest 5 minutes, then release. | P
- Slow cooker | Low, or high | 3 to 4 hr, or 2 hr | It dries out if it goes longer. Keep some liquid in.
- Poached | Barely simmering water | 12 to 15 min | Start in cold broth or water. Best for salads and soup.
chicken breast or parts, bone-in | chicken quarters, split breast | 165°F |
- Oven | 350°F | 30 to 40 min for breasts, 40 to 50 for legs or thighs | Uncovered for crisp skin. | U
- Air fryer | 370°F | 25 to 30 min | Skin side down first.
- Grill | Medium, away from the flame | 35 to 45 min | Lid closed. Finish over the flame for the skin.
- Pressure cooker | High, 1 cup liquid | 10 to 12 min | Broil for 3 minutes after for crisp skin.
- Slow cooker | Low, or high | 5 to 6 hr, or 3 hr | Take the skin off, because it stays soft.
chicken thighs | boneless thighs, thigh | 165°F | They get more tender up to about 180°F, so a little over is fine.
- Oven | 400°F | 20 to 25 min boneless, 35 to 45 bone-in |
- Air fryer | 380 to 400°F | 14 to 18 min boneless, 18 to 25 bone-in | Turn halfway.
- Skillet | Medium | 5 to 7 min a side | Skin side first, and don't rush it.
- Grill | Medium | 6 to 8 min a side |
- Pressure cooker | High, 1 cup liquid | 10 to 15 min | | P
- Slow cooker | Low, or high | 4 to 6 hr, or 2 to 3 hr | The best cut for it.
chicken wings | wings, drumettes | 165°F | Dry them well, and toss with 1 tsp baking powder per pound for crisp skin.
- Oven | 425°F | 40 to 45 min | On a rack. Turn halfway.
- Air fryer | 400°F | 18 to 22 min | Shake a few times.
- Grill | Medium | 20 to 25 min | Turn often.
- Deep fryer | 375°F oil | 8 to 10 min | In small batches.
- Slow cooker | High | 2 to 3 hr | Then broil for 5 minutes so they crisp.
drumsticks | chicken legs | 165°F |
- Oven | 400°F | 35 to 45 min |
- Air fryer | 400°F | 18 to 22 min | Turn halfway.
- Grill | Medium | 25 to 30 min | Turn every few minutes.
- Pressure cooker | High, 1 cup liquid | 8 to 10 min | Broil after.
- Slow cooker | Low | 4 to 6 hr | Off the bone by then.
whole chicken | roast chicken | 165°F | Check the thickest part of the thigh, not touching bone.
- Oven | 350°F | 2 to 2¼ hr for 5 to 7 lb | Let it rest 15 minutes. | U
- Air fryer | 350°F | 55 to 65 min for 4 lb | Breast down first, then turn.
- Grill | Medium, away from the flame | 1¼ to 1½ hr for 4 lb | Lid closed. Cut the backbone out and flatten it and it takes 45 minutes.
- Pressure cooker | High, 1 cup liquid | 25 to 30 min for 4 to 5 lb | Let it release by itself for 15 minutes. | T
- Slow cooker | Low, or high | 6 to 8 hr, or 3 to 4 hr | Fully thawed. Broil it for the skin.
turkey breast | turkey | 165°F | For a whole turkey, see Turkey under Look it up.
- Oven | 325°F | 1½ to 2¼ hr for 4 to 6 lb | | U
- Air fryer | 350°F | 45 to 60 min for 3 to 4 lb | Turn halfway.
- Pressure cooker | High, 1 cup liquid | 30 to 35 min for 4 to 6 lb | Release by itself for 10 minutes.
- Slow cooker | Low | 5 to 7 hr | Fully thawed.
burgers | hamburgers, ground beef patties | 160°F | 165°F for turkey or chicken burgers. Color isn't a safe sign.
- Skillet | Medium-high | 4 to 5 min a side | Press a dent in the middle so they stay flat.
- Grill | Medium-high | 4 to 5 min a side |
- Oven | 400°F | 15 to 20 min | On a rack over a pan.
- Air fryer | 350 to 375°F | 8 to 12 min | Turn halfway.
- Broiler | 4 inches from the heat | 5 to 6 min a side |
steak | ribeye, sirloin, strip, t-bone | 145°F, then rest 3 min | Dry it and salt it first. Times are for 1 inch thick.
- Skillet | High, cast iron | 4 to 5 min a side | Finish with butter and garlic.
- Grill | High | 4 to 6 min a side |
- Broiler | 3 to 4 inches from the heat | 5 to 7 min a side | The closest thing to a grill indoors.
- Air fryer | 400°F | 9 to 12 min | Turn halfway.
- Oven, then skillet | 250°F, then high | 25 to 35 min, then 1 min a side | Most even. Best for thick ones.
pot roast | chuck roast, beef roast, brisket | 145°F, but 195 to 205°F to pull apart | Safe long before it's tender. Keep going until a fork slides in.
- Oven, covered | 300 to 325°F | 3 to 4 hr for 3 to 4 lb | With 1 to 2 cups of liquid.
- Slow cooker | Low, or high | 8 to 10 hr, or 5 to 6 hr | Brown it first if you have time.
- Pressure cooker | High, 1 to 1½ cups liquid | 60 to 75 min | Release by itself. Cut in chunks it takes 35 to 40.
- Stovetop | Lowest simmer, covered | 3 to 4 hr |
roast beef | round roast, rump roast, rib roast, tenderloin | 145°F, then rest 3 min | For slicing, not pulling.
- Oven | 325°F | 30 to 35 min a pound for round or rump, 23 to 25 for bone-in rib | | U
- Oven, tenderloin | 425°F | 45 to 60 min in all for 4 to 6 lb | | U
- Grill | Medium, away from the flame | 15 to 20 min a pound | Lid closed.
- Air fryer | 360°F | 15 to 18 min a pound | Up to about 3 lb.
beef stew meat | stew beef, beef cubes | 145°F, but cook until tender | Brown it in batches first for flavor.
- Stovetop | Simmer, covered | 1½ to 2 hr |
- Oven | 325°F, covered | 2 to 2½ hr |
- Slow cooker | Low, or high | 8 hr, or 4 to 5 hr |
- Pressure cooker | High, 1 cup liquid | 15 to 20 min | 30 to 35 for very soft. | T
ground beef | hamburger, taco meat | 160°F | 165°F for ground turkey or chicken.
- Skillet | Medium-high | 7 to 10 min | Break it up, then drain it.
- Oven | 400°F, on a sheet pan | 15 to 20 min | Good for several pounds at once. Stir halfway.
- Pressure cooker | High, 1 cup water, in a block on the rack | 5 min from thawed, 20 from frozen | Then break it up and check it's 160°F all through.
- Microwave | High, in a colander over a bowl | 5 to 6 min a pound | Stir every 2 minutes.
meatballs | | 160°F | 165°F with turkey or chicken. For 1½ inches.
- Oven | 400°F | 18 to 20 min |
- Air fryer | 380 to 400°F | 8 to 12 min | Shake halfway.
- Skillet | Medium | 12 to 15 min | Turn them often.
- In sauce | Simmer | 25 to 30 min | Very tender.
- Slow cooker | Low | 5 to 6 hr | In sauce. Brown them first so they hold.
- Pressure cooker | High, in sauce | 5 to 7 min | Release by itself for 10 minutes.
meatloaf | | 160°F | 165°F with turkey.
- Oven | 350°F | 55 to 70 min for 2 lb | Rest for 10 minutes.
- Muffin tin | 375°F | 20 to 25 min | 12 small ones.
- Air fryer | 325 to 350°F | 35 to 45 min for 1½ lb | Shape it flat.
- Slow cooker | Low | 5 to 6 hr | On strips of foil, so you can lift it out.
pork chops | | 145°F, then rest 3 min | Times are for 1 inch thick.
- Skillet | Medium-high | 5 to 6 min a side |
- Oven | 400°F | 15 to 20 min | Sear them first for color.
- Air fryer | 375 to 400°F | 10 to 14 min | Turn halfway.
- Grill | Medium-high | 4 to 6 min a side |
- Pressure cooker | High, 1 cup liquid | 5 to 8 min | Release by itself for 10 minutes. | T
- Slow cooker | Low | 4 to 5 hr | Bone-in, in sauce.
pork tenderloin | | 145°F, then rest 3 min |
- Oven | 425°F | 20 to 30 min for ½ to 1½ lb | | U
- Air fryer | 400°F | 18 to 22 min | Turn halfway.
- Grill | Medium-high | 15 to 20 min | Turn every few minutes.
- Skillet, then oven | High, then 400°F | 5 min, then 12 to 15 |
pork loin | pork roast, pork loin roast | 145°F, then rest 3 min | Leaner and bigger than tenderloin.
- Oven | 325°F | 20 to 30 min a pound | | U
- Slow cooker | Low | 4 to 5 hr for 3 lb | Stop at 145°F or it's dry.
- Grill | Medium, away from the flame | 20 min a pound |
pork shoulder | pork butt, boston butt, pulled pork | 145°F, but 195 to 205°F to pull apart |
- Slow cooker | Low, or high | 8 to 10 hr, or 5 to 6 hr | For 4 lb.
- Oven, covered | 300°F | 3½ to 4½ hr for 4 lb | Uncover for the last 30 minutes.
- Pressure cooker | High, 1 cup liquid | 55 min for 3 lb, 75 to 90 for 4 to 5 lb | Cut it in chunks to go faster. Release by itself. | T
- Smoker or grill | 225 to 250°F | 1½ to 2 hr a pound | It stalls around 160°F. Wait, or wrap it.
ribs | baby back ribs, spare ribs, pork ribs | 145°F, but 190 to 203°F for tender | Pull off the skin on the bone side.
- Oven | 275°F, wrapped in foil | 2½ to 3½ hr | Unwrap, sauce them, and broil for 5 minutes.
- Pressure cooker | High, 1 cup liquid | 20 to 30 min | Then broil or grill with sauce.
- Slow cooker | Low | 6 to 8 hr | Stand them on end.
- Grill | 250 to 275°F, away from the flame | 3 to 5 hr |
- Air fryer | 380°F | 25 to 35 min | Cut in pieces. Chewier.
bacon | | Until crisp |
- Oven | 400°F | 15 to 20 min | No turning. Best for a lot at once. Start cold for flat strips.
- Skillet | Medium-low | 8 to 12 min | Start in a cold pan.
- Air fryer | 350 to 400°F | 6 to 10 min | Empty the grease between batches.
- Microwave | High, between paper towels | About 1 min a slice |
sausage links | bratwurst, italian sausage, hot sausage | 160°F | 165°F for chicken or turkey.
- Skillet | Medium, with ¼ cup water, covered | 12 to 15 min | Uncover at the end to brown.
- Oven | 400°F | 20 to 25 min |
- Air fryer | 375°F | 12 to 18 min | Turn halfway.
- Grill | Medium | 15 to 20 min | Don't prick them.
ham, fully cooked | holiday ham, spiral ham | 140°F to heat through | 165°F if it was repackaged or left over.
- Oven | 325°F, covered | 18 to 24 min a pound for a half, 10 to 18 for spiral cut | Glaze for the last 20 minutes. | U
- Slow cooker | Low | 4 to 6 hr | With ½ cup juice or water.
- Pressure cooker | High, 1 cup liquid | 2 to 3 min a pound |
salmon | fish fillets, salmon fillet | 145°F, or until it flakes | Times are for 1 inch thick.
- Oven | 400°F | 12 to 15 min |
- Air fryer | 400°F | 7 to 11 min | No turning.
- Skillet | Medium-high | 4 to 6 min skin side, 2 to 3 more |
- Grill | Medium-high | 4 to 5 min a side | On foil or a plank if it sticks.
- Poached or steamed | Barely simmering | 8 to 10 min |
- Microwave | Medium-high, covered | 4 to 5 min for 2 pieces | With a splash of water.
white fish | cod, tilapia, halibut, catfish | 145°F, or until it flakes | About 10 minutes for each inch.
- Oven | 400°F | 10 to 14 min |
- Air fryer | 370 to 400°F | 8 to 12 min |
- Skillet | Medium-high | 3 to 4 min a side | Dust with flour so it doesn't stick.
- Deep fryer | 375°F oil | 4 to 6 min | Battered.
- Steamed | Covered | 6 to 10 min |
shrimp | prawns | Pink and firm, not see-through |
- Skillet | Medium-high | 2 to 3 min a side |
- Boiled | Salted water | 2 to 3 min | Take them out when they curl to a C.
- Oven | 400°F | 6 to 8 min |
- Air fryer | 400°F | 5 to 8 min |
- Grill | High | 2 to 3 min a side | On skewers.
- Pressure cooker | High | 1 to 3 min | Release right away. | P
tofu | | Already cooked | Press extra-firm for 15 minutes.
- Oven | 400°F | 25 to 30 min | Cubes tossed in oil and cornstarch.
- Air fryer | 375°F | 12 to 15 min | Shake twice.
- Skillet | Medium-high | 8 to 10 min | Turn the sides.
eggs, boiled | hard boiled eggs, soft boiled, boiled eggs | 160°F, yolk and white firm | Cool them in ice water so they peel easily.
- Stovetop | Into boiling water | 6 to 7 min soft, 9 jammy, 11 to 12 hard | Large eggs from the fridge.
- Steamed | 1 inch of water, covered | 7 min soft, 12 to 13 hard | Easiest to peel.
- Pressure cooker | High, 1 cup water | 5 min, then 5 min wait | Then ice water for 5.
- Oven | 325°F, in a muffin tin | 28 to 30 min | No water.
- Air fryer | 270°F | 15 to 17 min |
eggs, scrambled or fried | omelet, fried eggs | 160°F | Runny yolks aren't advised for children, older people, or anyone pregnant or with a weak immune system.
- Skillet | Medium-low | 2 to 4 min | Take scrambled eggs off while still glossy.
- Microwave | High, in a mug | 60 to 90 sec for 2 eggs | Beat with 2 Tbsp milk. Stir at 45 seconds.
- Oven | 350°F, in a greased dish | 20 to 25 min for 12 eggs | Beaten with ½ cup milk. Stir once or twice.
# Vegetables
baked potato | potatoes, jacket potato, russet | Soft all the way, about 205°F | Prick it all over.
- Oven | 400°F | 50 to 60 min | Rub with oil and salt. No foil for crisp skin.
- Air fryer | 400°F | 35 to 45 min | Turn halfway.
- Microwave | High | 5 min for one, 8 to 10 for two | Turn halfway and let it stand 2 minutes.
- Slow cooker | Low, or high | 7 to 8 hr, or 4 hr | Wrapped in foil. Take the foil off before storing, for safety.
- Pressure cooker | High, 1 cup water, on the rack | 14 to 18 min | Release by itself.
- Grill | Medium, in foil | 45 to 60 min |
potatoes, cut up | roasted potatoes, wedges, potato cubes, mashed potatoes | Fork-tender |
- Oven | 425 to 450°F | 30 to 35 min | Don't crowd them. | H
- Air fryer | 400°F | 18 to 25 min | Soak wedges in cold water for 20 minutes first for crispness.
- Boiled | Start in cold salted water | 12 to 15 min | For mash.
- Pressure cooker | High, 1 cup water | 4 to 6 min | For mash.
- Skillet | Medium | 20 to 25 min | Covered for the first 10.
french fries | fries, chips, oven fries | Golden |
- Oven | 425°F | 30 to 40 min | Soak, dry, oil, and turn once.
- Air fryer | 380 to 400°F | 15 to 20 min | Shake every 5 minutes.
- Deep fryer | 325°F, then 375°F | 5 min, rest, then 2 to 3 min | Twice is what makes them crisp.
- From frozen | Oven 425°F, or air fryer 400°F | 20 to 25 min, or 12 to 15 | Don't thaw them.
sweet potatoes | sweet potato, yams | Soft |
- Oven, whole | 400°F | 45 to 60 min | On a pan, because they drip.
- Oven, cubes | 425°F | 25 to 30 min |
- Air fryer, whole | 390 to 400°F | 35 to 40 min |
- Microwave | High | 5 to 8 min | Prick it first.
- Pressure cooker | High, 1 cup water | 15 to 20 min whole, 4 to 5 cubed |
- Slow cooker | Low | 6 to 8 hr |
broccoli | broccoli florets | Bright green |
- Steamed | Covered | 5 to 7 min crisp, 8 to 10 soft | | H
- Boiled | Salted water | 4 to 6 min |
- Oven | 425 to 450°F | 20 to 25 min | Dry it well first. | H
- Air fryer | 375°F | 7 to 10 min |
- Microwave | High, 2 Tbsp water, covered | 3 to 4 min |
- Skillet | Medium-high | 6 to 8 min | Add a splash of water and cover for 2 minutes.
cauliflower | | Tender |
- Steamed | Covered | 8 to 12 min | | B
- Oven | 425°F | 20 to 25 min | | H
- Air fryer | 390°F | 12 to 15 min |
- Microwave | High, covered | 6 to 8 min |
- Boiled | Salted water | 5 to 8 min |
carrots | | Tender |
- Boiled | Covered | 7 to 10 min | Sliced. | B
- Steamed | Covered | 8 to 12 min | | B
- Oven | 425°F | 25 to 30 min | | B
- Air fryer | 380°F | 15 to 18 min |
- Microwave | High, 2 Tbsp water, covered | 5 to 8 min |
- Pressure cooker | High, 1 cup water | 2 to 4 min | Release right away.
green beans | string beans | Tender |
- Boiled | Uncovered | 8 to 12 min | | B
- Steamed | Covered | 8 to 12 min | | B
- Oven | 425°F | 12 to 15 min | | B
- Air fryer | 375°F | 8 to 10 min |
- Microwave | High, covered | 5 to 6 min | | B
- Skillet | Medium-high | 6 to 8 min |
asparagus | | Crisp-tender |
- Steamed | Covered | 6 to 8 min | | B
- Oven | 425°F | 10 to 12 min | | B
- Microwave | High, covered | 4 to 6 min | | B
- Air fryer | 400°F | 6 to 8 min |
- Grill | Medium-high | 5 to 8 min |
Brussels sprouts | brussel sprouts | Tender | Cut them in half.
- Oven | 400°F | 20 to 25 min | Cut side down. | V
- Steamed | Covered | 8 to 10 min | | V
- Air fryer | 375°F | 12 to 15 min |
- Microwave | High, covered | 4 to 6 min | | V
- Skillet | Medium-high | 8 to 10 min | Sliced thin.
corn on the cob | corn, ears of corn | Hot and bright |
- Boiled | Covered by water | 4 to 6 min |
- Microwave | High, in the husk | 3 to 4 min an ear | The husk slides off after.
- Oven | 400°F, in the husk or foil | 25 to 30 min |
- Grill | Medium-high | 10 to 15 min | Turn often.
- Air fryer | 375°F | 10 to 12 min |
- Pressure cooker | High, 1 cup water | 2 to 3 min | Release right away.
zucchini | summer squash, yellow squash | Just tender |
- Skillet | Medium-high | 5 to 7 min |
- Oven | 425°F | 15 to 20 min |
- Air fryer | 390°F | 8 to 12 min |
- Grill | Medium-high | 3 to 4 min a side | Thick slices.
mushrooms | | Browned | Don't crowd them, and salt them at the end.
- Skillet | Medium-high | 8 to 10 min | Let the water cook off first.
- Oven | 400 to 425°F | 15 to 20 min |
- Air fryer | 380°F | 10 to 12 min |
onions, caramelized | onion, sauteed onions | Deep golden |
- Skillet | Medium-low | 40 to 60 min | Stir now and then. A splash of water lifts the brown bits.
- Slow cooker | Low | 8 to 10 hr | 4 lb sliced, with 2 Tbsp oil. They freeze well.
- Just softened | Medium | 6 to 8 min |
winter squash | butternut squash, acorn squash, spaghetti squash | Soft |
- Oven, halves | 400°F, cut side down | 40 to 60 min |
- Oven, cubes | 425°F | 25 to 35 min |
- Air fryer, cubes | 380°F | 15 to 20 min |
- Pressure cooker | High, 1 cup water | 7 to 10 min halved |
- Microwave | High, halved, with a little water | 8 to 12 min |
beets | | A knife slides in | The skins rub off once they're cooked.
- Oven | 400°F, in foil | 45 to 60 min |
- Boiled | Covered | 30 to 45 min |
- Pressure cooker | High, 1 cup water | 15 to 20 min |
- Air fryer, cubes | 380°F | 15 to 20 min |
cabbage | | Tender |
- Skillet | Medium-high | 8 to 12 min | Shredded.
- Boiled or steamed | Wedges | 10 to 15 min |
- Oven | 425°F, thick slices | 25 to 35 min |
- Pressure cooker | High, 1 cup water | 3 to 4 min wedges |
- Slow cooker | Low | 5 to 6 hr |
greens | collards, kale, spinach, chard | Wilted or soft |
- Skillet | Medium | 2 to 3 min spinach, 8 to 10 kale |
- Simmered | With broth | 45 to 60 min collards |
- Pressure cooker | High, 1 cup broth | 5 min kale, 10 to 15 collards |
- Slow cooker | Low | 6 to 8 hr collards |
peppers | bell peppers, roasted peppers | Soft |
- Skillet | Medium-high | 6 to 8 min |
- Oven | 425°F | 20 to 25 min |
- Broiler | Whole, turning | 10 to 15 min | Until black. Cover for 10 minutes and the skin comes off.
- Air fryer | 390°F | 8 to 12 min |
# Beans, peas and lentils
black beans | turtle beans, black turtle beans, frijoles negros, dried beans, dry beans | one mashes easily between two fingers | 1 pound (2 cups) dry makes about 6 cups cooked, about as much as 3½ cans. | soak
- Stovetop, soaked | Gentle simmer, water 2 inches over | 60 to 90 min | | UN | stove
- Instant Pot, not soaked | High pressure, 6 cups water a pound | 20 to 25 min | Then 20 min of natural release. | IP+UN | ipdry
- Instant Pot, soaked | High pressure, 6 cups water a pound | 6 to 8 min | Then natural release. | IP | ipsoak
- Slow cooker, soaked | Low, or High | 6 to 8 hr, or 4 to 5 hr | | C | slow
- Oven, salt-soaked | 275°F, covered pot | 40 to 60 min | Fewer split skins. | ATK | oven
pinto beans | pintos, refried beans, frijoles, dried beans, dry beans | one mashes easily between two fingers | 1 pound (2 cups) dry makes about 6 cups cooked. | soak
- Stovetop, soaked | Gentle simmer, water 2 inches over | 90 to 120 min | | UN | stove
- Instant Pot, not soaked | High pressure, 6 cups water a pound | 25 to 30 min | Then 20 min of natural release. | IP+UN | ipdry
- Instant Pot, soaked | High pressure, 6 cups water a pound | 6 to 9 min | Then natural release. | IP | ipsoak
- Slow cooker, soaked | Low, or High | 6 to 8 hr, or 4 to 5 hr | | C | slow
- Oven, salt-soaked | 275°F, covered pot | 40 to 60 min | Fewer split skins. | ATK | oven
red kidney beans | kidney beans, dark red kidney beans, light red kidney beans, chili beans, dried beans | one mashes easily between two fingers | Raw or undercooked red kidney beans make people very sick, and as few as 4 or 5 can do it. A hard boil destroys the toxin, and a slow cooker never gets hot enough to. Canned ones are already cooked and safe. | soak
- Stovetop, soaked | Boil hard 30 min, then simmer | 90 to 120 min in all | | FDA+UN | stovekid
- Instant Pot, not soaked | High pressure, 6 cups water a pound | 15 to 20 min | Then 20 min of natural release. | IP+UN | ipdry
- Instant Pot, soaked | High pressure, 6 cups water a pound | 7 to 8 min | Then natural release. | IP | ipsoak
- Slow cooker, only after boiling | Boil hard 30 min first, then Low or High | 6 to 8 hr, or 4 to 5 hr | Never put them in raw. | FDA+IL+C | slowkid
navy beans | small white beans, pea beans, haricot beans, baked beans, white beans | one mashes easily between two fingers | They're the bean for baked beans. 1 pound (2 cups) dry makes about 6 cups cooked. | soak
- Stovetop, soaked | Gentle simmer, water 2 inches over | 90 to 120 min | | UN | stove
- Instant Pot, not soaked | High pressure, 6 cups water a pound | 20 to 25 min | Then 20 min of natural release. | IP+UN | ipdry
- Instant Pot, soaked | High pressure, 6 cups water a pound | 7 to 8 min | Then natural release. | IP | ipsoak
- Slow cooker, soaked | Low, or High | 6 to 8 hr, or 4 to 5 hr | | C | slow
- Oven, salt-soaked | 275°F, covered pot | 40 to 60 min | Fewer split skins. | ATK | oven
Great Northern beans | large white beans, white beans, northern beans | one mashes easily between two fingers | 1 pound (2 cups) dry makes about 6 cups cooked. | soak
- Stovetop, soaked | Gentle simmer, water 2 inches over | 45 to 60 min | | UN | stove
- Instant Pot, not soaked | High pressure, 6 cups water a pound | 25 to 30 min | Then 20 min of natural release. | IP+UN | ipdry
- Instant Pot, soaked | High pressure, 6 cups water a pound | 7 to 8 min | Then natural release. | IP | ipsoak
- Slow cooker, soaked | Low, or High | 6 to 8 hr, or 4 to 5 hr | | C | slow
- Oven, salt-soaked | 275°F, covered pot | 40 to 60 min | Fewer split skins. | ATK | oven
cannellini beans | white kidney beans, italian white beans | one mashes easily between two fingers | They have about a third as much of the kidney bean toxin as red kidney beans, so boil them hard before a slow cooker too. | soak
- Stovetop, soaked | Gentle simmer, water 2 inches over | 60 to 90 min | | B | stove
- Instant Pot, not soaked | High pressure, 6 cups water a pound | 30 to 35 min | Then 20 min of natural release. | IP+UN | ipdry
- Instant Pot, soaked | High pressure, 6 cups water a pound | 6 to 9 min | Then natural release. | IP | ipsoak
- Slow cooker, only after boiling | Boil hard 30 min first, then Low or High | 6 to 8 hr, or 4 to 5 hr | | IL+FDA+C | slowkid
chickpeas | garbanzo beans, garbanzos, ceci beans, hummus, dried beans | one mashes easily between two fingers | They take the longest of the common beans. | soak
- Stovetop, soaked | Gentle simmer, 3 cups water for each cup of dry beans | 1½ to 2 hr | | UP | stove
- Instant Pot, not soaked | High pressure, 6 cups water a pound | 35 to 40 min | Then 20 min of natural release. | IP+UN | ipdry
- Instant Pot, soaked | High pressure, 6 cups water a pound | 10 to 15 min | Then natural release. | IP | ipsoak
- Slow cooker, soaked | Low, or High | 6 to 8 hr, or 4 to 5 hr | | C | slow
- Oven, salt-soaked | 275°F, covered pot | 40 to 60 min | Fewer split skins. | ATK | oven
black-eyed peas | blackeye peas, cowpeas, hoppin john, field peas | one mashes easily between two fingers | They don't need soaking. | nosoak
- Stovetop, not soaked | Gentle simmer, water 2 inches over | 30 to 60 min | | DB+C | stoveno
- Instant Pot, not soaked | High pressure, water 2 inches over | 6 to 7 min | Then 20 min of natural release. | IP+UN | ipdry
- Instant Pot, soaked | High pressure, water 2 inches over | 4 to 5 min | Then natural release. | IP | ipsoak
lima beans | butter beans, baby lima beans, large lima beans, dried limas | one mashes easily between two fingers | Large limas are sold as butter beans. | soak
- Stovetop, soaked | Gentle simmer, water 2 inches over | 60 to 90 min large, 45 to 60 baby | | DB+AND | stove
- Instant Pot, not soaked | High pressure, 6 cups water a pound | 12 to 14 min | Then 20 min of natural release. | IP+UN | ipdry
- Instant Pot, soaked | High pressure, 6 cups water a pound | 3 to 6 min | Then natural release. | IP | ipsoak
- Slow cooker, soaked | Low, or High | 6 to 8 hr, or 4 to 5 hr | | C | slow
cranberry beans | borlotti beans, roman beans, october beans | one mashes easily between two fingers | The red streaks fade when they cook. | soak
- Stovetop, soaked | Gentle simmer, water 2 inches over | 45 to 60 min | | DB | stove
- Instant Pot | | No time found | None of the sources here gives one. Start with the pinto bean time and taste. |
- Slow cooker, soaked | Low, or High | 6 to 8 hr, or 4 to 5 hr | | C | slow
small red beans and pink beans | red beans, small red beans, pink beans, mexican red beans, red beans and rice | one mashes easily between two fingers | Not the same as red kidney beans. | soak
- Stovetop, soaked | Gentle simmer, water 2 inches over | 60 to 90 min red, about 60 pink | | ID | stove
- Instant Pot, not soaked | High pressure, 6 cups water a pound | 15 to 25 min | Then natural release. | UP | ipdry
- Instant Pot, soaked | High pressure, 6 cups water a pound | 5 to 8 min | Then natural release. | UP | ipsoak
- Slow cooker, soaked | Low, or High | 6 to 8 hr, or 4 to 5 hr | | C | slow
anasazi beans | anasazi | one mashes easily between two fingers | They cook like pintos. | soak
- Stovetop, soaked | Gentle simmer, water 2 inches over | 1 to 2 hr | | B | stove
- Instant Pot, not soaked | High pressure, 6 cups water a pound | 20 to 25 min | Then 20 min of natural release. | IP+UN | ipdry
- Instant Pot, soaked | High pressure, 6 cups water a pound | 5 to 7 min | Then natural release. | IP | ipsoak
adzuki beans | azuki beans, aduki beans, red bean paste, anko | one mashes easily between two fingers | Small, so they don't need soaking. | nosoak
- Stovetop, not soaked | Gentle simmer, water 2 inches over | About 60 min | | RIC+C | stoveno
- Instant Pot, not soaked | High pressure, water 2 inches over | 16 to 20 min | Then 20 min of natural release. | IP+UN | ipdry
- Instant Pot, soaked | High pressure, water 2 inches over | 4 to 6 min | Then natural release. | IP | ipsoak
mung beans | moong beans, green gram, whole mung | tender | Small, so they don't need soaking. | nosoak
- Stovetop, not soaked | Simmer, 3 cups water to 1 cup beans | About 30 min | | BRM | stoveno
- Instant Pot | High pressure, 3 cups water to 1 cup beans | 3 min firm, 5 min tender | Then 10 min of natural release. | BRM
> Put 1 cup of rinsed mung beans and 3 cups of water in the inner pot.
> Close the lid and turn the valve to Sealing.
> Press Pressure Cook (Manual on older pots), High. Set 3 minutes for firm beans, 5 minutes for tender ones.
> When it beeps, let the pressure come down by itself for 10 minutes, then turn the valve to Venting for the rest.
> Open it and drain.
- Slow cooker | 3 cups water to 1 cup beans, High or Low | 3 hr, or 6 hr | Check near the end. | BRM
> Put 1 cup of rinsed mung beans and 3 cups of water in the slow cooker.
> Cover and cook on High for 3 hours or on Low for 6 hours.
> Taste a few near the end. Drain.
fava beans, dried | dried broad beans, ful, foul medames | one mashes easily between two fingers | | soak
- Stovetop, soaked | Gentle simmer, water 2 inches over | 1 to 2 hr | | B | stove
- Instant Pot | | No time found | Instant Pot's tables don't list fava beans. |
soybeans, dried | soya beans, dried soybeans | tender | They take the longest of all on the stove. | soak
- Stovetop, soaked | Gentle simmer, water 2 inches over | 3 to 4 hr | | RIC | stove
- Instant Pot, not soaked | High pressure, 6 cups water a pound | 35 to 45 min | Then 20 min of natural release. | IP+UN | ipdry
- Instant Pot, soaked | High pressure, 6 cups water a pound | 18 to 20 min | Then natural release. | IP | ipsoak
lentils, brown, green or French | lentils, brown lentils, green lentils, french lentils, puy lentils | tender but still whole | No soaking. French green ones hold their shape best. | nosoak
- Stovetop | Simmer, 2½ cups water to 1 cup lentils | 20 to 40 min | | UP | stoveno
- Instant Pot | High pressure, 2 cups water to 1 cup lentils | 4 to 6 min | USA Pulses says Low pressure 10 to 15 min instead. | IP+UP | iplentil
lentils, red or yellow | red lentils, split red lentils, masoor dal, yellow lentils, moong dal, dal | soft and falling apart | No soaking. They turn to a thick mush, which is what dal and soup want. | nosoak
- Stovetop | Simmer, 2½ cups water to 1 cup lentils | 5 to 10 min | Stir, they stick. | UP | stoveno
- Instant Pot | High pressure, 2 cups water to 1 cup lentils | 1 to 2 min | | IP+UP | iplentil
split peas | green split peas, yellow split peas, pea soup | soft | No soaking. | nosoak
- Stovetop | Simmer, 2 cups water to 1 cup peas | About 30 min | Longer for soup, until they fall apart. | UP | stoveno
- Instant Pot | Low pressure, 2 cups water to 1 cup peas | 10 to 15 min | Then natural release. | UP | iplentil
# Rice
white rice, long grain | rice, white rice, long grain rice, enriched rice | tender, and the water is all soaked in | 1 cup dry makes about 3 cups cooked. Get leftovers into the fridge within 2 hours, and reheat until steaming. | rice
- Stovetop | 2 cups water to 1 cup rice | 15 to 18 min | Don't lift the lid. | R+LU | stove
- Rice cooker | The cooker's cup and water lines | Until it switches to Warm | No lines? Use the stovetop water. | ZO+LU+LF | cooker
- Instant Pot | 1 cup water to 1 cup rice, High | 4 min | Then natural release. | IP | iprice
- Oven | 350°F, 2 cups boiling water to 1 cup rice, covered tight | 25 to 30 min | Good when the oven is on anyway. | R | ovenrice
- Microwave | 2 cups water to 1 cup rice, covered | 5 min High, then 15 min at half power | Then 5 min standing. | R | micro
- Slow cooker | High, 2 cups water to 1 cup rice | 1½ hr | Lundberg doesn't recommend it. | LU | slowrice
white rice, medium grain | calrose, medium grain rice | tender and a little sticky | It sticks together more than long grain. | rice
- Stovetop | 1½ cups water to 1 cup rice | 15 to 18 min | Don't lift the lid. | R+LU | stove
- Rice cooker | The cooker's cup and water lines | Until it switches to Warm | No lines? Use the stovetop water. | ZO+LU+LF | cooker
- Instant Pot | 1 cup water to 1 cup rice, High | 4 min | Then natural release. | IP | iprice
- Oven | 350°F, 1½ cups boiling water to 1 cup rice, covered tight | 25 to 30 min | | R | ovenrice
short-grain, sushi or Japanese rice | sushi rice, japanese rice, short grain rice, koshihikari, onigiri rice | tender, glossy and sticky | Measured in rice cooker cups, which hold 180 ml, or ¾ of a US cup. | japanese
- Rice cooker | Water to the line, or 200 ml for each rice cooker cup | Until it switches to Warm | Let it soak first in a plain on/off cooker. | ZO+JO+LU | cooker
- Stovetop | 2½ cups (600 ml) water to 3 rice cooker cups | 12 to 13 min, then 10 min resting | Cook at least 2 to 3 cups, not 1. | JO
> Put the washed, drained rice and 2½ cups (600 ml) of water in a heavy pot with a tight lid. For 3 rice cooker cups (2¼ US cups) of rice.
> Let it soak 20 to 30 minutes.
> Put the lid on a little crooked, so there's a gap, and heat it on medium. Peek quickly to see when it starts to boil.
> As soon as it boils, turn the heat to low, put the lid on tight, and cook 12 to 13 minutes.
> Lift the lid for a second. If there's still water, cover it and cook a little longer.
> Take it off the heat and leave it covered 10 minutes. Don't peek.
> Fluff it with a rice paddle.
- Instant Pot | 1¼ cups water to 1 cup rice, Rice button | Rice button, then 10 min natural release | From an owner's report on Instant Pot's site, not a tested chart. | IP
> Put the washed rice and 1¼ cups of water for each cup of rice in the inner pot. Never fill it past the halfway mark.
> Close the lid and turn the valve to Sealing.
> Press the Rice button.
> When it beeps, let the pressure come down by itself for 10 minutes, then turn the valve to Venting for the rest.
> Open it and fluff.
jasmine rice | thai jasmine, fragrant rice, thai rice | tender, soft and a little sticky | US-grown jasmine takes a little more water than Thai. | rice
- Stovetop | 1¾ cups water to 1 cup rice, or 2 cups for US-grown | 15 to 20 min | | B+R+LU | stove
- Rice cooker | The cooker's cup and water lines | Until it switches to Warm | No lines? Use the stovetop water. | ZO+LU+LF | cooker
- Instant Pot | 1 cup water to 1 cup rice, High | 3 to 5 min | Then natural release. | IP | iprice
- Oven | 350°F, 1¾ cups boiling water to 1 cup rice, covered tight | 25 to 30 min | | R | ovenrice
basmati rice | indian rice, biryani rice, white basmati | long, separate and fluffy | Tilda's packet says soaking it 30 minutes first gives the best grains. | basmati
- Stovetop, covered | 2 cups water to 1 cup rice, low heat | 10 to 12 min, then 3 min resting | Use the same cup for the water as the rice. | TI
> Put the rinsed rice in a pot with a lid. Add twice as much cold water as rice, using the same cup: 2 cups of water for 1 cup of rice.
> Bring it to a boil over high heat.
> Stir once, put the lid on, and turn the heat to low.
> Cook 10 to 12 minutes. Don't stir it again.
> Take it off the heat and leave the lid on 3 minutes.
> Fluff it with a fork.
- Like pasta | Lots of boiling water, uncovered, medium heat | 10 to 12 min, then 3 min resting | Drained like pasta. | TI
> Bring at least 2 cups (500 ml) of water to a boil for each cup of rice. More water is fine.
> Add the rinsed rice and stir.
> Boil it uncovered over medium heat 10 to 12 minutes, until a grain is tender when you bite it.
> Pour it into a strainer and drain.
> Put it back in the pot, cover it, and leave it 3 minutes.
> Fluff it with a fork.
- Instant Pot | 1 cup water to 1 cup rice, High | 4 to 8 min | Then natural release. | IP | iprice
- Rice cooker | The cooker's cup and water lines | Until it switches to Warm | No lines? Use the stovetop water. | ZO+LU+LF | cooker
parboiled rice | converted rice, uncle ben's, ben's original, easy cook rice | tender, separate and fluffy | It's steamed before it's milled, so it stays firm and separate. No rinsing. 1 cup makes 3 to 4 cups. | none
- Stovetop | 2¼ cups water to 1 cup rice | 20 min, then 5 min covered | | BO+R | stoveparb
- Oven | 350°F, 2¼ cups boiling water to 1 cup rice, covered tight | 30 to 40 min | | R | ovenrice
- Microwave | 2¼ cups water to 1 cup rice, covered | 5 min High, then 20 min at half power | Then 5 min standing. | R | micro
- Instant Pot | 1 cup water to 1 cup rice, Rice button | Rice button | Instant Pot says its Rice button is made for white or parboiled rice. It gives no minutes. | IP
> Put the rice and the same amount of water in the inner pot. Never fill it past the halfway mark.
> Close the lid and turn the valve to Sealing.
> Press the Rice button. It picks the time by itself.
> Turn Keep Warm off if your pot lets you.
> When it beeps, let the pressure come down by itself for at least 10 minutes before you touch the valve. Then turn it to Venting for the rest.
> Open it and fluff.
brown rice | whole grain rice, long grain brown, short grain brown, brown basmati, brown jasmine | tender with a little chew | 1 cup dry makes 3 to 4 cups cooked. | brown
- Stovetop | 2¼ cups water to 1 cup rice | 40 to 45 min | Short grain: 2 cups water, about 40 min. | R+US+LU | stove
- Like pasta | 12 cups boiling water to 1 cup rice, uncovered | 30 min, then 10 min steaming | Saveur's test kitchen found it the most reliable way. | SV+FDA | pasta
- Instant Pot | 1 cup water to 1 cup rice, High | 22 to 28 min | 1¼ cups water if you like it softer. Then natural release. | IP | iprice
- Rice cooker | The brown rice line | Until it switches to Warm | Let it soak first in a plain on/off cooker. | ZO+LU | cooker
- Oven | 350°F, 2¼ cups boiling water to 1 cup rice, covered tight | 50 to 60 min | | R | ovenrice
- Microwave | 2¼ cups water to 1 cup rice, covered | 5 min High, then 20 min at half power | Then 5 min standing. | R | micro
- Slow cooker | High, 2 cups water to 1 cup rice | 2½ hr | Lundberg doesn't recommend it. | LU | slowrice
wild rice | minnesota wild rice, wild rice blend | tender and chewy, and some grains split open | It's the seed of a grass, not really rice. | wild
- Stovetop | 3 cups water to 1 cup rice | 40 to 50 min | Drain off any water that's left. | R+LU | stove
- Instant Pot | 2 cups water to 1 cup rice, High | 20 to 25 min | Instant Pot's own guide says 25 to 30 min for a wild rice mix. | IP | iprice
black rice | forbidden rice, purple rice, black japonica | tender with a little chew | It turns the water purple. | brown
- Stovetop | 1¾ to 2 cups water to 1 cup rice | 30 to 45 min | | US+LU | stove
- Instant Pot | 1 cup water to 1 cup rice, High | No time found | Lundberg gives the water but not the minutes. It's cooked like brown rice, so start at 22 minutes and taste. | LU
red rice | bhutanese red rice, wehani, himalayan red rice | tender with a little chew | | brown
- Stovetop | 1¾ cups water to 1 cup rice, a pinch of salt | 30 min, then a few min covered | | LF+LU | stove
- Rice cooker | Same water as the stovetop | Until it switches to Warm | | LF+LU | cooker
- Instant Pot | 1 cup water to 1 cup rice, High | No time found | Lundberg gives the water but not the minutes. Start at the brown rice time and taste. | LU
arborio rice, risotto | risotto, carnaroli, arborio | creamy, and tender with a little firmness in the middle | It's made to be stirred. Don't make it like plain rice. | none
- Risotto, stovetop | About 4 cups hot broth to 1 cup rice, added a little at a time | 20 to 30 min | Stir often. | R
> Heat 4 cups of broth in a pot until it simmers, then turn it to low so it stays hot. Have more broth or hot water ready, because you may need more.
> In a wide pot over medium heat, melt 1 tablespoon of butter or oil. Add a chopped onion if you like and cook it until soft.
> Add 1 cup of arborio rice and stir until it's coated and the edges of the grains look see-through.
> Pour in about 1 cup of the hot broth. Stir often until the rice has soaked it up.
> Add more, about ½ cup at a time, and stir until each one is soaked up before you add the next.
> After about 20 minutes, start tasting. It's done when it's creamy and the rice is tender but still a little firm in the middle. That's usually 20 to 30 minutes.
> Take it off the heat, stir in grated Parmesan and a little butter if you like, and serve it right away, because it keeps thickening.
sticky rice | glutinous rice, sweet rice, thai sticky rice, khao niaw, mochi rice | soft, chewy and sticky, with no hard grains in the middle | Buy rice labeled Thai glutinous, sweet or sticky rice. Other rice won't work. It's steamed, not boiled. | sticky
- Steamed | Steamer basket over boiling water, lined with damp cheesecloth | 15 min, turn it over, 15 min more | Keep it warm no more than 2 hours or it hardens. | FN+ATK
> Bring a few inches of water to a boil in a pot that your steamer basket sits on. The water must not touch the basket.
> Wet a piece of cheesecloth or a thin clean towel, wring it out, and line the basket with it.
> Spread the drained rice on the cloth and fold the cloth over the top.
> Set the basket on the pot, cover it with a lid, and keep the water boiling over medium heat.
> Steam 15 minutes.
> Turn the bundle of rice over, so the top is now on the bottom. Cover and steam 15 minutes more.
> Taste from the middle. It should be soft and chewy all the way through. If the middle is still hard, steam a few more minutes and taste again.
> Let it stand, covered, 10 to 15 minutes before serving.
instant rice | minute rice, quick rice, instant white rice, instant brown rice | tender, and the water is gone | It's already cooked, then dried, so it only needs soaking in hot water. 1 cup makes 2 cups. | none
- Stovetop, white | 1 cup water to 1 cup rice | 5 min off the heat | | MR |
> Bring 1 cup of water to a boil for each cup of rice.
> Stir in the rice, put the lid on, and take the pot off the heat.
> Wait 5 minutes, until the water is soaked up.
> Fluff it with a fork.
- Stovetop, brown | 1 cup water to 1 cup rice | 10 min simmering | | MR
> Put the rice and the same amount of water in a pot.
> Bring it to a boil, then turn the heat to medium and put the lid on.
> Simmer 10 minutes, until the water is soaked up.
> Fluff it with a fork.
- Microwave, white | 1 cup water to 1 cup rice, covered | 6 min for 1 cup, 8 for 2, 10 for 3 | Then 5 min standing. | MR
> Put the rice and the same amount of water in a microwave-safe bowl, and cover it.
> Microwave on High: 6 minutes for 1 cup of rice, 8 for 2 cups, 10 for 3 cups. Microwaves differ.
> Wait 5 minutes, until the water is soaked up.
> Fluff it with a fork.
# Pasta, oatmeal and the rest
pasta | spaghetti, macaroni, noodles | Tender with a little bite |
- Stovetop | 4 quarts water a pound | 8 to 12 min | Check the box and taste it 2 minutes early.
- Pressure cooker | High, water just over the top | Half the box time, minus 1 min | Release carefully. It foams.
- Microwave | High, water 2 inches over, in a big bowl | Box time plus 3 to 4 min |
- In the sauce | Simmer, with 1½ cups more liquid | Box time plus 2 to 3 min | One pot. Stir it often.
oatmeal | oats, porridge, steel cut oats | Creamy |
- Stovetop | 2 cups water a cup rolled, 4 a cup steel-cut | 5 min rolled, 20 to 30 steel-cut |
- Microwave | High, ½ cup rolled oats to 1 cup water | 1½ to 2½ min | In a deep bowl.
- Pressure cooker | High, 3 cups water a cup steel-cut | 4 min | Release by itself for 15 minutes.
- Slow cooker | Low, 4 cups water a cup steel-cut | 6 to 8 hr | Grease the pot.
- Overnight | In the fridge, equal milk and rolled oats | 6 hr or more | No cooking.
frozen food | frozen pizza, nuggets, frozen vegetables | What the box says | From the oven directions on the box.
- Air fryer | Same heat, or 25°F less | About half to three quarters of the oven time | Shake or turn it.
- Skillet | Medium, covered | 8 to 12 min | Good for pizza slices and pierogi.
leftovers | reheating, reheat | 165°F all through | Bring soups and gravy to a boil. Don't reheat in a slow cooker. | 
- Microwave | Medium-high, covered, with a splash of water | 2 to 4 min a plate | Stir halfway and let it stand.
- Oven | 325 to 350°F, covered | 15 to 25 min | Casseroles and meat.
- Air fryer | 350 to 375°F | 3 to 6 min | Pizza, fries and fried chicken.
- Skillet | Medium, covered | 5 to 8 min | Pizza gets a crisp bottom with a few drops of water and a lid.
`;
const TOOLTEXT = `
oven | no oven, broken oven, baking without an oven
- Air fryer or toaster oven | Small cakes, roasts, cookies | Lower the heat by 25°F, check at 80% of the time, and use pans that leave space around them.
- Slow cooker | Cakes, bread, casseroles, roasts | Line it with parchment, lay a towel under the lid for drips, and cook on high. A cake takes 2 to 3 hours.
- Covered grill | Pizza, roasts, casseroles | Light one side, put the food on the other, and close the lid. Use a thermometer.
- Heavy pot with a lid on the stove | Bread, cake, baked pasta | Set a rack or foil ring inside, heat it on medium-low for 10 minutes, put the pan on the rack, and cover.
- Skillet | Flatbread, cornbread, cookies, pizza | Low heat, covered, and turn it once.
grill | no grill, barbecue, bbq grill, grilling indoors
- Broiler | Steaks, chicken, vegetables, kebabs | Set the rack 4 to 6 inches from the heat, heat it for 5 minutes, and turn once. It's a grill upside down.
- Cast-iron or grill pan | Steaks, burgers, fish | Heat it for 5 minutes until it just smokes, and turn the fan on.
- Oven at 425 to 450°F | Chicken, sausage, vegetables | On a rack over a pan. Add smoked paprika for the taste.
air fryer | no air fryer
- Oven with a rack | Anything | Add 25°F and about 20% more time. Put the food on a rack over a pan so air gets under it. Use the convection fan if you have one.
- Skillet with a little oil | Breaded food, potatoes | Medium heat, turning once.
slow cooker | crock pot, crockpot, no slow cooker
- Covered pot in the oven | Stews, roasts, beans | 325°F. 8 hours on low is about 2 to 3 hours. Add ½ to 1 cup more liquid.
- Pot on the stove | Soups, stews, chili | Lowest simmer, covered. Stir now and then.
- Pressure cooker | Roasts, beans, stews | 8 hours on low, or 4 on high, is about 25 to 30 minutes for meat in pieces. Use 1 to 2 cups of liquid. | C
pressure cooker | instant pot, no pressure cooker, instapot
- Covered pot on the stove | Beans, stews, soup | Three to four times as long, with about 1 cup more liquid.
- Slow cooker | Stews, pulled meat | 25 to 30 minutes under pressure is about 8 hours on low or 4 on high. | C
- Oven, covered | Roasts, ribs, beans | 325°F, three to four times as long.
microwave | no microwave
- Small pan on low | Reheating, melting butter | Add a splash of water and cover it.
- Oven at 325 to 350°F, covered | Leftovers, casseroles | 15 to 25 minutes, until 165°F.
- Bowl over hot water | Melting chocolate, softening butter | The water shouldn't touch the bowl.
Dutch oven | heavy pot, enameled pot
- Any oven-safe pot with a tight lid | Braises, bread | Use foil under a loose lid.
- Slow cooker | Stews, braises | Brown the meat in a pan first.
- Baking sheet with a pan of hot water below | Crusty bread | The steam does what the lid does.
stand mixer | hand mixer, electric mixer, no mixer
- Wooden spoon | Cookies, cakes | Start with very soft butter, and beat it with the sugar for 5 minutes until it's pale.
- Whisk | Whipped cream, egg whites | Chill the bowl for cream. Cream takes 5 minutes, and whites take 10.
- Hands | Bread dough | Knead for 10 to 12 minutes, until it stretches thin without tearing.
- Jar with a tight lid | Whipped cream | Fill it one third and shake for 3 to 5 minutes.
blender | immersion blender, no blender
- Food processor | Soup, sauces, smoothies | In batches. Add liquid slowly.
- Potato masher and strainer | Soup, baby food | Cook it very soft, mash, then push it through.
food processor | no food processor
- Knife or box grater | Vegetables, cheese, butter for pastry | Freeze butter for 20 minutes and grate it into the flour.
- Blender | Pesto, hummus, crumbs | Short pulses.
- Zip bag and rolling pin | Crumbs, nuts | Leave a corner open for air.
rolling pin | no rolling pin
- Wine bottle, full and cold | Pie dough, cookies | Take the label off and flour it.
- Straight glass or can | Small pieces | Roll from the middle out.
- Hands | Press-in crusts, pizza | Press the dough in the pan.
double boiler | bain marie, melting chocolate
- Heat-safe bowl over a pot | Chocolate, custard, hollandaise | An inch of barely simmering water that doesn't touch the bowl. Keep water out of chocolate.
- Microwave | Chocolate | Half power, in 30-second bursts. Stir every time, and stop while there are still a few lumps.
steamer basket | steamer, no steamer
- Metal colander in a pot | Vegetables, dumplings | Set it above the water and cover it.
- Three balls of foil and a plate | Fish, dumplings | The balls hold the plate above an inch of water.
- Microwave dish | Vegetables | 2 Tbsp of water, covered.
sifter | flour sifter
- Fine strainer | Flour, powdered sugar, cocoa | Tap the side.
- Whisk | Flour | 30 seconds of whisking breaks the lumps.
pastry cutter | pastry blender
- Two knives or a fork | Pie crust, biscuits | Cut across each other until the pieces are like peas.
- Box grater | Pie crust, biscuits | Grate frozen butter in and toss it.
pizza stone | baking stone, pizza peel
- Baking sheet, upside down | Pizza, bread | Heat it in the oven for 20 minutes first. Slide the pizza on with parchment.
- Cast-iron skillet | Pizza, flatbread | Heat it on the stove, build the pizza in it, then bake at 475°F.
springform pan | cheesecake pan
- Cake pan or pie dish, lined with parchment or foil | Cheesecake | Leave long ends to lift it out once it's cold.
muffin tin | cupcake pan, muffin pan
- Loaf or square pan | Muffins, cupcakes | 45 to 60 minutes for a loaf, at the same heat.
- Foil cups or doubled paper cups on a sheet pan | Muffins | Pack them close so they hold each other.
- Jar lid rings with paper cups | Muffins | Set the rings on a sheet pan.
Bundt pan | tube pan, angel food pan
- Two loaf pans or two 9-inch rounds | Cakes | Start checking 15 minutes early.
- Round cake pan with an oven-safe glass or can in the middle | Cakes | Grease the outside of the can. Not for angel food.
roasting pan with rack | roasting rack
- Thick slices of onion and carrot | Chicken, roasts | Lay the meat on top. They make the gravy too.
- Rope of foil, coiled | Turkey, roasts | Holds it off the bottom.
wok | no wok
- Largest skillet | Stir-fry | Very hot, and in small batches so it doesn't steam.
cast-iron skillet | cast iron
- Heavy stainless steel pan | Searing, cornbread | Heat it well before adding oil. Nonstick isn't safe at searing heat.
rice cooker | no rice cooker
- Pot with a tight lid | Rice | 15 to 18 minutes on the lowest heat, then 10 minutes off it.
- Oven | Rice for a crowd | 375°F, boiling water, covered tight, for 25 minutes.
deep fryer | frying
- Heavy, deep pot | Chicken, fries, doughnuts | Never more than half full of oil. Use a thermometer and keep a lid nearby.
- Air fryer or 425°F oven | Breaded food | Spray it with oil. Lighter and not as crunchy.
smoker | smoking meat
- Grill with wood chips in foil | Ribs, pork, chicken | Soak the chips, wrap them in foil with holes, and set them over the flame. Keep the grill at 225 to 250°F.
- Oven with smoked paprika and liquid smoke | Pulled pork, ribs | 275°F, covered.
kitchen scale | food scale, weighing without a scale
- Measuring cups | Anything | Use the cups to grams calculator here. Spoon flour into the cup and level it.
- Package weights | Butter, meat, cheese | A stick of butter is 4 oz. Cut a 1 lb pack in quarters.
measuring cups | measuring spoons, no measuring cups
- Coffee mug | A rough cup | Most hold 10 to 12 oz, so fill it about three quarters.
- Your hand | Rough spoonfuls | Thumb tip is about 1 tsp, a whole thumb about 1 Tbsp, a fist about 1 cup.
- Water bottle | Liquids | A 16.9 oz bottle is a bit over 2 cups.
food thermometer | meat thermometer, instant read thermometer
- Nothing is as safe | Meat and poultry | There's no safe swap. Color and clear juices can fool you. Until you have one, cut meat small and cook it well past done, or braise it for hours.
candy thermometer | sugar thermometer
- Cold water test | Candy, caramel, jam | Drop a little syrup in cold water and feel it. See Candy stages under Look it up.
piping bag | pastry bag, frosting bag
- Zip bag with a corner cut off | Frosting, deviled eggs | Stand it in a glass to fill it.
cooling rack | wire rack
- Oven or toaster oven rack, taken out | Cookies, bread | Before heating the oven.
- Chopsticks or clean egg cartons | Cookies | Anything that lets air under.
parchment paper | baking paper, parchment
- Greased and floured pan | Cookies, cakes | Cookies spread more.
- Silicone mat | Cookies | Same use.
- Foil, greased | Roasting | Never wax paper in the oven. It smokes and can burn.
aluminum foil | foil, tin foil
- Lid, or a baking sheet on top | Covering dishes | Use oven mitts.
- Parchment | Packets for fish | Fold the edges tight.
plastic wrap | cling film
- Plate on top of the bowl | Fridge | Or a lid, or a damp towel for dough.
cheesecloth | straining cloth
- Coffee filter, clean cotton towel or pillowcase | Straining, yogurt, broth | Rinse the soap out first.
colander | strainer
- Pot lid, left open a crack | Pasta, potatoes | Use mitts and pour away from you.
- Slotted spoon or tongs | Pasta, vegetables | Keeps the cooking water.
garlic press | mincing garlic
- Flat of a knife and salt | Garlic | Crush it, sprinkle salt, and scrape it to a paste.
- Fine grater | Garlic, ginger | Watch your fingers.
meat mallet | meat tenderizer
- Rolling pin or small heavy pan | Cutlets | Between two sheets of plastic, from the middle out.
mortar and pestle | spice grinder
- Coffee grinder | Spices | Clean it by grinding dry rice.
- Bottom of a heavy pan | Peppercorns, seeds | Press and rock it.
whisk | no whisk
- Two forks held together | Eggs, dressing, batter |
- Jar with a lid | Dressing, gravy slurry | Shake it.
potato masher | mashing potatoes
- Fork or sturdy whisk | Potatoes, beans | Cook them very soft. Never a blender for potatoes, or they turn to glue.
can opener | no can opener
- Spoon | Cans | Rub the tip hard on the inside edge of the rim until it wears through, then pry the lid. Watch the sharp edge. Throw out a can that was bulging, leaking or badly dented.
corkscrew | wine opener
- Long screw and pliers | Corks | Turn it in, leave half an inch, and pull.
salad spinner | drying lettuce
- Clean towel or pillowcase | Greens | Roll them up, or gather the ends and swing it outside.
toaster | no toaster
- Skillet or broiler | Bread, bagels | 2 minutes a side in a dry pan. Don't walk away from a broiler.
bread machine | bread maker
- Hands and an oven | Bread | Mix, knead for 10 minutes, rise until double, shape, rise again, and bake at 375°F for 30 to 35 minutes, until it's 190 to 200°F inside.
ice cream maker | homemade ice cream
- Freezer and a fork | Ice cream | Freeze in a shallow pan and stir hard every 30 minutes for 3 hours.
- Whipped cream and condensed milk | Ice cream | Fold a 14 oz can into 2 cups of cream, whipped. Freeze for 6 hours.
kitchen string | cooking twine, butchers twine
- Toothpicks | Stuffed meat, roasts | Count them in and out. Strips of foil work too.
skewers | kebab sticks
- Sheet pan | Kebabs | Roast the pieces loose at 425°F. Soak wooden skewers for 30 minutes.
splatter guard | splatter screen
- Colander, upside down | Frying | Lets the steam out.
vacuum sealer | freezer bags
- Zip bag in a bowl of water | Freezing meat | Lower the open bag until the water pushes the air out, then close it. Keep the opening above the water.
`;
// "@ title | other words | source", then "! a note", then a header row and rows split with |. A table with one column is a list.
const LOOKTEXT = `
@ Safe cooking temperatures | internal temperature, done, meat temperature, how hot | U
! Check the thickest part with a thermometer, away from bone.
Food | Cook to
Chicken, turkey and other poultry, whole, parts or ground | 165°F (74°C)
Ground beef, pork, veal and lamb | 160°F (71°C)
Beef, pork, veal and lamb steaks, chops and roasts | 145°F (63°C), then rest 3 minutes
Fresh ham | 145°F (63°C), then rest 3 minutes
Fully cooked ham, to reheat | 140°F (60°C)
Fish | 145°F (63°C), or until it flakes
Shrimp, crab, lobster and scallops | Until the flesh is pearly or white, not see-through
Clams, oysters and mussels | Until the shells open. Throw out any that stay shut
Eggs | Until the yolk and white are firm
Egg dishes, like quiche | 160°F (71°C)
Stuffing and casseroles | 165°F (74°C)
Leftovers | 165°F (74°C)
@ How long food keeps | fridge, freezer, storage, refrigerator, shelf life, how long is it good | U
! For a fridge at 40°F or below and a freezer at 0°F. Frozen food stays safe longer than this. These freezer times are for the best taste.
Food | Fridge | Freezer
Ground meat | 1 to 2 days | 3 to 4 months
Steaks | 3 to 5 days | 6 to 12 months
Chops | 3 to 5 days | 4 to 6 months
Roasts | 3 to 5 days | 4 to 12 months
Whole chicken or turkey | 1 to 2 days | 1 year
Chicken or turkey pieces | 1 to 2 days | 9 months
Raw sausage | 1 to 2 days | 1 to 2 months
Bacon | 7 days | 1 month
Hot dogs, opened | 1 week | 1 to 2 months
Hot dogs, unopened | 2 weeks | 1 to 2 months
Lunch meat, opened or from the deli | 3 to 5 days | 1 to 2 months
Lunch meat, unopened | 2 weeks | 1 to 2 months
Cooked meat or poultry | 3 to 4 days | 2 to 6 months
Chicken nuggets or patties | 3 to 4 days | 1 to 3 months
Soups and stews | 3 to 4 days | 2 to 3 months
Pizza | 3 to 4 days | 1 to 2 months
Egg, chicken, ham, tuna or macaroni salad | 3 to 5 days | Doesn't freeze well
Eggs, in the shell | 3 to 5 weeks | Beat them first, then 12 months
Egg whites, raw | 2 to 4 days | 12 months
Egg yolks, raw | 2 to 4 days | Doesn't freeze well
Hard-boiled eggs | 1 week | Don't freeze
Quiche | 3 to 4 days | 1 to 2 months
Pumpkin or pecan pie | 3 to 4 days | 1 to 2 months
Custard pie | 3 to 4 days | Don't freeze
@ Milk, cheese and other fridge foods | dairy storage, butter, condiments, how long |
! Ordinary kitchen guidance, once opened. Mold on hard cheese can be cut off with an inch around it. Throw out soft cheese, yogurt, bread and jam with mold.
Food | Fridge | Freezer
Milk | 5 to 7 days | 3 months. Shake it after thawing
Butter | 1 to 3 months | 6 to 9 months
Hard cheese, like cheddar | 3 to 4 weeks | 6 months. It gets crumbly
Soft cheese, like cream cheese | 1 to 2 weeks | Only for cooking
Shredded cheese | 5 to 7 days | 3 to 4 months
Sour cream or yogurt | 1 to 2 weeks | Turns watery
Heavy cream | 5 to 7 days | 3 months. Won't whip well
Ketchup or mustard | 6 months to a year | Not needed
Mayonnaise | 2 months | Don't freeze
Salsa | 5 to 7 days | 2 months, for cooking
Pasta sauce, opened | 4 to 5 days | 3 to 6 months
Broth, opened | 3 to 4 days | 3 to 6 months
Tofu, opened | 3 to 5 days, in fresh water | 3 months. It gets chewier
Fresh herbs | 1 week, stems in water | 6 months, chopped in oil
@ Cans and dry food | pantry shelf life, canned food, expired, dry goods | U
! The can times come from the USDA, and the rest are ordinary guidance for the best quality, stored cool and dry. Throw out cans that bulge, leak, spurt, or are deeply dented or rusted.
Food | Best within
Canned tomatoes, fruit and other acidic food | 12 to 18 months
Canned meat, vegetables and beans | 2 to 5 years
White rice | 2 years or more, sealed
Brown rice | 6 months. 12 in the fridge
Dry pasta | 2 years
Dried beans | 1 to 2 years. Older ones are safe but stay tough
All-purpose flour | 8 to 12 months. 2 years frozen
Whole wheat flour | 3 months. 6 to 12 in the freezer
Sugar | Doesn't go bad
Honey | Doesn't go bad. Warm it if it turns solid
Oil | 6 to 12 months, or when it smells like crayons
Ground spices | 2 to 3 years. Whole ones 4
Baking powder | 6 to 12 months once open. Test it: ½ tsp should fizz hard in hot water
Baking soda | Test it: a pinch should fizz in vinegar
Yeast, dry | 4 months open in the fridge, longer frozen. Test it in warm water with sugar
Nuts | 1 to 3 months. A year in the freezer
Peanut butter | 2 to 3 months open
@ What the dates mean | expiration date, best by, sell by, use by, expired |
! In the US these dates are about quality, not safety. Only baby formula has to carry a real one. Go by how it was stored and by look and smell, but never taste food to find out.
Word | Meaning
Best by, or best if used by | When it tastes best. Often fine after
Sell by | For the store. You have days or weeks after it
Use by | Last day for the best quality. On baby formula, don't use it after
Freeze by | When to freeze it for the best quality
@ The 2-hour rule and leftovers | leftovers, danger zone, left out, how long can food sit out | U
Rule
Put food away within 2 hours. 1 hour if it's over 90°F, like a picnic or a hot car.
Germs grow fast between 40°F and 140°F. Keep cold food under and hot food over.
Cool big pots in shallow containers, 2 inches deep or less, so they chill quickly.
Eat leftovers within 3 to 4 days, or freeze them.
Reheat to 165°F, and bring soup, sauce and gravy to a boil.
Reheat on the stove, in the oven or the microwave. A slow cooker warms too slowly.
@ Thawing | defrost, frozen meat, how to thaw, thaw | U
! Never thaw meat on the counter. Meat can be cooked from frozen too: allow at least half as much time again.
Way | How long | After that
In the fridge | About 24 hours for each 4 to 5 lb | Poultry and ground meat keep 1 to 2 days more. You can freeze it again
In cold water, in a leakproof bag | About 30 minutes a pound. Change the water every 30 minutes | Cook it right away
In the microwave | See your microwave | Cook it right away
Whole turkey in the fridge, 4 to 12 lb | 1 to 3 days | Cook within 2 days
Whole turkey in the fridge, 12 to 16 lb | 3 to 4 days | Cook within 2 days
Whole turkey in the fridge, 16 to 20 lb | 4 to 5 days | Cook within 2 days
Whole turkey in the fridge, 20 to 24 lb | 5 to 6 days | Cook within 2 days
@ Turkey | thanksgiving, roast turkey, whole turkey | U
! Oven at 325°F, until it's 165°F in the thigh, the wing and the thickest part of the breast. Allow at least half as much time again if it's frozen.
Weight | Not stuffed | Stuffed
4 to 6 lb breast | 1½ to 2¼ hours | 
6 to 8 lb | 2¼ to 3¼ hours | 2½ to 3½ hours
8 to 12 lb | 2¾ to 3 hours | 3 to 3½ hours
12 to 14 lb | 3 to 3¾ hours | 3½ to 4 hours
14 to 18 lb | 3¾ to 4¼ hours | 4 to 4¼ hours
18 to 20 lb | 4¼ to 4½ hours | 4¼ to 4¾ hours
20 to 24 lb | 4½ to 5 hours | 4¾ to 5¼ hours
@ Roasting times | roast, minutes per pound, beef roast, pork roast, lamb | U
! A guide for planning. A thermometer tells you when it's done.
Cut | Oven | Time
Beef rib roast, bone-in, 4 to 6 lb | 325°F | 23 to 25 min a pound
Beef rib roast, boneless, 4 to 6 lb | 325°F | 28 to 33 min a pound
Beef round or rump, 2½ to 4 lb | 325°F | 30 to 35 min a pound
Beef tenderloin, 4 to 6 lb | 425°F | 45 to 60 min in all
Pork loin, 2 to 5 lb | 325°F | 20 to 30 min a pound
Pork tenderloin, ½ to 1½ lb | 425°F | 20 to 30 min in all
Lamb leg, bone-in, 5 to 9 lb | 325°F | 20 to 25 min a pound
Lamb leg, boneless, 4 to 7 lb | 325°F | 25 to 30 min a pound
Fresh ham, whole, 10 to 14 lb | 325°F | 18 to 20 min a pound
Fresh ham, half, 5 to 7 lb | 325°F | 22 to 25 min a pound
Cooked ham, whole, 10 to 14 lb | 325°F | 15 to 18 min a pound
Cooked ham, half, 5 to 7 lb | 325°F | 18 to 24 min a pound
Cooked ham, spiral cut, 7 to 9 lb | 325°F | 10 to 18 min a pound
Whole chicken, 5 to 7 lb | 350°F | 2 to 2¼ hours
@ When the power goes out | power outage, blackout, storm, freezer thawed, no electricity | U
What to do
Keep the doors shut. A fridge stays cold about 4 hours. A full freezer holds about 2 days, and a half-full one about 1 day.
Put a thermometer in each. 40°F or below is safe for the fridge.
Throw out meat, fish, eggs, milk, soft cheese and leftovers that were above 40°F for 2 hours or more.
Frozen food with ice crystals still in it, or at 40°F or below, can be frozen again.
These are usually fine: butter, hard cheese, whole fruit and vegetables, ketchup, mustard, jam, bread and peanut butter.
Never taste food to see if it's safe. When in doubt, throw it out.
Never run a grill, camp stove or generator indoors or in a garage. The fumes can kill.
To get ready, freeze bottles of water to fill the gaps, and group food together so it stays cold.
@ Kitchen fire and burns | grease fire, burn, emergency, smoke, on fire |
What to do
Grease fire: turn off the heat and slide a lid or baking sheet over the pan. Leave it until it's cold. Never use water, and never carry the pan.
A very small grease fire can be smothered with plenty of baking soda or salt. Never flour, which can burst into flame.
Oven or microwave fire: turn it off and keep the door shut until it's out.
If it's spreading, get everyone out, close the door behind you, and call 911.
A small burn: hold it under cool running water for 10 to 20 minutes. No ice, butter or oil. Cover it loosely.
Get medical help for a burn that's bigger than your palm, deep, white or charred, or on the face, hands, feet or groin.
If someone swallows something harmful, call Poison Help in the US at 1-800-222-1222. If they can't breathe or won't wake up, call 911.
@ Measures | conversions, tablespoons in a cup, cups in a quart, how many |
This | Is the same as
1 Tbsp | 3 tsp
⅛ cup | 2 Tbsp, or 1 fl oz
¼ cup | 4 Tbsp, or 2 fl oz
⅓ cup | 5 Tbsp + 1 tsp
½ cup | 8 Tbsp, or 4 fl oz
⅔ cup | 10 Tbsp + 2 tsp
¾ cup | 12 Tbsp, or 6 fl oz
1 cup | 16 Tbsp, 8 fl oz, or 237 ml
1 pint | 2 cups, or 473 ml
1 quart | 4 cups, 2 pints, or 946 ml
1 gallon | 16 cups, 4 quarts, or 3.8 L
1 pound | 16 oz, or 454 g
1 oz | 28 g
1 kg | 2.2 lb
1 jigger or shot | 1½ fl oz, or 3 Tbsp
A pinch | About 1/16 tsp
A dash | About ⅛ tsp
1 stick of butter | 8 Tbsp, ½ cup, 4 oz, or 113 g
@ Half and double a measure | halve a recipe, half of, double, third of |
Amount | Half | A third | Double
1 cup | ½ cup | ⅓ cup | 2 cups
¾ cup | 6 Tbsp | ¼ cup | 1½ cups
⅔ cup | ⅓ cup | 3 Tbsp + 1½ tsp | 1⅓ cups
½ cup | ¼ cup | 2 Tbsp + 2 tsp | 1 cup
⅓ cup | 2 Tbsp + 2 tsp | 1 Tbsp + 2¼ tsp | ⅔ cup
¼ cup | 2 Tbsp | 1 Tbsp + 1 tsp | ½ cup
1 Tbsp | 1½ tsp | 1 tsp | 2 Tbsp
1 tsp | ½ tsp | ⅓ tsp | 2 tsp
½ tsp | ¼ tsp | A big pinch | 1 tsp
1 egg | Beat it and use 2 Tbsp | Beat it and use 1 Tbsp | 2 eggs
@ Recipes from other countries | uk, metric, australia, british, gas mark, imperial |
There | Here
UK tablespoon | 15 ml, the same as a US one
Australian tablespoon | 20 ml, or 4 tsp
Metric cup | 250 ml, or 1 cup + 1 Tbsp
UK pint | 568 ml, or about 2⅓ cups
Caster sugar | Superfine sugar
Icing sugar | Powdered sugar
Plain flour | All-purpose flour
Strong flour | Bread flour
Self-raising flour | Self-rising flour
Wholemeal | Whole wheat
Bicarbonate of soda | Baking soda
Cornflour | Cornstarch
Double cream | Heavy cream, but thicker
Single cream | Light cream
Mince | Ground meat
Gammon | Ham
Rasher | Slice of bacon
Prawns | Shrimp
Courgette | Zucchini
Aubergine | Eggplant
Coriander leaves | Cilantro
Rocket | Arugula
Swede | Rutabaga
Spring onion | Green onion
Broad beans | Fava beans
Treacle | Molasses
Digestive biscuits | Graham crackers
Grill | Broil
@ Oven temperatures | gas mark, celsius, slow oven, moderate oven, hot oven, convection |
! For a fan or convection oven, set it 25°F (about 15 to 20°C) lower.
Oven | °F | °C | Gas mark
Very low | 225 | 110 | ¼
Very low | 250 | 120 | ½
Low or slow | 275 | 140 | 1
Low or slow | 300 | 150 | 2
Moderately low | 325 | 160 | 3
Moderate | 350 | 180 | 4
Moderate | 375 | 190 | 5
Moderately hot | 400 | 200 | 6
Hot | 425 | 220 | 7
Hot | 450 | 230 | 8
Very hot | 475 | 240 | 9
Very hot | 500 | 260 | 10
Broil | 550 | 290 | Grill
@ What's in a can | can sizes, number 10 can, how big is a can, no. 2 can |
Can | Weight | About
Tomato paste | 6 oz | ¾ cup
Tomato sauce, small | 8 oz | 1 cup
Picnic, or condensed soup | 10½ oz | 1¼ cups
No. 300, beans | 15 oz | 1¾ cups, 1½ drained
No. 303, vegetables | 16 oz | 2 cups
Diced tomatoes | 14½ oz | 1¾ cups
Coconut milk | 13½ oz | 1⅔ cups
Evaporated milk | 12 oz | 1½ cups
Sweetened condensed milk | 14 oz | 1¼ cups
No. 2 | 20 oz | 2½ cups
No. 2½, crushed tomatoes | 28 oz | 3½ cups
No. 3 | 46 fl oz | 5¾ cups
No. 10 | 6½ to 7 lb | 12 to 13 cups
@ How much you get from one | yield, one onion, one lemon, cups from, how many cups is | 
One of these | Gives about
Medium onion | 1 cup chopped
Clove of garlic | 1 tsp minced
Medium carrot | ½ cup chopped or grated
Stalk of celery | ½ cup chopped
Medium bell pepper | 1 cup chopped
Medium tomato | ¾ cup chopped
Large potato | 1 cup mashed, or 1½ cups cubed
Head of cabbage, 2 lb | 8 to 10 cups shredded
Head of broccoli | 2 to 3 cups florets
Head of cauliflower | 4 to 6 cups florets
Ear of corn | ¾ cup kernels
1 lb fresh spinach | 10 to 12 cups raw, 1½ cooked
1 lb mushrooms | 5 cups sliced
Lemon | 2 to 3 Tbsp juice, 1 to 2 tsp zest
Lime | 2 Tbsp juice, 1 tsp zest
Orange | ⅓ to ½ cup juice, 1 to 2 Tbsp zest
Medium apple | 1 cup sliced
Medium banana | ½ cup mashed
1 lb strawberries | 3 to 4 cups whole
Avocado | ½ cup mashed
1 lb cheese | 4 cups shredded
8 oz heavy cream | 2 cups whipped
1 lb dried beans | 2 cups dry, 6 cups cooked
1 cup rice | 3 cups cooked
1 lb pasta | 8 cups cooked
1 lb boneless chicken | 3 cups cooked and diced
1 slice of bread | ½ cup fresh crumbs, ¼ cup dry
1 lb ground meat | 2½ cups cooked
1 lb flour | 3¾ cups
1 lb sugar | 2¼ cups
1 lb brown sugar | 2¼ cups packed
1 lb powdered sugar | 4 cups
1 lb butter | 2 cups, or 4 sticks
Dozen large eggs | 2⅓ cups
@ How much for each person | party, portions, servings, crowd, guests |
! Rules of thumb for a main meal. Make a little less of each when there are many dishes.
Food | Each person
Boneless meat or fish | 4 to 6 oz raw
Bone-in meat | 8 to 12 oz
Whole turkey | 1 to 1½ lb
Ribs | 1 lb
Pulled pork or brisket | ⅓ to ½ lb cooked
Burgers | 1 to 2
Dry pasta | 2 oz as a side, 3 to 4 as a main
Dry rice | ¼ to ⅓ cup
Potatoes | ½ lb
Vegetables | ½ cup, or 4 oz
Salad greens | 1½ cups
Soup | 1 cup first, 1½ to 2 as a meal
Chips | 1 to 2 oz
Dip | ¼ cup
Cake | 9 × 13 inches serves 15 to 20
Drinks | 2 in the first hour, then 1 an hour
Ice | 1 to 1½ lb
@ Rice and grains | rice, quinoa, how much water, barley, couscous, cooking grains | W
! For 1 cup dry. Bring the water to a boil, add the grain, cover, and simmer. Rest 5 to 10 minutes off the heat.
Grain | Water | Time | Makes
White rice, long grain | 2 cups | 15 to 18 min | 3 cups
Jasmine or basmati | 1½ to 1¾ cups | 15 min | 3 cups
Brown rice | 2½ cups | 45 min | 3 to 4 cups
Wild rice | 3 cups | 45 to 55 min | 3½ cups
Quinoa | 2 cups | 12 to 15 min | 3 cups
Couscous | 1 to 1½ cups, boiling | 5 min, heat off | 2½ to 3 cups
Bulgur | 2 cups | 10 to 12 min | 3 cups
Barley, pearled | 3 cups | 40 to 50 min | 3½ cups
Barley, hulled | 3 cups | 45 to 60 min | 3½ cups
Farro | 2½ cups | 25 to 40 min | 3 cups
Millet | 2½ cups | 25 to 35 min | 4 cups
Buckwheat | 2 cups | 20 min | 4 cups
Amaranth | 2 cups | 20 to 25 min | 2½ to 3½ cups
Polenta or cornmeal | 4 cups | 25 to 30 min | 2½ cups
Grits, old-fashioned | 4 cups | 20 to 25 min | 4 cups
Rolled oats | 2 cups | 5 min | 2 cups
Steel-cut oats | 4 cups | 20 to 30 min | 4 cups
Wheat berries | 3 cups | 45 to 60 min | 3 cups
@ Beans, peas and lentils | dried beans, soak, cooking beans, bean cooking times, instant pot beans, pressure cooker beans | UN+IP+DB+UP+B+ID+RIC+BRM
! 1 pound of dry beans is about 2 cups and makes about 6 cups cooked. How to soak is under Soaking beans, and every bean has step-by-step directions under Ways to cook. Instant Pot times are on High pressure, with 20 minutes of natural release for beans that weren't soaked. Old beans and hard water take longer, and so does adding tomato or vinegar before they're soft.
Bean | Soak? | Stovetop, soaked | Instant Pot, not soaked | Instant Pot, soaked
Black beans | Yes | 60 to 90 min | 20 to 25 min | 6 to 8 min
Pinto beans | Yes | 90 to 120 min | 25 to 30 min | 6 to 9 min
Red kidney beans | Yes, and boil hard 30 min | 90 to 120 min | 15 to 20 min | 7 to 8 min
Navy beans | Yes | 90 to 120 min | 20 to 25 min | 7 to 8 min
Great Northern beans | Yes | 45 to 60 min | 25 to 30 min | 7 to 8 min
Cannellini beans | Yes | 60 to 90 min | 30 to 35 min | 6 to 9 min
Chickpeas | Yes | 1½ to 2 hr | 35 to 40 min | 10 to 15 min
Black-eyed peas | No | 30 to 60 min, not soaked | 6 to 7 min | 4 to 5 min
Lima beans | Yes | 60 to 90 min large, 45 to 60 baby | 12 to 14 min | 3 to 6 min
Cranberry beans | Yes | 45 to 60 min | No time found | No time found
Small red and pink beans | Yes | 60 to 90 min red, about 60 pink | 15 to 25 min | 5 to 8 min
Anasazi beans | Yes | 1 to 2 hr | 20 to 25 min | 5 to 7 min
Adzuki beans | No | About 60 min, not soaked | 16 to 20 min | 4 to 6 min
Mung beans | No | About 30 min, not soaked | 3 to 5 min | 
Fava beans, dried | Yes | 1 to 2 hr | No time found | No time found
Soybeans, dried | Yes | 3 to 4 hr | 35 to 45 min | 18 to 20 min
Lentils, brown, green or French | No | 20 to 40 min | 4 to 6 min | 
Lentils, red or yellow | No | 5 to 10 min | 1 to 2 min | 
Split peas | No | About 30 min | 10 to 15 min, Low pressure | 
! Red kidney beans: soak them at least 5 hours, then boil them hard in fresh water for 30 minutes before they go in a slow cooker. Raw or undercooked, as few as 4 or 5 can make you very sick, and a slow cooker doesn't get hot enough to destroy the toxin. Do the same with cannellini beans, which have about a third as much.
@ Soaking beans | soak beans, overnight soak, quick soak, hot soak, brine beans, salt soak | UN+ATK+UP+C
! Pick out stones and broken beans, rinse them, then soak them one of these ways. After any soak, pour the water off, rinse the beans, and cook them in fresh water. The soaking water carries off some of what causes gas.
Way | For 1 pound (2 cups) of beans | What to do | How long
Overnight | 10 cups cold water | Cover and put it in the fridge. | 8 hours or overnight
Hot soak | 10 cups water | Boil 2 to 3 minutes, take it off the heat, and cover. The most tender beans and the least gas. | Up to 4 hours
Quick soak | 6 cups water | Boil 2 to 3 minutes, take it off the heat, and cover. | At least 1 hour
Salt soak | 3 Tbsp table salt stirred into 4 quarts cold water | Add the beans and leave them on the counter. Softer skins that split less. | 8 to 24 hours
Quick salt soak | 3 Tbsp table salt in 4 quarts water | Bring the beans, salt and water to a boil, take it off the heat, and cover. | 1 hour
Instant Pot | 3 cups water for each cup of beans | Bring it to a boil on Sauté, then 1 minute on High pressure, and release the pressure by hand. | 1 minute at pressure
No soaking needed | | Lentils, split peas, black-eyed peas, mung beans and adzuki beans. | 
! Soaking longer than 12 hours? Keep them in the fridge. The Instant Pot doesn't need soaked beans, but soaking cuts the time a lot.
@ Rice, every kind | rice water ratio, how much water for rice, rice cooker, instant pot rice, jasmine, basmati, brown rice, sushi rice, wild rice, rinse rice | R+IP+B+JO+TI+BO+US+LF+MR+FDA
! For 1 cup of dry rice. Every kind has step-by-step directions under Ways to cook, with the rice cooker, oven and microwave too. In a rice cooker, measure with the cooker's own cup, which holds 180 ml (¾ of a US cup), and fill to its line. In the oven, use boiling water, cover it tight, and bake at 350°F: 25 to 30 minutes for white, 50 to 60 for brown, 30 to 40 for parboiled.
Rice | Rinse or soak | Stovetop | Instant Pot | Makes
White, long grain | Optional | 2 cups water, 15 to 18 min | 1 cup water, 4 min | 3 cups
White, medium grain | Optional | 1½ cups water, 15 to 18 min | 1 cup water, 4 min | 3 cups
Short grain, sushi or Japanese | Wash well, then soak 20 to 30 min | 1⅛ cups water, 12 to 13 min, then 10 min resting | 1¼ cups water, Rice button | 3 cups
Jasmine | Optional | 1¾ cups water, or 2 for US-grown, 15 to 20 min | 1 cup water, 3 to 5 min | 3 cups
Basmati | Rinse until clear, soak 30 min if you like | 2 cups water, 10 to 12 min, then 3 min resting | 1 cup water, 4 to 8 min | 3 cups
Parboiled | Don't rinse | 2¼ cups water, 20 min, then 5 min covered | 1 cup water, Rice button | 3 to 4 cups
Brown | Rinse 30 seconds | 2¼ cups water, 40 to 45 min | 1 cup water, 22 to 28 min | 3 to 4 cups
Wild | Rinse well | 3 cups water, 40 to 50 min | 2 cups water, 20 to 25 min | About 3 cups
Black | Rinse | 1¾ to 2 cups water, 30 to 45 min | No time found | 
Red | Rinse | 1¾ cups water, 30 min | No time found | 3 cups
Arborio, for risotto | | About 4 cups hot broth, added a little at a time, 20 to 30 min | | 
Sticky | Soak 4 to 8 hours | Steamed, not boiled, about 30 min | | 
Instant | Don't rinse | 1 cup water, 5 min off the heat | | 2 cups
! Cooking rice in 6 to 10 times as much water and draining it, like pasta, takes out 40 to 60% of the arsenic in it. It also takes out 50 to 70% of the vitamins added to enriched white and parboiled rice.
@ Steak doneness | rare, medium rare, medium, well done |
! Take it off 5°F early, because it keeps rising. The USDA says 145°F and a 3-minute rest for steaks, so rarer than that has more risk. It's not for ground meat.
Doneness | Inside | Looks like
Rare | 120 to 125°F | Cool red center
Medium rare | 130 to 135°F | Warm red center
Medium | 140 to 145°F | Warm pink center
Medium well | 150 to 155°F | A little pink
Well done | 160°F and up | No pink
@ Baked goods, when they're done | bread temperature, cake done, toothpick test |
Baked | Inside | Look for
Lean bread, like French bread | 200 to 210°F | Deep brown, sounds hollow underneath
Soft rolls and sandwich bread | 190 to 195°F | Golden
Cinnamon rolls | 190°F | Set in the middle
Quick breads, like banana bread | 200 to 205°F | A toothpick comes out clean
Cake | 200 to 209°F | Springs back, pulls from the sides
Cheesecake | 150°F | The middle 2 inches still wobble
Custard and pumpkin pie | 175 to 180°F | The middle jiggles a little
Fruit pie | 195 to 200°F | Thick bubbles in the middle
@ Candy stages | soft ball, hard crack, caramel, sugar temperature, fudge |
! At high altitude, take off 2°F for every 1,000 feet. Hot sugar burns badly, so keep cold water near.
Stage | Temperature | In cold water | For
Thread | 230 to 234°F | Thin threads | Syrup
Soft ball | 235 to 240°F | Soft ball that flattens | Fudge, pralines
Firm ball | 245 to 250°F | Firm but bendy | Caramels
Hard ball | 250 to 265°F | Hard ball | Marshmallows, nougat
Soft crack | 270 to 290°F | Threads that bend | Taffy, butterscotch
Hard crack | 300 to 310°F | Threads that snap | Brittle, lollipops
Caramel | 320 to 350°F | | Caramel sauce, flan
@ Oils and how hot they can get | smoke point, frying oil, best oil |
! Approximate. The smoke point depends on the brand and how refined it is. Throw out oil that smells stale.
Oil | Starts to smoke | Good for
Avocado, refined | 500°F | Searing, frying
Safflower, refined | 490°F | Frying
Ghee | 450 to 485°F | Searing, curries
Peanut | 450°F | Deep frying
Soybean, or most "vegetable" oil | 450°F | Frying, baking
Corn or sunflower | 440 to 450°F | Frying
Canola | 400 to 435°F | Frying, baking
Grapeseed | 420°F | Sautéing
Coconut, refined | 400 to 450°F | Sautéing, baking
Olive, extra virgin | 350 to 410°F | Sautéing, dressings
Sesame, toasted | 350°F | Finishing
Lard | 370°F | Frying, pie crust
Shortening | 360°F | Baking, frying
Butter | 350°F | Low heat, baking
@ Frying temperatures | deep fry, oil temperature |
! Without a thermometer: a cube of bread browns in about 60 seconds at 350 to 360°F. Keep the pot no more than half full.
Food | Oil | Time
Chicken pieces, bone-in | 325 to 350°F | 12 to 18 min, to 165°F inside
Chicken tenders | 350 to 375°F | 4 to 6 min
French fries | 325°F, then 375°F | 5 min, then 2 to 3
Fish, battered | 350 to 375°F | 4 to 6 min
Shrimp | 350 to 375°F | 2 to 3 min
Onion rings | 375°F | 2 to 3 min
Doughnuts | 350 to 375°F | 1 to 2 min a side
Tortilla chips | 350°F | 1 to 2 min
@ Pan sizes | cake pan volume, casserole dish, 9x13, loaf pan, baking dish | J
! Fill cake pans half to two-thirds full. A glass pan needs 25°F less heat. If the batter is deeper than planned, bake a little cooler and longer. If it's thinner, check it early.
Pan | Holds | Use instead
8-inch round, 2 inches deep | 6 cups | 8 × 4 loaf pan, or 6 to 9 muffins
9-inch round, 2 inches deep | 8 cups | 8-inch square
10-inch round, 2 inches deep | 11 cups | 9-inch square
8-inch square | 8 cups | 9-inch round, or 9 × 5 loaf pan
9-inch square | 10 cups | 11 × 7
11 × 7 | 10 cups | 9-inch square
9 × 13 | 14 to 15 cups | Two 9-inch rounds, or two 8-inch squares
8 × 4 loaf | 4 to 6 cups | 8-inch round
9 × 5 loaf | 8 cups | 8-inch square
9-inch pie plate | 4 cups | 8-inch round
9-inch deep-dish pie | 8 cups | 8-inch square
10-inch Bundt | 10 to 12 cups | 9 × 13, or two 8 × 4 loaves
9-inch springform | 10 to 12 cups | 10-inch round
15 × 10 jelly roll | 10 cups | Two 8-inch rounds, for thin cakes
Muffin cup | ½ cup | 12 muffins is about one 9 × 5 loaf
@ High altitude baking | altitude, mountain, elevation, 5000 feet | T2
! Start with one change at a time, usually the baking powder. Turn the oven up 15 to 25°F and check early.
For each | 3,000 feet | 5,000 feet | 7,000 feet
1 tsp baking powder, take off | ⅛ tsp | ⅛ to ¼ tsp | ¼ tsp
1 cup sugar, take off | 0 to 1 Tbsp | 0 to 2 Tbsp | 1 to 3 Tbsp
1 cup liquid, add | 1 to 2 Tbsp | 2 to 4 Tbsp | 3 to 4 Tbsp
Flour, add | 1 Tbsp | 2 Tbsp | 3 Tbsp
Yeast dough | Rises faster. Let it double and no more | Punch it down twice | Use 25% less yeast
Boiled food | Water boils at 206°F, so cook longer | 203°F | 199°F
Pressure cooker | Add 5% to the time for every 1,000 feet above 2,000 | 15% | 25%
@ Egg sizes | large eggs, medium eggs, jumbo eggs |
! Recipes mean large eggs unless they say so. For one or two eggs, any size is fine.
Instead of | Medium | Extra large | Jumbo
2 large | 2 | 2 | 2
3 large | 3 | 3 | 2
4 large | 5 | 4 | 3
5 large | 6 | 4 | 4
6 large | 7 | 5 | 5
@ Basic ratios and recipes | ratio, from scratch, white sauce, pie dough, vinaigrette, pancakes |
! The simple ones worth knowing by heart.
To make | Use
White sauce, 1 cup | 2 Tbsp butter + 2 Tbsp flour + 1 cup milk. Cook 5 minutes
Gravy, 1 cup | 2 Tbsp fat + 2 Tbsp flour + 1 cup broth
Vinaigrette | 3 parts oil + 1 part vinegar + salt and mustard
Pancakes, 8 | 1 cup flour + 2 tsp baking powder + 1 Tbsp sugar + ½ tsp salt + 1 cup milk + 1 egg + 2 Tbsp melted butter
Biscuits, 8 | 2 cups flour + 1 Tbsp baking powder + 1 tsp salt + 6 Tbsp cold butter + ¾ cup milk. 450°F for 12 to 15 minutes
Pie crust, 1 | 1¼ cups flour + ½ tsp salt + ½ cup cold butter + 3 to 4 Tbsp ice water
Muffins, 12 | 2 cups flour + 1 Tbsp baking powder + ½ cup sugar + ½ tsp salt + 1 cup milk + 1 egg + ⅓ cup oil. 400°F for 18 to 20 minutes
White bread, 1 loaf | 3 cups flour + 1 cup warm water + 2¼ tsp yeast + 1 Tbsp sugar + 1½ tsp salt + 1 Tbsp oil. 375°F for 30 to 35 minutes
Pizza dough, 1 | 2½ cups flour + 1 cup warm water + 2¼ tsp yeast + 1 Tbsp oil + 1 tsp salt. 475°F for 10 to 12 minutes
Pasta, 4 people | 3 cups flour + 4 eggs + ½ tsp salt. Rest 30 minutes
Frosting | ½ cup butter + 3 cups powdered sugar + 2 to 3 Tbsp milk + 1 tsp vanilla
Simple syrup | 1 part sugar + 1 part water
Rice | 1 part rice + 2 parts water
Coffee | 2 Tbsp grounds for 6 oz water
Iced tea, 2 quarts | 8 tea bags + 2 quarts water
Custard | 2 cups milk + 4 eggs + ½ cup sugar. 325°F in a water bath
Meringue | ¼ cup sugar for each egg white
Meatloaf or meatballs, 1 lb | ½ cup crumbs + ¼ cup milk + 1 egg + 1 tsp salt
@ Marinades and brines | marinate, brine, how long to marinate, tenderize |
! Always in the fridge. Boil a used marinade before you eat it as sauce, or throw it out.
For | How | How long
Basic marinade, 2 lb | ½ cup oil + ¼ cup vinegar or lemon + 1 tsp salt + garlic and herbs | 
Wet brine | ¼ cup table salt in 1 quart of water, or ½ cup Diamond Crystal | 
Dry brine | ½ tsp kosher salt a pound, rubbed on | 
Chicken pieces | Marinade | 2 to 12 hours
Chicken breasts | Wet brine | 30 minutes to 2 hours
Whole chicken | Wet or dry brine | 8 to 24 hours
Whole turkey | Dry brine | 1 to 3 days
Pork chops | Wet brine | 30 minutes to 4 hours
Steak | Marinade | 2 to 12 hours
Fish and shrimp | Marinade | 15 to 30 minutes. Longer turns it mushy
Vegetables | Marinade | 30 minutes to 2 hours
@ Freezing vegetables | blanch, blanching, freeze produce, garden |
! Boil for this long, then into ice water for as long again. Drain, freeze flat on a tray, then bag. Best within 8 to 12 months.
Vegetable | Boil for
Asparagus | 2 min thin, 4 thick
Broccoli florets | 3 min
Brussels sprouts | 3 min small, 5 large
Cabbage, shredded | 1½ min
Carrots, sliced | 2 min
Cauliflower florets | 3 min
Corn, on the cob | 7 min small ears, 11 large
Corn, to cut off | 4 min
Green beans | 3 min
Greens | 2 min, collards 3
Okra | 3 min small pods, 4 large
Peas | 1½ min
Summer squash, sliced | 3 min
Peppers, onions, tomatoes and herbs | No boiling. Chop and freeze
Berries | No boiling. Freeze on a tray
@ What freezes well and what doesn't | can I freeze, freezer, freezing |
Food | Freezes?
Soup, chili, stew, beans, sauce | Yes. Leave an inch for it to swell
Bread, rolls, tortillas, cooked rice | Yes. Wrap tight
Raw meat, butter, shredded cheese | Yes
Bananas, berries, peppers, onions | Yes, for cooking
Cooked pasta | Yes, undercooked and in sauce
Cookie dough, pie dough, unbaked pies | Yes. Bake from frozen
Casseroles | Yes, before or after baking
Potatoes | Mashed, yes. Chunks in soup turn grainy
Lettuce, cucumber, radish, celery for eating raw | No. They go limp
Mayonnaise, sour cream, custard | No. They split
Boiled egg whites | No. They turn rubbery
Milk and cream sauces | They may split. Whisk hard when hot
Fried food | It goes soft. Crisp it in the oven
@ Where to keep fruit and vegetables | store produce, counter or fridge, ripen, ripe |
Food | Where | Tip
Tomatoes | Counter | Fridge only once they're very ripe
Potatoes | Dark, cool and dry | Away from onions. Cut off green parts and sprouts
Onions and garlic | Dark, cool, with air | Not in the fridge, not in plastic
Bananas | Counter | Away from other fruit, or it ripens faster
Avocados, peaches, pears, mango | Counter until ripe, then fridge | A paper bag with a banana speeds them up
Apples | Fridge | They make greens go bad, so keep them apart
Berries | Fridge | Wash them right before eating
Citrus | Fridge for weeks, counter for days |
Leafy greens | Fridge, with a paper towel | Keep them dry
Carrots and celery | Fridge | Celery in foil stays crisp. Limp ones revive in ice water
Mushrooms | Fridge, in a paper bag | Not plastic
Herbs | Fridge, stems in water | Basil stays on the counter
Corn | Fridge, in the husk | Eat within a day or two
Bread | Counter or freezer | The fridge makes it stale
@ Cuts of meat and how to cook them | beef cuts, pork cuts, chuck, round, tough cuts |
Cut | Best way
Chuck, shank, short ribs, brisket | Slow and wet: braise, stew, slow or pressure cooker
Ribeye, strip, tenderloin, T-bone | Fast and hot: grill, pan, broil
Sirloin, flat iron, hanger | Fast and hot, sliced across the grain
Flank, skirt | Marinate, very hot, sliced thin across the grain
Round, rump, eye of round | Roast gently and slice thin, or braise
Ground 80/20 | Burgers, meatballs
Ground 90/10 or leaner | Tacos, sauce, chili
Pork shoulder | Slow: pulled pork, stew
Pork loin and chops | Fast, or roast to 145°F
Pork tenderloin | Fast and hot
Spare ribs, baby back ribs | Low and slow
Chicken breast | Fast, and don't overcook it
Chicken thighs and legs | Any way. Hard to ruin
@ Fix it: cooking | too salty, too spicy, broken sauce, burnt, too thin, rescue, mistake |
Problem | Try this
Too salty | Add more of everything else, unsalted. Or a splash of cream, lemon or vinegar, and serve it with plain rice or potatoes. A potato in the pot doesn't really pull salt out
Too spicy | Dairy, coconut milk, sugar or peanut butter. Serve it with rice or bread. Milk cools a burning mouth, and water doesn't
Too sour | A pinch of sugar, or a tiny pinch of baking soda. It will fizz
Too sweet | Lemon, vinegar or a pinch of salt
Too bitter | Salt first, then a little sugar or cream
Bland | Salt, then something sour, then something savory like soy sauce or Parmesan
Soup or sauce too thin | Simmer it uncovered, or stir in 1 Tbsp cornstarch mixed with 1 Tbsp cold water a cup
Too thick | Broth, milk or pasta water, a splash at a time
Too greasy | Chill it and lift the fat off, or drag a slice of bread or a lettuce leaf across the top
Burnt on the bottom | Don't stir. Pour the rest in a clean pot, leave the burnt part, and taste it
Lumpy gravy | Strain it, or blend it
Cream sauce split | Off the heat, whisk in a splash of cold cream, or blend it
Cheese sauce grainy | The heat was too high. Whisk in a splash of milk and a little lemon juice, off the heat
Mayonnaise or hollandaise split | Whisk the broken sauce slowly into 1 fresh egg yolk and 1 tsp of water. Use a pasteurized egg
Rice mushy | Spread it on a tray in a 300°F oven for 10 minutes, or fry it
Rice still hard | Add ¼ cup water, cover, and 5 more minutes
Pasta stuck together | Toss it in hot sauce or rinse it with hot water
Meat tough | If it's a slow cut, keep going. It needs more time, not less. If it's a quick cut, slice it thin across the grain
Chicken dry | Slice it and warm it in broth or sauce
Beans won't soften | Old beans, hard water, or tomato or vinegar added too soon. Keep simmering and taste every 10 to 15 minutes. Baking soda softens them but destroys their thiamin and can taste off
Mashed potatoes gluey | Can't be undone. Spread them in a dish with cheese and bake them
@ Fix it: baking | cake sank, cookies flat, dense bread, baking problem, why did |
Problem | Why, and what to do
Cake sank in the middle | Underbaked, oven door opened early, or too much baking powder
Cake domed and cracked | Oven too hot, or the pan is too small
Cake dry | Baked too long, or too much flour. Brush on simple syrup
Cake dense | Overmixed, cold butter, or old baking powder
Cake stuck | Wait 10 minutes, run a knife around, and hold a hot towel under the pan
Cookies spread flat | Butter too soft, or too little flour. Chill the dough for 30 minutes
Cookies don't spread | Too much flour. Press them flat before baking
Cookies hard | Baked too long. Keep them in a tin with a slice of bread
Cookies raw inside | Lower the oven by 25°F and bake longer
Muffins tough, with tunnels | Overmixed. Stop while there are still lumps
Bread dense | Not risen enough, old yeast, or too much flour
Bread dough won't rise | Too cold, or dead yeast. Put it in the oven with only the light on
Bread collapsed | Risen too long. Punch it down, shape it, and let it rise again
Bread crust too hard | Brush with butter and cover it with a towel while it's hot
Pie crust shrank | Not rested, or stretched. Chill it for 30 minutes in the pan
Pie crust soggy | Bake the crust empty for 10 to 15 minutes, or bake low in the oven
Pie edges burning | Cover them with strips of foil
Fruit pie runny | Let it cool for 4 hours. Next time, bake until it bubbles in the middle
Whipped cream won't whip | Too warm. Chill the bowl, beaters and cream
Whipped cream grainy | Beaten too long. Stir in 1 to 2 Tbsp plain cream by hand
Egg whites won't whip | There's fat or yolk in the bowl. Start again with a clean one
Chocolate seized | Stir in 1 tsp of hot water or oil at a time until it's smooth. Use it for sauce
Brown sugar is hard | Microwave it with a damp paper towel for 20 seconds
Butter too cold | Grate it, or cut it in cubes for 15 minutes
@ Cooking words | glossary, what does it mean, saute, blanch, fold, definition |
Word | Meaning
Al dente | Tender, with a little bite left in the middle
Au gratin | Baked with a browned topping of cheese or crumbs
Baste | Spoon juices or butter over food while it cooks
Beat | Stir hard and fast to make it smooth or add air
Blanch | Boil for a minute or two, then straight into ice water
Blind bake | Bake a pie crust before filling it
Bloom | Soak gelatin in cold water, or warm spices in fat
Boil | Big bubbles that don't stop when you stir
Braise | Brown it, then cook it slowly in a little liquid, covered
Bread | Coat with flour, then egg, then crumbs
Broil | Cook close under high heat from above
Brown | Cook until the outside has color
Butterfly | Cut almost in half and open it like a book
Caramelize | Cook slowly until the sugars turn brown
Chiffonade | Roll up leaves and slice them into thin ribbons
Chop | Cut in rough pieces, about ½ inch
Clarify | Take the solids out, as with butter or broth
Cream | Beat butter and sugar until pale and fluffy
Crimp | Pinch the edges of a pie shut
Cube | Cut in squares, ½ to 1 inch
Cut in | Work cold butter into flour until it's like peas
Deglaze | Pour liquid in a hot pan and scrape up the brown bits
Devein | Take the dark line out of a shrimp's back
Dice | Small squares, about ¼ inch
Dredge | Coat lightly in flour or crumbs
Drizzle | Pour in a thin stream
Dutch oven | A heavy pot with a tight lid
Emulsify | Mix oil and water so they hold together
Fold | Mix gently, down the middle and up the side, to keep the air in
Glaze | Brush on something that turns shiny
Grease | Rub a pan with fat so food doesn't stick
Julienne | Cut like matchsticks
Knead | Push, fold and turn dough until it's smooth
Macerate | Soak fruit in sugar or juice until it's syrupy
Marinate | Soak in something flavored, in the fridge
Mince | Cut as small as you can
Mirepoix | Onion, carrot and celery, 2 to 1 to 1, as the start of a soup
Parboil | Boil until partly cooked
Pare | Peel with a small knife
Poach | Cook in liquid that barely moves, 160 to 180°F
Proof | Let dough rise, or test yeast in warm water
Purée | Blend until completely smooth
Reduce | Boil it down so it's thicker and stronger
Render | Melt the fat out of meat slowly
Rest | Leave meat alone after cooking so it stays juicy
Roast | Cook uncovered in dry oven heat
Roux | Equal fat and flour, cooked, to thicken a sauce
Sauté | Cook in a little fat over medium-high heat, stirring
Scald | Heat milk until small bubbles show at the edge, about 180°F
Score | Make shallow cuts in the surface
Sear | Brown fast over very high heat
Season to taste | Add salt and pepper until you like it
Shred | Tear or grate in thin strips
Sift | Shake through a fine strainer to break lumps
Simmer | Small bubbles now and then, 185 to 205°F
Skim | Lift fat or foam off the top
Slurry | Starch stirred into cold water, to thicken
Soft peaks | Whipped until the tip folds over
Steam | Cook over boiling water, not in it
Steep | Soak in hot water, like tea
Stiff peaks | Whipped until the tip stands straight up
Stir-fry | Cook small pieces fast over high heat, always moving
Sweat | Cook gently until soft, with no color
Temper | Warm eggs or dairy with a little hot liquid first, so they don't curdle
Toss | Mix lightly by lifting
Truss | Tie a bird so it cooks evenly
Whip | Beat in air until it's light
Whisk | Stir quickly with a whisk
Zest | The thin colored peel of citrus, without the white
@ Stove heat | medium heat, low heat, high heat, burner |
Heat | Pan | For
Low | 200 to 250°F | Melting, keeping warm, scrambled eggs
Medium-low | 250 to 300°F | Simmering, onions slowly, bacon
Medium | 300 to 350°F | Pancakes, eggs, chicken, most things
Medium-high | 375 to 450°F | Searing, stir-fry, browning
High | 450°F and up | Boiling water, quick searing
@ Spices that go together | what spice, seasoning, what goes with |
Food | Try
Beef | Garlic, black pepper, thyme, rosemary, cumin, chili powder, paprika
Chicken | Thyme, sage, garlic, paprika, lemon, oregano, curry
Pork | Sage, fennel, cumin, garlic, mustard, rosemary, apple
Fish | Dill, lemon, parsley, tarragon, garlic, Old Bay
Lamb | Rosemary, mint, cumin, garlic, oregano
Beans | Cumin, oregano, bay, garlic, smoked paprika
Potatoes | Rosemary, chives, dill, paprika, garlic
Carrots and squash | Cinnamon, ginger, nutmeg, cumin, sage, thyme
Green vegetables | Garlic, lemon, red pepper flakes, sesame
Tomatoes | Basil, oregano, garlic, thyme, bay
Eggs | Chives, dill, paprika, pepper, tarragon
Rice | Turmeric, cumin, cilantro, bay, saffron
Apples | Cinnamon, nutmeg, allspice, cardamom
Chocolate | Vanilla, cinnamon, espresso, chili, orange
@ Other names on labels | allergy, hidden ingredients, dairy free label, gluten names, milk names |
! Labels in the US have to name the nine main allergens: milk, eggs, fish, shellfish, tree nuts, peanuts, wheat, soy and sesame. Rye and barley don't have to be named. Read it every time, because recipes change.
Avoiding | Also look for
Milk | Casein, caseinate, whey, curds, ghee, lactose, lactalbumin, milk solids
Egg | Albumin, globulin, lysozyme, mayonnaise, meringue, ovalbumin
Gluten | Wheat, barley, rye, malt, semolina, spelt, farro, kamut, durum, graham, seitan, brewer's yeast, soy sauce
Soy | Edamame, miso, natto, tempeh, tofu, tamari, soy lecithin, textured vegetable protein
Peanut | Arachis oil, groundnuts, beer nuts, mixed nuts
Tree nuts | Marzipan, praline, gianduja, nougat, pesto, nut oils
Fish | Worcestershire, Caesar dressing, anchovies, surimi, fish sauce
Sesame | Tahini, hummus, benne, gingelly, halva
@ Cleaning up | burnt pan, clean cast iron, smell, stain, clean oven |
Problem | Do this
Burnt pot | Cover it with water and 2 Tbsp baking soda, boil 10 minutes, cool, and scrub
Cast iron | Wipe it while warm, scrub with salt, dry it on the stove, and rub in a drop of oil
Cast iron rusty | Scrub with steel wool, dry, rub all over with a thin coat of oil, and bake upside down at 450°F for 1 hour
Greasy stove | Dish soap and hot water, then baking soda paste for 15 minutes
Oven | Baking soda paste overnight, wipe, then spray vinegar on what's left
Microwave | Boil a bowl of water with lemon for 3 minutes, leave it 5, and wipe. Careful, it's hot
Garlic or onion hands | Rub them on stainless steel under cold water, or with lemon and salt
Cutting board smell | Salt and half a lemon. Rinse
Cutting board after raw meat | Hot soapy water, then 1 Tbsp plain bleach in 1 gallon of water. Never mix bleach with vinegar or ammonia
Coffee maker | Equal vinegar and water, run it, then two rounds of plain water
Garbage disposal | Ice cubes and salt, then lemon peel
Fridge smell | An open box of baking soda
Dull knife | A few strokes on the unglazed ring under a ceramic mug
`;
export const SOURCES = { U: 'USDA Food Safety and Inspection Service', P: 'Mississippi State University Extension', T: 'Montana State University Extension', C: 'Colorado State University Extension', H: 'National Heart, Lung, and Blood Institute', B: 'Betty Crocker', V: 'US Department of Veterans Affairs', L: 'Nebraska and North Dakota State University Extension', W: 'New Mexico State University Extension and the Department of Veterans Affairs', J: 'Sally’s Baking Addiction and The Old Farmer’s Almanac', T2: 'Utah State University Extension, for baking powder, sugar and liquid', IP: 'Instant Pot’s cooking time tables', R: 'USA Rice Federation', UN: 'University of Nebraska–Lincoln Extension', BI: 'The Bean Institute', ATK: 'America’s Test Kitchen', FDA: 'US Food and Drug Administration', UP: 'USA Pulses (the USA Dry Pea & Lentil Council)', DB: 'U.S. Dry Bean Council, as published by University of Maine Extension', ID: 'Idaho Bean Commission', AND: 'Academy of Nutrition and Dietetics', IL: 'University of Illinois Extension', RIC: 'Ricardo Cuisine', BRM: 'Bob’s Red Mill', OR: 'Oregon State University Extension', UM: 'University of Maine Extension', MT: 'Montana State University Extension', LU: 'Lundberg Family Farms', LF: 'Lotus Foods', TI: 'Tilda', JO: 'Just One Cookbook', ZO: 'Zojirushi', SV: 'Saveur', MR: 'Minute Rice', BO: 'Ben’s Original', US: 'Utah State University Extension', FN: 'Food Network Kitchen' };
const cells = s => s.split('|').map(x => x.trim()), alt = s => (s || '').split(',').map(x => x.trim()).filter(Boolean), cap = s => s[0].toUpperCase() + s.slice(1);
// Step by step, for beans and rice. A line that starts with "- " sits under the step before it. Each list says where it came from.
const SOAKS = ['- Overnight: put them in a big bowl or pot with 10 cups of cold water. Cover it and put it in the fridge for 8 hours or overnight.', '- Hot soak: put them in a big pot with 10 cups of water. Bring it to a boil and let it boil 2 to 3 minutes. Take it off the heat, put the lid on, and leave it up to 4 hours. This gives the most tender beans and the least gas.', '- Quick soak: put them in a big pot with 6 cups of water. Bring it to a boil and let it boil 2 to 3 minutes. Take it off the heat, put the lid on, and leave it at least 1 hour.', '- Salt soak, for softer skins that split less: stir 3 tablespoons of table salt into 4 quarts (16 cups) of cold water until it dissolves. Add the beans and leave them on the counter 8 to 24 hours.'];
const PICK = ['Spread them out on a baking sheet or a big plate. Pick out little stones, dirt and leaves, and any that are broken, shriveled or discolored.', 'Put them in a colander or strainer and rinse them under cold running water.'];
export const PREP = {
  soak: { src: 'BI+UN+ATK', steps: [...PICK, 'Soak them. Pick one way. Each is for 1 pound, which is about 2 cups:', ...SOAKS, 'Pour them into the colander, throw the soaking water away, and rinse the beans with fresh cold water. Always cook them in fresh water.'] },
  nosoak: { src: 'UN+UP', steps: [...PICK, 'No soaking needed. Cook them right away.'] },
  rice: { src: 'R+MT', steps: ['Measure the rice in a dry measuring cup and level off the top.', 'Rinsing is up to you. Rice grown in the US doesn’t need it, and rinsing enriched white rice washes off the vitamins added to it. If you want less sticky grains, rinse it in a strainer under cold water and let it drain.'] },
  basmati: { src: 'TI', steps: ['Measure the rice. 1 cup is 2 servings.', 'For the best grains, put it in a bowl, cover it with cold water, and let it soak 30 minutes. You can skip this.', 'Pour it into a strainer and rinse it under cold water until the water runs clear.'] },
  japanese: { src: 'JO+ZO', steps: ['Measure with the cup that came with the rice cooker, or a ¾ cup measure. Overfill it, then level it off.', 'Put the rice in a big bowl, cover it with water, and pour the water off right away. Do that once more.', 'Wash it: with just a little water in the bowl, rub the rice around in a circle with your fingers for 10 to 15 seconds. Add water and pour it off right away. Do that once more.', 'Wash and rinse it like that two more times, until the water is almost clear.', 'Drain it well in a fine strainer, and shake off the water. Don’t leave it in the strainer more than 5 minutes.', 'Soak it in its cooking water 20 to 30 minutes before you cook it.'] },
  brown: { src: 'SV', steps: ['Measure the rice.', 'Rinse it in a strainer under cold running water for 30 seconds.'] },
  wild: { src: 'B', steps: ['Measure the rice.', 'Rinse it well under cold water to wash off bits of hull and dirt.'] },
  sticky: { src: 'ATK', steps: ['Measure the rice. It has to say Thai glutinous rice, sweet rice or sticky rice.', 'Put it in a bowl and cover it with water by 2 inches.', 'Leave it on the counter at least 4 hours, and up to 8.', 'Pour it into a strainer and let it drain.'] },
  none: { src: '', steps: [] },
};
const ripe = ['Start tasting at the shortest time. They’re done when they’re tender, not mushy, and one mashes easily between two fingers. Still firm? Keep cooking and taste every 10 to 15 minutes.', 'Drain them as soon as they’re done, unless you want the broth for soup.', 'Add salt near the end. Add tomatoes, vinegar, lemon, wine or molasses only once they’re soft, or they can stay hard.'];
const STEPS = {
  bean: w => [`Put the beans in a big pot. ${/cups water/.test(w.at) ? `Add the water: ${low(w.at.replace(/^gentle simmer, /i, ''))}.` : 'Cover them with fresh cold water by about 2 inches.'}`, 'Bring it to a boil over high heat.', 'Turn the heat down until it just simmers gently, with small, slow bubbles. A hard boil splits the skins.', `Put the lid on and cook ${w.time}. Stir now and then, and pour in warm water whenever the beans start to poke out.`, ...ripe],
  stovekid: w => ['Put the soaked beans in a big pot and cover them with fresh cold water by about 2 inches.', 'Bring it to a full, rolling boil over high heat, and keep it boiling hard for 30 minutes. This is what destroys the toxin, so don’t cut it short.', `Then turn the heat down until it simmers gently, and keep cooking until they’re soft, ${w.time.replace(/ in all/, '')} counting the boil. Stir now and then, and pour in warm water whenever the beans start to poke out.`, ...ripe],
  stoveno: w => [`Put the rinsed ${/lentil/.test(w.food) ? 'lentils' : /pea/.test(w.food) ? 'peas' : 'beans'} in a pot. ${/cups water/.test(w.at) ? `Add the water: ${low(w.at.replace(/^(gentle )?simmer, /i, ''))}.` : 'Cover them with fresh cold water by about 2 inches.'}`, 'Bring it to a boil over high heat.', `Turn the heat down until it simmers gently, and cook ${w.time.toLowerCase()}. Stir now and then, and add a little hot water if it gets low.`, 'Taste one. Cook a little longer if it isn’t done.', 'Drain off any water that’s left, unless you’re making soup.'],
  ipdry: w => ['Put the rinsed beans in the inner pot. Don’t soak them. For 1 pound, add about 6 cups of fresh water. It has to be at least 2 inches over the beans, and the pot must never be more than half full.', 'Add 1 tablespoon of oil to keep the foam down, and up to 1 tablespoon of salt if you like.', 'Close the lid and turn the valve to Sealing.', `Press Pressure Cook (Manual on older pots), set it to High, and set ${w.time}. The clock only starts once it’s up to pressure, which takes a while longer.`, 'When it beeps, let the pressure come down by itself for 20 minutes. Don’t touch the valve. Then turn the valve to Venting to let out what’s left.', 'Open it and taste. Still firm? Lock the lid again, cook 10 more minutes on High, then turn the valve to Venting right away.', 'Drain them.'],
  ipsoak: w => ['Put the soaked, rinsed beans in the inner pot. For 1 pound, add 6 cups of fresh water, ½ teaspoon of salt if you like, and 1 tablespoon of oil to keep the foam down. Never fill it more than half full.', 'Close the lid and turn the valve to Sealing.', `Press Pressure Cook (Manual on older pots), set it to High, and set ${w.time}.`, 'When it beeps, let the pressure come down by itself until the pin drops.', 'Open it and taste. Still firm? Press Sauté and let them simmer with the lid off, tasting every 10 to 15 minutes.', 'Drain them.'],
  iplentil: w => [`Put the rinsed ${/pea/.test(w.food) ? 'peas' : 'lentils'} and the water in the inner pot: ${low(w.at.replace(/^(high|low) pressure, /i, ''))}. Never fill it more than half full.`, 'Close the lid and turn the valve to Sealing.', `Press Pressure Cook (Manual on older pots), set it to ${/low/i.test(w.at) ? 'Low' : 'High'}, and set ${w.time}.`, 'When it beeps, let the pressure come down by itself until the pin drops.', 'Drain them if you want them dry, or keep the liquid for soup.'],
  slow: w => ['Put the soaked, rinsed beans in the slow cooker. A 3½ quart cooker is right for 1 pound or less, a 5 quart for 2 pounds.', 'Pour in fresh water to cover them by 2 inches. Don’t fill it more than two-thirds full.', 'Add salt and seasonings if you like.', `Cover and cook ${w.time.replace(/, or /, ' on Low, or ')} on High.`, 'Taste a few. Still firm? Keep cooking and taste again.'],
  slowkid: w => ['Soak them at least 5 hours, the overnight way or the salt soak.', 'Drain and rinse them, put them in a pot of fresh water, and boil them hard, at a full rolling boil, for 30 minutes.', 'Then put them in the slow cooker and cover them with fresh water by 2 inches. Don’t fill it more than two-thirds full.', `Cover and cook ${w.time.replace(/, or /, ' on Low, or ')} on High.`, 'Never put raw or only-soaked kidney beans in a slow cooker. It doesn’t get hot enough to destroy the toxin, and slow heating can make it worse.'],
  oven: w => ['Salt-soak the beans 8 to 24 hours: 3 tablespoons of table salt in 4 quarts of cold water for 1 pound. Drain and rinse them.', 'Put an oven rack in the lower-middle and heat the oven to 275°F.', 'Put the beans in a Dutch oven, a heavy pot with a lid that can go in the oven, with 4 quarts of water and 1 teaspoon of salt.', 'Bring it to a boil on the stove over high heat.', `Put the lid on and move the pot to the oven. Bake ${w.time}, until they’re tender.`, 'Taste. Still firm? Give them more time and taste every 15 minutes.'],
  stoveparb: w => [`Put the rice and water in a pot with a lid: ${low(w.at)}. Add a little butter if you like.`, 'Bring it to a boil over high heat.', 'Turn the heat down to medium-low, put the lid on, and simmer 20 minutes.', 'Take it off the heat and leave the lid on 5 minutes, until the water is soaked up.', 'Fluff it with a fork.'],
  ovenrice: w => ['Heat the oven to 350°F.', `Bring the water to a boil: ${w.at.split(', ')[1].replace(/ boiling/, '')}.`, 'Put the rice in a baking dish. Pour the boiling water over it, add salt and a little butter if you like, and stir.', 'Cover it tight with a lid or foil.', `Bake ${w.time}.`, 'Fluff it with a fork.'],
  micro: w => [`Put the rice and water in a 2½ to 3 quart microwave-safe dish: ${low(w.at.replace(/, covered$/, ''))}. It needs the room, because it boils up.`, 'Cover it tight.', 'Microwave on High 5 minutes, until it boils.', `Turn it to half power (power level 5, or 50%) and cook ${w.time.split('then ')[1].replace(/ at half power/, '')} more, until the water is soaked up.`, 'Let it stand, covered, 5 minutes. These times are for a 1200-watt microwave, so a weaker one takes longer.', 'Fluff it with a fork.'],
  cooker: w => ['Measure the rice with the cup that came with the cooker. It holds 180 ml, which is ¾ of a US cup, so a regular measuring cup throws the water lines off.', `Put the rice in the cooker’s pot and add water to the line for that many cups of that kind of rice. ${/same water/i.test(w.at) || /stovetop/.test(w.tip) ? 'No lines? Use the same water as on the stovetop.' : ''}`.trim(), 'Wipe the outside of the pot dry and set it in the cooker.', `If it’s a plain on/off cooker, let the rice soak first: 15 to 30 minutes for white, 30 to 45 for brown. Cookers with a menu soak it for you.`, 'Pick the setting for that kind of rice and press Start.', 'When it switches to Warm, leave the lid closed 10 more minutes.', 'Fluff it with the plastic paddle. Metal scratches the pot.'],
  iprice: w => ['Put the rice in the inner pot with the water: ' + low(w.at.replace(/, high$/i, '')) + '. Never fill it past the halfway mark.', 'Close the lid and turn the valve to Sealing.', `Press Pressure Cook (Manual on older pots), set it to High, and set ${w.time}. The Rice button is only for white or parboiled rice.`, 'Turn Keep Warm off if your pot lets you.', 'When it beeps, let the pressure come down by itself. Wait at least 10 minutes before you touch the valve, then turn it to Venting for what’s left.', 'When the pin drops, open it and fluff the rice.'],
  pasta: w => ['Bring 12 cups of water to a boil in a big pot with a tight lid, for 1 cup of rice.', 'Add the rice, stir once, and boil it uncovered 30 minutes. Turn the heat down a little if it boils over, but keep it boiling.', 'Pour it into a strainer and let it drain about 10 seconds. Don’t rinse it.', 'Put it back in the empty pot, off the heat. Put the lid on and let it steam 10 minutes.', 'Fluff it with a fork and salt it.', 'Cooking rice in lots of water and draining it takes out 40 to 60% of its arsenic.'],
  slowrice: w => [`Put the rice and the water or broth in the slow cooker: ${low(w.at.replace(/^high, /i, ''))}.`, `Cover and cook on High ${w.time}, stirring now and then.`, 'Check it near the end. Lundberg doesn’t recommend this, because the rice starts to burn as soon as the water is gone.'],
};
STEPS.stove = w => /bean|pea|lentil/.test(w.group) ? STEPS.bean(w) : [`Put the rice and water in a 2 to 3 quart pot with a tight lid: ${low(w.at.replace(/, a pinch of salt/, ''))}. Add ${/pinch of salt/.test(w.at) ? 'a pinch of salt' : 'salt and a little butter if you like'}.`, 'Bring it to a boil over high heat. Stir once or twice.', `Turn the heat to low, put the lid on tight, and simmer ${w.time.replace(/, then a few min covered/, '')}. Don’t lift the lid.`, 'Peek. If it’s still firm or there’s water left, put the lid back on and cook 2 to 4 minutes more.', 'Take it off the heat and leave the lid on 10 minutes to steam.', 'Fluff it with a fork.'];
const low = t => t && t[0].toLowerCase() + t.slice(1), words = t => t.replace(/([\d½¼¾]) min\b/g, '$1 minutes').replace(/([\d½¼¾]+) hr\b/g, (m, n) => `${n} ${n === '1' ? 'hour' : 'hours'}`);
export const WAYS = [], TOOLS = [], LOOK = [];
let group = '';
for (const l of FOODTEXT.split('\n')) {
  if (!l.trim()) continue; const f = WAYS[WAYS.length - 1], w = f && f.ways[f.ways.length - 1];
  if (l.startsWith('# ')) group = l.slice(2).trim();
  else if (l.startsWith('> ')) w.steps.push(l.slice(2));
  else if (l.startsWith('- ')) { const [way, at, time, tip = '', src = '', how = ''] = cells(l.slice(2)), x = { way, at, time, tip, src, steps: [] }; if (how) x.steps = STEPS[how]({ ...x, food: f.id, group: f.group.toLowerCase() }).map(words); f.ways.push(x); }
  else { const [name, also, safe, note = '', prep = ''] = cells(l); WAYS.push({ id: name.toLowerCase(), name: cap(name), also: alt(also), safe, note, group, prep: prep ? PREP[prep] : null, ways: [] }); }
}
export const WAYGROUPS = [...new Set(WAYS.map(w => w.group))];
export const sources = s => (s || '').split('+').filter(Boolean).map(k => SOURCES[k]);
for (const l of TOOLTEXT.split('\n')) { if (!l.trim()) continue; if (l.startsWith('- ')) { const [use, good, how = '', src = ''] = cells(l.slice(2)); TOOLS[TOOLS.length - 1].opts.push({ use, good, how, src }); } else { const [name, also] = cells(l); TOOLS.push({ id: name.toLowerCase(), name: cap(name), also: alt(also), opts: [] }); } }
for (const l of LOOKTEXT.split('\n')) { if (!l.trim()) continue; const c = LOOK[LOOK.length - 1]; if (l.startsWith('@ ')) { const [title, also, src = ''] = cells(l.slice(2)); LOOK.push({ id: title.toLowerCase().replace(/[^a-z0-9]+/g, '-'), title, also: alt(also), src, notes: [], after: [], head: null, rows: [] }); } else if (l.startsWith('! ')) (c.rows.length ? c.after : c.notes).push(l.slice(2)); else if (!c.head) c.head = cells(l); else c.rows.push(cells(l)); }
export const SHELVES = [['Safe to eat', ['safe-cooking-temperatures', 'how-long-food-keeps', 'milk-cheese-and-other-fridge-foods', 'cans-and-dry-food', 'the-2-hour-rule-and-leftovers', 'thawing', 'what-the-dates-mean', 'when-the-power-goes-out', 'kitchen-fire-and-burns', 'other-names-on-labels']], ['When something goes wrong', ['fix-it-cooking', 'fix-it-baking', 'cleaning-up']], ['Times and temperatures', ['rice-every-kind', 'rice-and-grains', 'beans-peas-and-lentils', 'soaking-beans', 'roasting-times', 'turkey', 'steak-doneness', 'baked-goods-when-they-re-done', 'oven-temperatures', 'stove-heat', 'candy-stages', 'frying-temperatures', 'oils-and-how-hot-they-can-get', 'high-altitude-baking', 'freezing-vegetables']], ['Measures and amounts', ['measures', 'half-and-double-a-measure', 'how-much-you-get-from-one', 'how-much-for-each-person', 'what-s-in-a-can', 'pan-sizes', 'egg-sizes', 'recipes-from-other-countries']], ['Good to know', ['basic-ratios-and-recipes', 'cooking-words', 'spices-that-go-together', 'marinades-and-brines', 'cuts-of-meat-and-how-to-cook-them', 'what-freezes-well-and-what-doesn-t', 'where-to-keep-fruit-and-vegetables']]];
