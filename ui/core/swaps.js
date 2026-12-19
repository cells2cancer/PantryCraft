// The swap library. Every ingredient is one line, and each thing that can stand in for it is a line under it:
//   name | other names | how much this is for | a note
//   - what to use | good for | how to do it | where it's from, and what it contains
// Amounts in {braces} change when you need more or less than the amount on the first line.
// Where from: N North Dakota State University Extension, M University of Missouri Extension, I University of Illinois Extension, K King Arthur Baking. None: ordinary kitchen practice.
// Contains: d dairy, e egg, g gluten, n tree nuts or peanuts, s soy, m meat, f fish or shellfish, h honey.
const TEXT = `
# Eggs
egg | eggs, whole egg, large egg | 1 egg | An egg can bind, lift or add moisture. Pick the swap that does the job your recipe needs. If a recipe has more than 3 eggs, like a sponge cake or quiche, a swap rarely works.
- {1 Tbsp} ground flaxseed + {3 Tbsp} water | Cookies, muffins, pancakes, bread, meatballs | Stir and leave it for 5 minutes, until it's thick and slippery like egg. Then add it where the egg goes. It tastes a little nutty and shows as brown specks. Whole seeds don't thicken, so grind them first. | I
- {1 Tbsp} chia seeds + {3 Tbsp} water | Cookies, muffins, pancakes, veggie burgers | Stir and leave it for 5 minutes, until it's a gel. You'll see the seeds. Grind them first if you don't want that. | I
- {¼ cup} unsweetened applesauce | Cakes, muffins, quick breads, brownies | Use it straight from the jar. It adds moisture but no lift, so add {½ tsp} more baking powder if the batter is heavy. | I
- {¼ cup} mashed ripe banana | Muffins, pancakes, quick breads | Mash it smooth. Everything will taste a little of banana, and brown faster. | I
- {¼ cup} pumpkin or sweet potato purée | Spice cakes, muffins, brownies | Use plain purée, not pie filling. | I
- {¼ cup} silken tofu, blended smooth | Dense cakes, brownies, quiche-style fillings | Blend it until there are no lumps. It doesn't brown much, so go by a toothpick and not the color. | I s
- {3 Tbsp} liquid from a can of chickpeas (aquafaba) | Cakes, cookies, waffles, meringue | Shake the can, then measure the liquid. For cakes, whisk it foamy first. Don't use liquid from beans canned with seasoning. |
- {1½ Tbsp} water + {1½ Tbsp} oil + {1 tsp} baking powder | Cookies, cakes, muffins | Whisk it together right before it goes in, while it's still fizzing. | I
- {1 Tbsp} white vinegar + {1 tsp} baking soda | Cakes, cupcakes, quick breads that should be light | Mix it at the very end and bake straight away. You won't taste the vinegar. |
- {¼ cup} plain yogurt or buttermilk | Muffins, cakes | Stir it in with the other wet ingredients. | d
- {2 Tbsp} mayonnaise | Cakes, muffins | Use plain mayonnaise, not salad dressing. It has egg in it, so it isn't for an egg allergy. | I e s
- {2} egg whites | Anything | Use it as is. The result is a bit paler and less rich. | N I e
- {¼ cup} egg substitute from a carton | Anything | Use it as is. Most of these are egg whites, so check the label for an allergy. | N I e
- {2½ Tbsp} dried whole egg powder + {2½ Tbsp} lukewarm water | Anything baked, scrambled eggs | Whisk it smooth and leave it for 5 minutes. | N e
- {3 Tbsp} chickpea flour + {3 Tbsp} water | Frittatas, pancakes, dipping food before breading | Whisk until it's smooth and thick. It tastes beany until it's cooked through. |
- {3 Tbsp} milk + {¼ cup} bread crumbs | Meatloaf, meatballs, burgers | Let the crumbs soak up the milk, then mix it into the meat. | d g
egg white | egg whites | 1 egg white | One large egg white is about 2 Tbsp.
- {2 Tbsp} liquid from a can of chickpeas (aquafaba) | Meringue, macarons, mousse, cocktails | Beat it with {⅛ tsp} cream of tartar for 5 to 10 minutes, until it stands up in peaks. Add sugar slowly, as you would with egg whites. |
- {2 tsp} dried egg white powder + {2 Tbsp} lukewarm water | Meringue, icing, cakes | Stir gently and leave it until it's dissolved. It's pasteurized, so it's the safe choice for icing that isn't cooked. | N e
- {2 tsp} meringue powder + {2 Tbsp} water | Royal icing, meringue | Whisk it smooth. It already has some sugar in it. | e
- {2 Tbsp} egg whites from a carton | Cakes, omelets | Use it as is. Many cartons don't whip well. The label says so if they don't. | e
egg yolk | egg yolks, yolk | 1 egg yolk | Yolks add richness and thicken custards and sauces.
- {1 Tbsp} cornstarch + {1 Tbsp} milk or cream | Puddings, sauces, pastry cream | Stir it smooth cold, then whisk it into the hot liquid until it thickens. | d
- {2 Tbsp} silken tofu, blended | Custards, creamy pies | Blend it completely smooth. | s
- {1 Tbsp} mayonnaise | Cookies, cakes, dressings | Stir it in with the fat. | e s
- {1 Tbsp} ground flaxseed + {2 Tbsp} water | Cookies, breads | Leave it for 5 minutes to thicken. |
egg wash | egg glaze, brushing egg | 1 egg | It's what makes crusts shiny and brown, and holds seeds on.
- {2 Tbsp} milk or cream | Pies, rolls, biscuits | Brush it on thinly. It browns, but it's less shiny. | d
- {1 Tbsp} maple syrup + {1 Tbsp} milk | Sweet pastry, rolls | Brush it on for the last 10 minutes so it doesn't burn. | d
- {2 Tbsp} melted butter | Biscuits, rolls | Soft golden crust, not shiny. Seeds don't stick as well. | d
- {2 Tbsp} liquid from a can of chickpeas (aquafaba) | Breads, pies, sticking seeds on | Brush it on lightly. Gives a little shine. |
- {1 Tbsp} oil | Savory breads | Thin layer, before baking. |
scrambled eggs | eggs for breakfast, scramble | 2 eggs | 
- {4 oz} firm tofu, crumbled | Scrambles, breakfast burritos | Press the water out, crumble it, and fry it in a little oil for 5 to 7 minutes. Add {⅛ tsp} turmeric for color, plus salt. | s
- {½ cup} chickpea flour + {½ cup} water | Thin omelets | Whisk smooth, rest for 10 minutes, and cook it in an oiled pan like a pancake, until it's set on both sides. |
- {½ cup} egg whites from a carton | Scrambles, omelets | Cook on medium-low and stop while they still look a little wet. | e

# Milk, cream and cheese
milk | whole milk, 2% milk, dairy milk | 1 cup |
- {½ cup} evaporated milk + {½ cup} water | Anything, also for drinking | Stir. | N I d
- {⅓ cup} instant nonfat dry milk + {1 cup} water | Anything | Stir until it's dissolved. For baking, mix the powder in with the flour and add the water with the wet ingredients. | I d
- {1 cup} oat, soy or almond milk, unsweetened | Baking, sauces, cereal | Same amount. Soy is the closest for baking because it has the most protein. Check that it isn't vanilla flavored before using it in gravy. | I n s g
- {1 cup} water + {1½ tsp} butter | Baking | Add the butter with the other fat. | N d
- {½ cup} half-and-half + {½ cup} water | Anything | Stir. | d
- {1 cup} buttermilk + {½ tsp} baking soda | Pancakes, biscuits, cakes | Leave out {2 tsp} of the recipe's baking powder. | N d
- {¾ cup} plain yogurt + {¼ cup} water | Baking, marinades | Whisk smooth. It's tangier. | d
- {1 cup} canned coconut milk, thinned with a little water | Curries, rice, puddings | It tastes of coconut and is richer. |
- {1 cup} broth | Mashed potatoes, gravy, savory sauces | Less creamy. Cut back on salt. | m
buttermilk | sour milk, butter milk | 1 cup | The acid in buttermilk is what makes baking soda work, so plain milk alone won't do.
- {1 Tbsp} lemon juice or white vinegar + milk to make {1 cup} | Pancakes, biscuits, cakes, marinades | Put the lemon juice in the cup first, then fill up with milk. Wait 5 to 10 minutes until it looks curdled. | N I d
- {1 cup} plain yogurt | Baking, dressings, marinades | Thin it with a splash of milk if it's thick. | N d
- {1 cup} milk + {1¾ tsp} cream of tartar | Baking | Mix the cream of tartar into the flour so it doesn't clump. | N d
- {¾ cup} sour cream + {¼ cup} water or milk | Baking, dressings | Whisk smooth. | d
- {¼ cup} buttermilk powder + {1 cup} water | Baking | Mix the powder in with the dry ingredients and add the water with the wet ones. | d
- {1 Tbsp} lemon juice + unsweetened soy or oat milk to make {1 cup} | Baking without dairy | Wait 5 to 10 minutes. Soy curdles best. | s g
- {1 cup} kefir | Anything | Use it as is. | d
half-and-half | half and half, coffee cream, creamer | 1 cup |
- {1 cup} evaporated milk | Coffee, soups, sauces, baking | Straight from the can, not thinned. | N I d
- {¾ cup} milk + {¼ cup} heavy cream | Anything | Stir. | d
- {⅞ cup} whole milk + {1½ Tbsp} melted butter | Cooking and baking | Whisk well and use it right away. | d
- {1 cup} canned coconut milk | Curries, soups, coffee | Shake the can first. |
light cream | coffee cream, table cream | 1 cup |
- {1 cup} evaporated milk | Sauces, soups, baking | Not thinned. | N d
- {14 Tbsp} milk + {3 Tbsp} butter | Cooking and baking | Melt the butter, let it cool, and whisk it in. | N d
- {½ cup} heavy cream + {½ cup} milk | Anything | Stir. | d
heavy cream | whipping cream, heavy whipping cream, double cream | 1 cup |
- {¾ cup} milk + {⅓ cup} butter | Soups, sauces, baking | Melt the butter, let it cool a little, and whisk it into the milk. It won't whip. | N M I d
- {1 cup} evaporated milk | Soups, sauces, casseroles | It can be heated without splitting. It's slightly sweet. | d
- {1 cup} full-fat canned coconut milk | Curries, soups, desserts | To whip it, chill the can overnight, scoop off only the thick part, and beat it with a little sugar. |
- {1 cup} half-and-half + {2 Tbsp} melted butter | Sauces, baking | Whisk it in off the heat. | d
- {1 cup} Greek yogurt or sour cream | Finishing soups and sauces | Take the pan off the heat first, and stir some hot liquid into it before adding it, or it curdles. | d
- {¾ cup} cashews, soaked and blended with {¾ cup} water | Pasta sauce, soups without dairy | Soak in hot water for 30 minutes, drain, then blend with fresh water until it's perfectly smooth. | n
whipped cream | whipped topping, cool whip, dream whip | 1 cup |
- {½ cup} heavy cream + {1 Tbsp} powdered sugar | Any topping | Chill the bowl and beat until it stands up. It doubles in size. | d
- {½ cup} nonfat dry milk + {½ cup} ice-cold water | Toppings, mousse | Beat for 3 to 4 minutes, add {1 Tbsp} lemon juice, and beat again until stiff. Serve right away, because it falls. | N d
- {½ cup} chilled thick coconut cream + {1 Tbsp} powdered sugar | Toppings without dairy | Chill the can overnight, use only the solid part, and beat it until it's fluffy. |
- {1 cup} Greek yogurt + {1 Tbsp} honey | Fruit, pancakes, pie | Stir. It's tangy and doesn't need whipping. | d h
sour cream | soured cream | 1 cup |
- {1 cup} plain yogurt | Dips, baking, toppings | Greek yogurt is the closest. If it will be cooked, stir in {1 Tbsp} cornstarch first so it doesn't split. | N d
- {¾ cup} buttermilk + {¼ cup} oil or melted butter | Baking | Whisk it together. | N d
- {1 cup} cottage cheese + {2 tsp} lemon juice | Dips, toppings, baked potatoes | Blend until it's smooth. | N d
- {1 cup} evaporated milk + {1 Tbsp} vinegar | Baking, sauces | Leave it for 5 minutes until it's thick. | N d
- {6 oz} cream cheese + {3 Tbsp} milk | Dips, casseroles | Beat until it's smooth and loose. | d
- {1 cup} thick coconut cream + {1 Tbsp} lemon juice | Tacos, baking without dairy | Stir and chill. |
yogurt | plain yogurt, yoghurt | 1 cup |
- {1 cup} sour cream | Dips, baking, marinades | Richer, less tangy. | N d
- {1 cup} buttermilk | Baking, marinades, smoothies | Thinner, so hold back a little of the recipe's other liquid. | N d
- {1 cup} cottage cheese, blended smooth | Dips, smoothies, baking | Add a squeeze of lemon for tang. | N d
- {1 cup} silken tofu + {1 Tbsp} lemon juice | Smoothies, dips without dairy | Blend. | s
Greek yogurt | strained yogurt, skyr | 1 cup |
- {2 cups} plain yogurt, strained | Anything | Line a strainer with a coffee filter or clean cloth, set it over a bowl in the fridge, and leave it for 2 hours or overnight. | d
- {1 cup} sour cream | Dips, toppings, baking | Same amount. | d
- {¾ cup} cottage cheese + {¼ cup} milk | Smoothies, pancakes, dips | Blend smooth. High in protein too. | d
cream cheese | philadelphia | 8 oz |
- {8 oz} Neufchâtel | Anything | It's lower in fat and a little softer. | d
- {1 cup} ricotta or cottage cheese, blended smooth | Dips, fillings, cheesecake | Drain it first, then blend with {1 Tbsp} lemon juice. Cheesecake comes out lighter. | N d
- {1 cup} Greek yogurt, strained overnight | Spreads, dips, frosting | Strain it in the fridge until it's thick like a spread, and add a pinch of salt. | d
- {8 oz} mascarpone | Frosting, cheesecake | Sweeter and richer. Add {1 Tbsp} lemon juice. | d
- {1½ cups} cashews, soaked + {2 Tbsp} lemon juice | Spreads, cheesecake without dairy | Soak for 4 hours, drain, and blend with just enough water to make it smooth. | n
ricotta | ricotta cheese | 1 cup |
- {1 cup} cottage cheese | Lasagna, stuffed shells, pancakes | Drain it, and blend it if you want it smooth. | d
- {1 cup} firm tofu, crumbled + {1 Tbsp} lemon juice + {½ tsp} salt | Lasagna, stuffed shells without dairy | Press the water out first. Garlic and herbs help. | s
- {4 cups} whole milk + {3 Tbsp} lemon juice | Anything. Makes about {1 cup} | Heat the milk to just below a boil, take it off the heat, stir in the lemon juice, wait 10 minutes, and drain it through a cloth. | d
- {¾ cup} cream cheese + {¼ cup} milk | Fillings, dips | Beat smooth. Richer. | d
cottage cheese | | 1 cup |
- {1 cup} ricotta | Lasagna, pancakes, dips | Smoother and milder. | d
- {1 cup} Greek yogurt | Bowls, dips, baking | Smooth, no curds. | d
- {1 cup} firm tofu, crumbled | Savory bowls, lasagna | Add salt and a squeeze of lemon. | s
mascarpone | | 8 oz |
- {6 oz} cream cheese + {¼ cup} heavy cream | Tiramisu, frosting, pasta | Beat until it's smooth and soft. | d
- {1 cup} crème fraîche | Sauces, desserts | Looser and tangier. | d
- {1 cup} ricotta, blended with {2 Tbsp} cream | Fillings, pancakes | Blend until there's no grain left. | d
crème fraîche | creme fraiche | 1 cup |
- {1 cup} sour cream | Toppings, baking | It splits more easily, so add it off the heat. | d
- {1 cup} heavy cream + {2 Tbsp} buttermilk | Anything | Stir, cover loosely, and leave it at room temperature for 12 to 24 hours until it's thick. Then chill. Use pasteurized cream. | d
- {1 cup} Greek yogurt | Toppings, dips | Tangier and lower in fat. | d
evaporated milk | canned milk, pet milk, carnation | 1 can | A can is 12 oz, or about 1½ cups.
- {1 cup} nonfat dry milk + {1¾ cups} warm water | Pies, soups, sauces | Whisk until it's dissolved, and chill. | N d
- {1½ cups} half-and-half | Pies, soups, coffee | Same amount. | d
- {3¼ cups} milk, simmered down | Anything | Simmer gently and stir often, until you have about {1½ cups}. It takes about 25 minutes. | d
- {1½ cups} canned coconut milk | Pumpkin pie, soups without dairy | Shake the can first. |
sweetened condensed milk | condensed milk, eagle brand | 1 can | A can is 14 oz, or about 1¼ cups.
- {1 cup + 2 Tbsp} nonfat dry milk + {½ cup} warm water + {¾ cup} sugar | Fudge, pies, bars, coffee | Whisk over low heat until the sugar is dissolved and it's smooth, or blend it with very hot water. Chill to thicken. | N d
- {1 can} evaporated milk + {1 cup} sugar | Pies, bars, ice cream | Simmer gently and stir for about 15 minutes, until it's thick. Use a 12 oz can. | d
- {1 can} full-fat coconut milk + {½ cup} sugar | Desserts without dairy | Simmer, stirring often, for 30 to 40 minutes until it's cut in half. |
powdered milk | dry milk, dried milk, milk powder, nonfat dry milk | ⅓ cup | This much, with 1 cup of water, makes 1 cup of milk.
- {1 cup} milk in place of the powder and its {1 cup} of water | Anything | Leave out the water the powder would have needed. | d
- {⅓ cup} buttermilk powder | Baking | Add {¼ tsp} baking soda to balance the tang. | d
- {⅓ cup} coconut milk powder or soy milk powder | Baking without dairy | Same amount. | s
buttermilk powder | dry buttermilk | ¼ cup | This much, with 1 cup of water, makes 1 cup of buttermilk.
- {1 cup} buttermilk in place of the powder and its water | Baking | Leave out the {1 cup} of water. | d
- {¼ cup} nonfat dry milk + {1 Tbsp} vinegar | Baking | Put the vinegar in with the water. | d
coconut milk | canned coconut milk | 1 cup |
- {1 cup} whole milk or half-and-half | Soups, curries, baking | Add {¼ tsp} coconut extract if you want the taste. | M d
- {⅔ cup} evaporated milk + {⅓ cup} water | Curries, soups | Closest in thickness without coconut. | d
- {¼ cup} coconut milk powder + {1 cup} hot water | Anything | Whisk smooth. |
- {1 cup} soaked cashews blended smooth with water | Curries without dairy | Start with {⅓ cup} cashews and {1 cup} water. | n
coconut cream | | 1 cup |
- {1 cup} heavy cream | Desserts, sauces | Add {¼ tsp} coconut extract for the taste. | M d
- The thick top from {2} cans of full-fat coconut milk | Anything | Chill the cans overnight and don't shake them. Scoop off the solid part. |
butter | unsalted butter, salted butter, sweet cream butter | 1 cup | 1 cup is 2 sticks, 16 Tbsp, or 8 oz.
- {⅞ cup} vegetable or canola oil + {½ tsp} salt | Cakes, muffins, quick breads, sautéing | Use only where the butter is melted. Cookies and pie crust need solid fat. | N
- {1 cup} margarine, in sticks | Baking, frying | Soft tub margarine has too much water for baking. | N s d
- {⅞ cup} shortening + {½ tsp} salt | Cookies, pie crust, frosting | Cookies come out taller and softer. No butter taste. | N s
- {⅞ cup} lard + {½ tsp} salt | Pie crust, biscuits, frying | Very flaky. | N m
- {1 cup} coconut oil | Cookies, bars, crusts, frying | Use it solid where the recipe wants soft butter. Refined has no coconut taste. |
- {½ cup} unsweetened applesauce + {½ cup} butter or oil | Muffins, cakes, quick breads | Swaps half the fat. Replacing all of it makes them gummy. | d
- {½ cup} Greek yogurt + {½ cup} butter | Muffins, cakes | Swaps half the fat and keeps it moist. | d
- {1 cup} mashed avocado | Brownies, chocolate cake | Mash it perfectly smooth. Lower the oven by 25°F so it doesn't brown too fast. |
- {¾ cup} olive oil | Savory cooking, some cakes | It tastes of olive oil, which suits lemon and chocolate. |
ghee | clarified butter | 1 cup |
- {1¼ cups} butter, melted and skimmed | Anything | Simmer gently for 10 to 15 minutes until the foam settles and the solids turn golden, then pour it through a cloth. | d
- {1 cup} vegetable or avocado oil | High-heat frying | Same amount, no butter taste. |
- {1 cup} coconut oil | Curries, frying | Refined has no coconut taste. |
cheddar | cheddar cheese, sharp cheddar | 1 cup |
- {1 cup} Colby, Monterey Jack or American | Melting, casseroles, sandwiches | Milder. Add a pinch of dry mustard to sharpen it. | d
- {1 cup} Gouda | Macaroni and cheese, sandwiches | Melts well and tastes nuttier. | d
- {3 Tbsp} nutritional yeast + {½ tsp} salt | Sauces, popcorn without dairy | It gives the savory taste but doesn't melt. Start with less and taste. |
mozzarella | mozzarella cheese | 1 cup |
- {1 cup} provolone or Monterey Jack | Pizza, casseroles | Both melt and stretch. | d
- {1 cup} white cheddar or Muenster | Pizza, sandwiches | More flavor, a bit oilier. | d
- {1 cup} string cheese, pulled apart | Pizza, lasagna | It is mozzarella. | d
Parmesan | parmesan cheese, parmigiano, grated parmesan | ½ cup |
- {½ cup} Pecorino Romano or Asiago | Pasta, salads | Romano is saltier, so use less salt. | d
- {¼ cup} nutritional yeast + {¼ tsp} salt | Pasta, popcorn without dairy | Sprinkle it on at the end. |
- {½ cup} toasted bread crumbs with garlic and salt | Crunch on pasta | Toast them in a little olive oil until golden. | g
feta | feta cheese | ½ cup |
- {½ cup} queso fresco or goat cheese | Salads, pasta | Goat cheese is creamier. Add a pinch of salt. | d
- {½ cup} firm tofu, crumbled + {1 Tbsp} lemon juice + {½ tsp} salt | Salads without dairy | Leave it for 30 minutes to soak it up. | s
- {½ cup} ricotta salata or cotija | Salads, tacos | Same amount. | d
goat cheese | chevre, chèvre | 4 oz |
- {4 oz} cream cheese + {1 Tbsp} lemon juice | Spreads, stuffing, salads | Mash together. | d
- {4 oz} feta | Salads, pasta | Saltier and more crumbly. | d
blue cheese | gorgonzola, roquefort | ¼ cup |
- {¼ cup} feta | Salads, dressings | Less sharp, still salty. | d
- {¼ cup} goat cheese | Salads, burgers | Tangy and creamy, without the bite. | d
Gruyère | gruyere, swiss cheese, emmental, swiss | 1 cup |
- {1 cup} Swiss, Jarlsberg or Emmental | Fondue, quiche, French onion soup | Same amount. | d
- {1 cup} Gouda or fontina | Sandwiches, gratins | Melts well, a little sweeter. | d
Monterey Jack | pepper jack, jack cheese | 1 cup |
- {1 cup} mild cheddar or Colby | Tacos, casseroles | Same amount. | d
- {1 cup} mozzarella | Melting | Milder. For pepper jack, add {¼ tsp} crushed red pepper. | d
Velveeta | american cheese, processed cheese, velveeta cheese | 8 oz |
- {2 cups} shredded cheddar + {½ cup} evaporated milk + {1½ tsp} cornstarch | Queso, macaroni and cheese, soup | Toss the cheese with the cornstarch, warm the milk, and stir the cheese in over low heat until it's smooth. | d
- {8 oz} American cheese slices + {2 Tbsp} milk | Dips, sandwiches | Melt slowly. | d
queso fresco | cotija, crumbling cheese | ½ cup |
- {½ cup} feta, rinsed | Tacos, beans, salads | Rinsing takes off some of the salt. | d
- {½ cup} farmer cheese or crumbled paneer | Tacos, enchiladas | Add a pinch of salt. | d
paneer | | 8 oz |
- {8 oz} extra-firm tofu | Curries | Press it, cube it, and fry it until golden. | s
- {8 oz} halloumi | Curries, frying | Saltier. Cut back on salt. | d
ice cream | | 1 cup |
- {2} frozen bananas, blended | Bowls, sundaes | Freeze them sliced, then blend until creamy. Add cocoa or peanut butter. |
- {1 cup} frozen yogurt or sherbet | Floats, sundaes | Same amount. | d

# Flour and baking
all-purpose flour | flour, plain flour, white flour, ap flour | 1 cup |
- {1 cup + 2 Tbsp} cake flour | Cakes, muffins, pancakes | Softer and more tender. | g
- {1 cup} bread flour | Bread, pizza, cookies | Chewier. Don't overmix. | g
- {½ cup} whole wheat flour + {½ cup} all-purpose flour | Muffins, bread, pancakes | Swapping all of it makes things heavy and dry. Add {1 Tbsp} more liquid. | g
- {1 cup} white whole wheat flour | Most baking | Let the batter rest for 15 minutes. | g
- {1 cup} gluten-free 1-to-1 flour | Cookies, cakes, muffins | Check that xanthan gum is in the mix. If it isn't, add {½ tsp}. It isn't for yeast bread. |
- {1 cup} self-rising flour | Biscuits, pancakes, cakes | Leave out {1½ tsp} baking powder and {½ tsp} salt from the recipe. | g
- {1⅓ cups} oat flour | Pancakes, muffins, cookies | Weigh it if you can: you need about {125 g}. Crumbly without egg. Pick oats marked gluten-free if that matters. | g
- {1 cup} spelt flour | Muffins, bread, cookies | Use a little less liquid and mix gently. It has gluten. | g
flour for thickening | thickener, gravy thickener, roux, thicken | 2 Tbsp | This much thickens about 1 cup of liquid.
- {1 Tbsp} cornstarch + {1 Tbsp} cold water | Gravy, stir-fry, pie filling | Stir it smooth cold, whisk it into the simmering liquid, and boil for 1 minute. It turns clear and glossy. | N I
- {1 Tbsp} arrowroot + {1 Tbsp} cold water | Fruit sauces, freezing | Add it at the end and don't boil it long, or it thins again. It goes slimy with milk. | N
- {4 tsp} quick-cooking tapioca | Pie filling, slow cooker stew | Stir it in and wait 15 minutes before cooking. | N
- {3 Tbsp} instant mashed potato flakes | Soups, stews, gravy | Sprinkle in a little at a time. No lumps. |
- {1 Tbsp} potato starch + {1 Tbsp} cold water | Gravy, soup | Add it at the end and don't boil it. |
- {½ cup} beans or potato from the pot, mashed | Soups, stews | Mash it against the side and stir it back in. |
- {¼ tsp} xanthan gum | Sauces, dressings | Sprinkle it in while blending or whisking hard. Too much turns it slimy. |
cake flour | soft flour | 1 cup |
- {14 Tbsp} all-purpose flour + {2 Tbsp} cornstarch | Cakes, cupcakes | Spoon the flour in level, add the cornstarch, and sift them together twice. | N g
- {14 Tbsp} all-purpose flour | Cakes, muffins | That's 1 cup minus 2 Tbsp. Sift it. A little less tender than with cornstarch. | N g
- {1 cup} pastry flour | Cakes, cookies | Same amount. | g
pastry flour | | 1 cup |
- {½ cup} all-purpose flour + {½ cup} cake flour | Pies, biscuits, scones | Whisk together. | g
- {⅞ cup} all-purpose flour + {2 Tbsp} cornstarch | Pies, cookies | Sift together. | g
bread flour | strong flour, high gluten flour | 1 cup |
- {1 cup} all-purpose flour + {1½ tsp} vital wheat gluten | Bread, pizza, bagels | Whisk together first. | g
- {1 cup} all-purpose flour | Bread, pizza, rolls | Works. The loaf is a little softer and lower. Use {1 Tbsp} less water. | g
self-rising flour | self raising flour, self-raising | 1 cup |
- {1 cup} all-purpose flour + {1½ tsp} baking powder + {¼ tsp} salt | Biscuits, pancakes, cakes | Take out {2 tsp} of the flour to be exact, and whisk it well. | N g
- {1 cup} gluten-free 1-to-1 flour + {1½ tsp} baking powder + {¼ tsp} salt | Pancakes, cakes | Whisk well. |
whole wheat flour | wholemeal flour, whole-wheat | 1 cup |
- {1 cup} white whole wheat or graham flour | Anything | Same amount. | N g
- {⅞ cup} all-purpose flour + {2 Tbsp} wheat germ or bran | Bread, muffins | Use a little less liquid. | g
- {1 cup} spelt flour | Bread, muffins | Mix it gently. | g
almond flour | almond meal, ground almonds | 1 cup |
- {1 cup} blanched almonds, ground | Cookies, cakes, crusts | Pulse in short bursts with {1 Tbsp} of the recipe's flour or sugar. Stop before it turns to butter. | n
- {1 cup} sunflower seed flour | Cookies, muffins without nuts | It can turn green with baking soda. That's harmless. Add {1 tsp} lemon juice to prevent it. |
- {1 cup} hazelnut or cashew flour | Cookies, cakes | Same amount. | n
- {¼ cup} coconut flour | Muffins, pancakes | Coconut flour soaks up a lot. Add {1} more egg and {¼ cup} more liquid, and expect to adjust. | e
coconut flour | | ¼ cup |
- {1 cup} almond flour | Muffins, cakes, pancakes | Leave out {1} egg and some liquid, because almond flour is much wetter. | n
- {¾ cup} all-purpose flour | Most baking | Cut the eggs and liquid back to what a normal recipe uses. It's easier to find a recipe made for it. | g
oat flour | | 1 cup |
- {1¼ cups} rolled oats, blended | Pancakes, muffins, cookies | Blend for about a minute until it's fine, then measure it again. | g
- {¾ cup} all-purpose flour | Anything | By weight it's the same amount. | g
gluten-free flour | gluten free flour blend, gf flour | 1 cup |
- {¾ cup} white rice flour + {¼ cup} potato or tapioca starch + {½ tsp} xanthan gum | Cookies, cakes, muffins | Whisk very well. Let the batter rest for 20 minutes so it isn't gritty. |
- {½ cup} oat flour + {½ cup} rice flour + {½ tsp} xanthan gum | Muffins, pancakes | Use oats marked gluten-free. | g
cornmeal | corn meal, yellow cornmeal | 1 cup |
- {1 cup} polenta or corn grits | Cornbread, dusting pans | Grind it a little finer in a blender for baking. Not instant. |
- {1 cup} masa harina | Cornbread, thickening chili | It tastes like tortillas. Add a little more liquid. |
- {1 cup} corn flour | Breading, cornbread | Finer, so less crunch. |
masa harina | masa, corn masa | 1 cup |
- {1 cup} corn flour | Thickening chili, breading | It won't make a dough for tortillas. |
- {2} corn tortillas, ground up | Thickening chili and soup | Blend them dry, or with some of the broth. |
semolina | semolina flour, durum flour | 1 cup |
- {1 cup} all-purpose or bread flour | Pasta, bread | Pasta comes out softer. | g
- {1 cup} cornmeal | Dusting pizza peels and pans | Same use. |
rye flour | | 1 cup |
- {1 cup} whole wheat flour + {1 tsp} caraway seeds | Bread, crackers | The caraway gives the rye taste. | g
chickpea flour | besan, gram flour, garbanzo flour | 1 cup |
- {1¼ cups} dried chickpeas or yellow split peas, ground | Flatbread, fritters, batter | Grind fine in a strong blender and sift. |
- {1 cup} all-purpose flour | Batter, fritters | Use less water. | g
cornstarch | corn starch, cornflour | 1 Tbsp |
- {2 Tbsp} all-purpose flour | Gravy, sauces, pies | Cook it for at least 3 minutes to lose the raw taste. Cloudy, not clear. | N I g
- {1 Tbsp} arrowroot or potato starch | Sauces, pies, frying | Add it near the end. |
- {4 tsp} quick-cooking tapioca | Pies, stews | Wait 15 minutes before cooking. | N
- {2 Tbsp} tapioca starch | Pies, sauces | Glossy and a little stretchy. |
arrowroot | arrowroot powder, arrowroot starch | 1 Tbsp |
- {1½ Tbsp} cornstarch | Sauces, pies | Boil for a minute so it thickens. | N
- {3 Tbsp} all-purpose flour | Gravy, sauces | Cook for a few minutes. | N g
tapioca | quick tapioca, instant tapioca, minute tapioca | 1 Tbsp |
- {1 Tbsp} flour | Pies, stews | Same amount. | N g
- {2 tsp} cornstarch | Pies, puddings | Mix it with the sugar first. |
- {2 Tbsp} pearl tapioca | Pudding | Soak the pearls first, as the package says. | N
xanthan gum | guar gum | 1 tsp |
- {1 tsp} guar gum | Sauces, gluten-free baking | Same amount. |
- {2 tsp} psyllium husk powder | Gluten-free bread | Mix it with the water first and let it gel. |
- {1 Tbsp} ground flaxseed or chia + {2 Tbsp} hot water | Gluten-free muffins, breads | Leave it for 5 minutes. |
baking powder | | 1 tsp |
- {¼ tsp} baking soda + {½ tsp} cream of tartar | Anything | Mix it fresh and get the batter in the oven quickly. Add {¼ tsp} cornstarch if you want to store it. | N I
- {¼ tsp} baking soda + {½ cup} buttermilk, yogurt or sour milk | Pancakes, muffins, cakes | Leave out {½ cup} of the recipe's other liquid. | N d
- {¼ tsp} baking soda + {½ tsp} vinegar or lemon juice | Cakes, muffins | Add the acid with the wet ingredients. | N
- {1 cup} self-rising flour in place of {1 cup} flour | Biscuits, pancakes | That covers about {1½ tsp} baking powder. Leave out {¼ tsp} salt too. | g
baking soda | bicarbonate of soda, bicarb, sodium bicarbonate | 1 tsp |
- {3 tsp} baking powder | Muffins, cookies, pancakes | Leave out about {½ tsp} salt. Acid in the recipe, like buttermilk, will taste tangier, so use plain milk instead. |
- {1 tsp} potassium bicarbonate + {⅓ tsp} salt | Low-sodium baking | Same lift. |
cream of tartar | | 1 tsp |
- {1 Tbsp} lemon juice or white vinegar | Beating egg whites, snickerdoodles, syrups | Leave out the same amount of liquid. | I
- Nothing at all | Beating egg whites in a copper bowl | Copper does the same job. Don't add acid in copper. |
active dry yeast | yeast, dry yeast, packet of yeast | 1 packet | A packet is ¼ oz, or 2¼ tsp.
- {1¾ tsp} instant or bread machine yeast | Bread, rolls, pizza | Mix it straight into the flour. No need to dissolve it. Check the dough early, because it rises faster. |
- {1} cake of fresh yeast, 0.6 oz | Bread, rolls | Crumble it into lukewarm water. | N
- {1 cup} active sourdough starter | Bread, pizza | Leave out about {½ cup} flour and {½ cup} water. Rising takes 6 to 12 hours. | g
- {2 tsp} baking powder for each cup of flour | Flatbread, pizza, quick loaf | No rising. It tastes more like biscuit. Bake right away. |
- {1 tsp} baking soda + {1 cup} buttermilk in place of water, for 4 cups of flour | Soda bread | No rising or kneading. Shape it and bake. | d
instant yeast | rapid rise yeast, bread machine yeast, quick yeast | 2 tsp |
- {2½ tsp} active dry yeast | Bread, rolls | Dissolve it in the recipe's warm water, about 105 to 110°F, for 5 to 10 minutes until it's foamy. |
sourdough starter | starter | 1 cup |
- {½ cup} water + {1 cup} flour + {1 tsp} active dry yeast | Bread, pizza | Mix and leave it overnight in the fridge for more flavor. | g
gelatin | unflavored gelatin, gelatine, knox | 1 packet | A packet is ¼ oz, or about 2¼ tsp. It sets 2 cups of liquid.
- {2 tsp} agar powder | Jelly, panna cotta without animal products | Boil it in the liquid for 2 to 3 minutes. It sets firmer, and at room temperature. |
- {2 Tbsp} agar flakes | Jelly, panna cotta | Simmer for 5 to 8 minutes until it's gone. |
- {4} gelatin sheets, silver | Anything | Soak in cold water for 5 minutes, squeeze, and stir into warm liquid. | m
- {3 Tbsp} cornstarch | Puddings, pies | Boil it in the liquid for 1 minute. Soft and creamy, not jelly. |
pectin | sure-jell, fruit pectin | 1 box | For safe home canning, follow a tested recipe. Don't swap the pectin there.
- {1 cup} grated tart apple with its peel | Cooked jam for the fridge | Cook it with the fruit and lemon juice longer, until it wrinkles on a cold plate. |
- {3 Tbsp} chia seeds | Quick fridge jam | Stir it into {2 cups} mashed warm fruit and wait 15 minutes. Keeps about a week in the fridge. |
bread crumbs | breadcrumbs, dry bread crumbs, italian bread crumbs | 1 cup |
- {¾ cup} cracker crumbs | Meatloaf, breading, toppings | Cut back on salt. | M g
- {1 cup} crushed corn flakes or unsweetened cereal | Breading, toppings | Extra crunchy. | g
- {1 cup} rolled oats | Meatloaf, meatballs | Pulse them a little first. | g
- {1 cup} panko | Breading, toppings | Lighter and crunchier. | g
- {3} slices of bread, toasted dry and crushed | Anything | Dry them at 300°F for 15 minutes, then crush. For Italian crumbs, add {1 tsp} Italian seasoning. | g
- {1 cup} crushed pork rinds or almond flour | Low-carb breading | Pork rinds are salty, so skip the salt. | m n
panko | japanese bread crumbs | 1 cup |
- {1 cup} coarse dry bread crumbs | Breading, topping | Toss with {1 tsp} oil and toast for crunch. | g
- {1 cup} crushed corn flakes, crackers or rice cereal | Breading | Crush it lightly and leave pieces. | g
graham cracker crumbs | graham crackers, graham crust | 1½ cups | Enough for one 9-inch crust.
- {1½ cups} crushed vanilla wafers, digestive biscuits or gingersnaps | Pie and cheesecake crust | Use the same butter. Less sugar with sweet cookies. | g
- {1½ cups} rolled oats, toasted and ground | Crust | Add {2 Tbsp} brown sugar. | g
- {1½ cups} crushed pretzels | Sweet and salty crust | Add {3 Tbsp} sugar. | g
baking mix | bisquick, biscuit mix, pancake mix | 1 cup |
- {1 cup} all-purpose flour + {1½ tsp} baking powder + {½ tsp} salt + {1 Tbsp} oil or melted butter | Pancakes, biscuits, dumplings | Rub the fat into the dry ingredients until it looks like crumbs. | g d
cocoa powder | unsweetened cocoa, cocoa, natural cocoa | ¼ cup |
- {1 oz} unsweetened chocolate | Brownies, cakes | Melt it, and leave out {½ Tbsp} fat from the recipe. | N d
- {¼ cup} Dutch-process cocoa | Cakes, brownies, hot chocolate | If the recipe uses baking soda, add {¼ tsp} cream of tartar, or it won't rise well. |
- {¼ cup} carob powder | Cakes, drinks | Sweeter, with no caffeine. Use a little less sugar. |
Dutch-process cocoa | dutch cocoa, alkalized cocoa | 3 Tbsp |
- {3 Tbsp} natural cocoa + {⅛ tsp} baking soda | Cakes, cookies | Whisk the soda in with the cocoa. |
unsweetened chocolate | baking chocolate, bitter chocolate | 1 oz |
- {3 Tbsp} cocoa + {1 Tbsp} butter or oil | Brownies, cakes, sauce | Stir it to a paste. | N d
- {1½ oz} semisweet chocolate | Brownies, frosting | Leave out {1 Tbsp} sugar from the recipe. | d
semisweet chocolate | bittersweet chocolate, dark chocolate | 1 oz |
- {1 oz} chocolate chips, about {2½ Tbsp} | Anything melted | Same amount. Chips stay thicker when melted, so add {½ tsp} oil. | d
- {½ oz} unsweetened chocolate + {1 Tbsp} sugar | Baking, sauce | Stir until the sugar melts. | d
- {3 Tbsp} cocoa + {1 Tbsp} butter + {1 Tbsp} sugar | Baking | Melt together. | d
chocolate chips | choc chips, semisweet chips | 1 cup |
- {6 oz} chocolate bar, chopped | Cookies, anything | Cut into small pieces. | d
- {1 cup} cacao nibs, raisins or chopped dates | Cookies, trail mix | Nibs are bitter and crunchy. |
- {1 cup} M&Ms or chopped candy bar | Cookies, bars | Same amount. | d n
white chocolate | white chips | 6 oz |
- {6 oz} milk chocolate or butterscotch chips | Cookies, bars | Different taste, same sweetness. | d
- {½ cup} powdered sugar + {¼ cup} cocoa butter + {¼ cup} dry milk | Coating, drizzle | Melt the cocoa butter and whisk the rest in until it's smooth. | d
vanilla extract | vanilla, vanilla essence | 1 tsp |
- {1 tsp} maple syrup | Cookies, cakes, pancakes | Same amount. |
- {½ tsp} almond extract | Cookies, cakes | It's strong, so no more than half. | n
- {1 tsp} bourbon, rum or brandy | Cakes, custards, sauces | Same amount. |
- {1 tsp} vanilla bean paste, or the seeds of {⅓} vanilla bean | Custards, ice cream | Same amount. |
- {1½ tsp} vanilla sugar | Cookies, drinks | Leave out the same amount of sugar. |
vanilla bean | | 1 bean |
- {1 Tbsp} vanilla extract | Custards, cakes | Stir it in at the end, off the heat. |
- {1 Tbsp} vanilla bean paste | Anything | You still get the specks. |
almond extract | | ½ tsp |
- {1 tsp} vanilla extract | Cookies, cakes | Softer flavor. |
- {1 Tbsp} amaretto | Cakes, sauces | Leave out the same amount of liquid. | n
food coloring | food colour, dye | a few drops |
- Beet juice or beet powder | Pink and red | Boil the juice down so it's strong. Start with a few drops. |
- Turmeric | Yellow | A pinch is enough. More can be tasted. |
- Spinach juice or matcha | Green | Blend spinach with a little water and strain it. |
- Blueberry juice | Purple | Baking soda turns it blue or gray. |
marshmallows | mini marshmallows | 1 cup | 10 large marshmallows make about 1 cup of mini ones.
- {10} large marshmallows | Anything | Cut them up with wet scissors. | N m
- {½ cup} marshmallow fluff | Melting, crispy treats, fillings | Use a little less butter. | e
marshmallow fluff | marshmallow creme | 1 cup |
- {16} large marshmallows + {2 tsp} corn syrup | Fillings, fudge | Melt gently and stir until it's smooth. | m
pie crust | pie shell, pastry | 1 crust |
- {1½ cups} graham cracker or cookie crumbs + {6 Tbsp} melted butter + {¼ cup} sugar | Cream pies, cheesecake | Press it in and bake at 350°F for 8 to 10 minutes. | g d
- {3 cups} shredded potato, pressed into the pan with {3 Tbsp} oil | Quiche, savory pies | Bake at 425°F for 25 minutes until crisp, then fill. |
- {3} flour tortillas, overlapped | Quiche, quick savory pies | Brush with oil first. | g
- No crust, in a greased pan | Pumpkin pie, quiche | Bake as usual. It slices well once it's cold. |
puff pastry | phyllo, filo, crescent rolls | 1 sheet |
- {1} can of crescent roll dough | Wraps, turnovers | Pinch the seams shut. Softer, not as flaky. | g
- {8} sheets of phyllo, brushed with butter | Turnovers, pies | Keep the rest covered with a damp towel. | g d
- {1} pie crust | Turnovers, pot pie | Less puff. | g
ladyfingers | lady fingers, savoiardi | 24 |
- {1} sponge or pound cake, sliced | Tiramisu, trifle | Toast the slices in a low oven until dry, so they don't go soggy. | g e d
- {24} biscotti or graham crackers | Tiramisu | Dip quickly. | g e n d
espresso powder | instant espresso, instant coffee | 1 tsp |
- {2 tsp} instant coffee | Brownies, cakes, rubs | Dissolve it first. |
- {2 Tbsp} very strong coffee | Cakes, frosting | Leave out the same amount of liquid. |
wheat germ | | ¼ cup |
- {¼ cup} wheat bran, oat bran or ground flaxseed | Muffins, bread, toppings | Same amount. | g
vital wheat gluten | gluten powder | 1 Tbsp |
- {1 cup} bread flour in place of {1 cup} all-purpose flour | Bread | Skip the added gluten. | g

# Sugar and sweet things
sugar | white sugar, granulated sugar, caster sugar | 1 cup |
- {1 cup} packed brown sugar | Cookies, cakes, sauces | Moister and chewier, with a caramel taste. |
- {¾ cup} honey | Baking, sauces, drinks | Leave out {¼ cup} liquid, add {¼ tsp} baking soda, and lower the oven by 25°F. Never give honey to a baby under 1. | h
- {¾ cup} maple syrup | Baking, sauces, drinks | Leave out {3 Tbsp} liquid, and add {¼ tsp} baking soda if the recipe has none. |
- {⅔ cup} agave | Drinks, baking | Leave out {¼ cup} liquid and lower the oven by 25°F. |
- {1 cup} coconut sugar | Cookies, cakes, coffee | Darker and less sweet. |
- {1 cup} turbinado or raw sugar | Crumbles, coffee, some cakes | Grind it finer for delicate baking. |
- {1¾ cups} powdered sugar | Icing, whipped cream, sauces | Not for cakes or cookies. It has cornstarch in it. |
- {¾ cup} molasses | Gingerbread, baked beans | Leave out {¼ cup} liquid, and use {½ tsp} baking soda in place of {1 tsp} baking powder. Strong taste. |
- {1 cup} allulose, erythritol or a 1-to-1 sweetener | Low-sugar baking | Read the package, since strengths differ. Cookies spread and brown less. Xylitol is poisonous to dogs. |
brown sugar | light brown sugar | 1 cup |
- {1 cup} white sugar + {1 Tbsp} molasses | Anything | Mix with a fork until it's even. For dark brown sugar use {¼ cup} molasses. |
- {1 cup} white sugar | Anything | Crisper and paler, with no caramel taste. | N
- {1 cup} white sugar + {1 Tbsp} maple syrup | Cookies, oatmeal | Mix until damp. |
- {1 cup} coconut sugar | Cookies, sauces | A bit drier. Add {1 tsp} water. |
dark brown sugar | | 1 cup |
- {1 cup} light brown sugar + {1 Tbsp} molasses | Anything | Mix with a fork. |
- {1 cup} white sugar + {¼ cup} molasses | Anything | Mix well. | N
powdered sugar | confectioners sugar, icing sugar | 1 cup |
- {½ cup + 1 Tbsp} white sugar + {1½ tsp} cornstarch, blended | Icing, dusting, whipped cream | Blend for 1 to 2 minutes until it's like dust. Let it settle before opening the lid. Gives about {1 cup}. |
- {¾ cup} white sugar | Baking, whipped cream | Not for icing, because it stays grainy. | N
superfine sugar | caster sugar, castor sugar, bakers sugar | 1 cup |
- {1 cup} white sugar, blended for 20 seconds | Meringue, drinks | Measure it again afterwards. |
honey | | 1 cup |
- {1¼ cups} sugar + {¼ cup} liquid | Baking, sauces | Use a liquid that's in the recipe. | N
- {1 cup} maple syrup or agave | Drinks, sauces, baking | Maple is thinner. |
- {1 cup} corn syrup | Candy, glazes | Less sweet, no flavor. |
- {1 cup} brown rice syrup or date syrup | Granola bars, sauces | Rice syrup is less sweet. |
maple syrup | pure maple syrup, pancake syrup | 1 cup |
- {¾ cup} honey + {¼ cup} water | Pancakes, baking | Warm it to mix. | h
- {1 cup} brown sugar + {½ cup} water + {½ tsp} vanilla | Pancakes, baking | Simmer for 3 to 5 minutes until it's syrup. Add {¼ tsp} maple extract if you have it. |
- {1 cup} agave | Baking, drinks | Use a little less, since it's sweeter. |
corn syrup | light corn syrup, karo | 1 cup |
- {1 cup} sugar + {¼ cup} liquid | Baking, pecan pie | Use the recipe's liquid and boil it until it's a syrup. Not for candy, because it can turn grainy. | N
- {1 cup} honey | Baking, sauces, pecan pie | Sweeter, and tastes of honey. | N h
- {1 cup} golden syrup or brown rice syrup | Candy, pecan pie | The closest for candy. |
dark corn syrup | | 1 cup |
- {¾ cup} light corn syrup + {¼ cup} molasses | Pecan pie, sauces | Stir. |
molasses | treacle, blackstrap | 1 cup |
- {¾ cup} packed brown sugar + {¼ cup} water | Gingerbread, baked beans, BBQ sauce | Warm it until it's smooth. Add {½ tsp} cinnamon and ginger for more depth. |
- {1 cup} dark corn syrup, honey or maple syrup | Baking, sauces | Milder. | h
- {¾ cup} sugar + {1¼ tsp} cream of tartar + {5 Tbsp} liquid | Baking | It keeps the rise right, but it isn't dark. | N
agave | agave syrup, agave nectar | ½ cup |
- {½ cup} honey or maple syrup | Anything | Same amount. | h
- {½ cup} sugar dissolved in {¼ cup} hot water | Drinks | Let it cool. |
golden syrup | lyles | 1 cup |
- {¾ cup} light corn syrup + {¼ cup} molasses | Treacle tart, flapjacks | Stir. |
- {1 cup} honey | Baking | Tastes of honey. | h
simple syrup | sugar syrup | ½ cup |
- {⅓ cup} sugar + {⅓ cup} water | Drinks, cakes | Heat until it's clear, then cool. Keeps a month in the fridge. |
- {⅓ cup} honey or agave + {2 Tbsp} hot water | Drinks | Stir until it's loose. | h
sweetener packets | stevia, splenda, sugar substitute, monk fruit | 1 packet |
- {2 tsp} sugar | Coffee, tea | One packet is about as sweet as this. |
- {1½ tsp} honey or agave | Drinks | Stir it in while hot. | h
caramel sauce | | 1 cup |
- {25} soft caramels + {3 Tbsp} milk or cream | Apples, ice cream, bars | Melt slowly, stirring. | d
- {1} can sweetened condensed milk, cooked to dulce de leche | Desserts | Pour it in a pie dish, cover it with foil, set it in a pan of water, and bake at 425°F for 1 to 1½ hours. Don't boil the closed can, because it can burst. | d
jam | jelly, preserves, fruit spread | ½ cup |
- {½ cup} fruit butter or marmalade | Toast, fillings | Same amount. |
- {1 cup} berries mashed with {2 Tbsp} sugar | Toast, yogurt | Simmer for 10 minutes until it's thick. |

# Oils and fats
vegetable oil | cooking oil, canola oil, neutral oil | 1 cup |
- {1 cup} canola, sunflower, avocado, peanut or corn oil | Anything | Same amount. Peanut oil matters for allergies. | n
- {1 cup} melted butter or coconut oil | Baking | Let it cool first. | d
- {1 cup} unsweetened applesauce | Muffins, cakes, quick breads | Keep at least {2 Tbsp} of the oil, or they turn rubbery. | I
- {1 cup} light olive oil | Baking, frying | Extra virgin has a strong taste and smokes sooner. |
- {1 cup} mashed banana or pumpkin purée | Muffins, brownies | Dense and moist. Use plain purée. |
- {1 cup} plain yogurt | Cakes, muffins | Use {¾ cup} for a lighter cake. | d
olive oil | extra virgin olive oil, evoo | ¼ cup |
- {¼ cup} avocado or canola oil | Cooking, dressings | Milder. |
- {¼ cup} melted butter | Sautéing, pasta | Lower heat so it doesn't burn. | d
- {¼ cup} walnut or grapeseed oil | Dressings | Walnut oil isn't for cooking. | n
coconut oil | | ½ cup |
- {½ cup} butter | Baking, frying | Same amount. | d
- {½ cup} vegetable oil | Where it's melted | For crusts and cookies, use shortening or butter. |
shortening | crisco, solid vegetable fat | 1 cup |
- {1 cup + 2 Tbsp} butter or margarine | Cookies, pie crust, biscuits | Leave out {½ tsp} salt. Cookies spread a bit more. Keep it cold for crusts. | N d s
- {⅞ cup} lard | Pie crust, biscuits | Flakier. | N m
- {1 cup} coconut oil, solid | Cookies, crusts, frosting | Work fast, because it melts easily. |
- {1 cup} vegetable oil | Only if the recipe wants it melted | Not for crusts or creaming with sugar. | N
lard | | 1 cup |
- {1 cup} shortening + {2 Tbsp} more | Pie crust, tortillas, frying | Less savory. | s
- {1¼ cups} butter | Pie crust, biscuits | Keep it very cold. | d
- {1 cup} bacon fat, strained | Beans, cornbread, frying | Smoky and salty. | m
margarine | oleo | 1 cup |
- {1 cup} butter | Anything | Same amount. | N d
- {⅞ cup} shortening + {½ tsp} salt | Cookies | Same as with butter. | s
sesame oil | toasted sesame oil | 1 Tbsp |
- {1 Tbsp} toasted sesame seeds, crushed, in {1 Tbsp} oil | Stir-fry, dressings | Warm it gently for 2 minutes. |
- {1 Tbsp} peanut or walnut oil | Stir-fry, noodles | Nutty, not the same. | n
- {1 Tbsp} tahini | Dressings, noodles | Thicker. Thin it with water. |
bacon fat | bacon grease, drippings | 2 Tbsp |
- {2 Tbsp} butter or oil + {¼ tsp} smoked paprika | Greens, eggs, cornbread | Add a pinch of salt. | d
cooking spray | pam, nonstick spray | a light coat |
- {1 tsp} oil on a paper towel | Pans, griddles | Wipe a thin layer on. |
- {1 Tbsp} soft butter + {1 Tbsp} flour | Cake pans | Rub the butter in, shake the flour around, and tap out the rest. For chocolate cake, use cocoa. | d g
- {1 Tbsp} each oil, shortening and flour, mixed | Cake pans, Bundt pans | Brush it on. It keeps for months in the fridge. | g s

# Herbs, spices and seasonings
fresh herbs | herbs, dried herbs, fresh to dried | 1 Tbsp fresh, chopped |
- {1 tsp} dried herbs | Soups, stews, sauces, rubs | Three times less dried than fresh. Add dried herbs early and fresh ones at the end. | M
- {½ tsp} ground herbs | Rubs, soups | Ground is stronger than dried leaves. |
allspice | ground allspice | 1 tsp |
- {½ tsp} cinnamon + {½ tsp} ground cloves | Baking, jerk, stews | Stir. Add a pinch of nutmeg for depth. | N M
apple pie spice | | 1 tsp |
- {½ tsp} cinnamon + {¼ tsp} nutmeg + {⅛ tsp} cardamom | Pies, oatmeal, muffins | Use allspice if there's no cardamom. | M
pumpkin pie spice | pumpkin spice | 1 tsp |
- {½ tsp} cinnamon + {¼ tsp} ginger + {⅛ tsp} allspice + {⅛ tsp} nutmeg | Pies, lattes, muffins | Cloves can stand in for allspice, but use half. | M
cinnamon | ground cinnamon | 1 tsp |
- {½ tsp} allspice or nutmeg | Baking, oatmeal | Both are stronger. |
- {1 tsp} apple pie or pumpkin pie spice | Baking | Same amount. |
- {1} cinnamon stick, simmered | Drinks, rice, stews | Take it out before serving. |
nutmeg | ground nutmeg | 1 tsp |
- {1 tsp} mace | Baking, white sauce | It's the covering of the same seed. |
- {½ tsp} allspice or cinnamon | Baking | Start with half. |
mace | | 1 tsp |
- {1 tsp} nutmeg | Anything | Same amount. |
cloves | ground cloves, whole cloves | ½ tsp ground |
- {½ tsp} allspice | Baking, ham, stews | Same amount, milder. |
- {10} whole cloves | Ham, broth, drinks | Take them out before serving. |
cardamom | ground cardamom | 1 tsp |
- {½ tsp} cinnamon + {½ tsp} nutmeg or ginger | Baking, chai, curries | Warm but less flowery. |
- {10} cardamom pods | Rice, drinks | Crush them, and take the husks out. |
fresh ginger | ginger root, ginger | 1 Tbsp grated |
- {¼ tsp} ground ginger | Baking, soups, sauces | Add it earlier than fresh. It's less bright. |
- {1 Tbsp} ginger paste from a tube | Stir-fry, marinades | Same amount. |
- {2 Tbsp} candied ginger, rinsed and chopped | Baking, sweet sauces | Leave out some sugar. |
ground ginger | powdered ginger | 1 tsp |
- {¼ cup} fresh ginger, grated | Stir-fry, cookies | Much milder than ground by the spoon. Start with half and taste. |
- {1 tsp} allspice or pumpkin pie spice | Baking | Different, but warm. |
turmeric | | 1 tsp |
- {1 tsp} mild curry powder | Rice, soups | It adds other spices too. |
- {½ tsp} mustard powder + a pinch of saffron or paprika | Color and taste | Start small. |
saffron | | ½ tsp |
- {½ tsp} turmeric + {½ tsp} paprika | Rice, paella | Gives the color, not the taste. |
- {1 tsp} annatto powder | Rice | Orange color, mild taste. |
paprika | sweet paprika | 1 tsp |
- {1 tsp} mild chili powder | Rubs, stews | It has cumin and garlic in it too. |
- {1 tsp} ancho powder, or {⅛ tsp} cayenne + {¾ tsp} tomato powder | Color and warmth | Taste as you go. |
smoked paprika | pimenton, pimentón | 1 tsp |
- {1 tsp} paprika + {⅛ tsp} liquid smoke | Rubs, beans, stews | Stir the liquid smoke into something wet. |
- {½ tsp} chipotle powder | Chili, tacos | It's hot. |
- {1 tsp} paprika + {¼ tsp} cumin | Stews, roasted vegetables | Earthy, not smoky. |
cayenne | cayenne pepper, red pepper powder | ¼ tsp |
- {½ tsp} crushed red pepper | Sauces, stews | Grind it for rubs. |
- {1 tsp} hot sauce | Sauces, soups, marinades | Adds a little vinegar. |
- {¾ tsp} chili powder | Rubs, chili | Much milder. |
crushed red pepper | red pepper flakes, chili flakes | ½ tsp |
- {¼ tsp} cayenne | Sauces, soups | Hotter and more even. |
- {1} small dried chile, crumbled | Oil, stir-fry | Remove the seeds for less heat. |
- {1} jalapeño, minced | Sauces, stir-fry | Fresh taste. |
chili powder | chilli powder | 1 Tbsp |
- {1½ tsp} paprika + {1 tsp} cumin + {¼ tsp} cayenne + {¼ tsp} garlic powder + {¼ tsp} oregano | Chili, tacos, rubs | Stir. |
- {1 Tbsp} taco seasoning | Tacos, chili | Already salted. |
- {2 tsp} ancho or chipotle powder + {1 tsp} cumin | Chili, beans | Chipotle is hot and smoky. |
cumin | ground cumin | 1 tsp |
- {1 tsp} ground coriander + a pinch of chili powder | Tacos, curries, soups | Lighter and more lemony. |
- {½ tsp} caraway seed, ground | Chili, stews | It's stronger. |
- {2 tsp} chili powder or taco seasoning | Tacos, chili | Leave out some of the other spices. |
- {1¼ tsp} cumin seeds, toasted and crushed | Anything | Toast for 1 minute in a dry pan. |
coriander | ground coriander, coriander seed | 1 tsp |
- {¾ tsp} cumin | Curries, rubs | Earthier. |
- {½ tsp} cumin + {½ tsp} fennel, ground | Curries, pickles | The closest match. |
cilantro | coriander leaves, fresh cilantro | ¼ cup |
- {¼ cup} parsley + {1 tsp} lime juice | Salsa, tacos, curries | Good if cilantro tastes like soap to you. |
- {¼ cup} Thai basil, mint or dill | Noodles, curries, salads | Use what suits the dish. |
parsley | fresh parsley, dried parsley | 1 Tbsp fresh |
- {1 tsp} dried parsley | Soups, sauces | For looks, fresh is better. | M
- {1 Tbsp} cilantro, chervil or celery leaves | Garnish, salads, soups | Cilantro is much stronger. |
basil | fresh basil, dried basil | 1 Tbsp fresh |
- {1 tsp} dried basil | Sauces, soups | Add it early. | M
- {1 Tbsp} fresh oregano, or {1 tsp} Italian seasoning | Pizza, pasta | Not for pesto. |
- {1 Tbsp} spinach + a little mint | Pesto | For the color and freshness. |
oregano | dried oregano | 1 tsp dried |
- {1 tsp} marjoram or Italian seasoning | Pizza, pasta, tacos | Marjoram is sweeter. |
- {1 Tbsp} fresh oregano | Anything | Add it near the end. | M
- {1 tsp} thyme or basil | Sauces, soups | Same amount. |
thyme | dried thyme | 1 tsp dried |
- {1 tsp} oregano, marjoram or savory | Soups, roasts | Same amount. |
- {1 Tbsp} fresh thyme leaves | Anything | About 6 sprigs. | M
- {1 tsp} poultry seasoning | Chicken, stuffing | It has sage too. |
rosemary | dried rosemary | 1 tsp dried |
- {1 tsp} thyme or savory | Roasts, potatoes, bread | Same amount. |
- {1 Tbsp} fresh rosemary, chopped | Anything | Strip the leaves from the stem. | M
sage | rubbed sage | 1 tsp dried |
- {1 tsp} poultry seasoning or marjoram | Stuffing, sausage, pork | Same amount. |
- {1 Tbsp} fresh sage | Anything | Chop it fine. | M
marjoram | | 1 tsp |
- {1 tsp} oregano, basil or thyme | Soups, meat | Use a little less oregano, since it's stronger. |
tarragon | | 1 tsp dried |
- {½ tsp} fennel seed or aniseed, crushed | Chicken, fish, sauces | Gives the licorice note. |
- {1 tsp} chervil or basil | Eggs, dressings | Milder. |
dill | dill weed, fresh dill | 1 Tbsp fresh |
- {1 tsp} dried dill | Dips, fish, potatoes | Let a dip sit for 30 minutes. | M
- {1 Tbsp} fennel fronds or tarragon | Fish, salads | Fennel looks the same and tastes of licorice. |
- For {3} heads of dill, {1 Tbsp} dill seed | Pickles | Tastes close to the fresh heads. | M
mint | fresh mint | ¼ cup |
- {1 Tbsp} dried mint | Tea, lamb, yogurt sauce | Crumble it in your fingers. | M
- {¼ cup} basil | Salads, drinks | Sweet and fresh. |
- {¼ tsp} peppermint extract | Desserts | Very strong. Start with less. |
chives | | 2 tsp |
- {2 tsp} green onion tops | Potatoes, eggs, dips | Cut them very thin. | M
- {2 tsp} minced shallot | Dressings, sauces | Sharper. |
bay leaf | bay leaves | 1 leaf |
- {¼ tsp} crushed or ground bay | Soups, stews | Doesn't need taking out. | M
- {¼ tsp} thyme | Soups, stews | Or leave it out. You'll hardly notice in a busy stew. |
fennel seed | | 1 tsp |
- {1 tsp} aniseed or caraway seed | Sausage, bread, pickles | Use a little less anise. |
anise | aniseed, anise seed | 1 tsp |
- {1 tsp} fennel seed | Cookies, bread | Milder. |
- {¼ tsp} anise extract | Cookies | Very strong. |
star anise | | 1 star |
- {½ tsp} aniseed + a pinch of allspice | Broth, braises | Or {½ tsp} five-spice powder. |
caraway seed | | 1 tsp |
- {1 tsp} dill seed, fennel seed or aniseed | Rye bread, cabbage | Dill seed is closest. |
celery seed | | 1 tsp |
- {1 Tbsp} celery leaves, chopped | Slaw, potato salad, soup | Fresh taste. |
- {1 tsp} celery salt | Slaw, dressings | Leave out {¾ tsp} salt. |
- {1 tsp} dill seed | Pickles, slaw | Different but good. |
dry mustard | mustard powder, ground mustard | 1 tsp |
- {1 Tbsp} prepared mustard | Sauces, dressings, marinades | Leave out a little liquid. | M
- {1 tsp} mustard seeds, ground | Rubs, pickles | Sharper. |
mustard seed | | 1 tsp |
- {1 Tbsp} whole-grain mustard | Sauces, dressings | Not for pickling brine. |
- {¾ tsp} dry mustard | Pickles, sauces | The brine turns cloudy. |
black pepper | pepper, peppercorns | 1 tsp |
- {1 tsp} white pepper | White sauces, soup | Hotter, with a different smell. |
- {¼ tsp} cayenne | Anything that needs heat | Start with a pinch. |
white pepper | | ½ tsp |
- {½ tsp} black pepper | Anything | You'll see the specks. |
garlic | garlic clove, cloves of garlic, fresh garlic | 1 clove |
- {⅛ tsp} garlic powder | Sauces, rubs, soups | Doesn't burn like fresh. | N M
- {½ tsp} jarred minced garlic | Anything | Milder. Use a bit more. |
- {½ tsp} garlic salt | Anything | Leave out {½ tsp} salt. |
- {½ tsp} minced shallot or chives | Dressings, sauces | Softer. |
garlic powder | granulated garlic | 1 tsp |
- {8} cloves of fresh garlic | Sauces, stews | Cook it gently. It's far stronger raw, so taste as you go. | N M
- {1 Tbsp} garlic salt | Rubs | Leave out {2 tsp} salt. |
onion powder | | 1 Tbsp |
- {1} medium onion, chopped | Soups, sauces, burgers | Cook it soft first. | M
- {3 Tbsp} dried minced onion | Dips, soups, rubs | Grind it for rubs. |
dried minced onion | onion flakes, instant onion | 1 Tbsp |
- {2 Tbsp} fresh onion, chopped | Soups, burgers, dips | Adds moisture. | M
- {1 tsp} onion powder | Anything | No texture. |
salt | table salt, kosher salt, sea salt | 1 tsp table salt | Weigh it to be exact: 1 Tbsp of table salt is 18 g, Morton kosher 16 g, and Diamond Crystal 8 g.
- {1⅛ tsp} Morton kosher salt | Anything | Coarser, so a spoon holds a little less. | K
- {2¼ tsp} Diamond Crystal kosher salt | Anything | Much lighter by the spoon. | K
- {1 tsp} fine sea salt | Anything | Same amount. |
- {1 Tbsp} soy sauce | Stir-fry, soups, marinades | Adds color too. | s g
- {1} chicken bouillon cube | Soups, rice | About as salty. | m g
- Lemon juice or vinegar | Cutting back on salt | A squeeze at the end makes food taste saltier. |
Italian seasoning | | 1 Tbsp |
- {1 tsp} basil + {1 tsp} oregano + {½ tsp} thyme + {½ tsp} rosemary, all dried | Pasta, pizza, chicken | Crush it in your fingers. |
herbes de Provence | | 1 Tbsp |
- {1 tsp} thyme + {1 tsp} rosemary or savory + {½ tsp} marjoram + {½ tsp} oregano | Chicken, roast vegetables | Add a pinch of lavender if you have it. |
poultry seasoning | | 1 tsp |
- {¾ tsp} sage + {¼ tsp} thyme | Chicken, turkey, stuffing | Add a pinch of marjoram or pepper. |
taco seasoning | taco mix | 1 packet | A packet is about 1 oz, or 2 to 3 Tbsp.
- {1 Tbsp} chili powder + {1½ tsp} cumin + {½ tsp} each paprika, garlic powder, onion powder and salt + {¼ tsp} oregano | Tacos, chili, fajitas | For 1 lb of meat, with about ½ cup water. Add cornstarch for a thicker sauce. |
fajita seasoning | | 1 packet |
- {1} packet of taco seasoning + {½ tsp} more paprika + a squeeze of lime | Chicken, steak, peppers | Same use. |
curry powder | | 1 Tbsp |
- {1 tsp} coriander + {1 tsp} cumin + {½ tsp} turmeric + {¼ tsp} ginger + {⅛ tsp} cayenne | Curries, soups, chicken salad | Toast it for 30 seconds in oil. |
- {1½ tsp} garam masala + {½ tsp} turmeric | Curries | Sweeter and warmer. |
garam masala | | 1 tsp |
- {½ tsp} cumin + {¼ tsp} allspice + {¼ tsp} cinnamon or coriander | Curries, lentils | Add it at the end. |
- {1 tsp} curry powder | Curries | More yellow, less sweet. |
five-spice powder | chinese five spice | 1 tsp |
- {¼ tsp} each cinnamon, crushed fennel or anise, cloves and black pepper | Stir-fry, pork, ribs | Star anise is best if you have it. |
Cajun seasoning | creole seasoning, blackening | 1 Tbsp |
- {1 tsp} paprika + {½ tsp} garlic powder + {½ tsp} salt + {¼ tsp} each onion powder, oregano, thyme, black pepper and cayenne | Shrimp, chicken, rice | Less cayenne for a milder one. |
Old Bay | seafood seasoning, crab boil | 1 Tbsp |
- {2 tsp} celery salt + {½ tsp} paprika + {¼ tsp} black pepper + a pinch each of cayenne, dry mustard and allspice | Shrimp, crab, fries | Stir. |
ranch seasoning | ranch mix, ranch packet | 1 packet | A packet is 1 oz, or about 3 Tbsp.
- {2 Tbsp} buttermilk powder + {1 tsp} each dried parsley, dill, garlic powder and onion powder + {½ tsp} salt + {¼ tsp} pepper | Dips, dressing, chicken | For dip, stir it into {2 cups} sour cream. | d
onion soup mix | lipton onion soup | 1 packet |
- {¼ cup} dried minced onion + {2 Tbsp} beef bouillon granules + {½ tsp} onion powder + {¼ tsp} pepper | Pot roast, dip, meatloaf | Stir. | m g
lemon pepper | | 1 Tbsp |
- {2 tsp} dried lemon zest + {1 tsp} black pepper + {½ tsp} salt | Chicken, fish | Use {1 Tbsp} fresh zest if you don't have dried. |
garlic salt | | 1 tsp |
- {¼ tsp} garlic powder + {¾ tsp} salt | Anything | Stir. |
steak seasoning | montreal seasoning | 1 Tbsp |
- {1 tsp} coarse salt + {1 tsp} cracked pepper + {½ tsp} garlic powder + {¼ tsp} each paprika, coriander and red pepper flakes | Steak, burgers | Stir. |
jerk seasoning | | 1 Tbsp |
- {1 tsp} allspice + {1 tsp} thyme + {½ tsp} each brown sugar, cayenne, garlic powder and salt + {¼ tsp} cinnamon | Chicken, pork | Mix with lime juice and oil to make a paste. |
sazon | sazón, goya sazon | 1 packet | A packet is about 1½ tsp.
- {½ tsp} each coriander, cumin and garlic powder + {¼ tsp} turmeric or annatto + {¼ tsp} salt | Rice, beans, chicken | Annatto gives the orange color. |
adobo seasoning | adobo | 1 Tbsp |
- {1 tsp} garlic powder + {1 tsp} salt + {½ tsp} oregano + {¼ tsp} each pepper, onion powder and turmeric | Chicken, beans, pork | Stir. |
everything bagel seasoning | | 1 Tbsp |
- {1 tsp} sesame seeds + {1 tsp} poppy seeds + {½ tsp} each dried garlic, dried onion and coarse salt | Eggs, avocado toast | Stir. |
za'atar | zaatar | 1 Tbsp |
- {1 tsp} thyme + {1 tsp} sesame seeds + {½ tsp} lemon zest + {¼ tsp} salt | Flatbread, chicken, yogurt | Use sumac in place of the zest if you have it. |
sumac | | 1 tsp |
- {½ tsp} lemon zest + {¼ tsp} salt, or {1 tsp} lemon juice | Salads, kebabs | Add the juice at the end. |
MSG | accent, monosodium glutamate | ½ tsp |
- {1 Tbsp} soy sauce, or {2 Tbsp} grated Parmesan | Soups, sauces, meat | Both add the same savory taste. Leave out some salt. | s g d
- {1 tsp} mushroom powder | Soups, sauces | Earthy. |
chipotle in adobo | chipotle pepper, chipotles | 1 pepper |
- {1 tsp} chipotle powder + {1 Tbsp} tomato paste | Chili, tacos, mayo | Add {1 tsp} vinegar. |
- {1 tsp} smoked paprika + {¼ tsp} cayenne | Sauces, rubs | Smoky with less heat. |
horseradish | prepared horseradish | 1 Tbsp |
- {1 Tbsp} wasabi paste or hot mustard | Roast beef, cocktail sauce | Start with half. |
wasabi | | 1 tsp |
- {1 tsp} horseradish + {½ tsp} hot mustard | Sushi, dressings | Most tube wasabi is this anyway. |
lemongrass | | 1 stalk |
- {1 tsp} lemon zest + {1 tsp} lime zest | Curries, soups | Add it near the end. |
- {1 Tbsp} lemongrass paste | Curries, marinades | Same use. |
makrut lime leaves | kaffir lime leaves | 2 leaves |
- {1 tsp} lime zest + a bay leaf | Curries, soups | Take the bay leaf out. |
tamarind paste | tamarind | 1 Tbsp |
- {1 Tbsp} lime juice + {1 tsp} brown sugar | Pad thai, curries | Or half Worcestershire, half lime. |
capers | | 1 Tbsp |
- {1 Tbsp} green olives, chopped | Pasta, fish, sauces | Add a splash of the brine. |
- {1 Tbsp} dill pickle, minced | Tartar sauce, salads | Drain it. |
liquid smoke | | ½ tsp |
- {1 Tbsp} smoked paprika | BBQ sauce, beans | Or chopped bacon. |
- {2 tsp} chipotle powder | Sauces, rubs | It's hot. |
annatto | achiote | 1 tsp |
- {¾ tsp} paprika + {¼ tsp} turmeric | Rice, marinades | For the color. |
poppy seeds | | 1 Tbsp |
- {1 Tbsp} sesame or chia seeds | Bread, muffins, dressing | Toast sesame first. |

# Sauces, condiments and broth
soy sauce | shoyu | ¼ cup |
- {¼ cup} tamari | Anything, gluten-free | Check that the label says gluten-free. | s
- {¼ cup} coconut aminos | Stir-fry, marinades without soy | Sweeter and much less salty. Add a pinch of salt. |
- {3 Tbsp} Worcestershire sauce + {1 Tbsp} water | Marinades, stews | Tangier. Most brands have anchovies. | f g
- {½ tsp} beef bouillon + {¼ cup} hot water + {1 tsp} balsamic + {1 tsp} molasses | Stir-fry, marinades | Stir until it dissolves. | m g
Worcestershire sauce | worcestershire, lea perrins | 1 Tbsp |
- {1 Tbsp} steak sauce | Burgers, marinades, stews | Same amount. | M
- {2 tsp} soy sauce + {¼ tsp} vinegar + a pinch of sugar + a dash of hot sauce | Marinades, stews | No anchovies in this one. | s g
- {2 tsp} balsamic vinegar + {1 tsp} soy sauce | Burgers, sauces | Stir. | s g
fish sauce | nam pla | 1 Tbsp |
- {1 Tbsp} soy sauce + a squeeze of lime | Curries, stir-fry, dipping sauce | Less funky. | s g
- {1 Tbsp} Worcestershire sauce | Marinades, stews | It usually has anchovies. | f g
- {1} anchovy, mashed, + {1 Tbsp} soy sauce | Curries | Very close. | f s g
oyster sauce | | 1 Tbsp |
- {1 Tbsp} hoisin sauce | Stir-fry, noodles | Sweeter. | s g
- {2 tsp} soy sauce + {1 tsp} brown sugar | Stir-fry | Thicken it with a pinch of cornstarch. | s g
- {1 Tbsp} vegetarian mushroom sauce | Stir-fry | Same use, no shellfish. | s g
hoisin sauce | | ¼ cup |
- {3 Tbsp} BBQ sauce + {1 Tbsp} soy sauce + {¼ tsp} five-spice | Stir-fry, wraps, ribs | Stir. | s g
- {2 Tbsp} peanut butter + {2 Tbsp} soy sauce + {1 Tbsp} honey + {1 tsp} vinegar + {¼ tsp} garlic powder | Dipping, noodles | Whisk smooth. | n s g h
teriyaki sauce | | ½ cup |
- {¼ cup} soy sauce + {¼ cup} water + {2 Tbsp} brown sugar + {½ tsp} ginger + {½ tsp} garlic powder + {2 tsp} cornstarch | Chicken, salmon, rice bowls | Mix cold, then boil for 1 minute until glossy. | s g
hot sauce | tabasco, franks, buffalo | 1 tsp |
- {¼ tsp} cayenne + {1 tsp} vinegar | Soups, marinades, wings | Stir. |
- {1 tsp} sriracha | Anything | Thicker, with garlic. |
sriracha | | 1 Tbsp |
- {1 Tbsp} hot sauce + a pinch of sugar and garlic powder | Noodles, eggs, mayo | Thinner. |
- {2 tsp} gochujang or sambal oelek | Noodles, marinades | Gochujang is thicker and sweeter. | s g
gochujang | korean chili paste | 1 Tbsp |
- {2 tsp} sriracha + {1 tsp} miso + a pinch of sugar | Bowls, marinades, stews | Mash together. | s
ketchup | catsup | 1 cup |
- {1 cup} tomato sauce + {½ cup} sugar + {2 Tbsp} vinegar | Cooking, meatloaf, BBQ sauce | It's sweet, so start with half the sugar and taste. | M I
- {6 oz} tomato paste + {¼ cup} water + {2 Tbsp} brown sugar + {2 Tbsp} vinegar + {½ tsp} salt | Dipping, burgers | Whisk smooth. Thick like the bottle. |
chili sauce | heinz chili sauce | 1 cup |
- {1 cup} tomato sauce + {¼ cup} brown sugar + {2 Tbsp} vinegar + {¼ tsp} cinnamon + a dash each of cloves and allspice | Meatballs, cocktail sauce | Stir. | M
- {1 cup} ketchup + {1 tsp} chili powder | Meatballs, sloppy joes | Stir. |
BBQ sauce | barbecue sauce, barbeque sauce | 1 cup |
- {¾ cup} ketchup + {2 Tbsp} mustard + {2 Tbsp} brown sugar | Ribs, chicken, sandwiches | Add {1 Tbsp} vinegar and {½ tsp} smoked paprika for more depth. | I
Dijon mustard | dijon, yellow mustard, prepared mustard | 1 Tbsp |
- {1 Tbsp} yellow mustard | Dressings, sandwiches, sauces | Milder. |
- {1 Tbsp} whole-grain or spicy brown mustard | Anything | Same amount. |
- {1 tsp} dry mustard + {2 tsp} water or white wine + a little vinegar | Dressings, sauces | Wait 10 minutes for the flavor. | M
mayonnaise | mayo, miracle whip | 1 cup |
- {1 cup} plain Greek yogurt or sour cream | Salads, dips, sandwiches | Tangier. Add a pinch of salt. | d
- {1 cup} mashed avocado + {1 Tbsp} lemon juice | Sandwiches, tuna salad | Use it the same day. |
- {1 cup} cottage cheese, blended smooth | Salads, dressings | Add {1 tsp} mustard. | d
- {3 Tbsp} aquafaba + {1 Tbsp} vinegar + {½ tsp} mustard + {¾ cup} oil | Sandwiches without egg | Blend, pouring the oil in very slowly, until it's thick. |
tartar sauce | | ½ cup |
- {½ cup} mayonnaise + {2 Tbsp} chopped pickle or relish + {1 tsp} lemon juice | Fish, crab cakes | Chill for 30 minutes. | e s
cocktail sauce | | ½ cup |
- {½ cup} ketchup + {1 Tbsp} horseradish + {1 tsp} lemon juice + a dash of Worcestershire | Shrimp | Stir. | f g
ranch dressing | | 1 cup |
- {½ cup} mayonnaise + {¼ cup} sour cream + {¼ cup} milk + {1 tsp} lemon juice + {½ tsp} each dill, parsley, garlic powder and onion powder + {¼ tsp} salt | Salads, wings, dips | Chill for 30 minutes. | e d s
Italian dressing | vinaigrette, salad dressing | 1 cup |
- {⅔ cup} olive oil + {⅓ cup} vinegar + {1 tsp} Italian seasoning + {½ tsp} each garlic powder, salt and sugar | Salads, marinades | Shake it in a jar. Add {1 tsp} Dijon to hold it together. |
salsa | pico de gallo | 1 cup |
- {1 cup} canned diced tomatoes with green chiles | Dips, chili, tacos | Drain it. Add onion and lime. |
- {1 cup} chopped tomato + {2 Tbsp} onion + {1 Tbsp} lime juice + {¼ tsp} salt | Tacos, eggs | Leave it for 10 minutes. |
tomato paste | tomato puree concentrate | 1 Tbsp |
- {1 Tbsp} ketchup | Stews, chili, sauces | Sweeter. Leave out a little sugar. |
- {3 Tbsp} tomato sauce or purée | Sauces, stews | Boil it down, or leave out {2 Tbsp} liquid. |
- {1 Tbsp} sun-dried tomatoes, blended | Sauces, stews | Very rich. |
tomato sauce | canned tomato sauce | 1 cup |
- {⅓ cup} tomato paste + {⅔ cup} water | Anything | Add {¼ tsp} salt and a pinch of sugar. |
- {1¼ cups} canned tomatoes, blended and simmered | Pasta, chili, soup | Cook for 10 minutes to thicken. |
- {1 cup} tomato soup, not thinned | Casseroles, sloppy joes | Sweeter. Leave out sugar. | g
tomato purée | passata, tomato puree | 1 cup |
- {½ cup} tomato paste + {½ cup} water | Sauces, soups | Whisk smooth. |
- {1 cup} crushed tomatoes, blended | Sauces | Same amount. |
canned tomatoes | diced tomatoes, crushed tomatoes, whole tomatoes | 1 can | A can is about 14½ oz, or 2 cups.
- {2 cups} fresh tomatoes, chopped + {½ tsp} salt | Chili, soups, sauces | Simmer for 5 to 10 minutes. Peel them if you like. | M
- {3 Tbsp} tomato paste + {1½ cups} water | Soups, stews | No chunks. |
tomato juice | v8 | 1 cup |
- {½ cup} tomato sauce + {½ cup} water | Soups, chili, drinks | Add a pinch of salt. | M
tomato soup | condensed tomato soup | 1 can |
- {1 cup} tomato sauce + {¼ cup} water + {1 Tbsp} sugar | Casseroles, sloppy joes | For the canned kind, not thinned. |
sun-dried tomatoes | sundried | ¼ cup |
- {1 cup} cherry tomatoes, roasted at 300°F for 45 minutes | Pasta, salads | Until they're wrinkled. |
- {2 Tbsp} tomato paste | Sauces | For the flavor. |
marinara sauce | spaghetti sauce, pasta sauce, pizza sauce | 1 jar | A jar is about 24 oz, or 3 cups.
- {3 cups} crushed tomatoes + {2 Tbsp} olive oil + {3} cloves garlic + {2 tsp} Italian seasoning + {½ tsp} salt | Pasta, lasagna | Simmer for 15 to 20 minutes. For pizza, use it thicker and uncooked. |
- {12 oz} tomato paste + {2 cups} water + the same seasonings | Pasta | Simmer for 15 minutes. |
Alfredo sauce | | 1 jar | A jar is about 15 oz.
- {¼ cup} butter + {1 cup} heavy cream + {1 cup} grated Parmesan + {1} clove garlic | Pasta, pizza | Melt the butter, simmer the cream for 3 minutes, and stir the cheese in off the heat. | d
- {4 oz} cream cheese + {1 cup} milk + {½ cup} Parmesan + {¼ tsp} garlic powder | Pasta | Melt slowly and whisk smooth. | d
enchilada sauce | | 1 can | A can is about 10 oz.
- {1 cup} tomato sauce + {¼ cup} broth + {1 Tbsp} chili powder + {½ tsp} each cumin and garlic powder | Enchiladas, casseroles | Simmer for 5 minutes. | m
pesto | basil pesto | ½ cup |
- {1½ cups} basil, spinach or arugula + {¼ cup} nuts or seeds + {¼ cup} Parmesan + {⅓ cup} olive oil + {1} clove garlic | Pasta, chicken, sandwiches | Blend it. Sunflower seeds work in place of pine nuts. | d n
- {3 Tbsp} olive oil + {1 Tbsp} dried basil + {2 Tbsp} Parmesan + {¼ tsp} garlic powder | Pasta, pizza | Quick, and not as green. | d
tahini | sesame paste | ¼ cup |
- {¼ cup} sunflower seed butter | Hummus, dressings | Same amount. |
- {¼ cup} cashew or almond butter | Hummus, sauces | A little sweeter. | n
- {3 Tbsp} sesame seeds + {1 Tbsp} oil, blended | Hummus | Toast the seeds first. |
miso | miso paste | 1 Tbsp |
- {1 Tbsp} soy sauce | Soups, marinades | Leave out salt. Thinner. | s g
- {2 tsp} tahini + {2 tsp} soy sauce | Dressings, sauces | Stir. | s g
sweet chili sauce | thai sweet chili | ¼ cup |
- {3 Tbsp} honey or apricot jam + {1 Tbsp} vinegar + {½ tsp} crushed red pepper | Egg rolls, chicken | Warm it to mix. | h
harissa | | 1 Tbsp |
- {1 Tbsp} sriracha + {¼ tsp} cumin + {¼ tsp} coriander | Stews, roasted vegetables | Stir. |
white vinegar | vinegar, distilled vinegar | 1 Tbsp | For home canning, don't swap vinegars or lemon juice. Follow the tested recipe.
- {1 Tbsp} apple cider vinegar | Anything | A bit fruity and darker. |
- {1 Tbsp} lemon or lime juice | Dressings, marinades, sauces | Fresher. |
apple cider vinegar | cider vinegar, acv | 1 Tbsp |
- {1 Tbsp} white wine vinegar or rice vinegar | Dressings, slaw | Same amount. |
- {1 Tbsp} white vinegar + a pinch of sugar | Anything | Sharper. |
rice vinegar | rice wine vinegar | 1 Tbsp |
- {1 Tbsp} apple cider or white wine vinegar + {¼ tsp} sugar | Stir-fry, sushi rice, slaw | For seasoned rice vinegar, add a pinch of salt. |
balsamic vinegar | balsamic | 1 Tbsp |
- {1 Tbsp} red wine vinegar + {½ tsp} sugar or honey | Dressings, marinades | For glaze, simmer {½ cup} with {2 Tbsp} sugar until thick. | h
red wine vinegar | | 1 Tbsp |
- {1 Tbsp} white wine, sherry or cider vinegar | Dressings, marinades | Same amount. |
- {2 tsp} balsamic + {1 tsp} water | Dressings | Sweeter. |
white wine vinegar | champagne vinegar, sherry vinegar | 1 Tbsp |
- {1 Tbsp} rice, cider or red wine vinegar | Dressings, sauces | Red changes the color. |
- {1 Tbsp} lemon juice | Dressings | Fresher. |
malt vinegar | | 1 Tbsp |
- {1 Tbsp} apple cider vinegar or lemon juice | Fish and chips | Lighter. |
lemon juice | juice of a lemon | 1 Tbsp | One lemon gives 2 to 3 Tbsp.
- {1½ tsp} white vinegar | Cooking, dressings, marinades | Half the amount, because it's sharper. | M
- {1 Tbsp} lime juice | Anything | Same amount. |
- {1 Tbsp} white wine | Sauces, fish | Softer. |
- {1 Tbsp} bottled lemon juice | Anything | It's actually the right one for canning, because the acid is steady. |
lime juice | | 1 Tbsp | One lime gives about 2 Tbsp.
- {1 Tbsp} lemon juice | Anything | Same amount. |
- {1½ tsp} white vinegar | Tacos, marinades | Add a pinch of sugar. |
lemon zest | lemon peel, grated lemon rind | 1 tsp | One lemon gives 1 to 2 tsp.
- {½ tsp} lemon extract | Baking | Strong. Measure it. | M
- {1 tsp} dried lemon peel | Baking, rubs | Same amount. | M
- {2 Tbsp} lemon juice | Sauces, cakes | Leave out the same amount of liquid. |
- {1 tsp} lime or orange zest | Baking | Same amount. |
orange juice | | 1 cup |
- {¼ cup} frozen concentrate + {¾ cup} water | Anything | Stir. |
- {¾ cup} pineapple or apple juice + {¼ cup} lemon juice | Marinades, baking | Sweet and tart. |
orange zest | orange peel | 1 tsp |
- {½ tsp} orange extract | Baking | Strong. | M
- {1 tsp} lemon zest | Baking | Sharper. |
chicken broth | chicken stock, broth, stock | 1 cup |
- {1 cup} hot water + {1} bouillon cube or {1 tsp} granules | Soups, rice, gravy | Leave out salt until the end. | M m g
- {1 cup} vegetable broth | Anything | Same amount. |
- {1 cup} water + {1 Tbsp} soy sauce or butter | Rice, soups | For when there's nothing else. Add garlic or onion powder. | s g d
- {1 cup} water from cooking pasta, potatoes or beans | Soups, gravy | Already has starch and salt. | g
- {½ cup} white wine + {½ cup} water | Pan sauces, risotto | Simmer it a few minutes. |
beef broth | beef stock, consomme | 1 cup |
- {1 cup} hot water + {1} beef bouillon cube | Stews, gravy, soup | Leave out salt. | M m g
- {1 cup} chicken broth + {1 tsp} soy sauce or Worcestershire | Stews, gravy | For the color. | m s g f
- {1 cup} mushroom or vegetable broth + {1 tsp} soy sauce | Stews without meat | Rich and dark. | s g
- {½ cup} red wine or beer + {½ cup} water | Stews, braises | Simmer it. | g
vegetable broth | vegetable stock | 1 cup |
- {1 cup} water + {1 tsp} vegetable bouillon or miso | Anything | Taste before salting. | s g
- {1 cup} water simmered with onion, carrot and celery scraps | Soups, rice | 30 minutes, then strain. |
- {1 cup} chicken broth | Anything | If meat is fine. | m
bouillon cube | bouillon, better than bouillon | 1 cube |
- {1 tsp} bouillon granules or paste | Anything | Same strength. | M m g
- {1 cup} broth in place of the cube and {1 cup} water | Soups, rice | Leave out the water. | M m
- {1 Tbsp} soy sauce | Soups, stews | For the savory salt. | s g
cream of mushroom soup | condensed soup, cream soup, cream of chicken soup | 1 can | A can is 10½ oz, or about 1¼ cups. Use it not thinned.
- {3 Tbsp} butter + {3 Tbsp} flour + {½ cup} broth + {½ cup} milk | Casseroles, green bean casserole | Melt the butter, stir in the flour for 1 minute, whisk in the liquids, and simmer until thick. Add {½ cup} cooked mushrooms or chicken. Salt to taste. | d g m
- {1 cup} sour cream + {1 tsp} bouillon | Casseroles, stroganoff | Stir in near the end. | d m g
- {1¼ cups} any other cream soup | Casseroles | Celery, chicken and mushroom all swap. | d g
gravy | gravy packet, jarred gravy | 1 cup |
- {2 Tbsp} butter or drippings + {2 Tbsp} flour + {1 cup} broth | Meat, potatoes, biscuits | Cook the fat and flour for 2 minutes, whisk in the broth, and simmer for 5. | d g m
white wine | dry white wine, cooking wine | ½ cup |
- {½ cup} chicken or vegetable broth + {1 Tbsp} lemon juice or vinegar | Pan sauces, risotto, fish | No alcohol. | m
- {½ cup} white grape juice + {1 Tbsp} vinegar | Sauces, marinades | Leave out any sugar. |
- {½ cup} dry vermouth | Anything | A little stronger. It keeps for months in the fridge. |
red wine | dry red wine | ½ cup |
- {½ cup} beef broth + {1 Tbsp} red wine vinegar | Stews, braises, sauces | No alcohol. | m
- {½ cup} grape, cranberry or pomegranate juice + {1 Tbsp} vinegar | Marinades, sauces | Leave out sugar. |
beer | ale, stout | 1 cup |
- {1 cup} chicken or beef broth | Chili, stews, cheese soup | Add {1 tsp} vinegar. | m
- {1 cup} club soda or ginger ale | Batter, beer bread | The bubbles keep batter light. |
- {1 cup} non-alcoholic beer | Anything | Same amount. | g
sherry | dry sherry, shaoxing wine, rice wine | 2 Tbsp |
- {2 Tbsp} dry white wine or vermouth | Stir-fry, sauces, soup | Same amount. |
- {2 Tbsp} apple juice + {1 tsp} vinegar | Sauces, marinades | No alcohol. |
rum | dark rum, brandy, bourbon, whiskey | 2 Tbsp |
- {1 tsp} rum or brandy extract + {5 tsp} water | Baking, sauces | Mostly no alcohol. |
- {2 Tbsp} apple or white grape juice + {½ tsp} vanilla | Baking, sauces | No alcohol. |
- {2 Tbsp} any of the others | Anything | Rum, brandy, bourbon and whiskey all swap. |
coffee liqueur | kahlua, kahlúa | 2 Tbsp |
- {2 Tbsp} strong coffee + {2 tsp} sugar + {¼ tsp} vanilla | Desserts, tiramisu | No alcohol. |
orange liqueur | triple sec, cointreau, grand marnier | 2 Tbsp |
- {2 Tbsp} orange juice + {½ tsp} orange zest | Desserts, sauces | No alcohol. |
Marsala | marsala wine | ½ cup |
- {½ cup} dry white wine + {1 Tbsp} brandy or sugar | Chicken Marsala, tiramisu | Or sherry or Madeira, same amount. |
- {½ cup} white grape juice + {2 tsp} vinegar + {½ tsp} vanilla | Sauces | No alcohol. |
mirin | sweet rice wine | 1 Tbsp |
- {1 Tbsp} dry white wine or sake + {½ tsp} sugar | Teriyaki, noodles | Stir. |
- {1 Tbsp} rice vinegar + {½ tsp} sugar | Sauces, marinades | Tangier. No alcohol. |
sake | | 2 Tbsp |
- {2 Tbsp} dry sherry or white wine | Marinades, broth | Same amount. |
vermouth | dry vermouth | 2 Tbsp |
- {2 Tbsp} dry white wine | Pan sauces | Same amount. |
sweet relish | pickle relish, relish | 2 Tbsp |
- {2 Tbsp} sweet pickles, minced | Hot dogs, potato salad | Same amount. |
- {2 Tbsp} dill pickle, minced + {½ tsp} sugar | Tuna salad, sauces | Drain it. |
steak sauce | a1, a.1. | 1 Tbsp |
- {2 tsp} Worcestershire + {1 tsp} ketchup | Steak, burgers | Stir. | f g

# Meat, fish and protein
ground beef | hamburger, minced beef, hamburger meat | 1 lb |
- {1 lb} ground turkey or chicken | Tacos, chili, sauce, burgers | It's lean, so add {1 Tbsp} oil and more seasoning. Cook to 165°F. | m
- {1 lb} ground pork, lamb or venison | Meatballs, chili, burgers | Venison is very lean. Mix in some fat. Cook to 160°F. | m
- {2½ cups} cooked lentils | Tacos, sloppy joes, sauce | From {1 cup} dried. Brown or green hold their shape. |
- {1 lb} mushrooms, chopped fine and cooked dry | Tacos, sauce, burgers | Half mushrooms and half beef works very well too. |
- {2 cups} black beans, half mashed | Tacos, burgers, chili | Add cumin and garlic. |
- {12 oz} plant-based ground or crumbles | Anything | Brown it, don't simmer it long. | s g
- {1½ cups} dry textured vegetable protein (TVP) + {1⅓ cups} hot broth | Chili, tacos, sauce | Soak for 10 minutes. | s m
beef stew meat | beef chuck, stewing beef, pot roast | 1 lb |
- {1 lb} pork shoulder, lamb or venison | Stews, slow cooker | Same time. | m
- {1 lb} boneless chicken thighs | Stews, curries | Cut the cooking time to 30 to 40 minutes. | m
- {1 lb} mushrooms + {1 cup} barley or beans | Stews without meat | Brown the mushrooms well. | g
steak | flank steak, skirt steak, sirloin | 1 lb |
- {1 lb} sirloin, flat iron or hanger steak | Fajitas, stir-fry, grilling | Slice thin, across the grain. | m
- {1 lb} boneless chicken thighs or pork tenderloin | Fajitas, stir-fry | Cook chicken to 165°F and pork to 145°F. | m
- {1 lb} portobello mushrooms | Grilling, sandwiches | Marinate for 15 minutes, then 4 to 5 minutes a side. |
chicken breast | chicken, boneless chicken | 1 lb |
- {1 lb} boneless chicken thighs | Anything | Juicier and harder to dry out. Give them a few more minutes. | m
- {1 lb} turkey breast or pork loin | Cutlets, stir-fry, baking | Same thickness, about the same time. | m
- {3 cups} cooked shredded chicken or turkey | Casseroles, soups, salads | Add it at the end, just to heat it. | m
- {2} cans of chicken, drained | Salads, casseroles, dips | 12 oz cans. Already salty. | m
- {14 oz} extra-firm tofu, pressed | Stir-fry, curries | Press for 15 minutes, toss in cornstarch, and fry until crisp. | s
- {2} cans of chickpeas | Curries, salads, wraps | Drained. |
- {1 lb} cauliflower florets | Curries, buffalo bites | Roast at 425°F for 25 minutes. |
chicken thighs | | 1 lb |
- {1 lb} chicken breast | Anything | Take it off sooner, as soon as it reaches 165°F. | m
- {1 lb} drumsticks or leg quarters | Braises, roasting | Bone-in takes longer. | m
whole chicken | roast chicken | 1 chicken |
- {3 lb} bone-in chicken parts | Roasting, soup | Done in 40 to 50 minutes at 350 to 400°F. | m
- {1} rotisserie chicken | Soup, casseroles, sandwiches | Gives 3 to 4 cups of meat. | m
ground pork | | 1 lb |
- {1 lb} ground turkey, chicken or beef | Dumplings, meatballs | Add {1 Tbsp} oil to lean meat. | m
- {1 lb} Italian sausage out of its casing | Meatballs, sauce | Skip the salt and fennel. | m
pork shoulder | pork butt, boston butt | 4 lb |
- {4 lb} beef chuck roast | Pulled meat, slow cooker | Same time. | m
- {3 lb} boneless chicken thighs | Pulled meat | 4 to 5 hours on low. | m
- {2} cans of young green jackfruit | Pulled "pork" without meat | In brine, not syrup. Drain, shred, and simmer in sauce for 30 minutes. |
bacon | | 4 slices |
- {4} slices turkey bacon | Sandwiches, breakfast | Fry it in a little oil. | m
- {3 oz} pancetta, prosciutto or ham | Pasta, soups, salads | Ham isn't crisp unless you fry it. | m
- {¼ cup} real bacon bits | Salads, potatoes | Same amount. | m
- {1 tsp} smoked paprika + {1 Tbsp} oil | Beans, greens, soup | For the smoke without meat. |
- {1 cup} mushrooms or coconut flakes, tossed in soy sauce and smoked paprika | Salads, sandwiches | Bake at 350°F until crisp. | s g
pancetta | guanciale | 4 oz |
- {4 oz} bacon | Carbonara, soups | Simmer it for 2 minutes first to wash off some smoke. | m
- {4 oz} prosciutto or ham | Pasta | Add {1 Tbsp} oil. | m
prosciutto | | 4 oz |
- {4 oz} thin-sliced ham or serrano ham | Wraps, pizza, pasta | Same amount. | m
Italian sausage | sausage, breakfast sausage | 1 lb |
- {1 lb} ground pork + {1 tsp} fennel seed + {1 tsp} Italian seasoning + {1 tsp} salt + {½ tsp} each garlic powder, paprika and crushed red pepper | Pasta, pizza, soup | Mix and leave it for 15 minutes. For breakfast sausage use {1½ tsp} sage in place of fennel. | m
- {1 lb} turkey or chicken sausage | Anything | Cook to 165°F. | m
chorizo | mexican chorizo | 1 lb |
- {1 lb} ground pork + {2 Tbsp} chili powder + {1 Tbsp} vinegar + {1 tsp} each cumin, oregano, paprika and salt | Eggs, tacos, queso | For the fresh Mexican kind. | m
- {1 lb} andouille or kielbasa + smoked paprika | Paella, soups | For the hard Spanish kind. | m
ham | cooked ham | 1 lb |
- {1 lb} Canadian bacon, smoked turkey or kielbasa | Soups, casseroles | Same amount. | m
ham hock | ham bone, smoked pork | 1 hock |
- {4} slices of bacon or {1} smoked turkey leg | Beans, greens, split pea soup | Turkey leg simmers just as long. | m
- {1 tsp} smoked paprika + {1 tsp} salt | Beans and greens without meat | Add a splash of olive oil. |
pepperoni | salami | 4 oz |
- {4 oz} salami, soppressata or chorizo | Pizza, sandwiches | Same amount. | m
- {4 oz} turkey pepperoni | Pizza | Less grease. | m
turkey | whole turkey, turkey breast | 1 lb |
- {1 lb} chicken | Anything | Smaller pieces cook faster. | m
lamb | ground lamb | 1 lb |
- {1 lb} beef or goat | Stews, kebabs, shepherd's pie | Add cumin or rosemary. | m
veal | veal cutlets | 1 lb |
- {1 lb} pork or chicken cutlets, pounded thin | Marsala, piccata, schnitzel | Same time. Chicken to 165°F. | m
white fish | cod, tilapia, halibut, haddock | 1 lb |
- {1 lb} cod, haddock, halibut, pollock, tilapia, catfish or flounder | Baking, frying, tacos | Thick fish takes longer than thin. Cook to 145°F. | f
- {1 lb} shrimp or scallops | Tacos, stews | 2 to 3 minutes a side. | f
- {14 oz} firm tofu or hearts of palm | Tacos, "fish" sticks | Add crushed seaweed for the sea taste. | s
salmon | | 1 lb |
- {1 lb} trout or arctic char | Baking, pan-frying | Same time. | f
- {2} cans of salmon | Patties, dips, pasta | 14 oz cans, drained. | f
canned tuna | tuna, tuna fish | 1 can |
- {1} can of salmon or chicken | Salads, casseroles, melts | Same amount. | f m
- {1} can of chickpeas, mashed | Sandwiches | Add mayo, celery and a pinch of seaweed or Old Bay. |
shrimp | prawns | 1 lb |
- {1 lb} scallops, or firm white fish in chunks | Stir-fry, tacos, pasta | Same short time. | f
- {1 lb} chicken breast in small pieces | Stir-fry, pasta | Cook to 165°F. | m
- {1 lb} king oyster mushroom stems, sliced in coins | Scampi, stir-fry | Sear until golden. |
crab | crab meat, crabmeat, lobster | 1 lb |
- {1 lb} imitation crab | Salads, dips, sushi | Already cooked. It has fish, wheat and egg. | f g e
- {1 lb} cooked shrimp or lobster, chopped | Cakes, pasta, rolls | Same amount. | f
- {2} cans of hearts of palm, shredded | Crab cakes without shellfish | Add Old Bay. |
anchovies | anchovy, anchovy paste | 2 fillets |
- {1 tsp} anchovy paste | Caesar, pasta | Same use. | f
- {1 tsp} fish sauce or Worcestershire | Dressings, sauces | Add at the end. | f g
- {1 tsp} miso or {1 Tbsp} capers | Sauces without fish | Salty and savory. | s
tofu | firm tofu, extra firm tofu | 14 oz |
- {14 oz} tempeh | Stir-fry, bowls | Steam it for 10 minutes first so it isn't bitter. | s
- {12 oz} chicken or paneer | Stir-fry, curries | Cook chicken to 165°F. | m d
- {1½ cups} chickpeas or white beans | Curries, scrambles | No soy. |
tempeh | | 8 oz |
- {8 oz} extra-firm tofu or seitan | Stir-fry, sandwiches | Press the tofu. Seitan is pure gluten. | s g
protein powder | whey, whey protein | 1 scoop | A scoop is about 30 g, usually with 20 to 25 g of protein.
- {1 cup} Greek yogurt or cottage cheese | Smoothies, bowls | About the same protein. Leave out some liquid. | d
- {⅓ cup} nonfat dry milk | Smoothies, oatmeal, baking | About 8 g of protein. | d
- {3 Tbsp} hemp hearts or {2 Tbsp} peanut butter | Smoothies, oatmeal | About 8 to 10 g of protein. | n

# Vegetables and fruit
onion | yellow onion, white onion, sweet onion | 1 medium | That's about 1 cup chopped.
- {1 Tbsp} onion powder | Soups, sauces, burgers | Use it where the texture doesn't matter. | M
- {¼ cup} dried minced onion | Soups, stews, meatloaf | It softens as it cooks. |
- {1 cup} leeks, shallots or green onions | Soups, sautés | Milder. Wash leeks well. |
- {1 cup} celery or bell pepper | For people who can't have onion | Keeps the crunch and bulk. |
red onion | | 1 medium |
- {1} sweet or white onion | Salads, salsa, pickling | Soak the slices in cold water for 10 minutes to take the bite off. |
- {4} shallots | Salads, dressings | Same amount, chopped. |
shallot | shallots | 1 shallot | About 2 to 3 Tbsp chopped.
- {3 Tbsp} red or sweet onion + a little garlic | Sauces, dressings | Chop it very fine. |
- {3 Tbsp} white part of green onions | Dressings, sautés | Same amount. |
green onion | scallion, spring onion, green onions | ¼ cup |
- {¼ cup} chives | Garnish, eggs, potatoes | Same amount. |
- {2 Tbsp} sweet onion or shallot, minced | Stir-fry, salads | Sharper. |
leek | leeks | 1 cup |
- {1 cup} sweet onion or green onions | Soups, tarts | Cook the onion slowly until soft. |
celery | celery stalk | 1 cup |
- {1 cup} fennel, bok choy stems or jicama | Soups, salads, stir-fry | Fennel tastes of licorice raw. |
- {½ tsp} celery seed or salt | Soups, stuffing | For the taste, not the crunch. Leave out salt with celery salt. |
- {1 cup} green bell pepper or cucumber | Salads, tuna salad | For the crunch. |
carrot | carrots | 1 cup |
- {1 cup} parsnips, butternut squash or sweet potato | Soups, roasting, stews | Sweet potato cooks faster. |
- {1 cup} canned or frozen carrots | Soups, stews | Add near the end. |
bell pepper | red pepper, green pepper, capsicum | 1 medium | About 1 cup chopped.
- {1} poblano, or {1 cup} zucchini or celery | Stir-fry, fajitas, soups | Poblano has a little heat. |
- {⅓ cup} dried bell pepper | Soups, chili, rice | Soak in warm water for 15 minutes. | M
- {¾ cup} jarred roasted red peppers | Sauces, sandwiches, pizza | Drain them. |
jalapeño | jalapeno, jalapeno pepper, hot pepper | 1 pepper |
- {½} serrano pepper | Salsa, guacamole | Hotter. |
- {¼ tsp} cayenne or crushed red pepper | Cooked dishes | Start with less. |
- {2 Tbsp} canned green chiles | Dips, chili, eggs | Mild. |
- {½} poblano or green bell pepper | Little or no heat | For the flavor. |
poblano | poblano pepper, ancho | 1 pepper |
- {1} Anaheim or green bell pepper + a pinch of cayenne | Stuffed peppers, sauces | Roast it for more flavor. |
green chiles | canned green chiles, diced green chiles | 1 can | A can is 4 oz, or about ½ cup.
- {1} poblano or {2} Anaheim peppers, roasted and chopped | Dips, enchiladas, stew | Broil until black, cover for 10 minutes, and rub the skin off. |
- {1} small bell pepper + {1} jalapeño, chopped and cooked | Chili, eggs | Same amount. |
tomato | fresh tomatoes, tomatoes | 2 cups chopped |
- {1} can of diced tomatoes, drained | Soups, sauces, tacos | A 14½ to 16 oz can. | M
- {2 cups} cherry tomatoes, halved | Salads, pasta | Sweeter. In winter they taste better than big ones. |
- {2 cups} roasted red peppers | For people who can't have tomato | Blend with a little vinegar for sauce. |
tomatillo | tomatillos | 1 lb |
- {1 lb} green tomatoes + {2 Tbsp} lime juice | Salsa verde, stew | Simmer until soft. |
- {1 can} tomatillos, 28 oz | Salsa verde | Drained. Already cooked. |
spinach | baby spinach, frozen spinach | 1 lb fresh | Cooks down to about 1½ cups.
- {10 oz} frozen spinach | Dips, pasta, eggs | Thaw it and squeeze all the water out. |
- {1 lb} Swiss chard, kale or beet greens | Sautés, soups | Kale takes 5 to 10 minutes longer. Take the stems out. |
- {1 lb} arugula | Salads | Peppery. |
kale | | 1 bunch |
- {1} bunch of collards, chard or mustard greens | Soups, sautés | Collards need 30 to 45 minutes. |
- {1} bag of cabbage, shredded | Slaw, sautés | Same amount. |
lettuce | romaine, iceberg, salad greens | 1 head |
- {6 cups} spinach, cabbage or other greens | Salads, tacos, sandwiches | Cabbage stays crisp for weeks in the fridge. |
cabbage | green cabbage, coleslaw mix | 1 small head |
- {16 oz} bag of coleslaw mix | Slaw, soups, stir-fry | Already cut. |
- {1 lb} Brussels sprouts, sliced thin | Slaw, sautés | Same taste. |
- {1} head of napa cabbage or bok choy | Stir-fry, soup | Cooks in half the time. |
bok choy | pak choi | 1 lb |
- {1 lb} napa cabbage, chard or celery + spinach | Stir-fry, soup | Put stems in first. |
broccoli | broccoli florets | 1 lb |
- {1 lb} cauliflower, broccolini or asparagus | Stir-fry, roasting, casseroles | Asparagus cooks faster. |
- {1 lb} frozen broccoli | Casseroles, soup | Don't thaw it for roasting. |
cauliflower | cauliflower rice | 1 lb |
- {1 lb} broccoli, stems included | Roasting, soup, rice | Pulse stems for "rice". |
- {1 lb} turnips or parsnips | Mash, roasting | Parsnips are sweet. |
zucchini | courgette, summer squash | 1 lb |
- {1 lb} yellow squash or eggplant | Sautés, casseroles | Salt eggplant first. |
- {2 cups} grated carrot or apple | Quick breads | Same amount. Squeeze zucchini dry, but not carrot. |
cucumber | | 1 cucumber |
- {1½ cups} zucchini, celery or jicama | Salads, dips | Use young zucchini raw. |
eggplant | aubergine | 1 lb |
- {1 lb} zucchini or portobello mushrooms | Parmesan, roasting, curries | Less soaking up of oil. |
mushrooms | mushroom, button mushrooms | 1 lb fresh |
- {3 oz} dried mushrooms | Soups, sauces, gravy | Soak in hot water for 20 minutes. Strain the water and use it too. | M
- {10 oz} canned mushrooms, drained | Casseroles, pizza, sauces | 8 oz after draining. | M
- {1 lb} zucchini or eggplant, cubed | Sautés, pasta | For people who don't like mushrooms. |
potato | potatoes, russet | 1 lb |
- {1 lb} sweet potatoes, parsnips or turnips | Roasting, stews, mash | Turnips hold more water. |
- {1 lb} cauliflower | Mash, soup | Drain it very well. |
- {1⅓ cups} instant potato flakes | Mash, thickening, shepherd's pie | Follow the box for the liquid. |
sweet potato | yam, yams | 1 lb |
- {1 lb} butternut squash, carrots or pumpkin | Roasting, soup, pies | Squash is wetter. |
- {15 oz} can of sweet potatoes, drained | Casseroles, pies | Rinse off the syrup. |
butternut squash | winter squash | 1 lb |
- {1 lb} acorn squash, pumpkin, sweet potato or carrots | Roasting, soup | Same time. |
pumpkin purée | canned pumpkin, pumpkin | 1 can | A can is 15 oz, or about 1¾ cups.
- {1¾ cups} mashed butternut squash or sweet potato | Pies, muffins, soup | Drain it in a cloth if it's watery. |
- {1¾ cups} mashed carrots | Muffins, soup | Cook them very soft first. |
corn | corn kernels, sweet corn | 1 cup |
- {1} large ear of corn, cut off the cob | Anything | One ear is ¾ to 1 cup. |
- {1 cup} frozen corn, or canned and drained | Anything | No need to thaw. |
- {1 cup} peas or diced bell pepper | Soups, salads | For color and sweetness. |
peas | green peas | 1 cup |
- {1 cup} edamame, snap peas or green beans | Stir-fry, rice, soup | Cut them small. | s
green beans | string beans | 1 lb |
- {1 lb} asparagus, broccoli or snap peas | Sides, stir-fry | Cook less. |
- {2} cans of green beans, drained | Casseroles | Already soft. |
okra | | 1 lb |
- {1 lb} zucchini or green beans | Sautés, stews | For gumbo, thicken with a darker roux or {1 tsp} filé powder at the end. |
asparagus | | 1 lb |
- {1 lb} green beans or broccolini | Roasting, sautés | A few minutes longer. |
artichoke hearts | artichoke | 1 can |
- {1 can} hearts of palm | Dips, salads, pasta | Milder. |
avocado | | 1 avocado |
- {½ cup} hummus, Greek yogurt or mashed peas | Toast, sandwiches, dips | Add lime and salt. | d
radish | radishes, daikon | 1 cup |
- {1 cup} jicama, turnip or cucumber | Salads, tacos | Add a little pepper. |
turnip | turnips, rutabaga | 1 lb |
- {1 lb} rutabaga, parsnips or potatoes | Stews, roasting, mash | Same time. |
beets | beetroot | 1 lb |
- {15 oz} can of beets, drained | Salads, soup | Already cooked. |
- {1 lb} carrots or golden beets | Roasting | No red stain. |
fennel | fennel bulb | 1 bulb |
- {3} stalks of celery + {½ tsp} fennel seed | Soups, braises, salads | Very close. |
bean sprouts | | 1 cup |
- {1 cup} shredded cabbage or snow peas | Stir-fry, pad thai | Add at the end. |
water chestnuts | | 1 can |
- {1 cup} jicama or celery | Stir-fry, dips | For the crunch. |
olives | black olives, green olives, kalamata | ½ cup |
- {¼ cup} capers | Pasta, salads, pizza | Saltier. |
- {½ cup} dill pickles or marinated artichokes | Salads, sandwiches | For the tang. |
apple | apples, granny smith | 1 medium |
- {1} firm pear | Pies, crisps, salads | Use less sugar. Ripe pears go soft. |
- {1 cup} unsweetened applesauce | Baking, oatmeal | Leave out some liquid. |
applesauce | | 1 cup |
- {2} apples, peeled and cooked with {¼ cup} water | Baking, pork | Simmer for 15 minutes and mash. |
- {1 cup} mashed banana, pumpkin or pear | Baking | Same amount. |
banana | bananas | 1 medium | About ½ cup mashed.
- {½ cup} applesauce or pumpkin purée | Baking, smoothies | Add {1 Tbsp} sugar. |
- {½ cup} mango or avocado | Smoothies | For the creaminess. |
berries | strawberries, raspberries, blueberries, blackberries | 1 cup |
- {1 cup} frozen berries | Baking, smoothies, sauce | Don't thaw them for baking. Toss them in {1 Tbsp} flour so they don't sink. |
- {1 cup} any other berry, or chopped peaches or cherries | Crisps, muffins | Taste for sugar. |
cherries | | 1 cup |
- {1 cup} frozen or canned cherries, drained | Pies, sauces | Use less sugar with pie filling. |
- {½ cup} dried cherries or cranberries | Baking, salads | Soak in hot water for 10 minutes. |
cranberries | dried cranberries, craisins | 1 cup |
- {1 cup} tart cherries or raspberries | Sauces, muffins | For fresh cranberries. Use less sugar. |
- {1 cup} raisins or dried cherries | Salads, baking | For dried cranberries. |
raisins | | ½ cup |
- {½ cup} dried cranberries, cherries, currants or chopped dates | Baking, oatmeal, salads | Same amount. |
- {½ cup} chocolate chips | Cookies | Same amount. | d
dates | medjool dates | 1 cup |
- {1 cup} prunes, figs or raisins | Baking, energy bites | Soak dry ones for 10 minutes. |
pineapple | | 1 cup |
- {1 cup} mango, orange or peach | Salsa, stir-fry, upside-down cake | Add a squeeze of lime. |
- {1 cup} canned pineapple, drained | Anything | Fresh pineapple stops gelatin from setting. Canned doesn't. |
mango | | 1 cup |
- {1 cup} peach, nectarine or papaya | Salsa, smoothies, curries | Frozen is fine. |
peaches | peach, nectarine | 1 lb |
- {1 lb} nectarines, plums, apricots or mango | Pies, crisps | No need to peel nectarines. |
- {2} cans of peaches, drained | Cobblers, smoothies | 15 oz cans. Leave out about half the sugar. |
rhubarb | | 1 lb |
- {1 lb} tart apples or cranberries + {2 Tbsp} lemon juice | Pies, sauces | Cranberries need the same sugar. |
shredded coconut | coconut, coconut flakes | 1 cup |
- {1 cup} chopped nuts or rolled oats | Cookies, granola, toppings | For the texture. | n g
- {1½ cups} fresh coconut, grated | Baking | Leave out a little liquid. | M

# Grains, pasta, beans and nuts
white rice | rice, long grain rice, basmati, jasmine | 1 cup uncooked | Makes about 3 cups cooked.
- {1 cup} brown or wild rice | Anything | Needs 2½ to 3 cups of water and about 45 minutes. | M
- {1 cup} quinoa, bulgur or couscous | Bowls, sides, pilaf | Faster: 5 to 15 minutes. | g
- {3 cups} cauliflower rice | Stir-fry, bowls | Cook it for 5 minutes, without water. |
- {1½ cups} orzo or broken spaghetti | Soups, pilaf | Boil it like pasta. | g
- {2 cups} instant rice | Anything | Follow the box. |
brown rice | | 1 cup uncooked |
- {1 cup} white rice | Anything | 2 cups of water and 15 to 18 minutes. |
- {1 cup} farro, barley or quinoa | Bowls, soups | Farro and barley have gluten. | g
arborio rice | risotto rice, sushi rice | 1 cup |
- {1 cup} short- or medium-grain rice | Risotto, rice pudding | Stir in {1 Tbsp} butter at the end. | d
- {1 cup} pearl barley | Risotto | Takes 40 minutes and stays chewy. | g
quinoa | | 1 cup |
- {1 cup} couscous, bulgur or millet | Salads, bowls | Couscous and bulgur have gluten. | g
- {1 cup} rice | Bowls, sides | Same amount. |
couscous | | 1 cup |
- {1 cup} quinoa or millet | Salads, tagine, gluten-free | Needs 15 to 20 minutes. |
- {1 cup} bulgur or orzo | Salads, sides | Same use. | g
barley | pearl barley | 1 cup |
- {1 cup} farro or brown rice | Soups, salads | Brown rice has no gluten. | g
bulgur | cracked wheat | 1 cup |
- {1 cup} couscous or quinoa | Tabbouleh, pilaf | Quinoa has no gluten. | g
farro | spelt berries, wheat berries | 1 cup |
- {1 cup} pearl barley, wheat berries or brown rice | Salads, soups | Wheat berries take about an hour. | g
rolled oats | oats, oatmeal, old fashioned oats, quick oats | 1 cup |
- {1 cup} quick oats | Cookies, oatmeal, meatloaf | Softer. Cooks in 1 minute. | g
- {1 cup} steel-cut oats, pulsed | Porridge | Cook for 20 minutes. Not for cookies. | g
- {1 cup} rye, barley or quinoa flakes | Granola, porridge | Same amount. | g
polenta | grits | 1 cup |
- {1 cup} cornmeal or grits | Creamy side, baked squares | Same cooking. Use 4 cups of water. |
- {3 cups} mashed potatoes or cauliflower | Under stews | Already soft. |
pasta | spaghetti, macaroni, noodles, penne | 8 oz |
- {8 oz} any other shape | Anything | Match the size to the sauce: thick sauce, big shapes. | g
- {2 cups} dry macaroni = {4 cups} dry egg noodles | Casseroles, soup | Both give about {4 cups} cooked. | M g e
- {8 oz} gluten-free, chickpea or lentil pasta | Anything | Taste it early. It goes soft fast. |
- {1 lb} zucchini noodles or spaghetti squash | Light pasta dishes | Cook zucchini for 2 minutes, squash for 40 minutes at 400°F. |
lasagna noodles | lasagne sheets | 9 noodles |
- {12 oz} other pasta, cooked short | Baked pasta | Penne or ziti, layered the same. | g
- {2} large zucchini or eggplants, sliced thin | Lasagna without pasta | Salt them, wait 15 minutes, and dry them well. |
- {8} flour tortillas or won ton wrappers | Layered bakes | No boiling. | g
egg noodles | | 8 oz |
- {8 oz} fettuccine, broken up, or bow ties | Stroganoff, soup | Same amount. | g
ramen noodles | rice noodles, lo mein, udon, soba | 8 oz |
- {8 oz} spaghetti or angel hair | Stir-fry, soup | Boil it with {1 Tbsp} baking soda in 8 cups of water and it turns springy like ramen. | g
- {8 oz} rice noodles | Stir-fry, soup, gluten-free | Soak in hot water instead of boiling. |
tortillas | flour tortillas, corn tortillas | 8 |
- {8} pitas, naan or lettuce leaves | Wraps, tacos | Lettuce is gluten-free. | g
- {1½ cups} flour + {½ tsp} salt + {3 Tbsp} oil + {½ cup} warm water | Wraps, quesadillas | Knead, rest for 15 minutes, roll thin, and cook for 1 minute a side in a dry pan. | g
bread | sandwich bread, sliced bread | 2 slices |
- {1} tortilla, pita, bagel or bun | Sandwiches | Any of them. | g
- {2} large lettuce leaves or slices of roasted sweet potato | Sandwiches without bread | Wrap tight. |
hamburger buns | buns, hot dog buns | 4 |
- {8} slices of bread, or {4} English muffins or rolls | Burgers, sloppy joes | Toast them so they hold. | g
- {8} big lettuce leaves or portobello caps | Burgers without buns | Roast the caps for 10 minutes. |
pita | pita bread, naan, flatbread | 4 |
- {4} flour tortillas or flatbreads | Wraps, dips | Warm them. | g
pizza dough | pizza crust | 1 crust |
- {1 cup} self-rising flour + {1 cup} Greek yogurt | Pizza, flatbread | Knead for 5 minutes, roll, and bake at 450°F for 12 to 15 minutes. No yeast. | g d
- {1} large tortilla, naan or split French loaf | Quick pizza | Bake at 425°F for 8 to 10 minutes. | g
canned beans | black beans, kidney beans, pinto beans, cannellini, white beans | 1 can | A 15 oz can is about 1½ cups drained.
- {½ cup} dried beans, cooked | Anything | Makes about {1½ cups}. See Beans under Look it up for times. Boil kidney beans hard for 10 minutes first. |
- {1 can} any other bean | Chili, salads, soup | They all swap. White beans are creamiest. |
- {1½ cups} cooked lentils | Soups, tacos | Softer. |
chickpeas | garbanzo beans, garbanzos | 1 can |
- {1 can} white beans | Hummus, salads, curries | Creamier. |
- {1½ cups} edamame | Salads, hummus | Bright green. | s
refried beans | | 1 can |
- {1 can} pinto or black beans, mashed and fried in {2 Tbsp} oil or lard | Burritos, dips | Add {½ tsp} cumin and some of the can liquid. | m
lentils | red lentils, green lentils | 1 cup dried |
- {1 cup} split peas | Soups, curries | Takes about 10 minutes longer. |
- {2} cans of beans | Soups, stews | Leave out {2 cups} of water. |
almonds | | 1 cup |
- {1 cup} pecans, walnuts, hazelnuts or cashews | Baking, salads, snacks | Same amount. | n
- {1 cup} pumpkin or sunflower seeds | Nut-free baking and salads | Toast them. |
walnuts | pecans | 1 cup |
- {1 cup} pecans, walnuts or almonds | Brownies, salads, pies | Same amount. | n
- {1 cup} toasted oats, sunflower seeds or crushed pretzels | Nut-free crunch | Toast oats in {1 Tbsp} butter. | g d
pine nuts | pignoli | ¼ cup |
- {¼ cup} walnuts, almonds or cashews | Pesto, salads | Chop them. | n
- {¼ cup} sunflower or pumpkin seeds | Pesto without nuts | Toast them lightly. |
cashews | | 1 cup |
- {1 cup} blanched almonds or macadamias | Stir-fry, sauces | Soak longer for sauces. | n
- {1 cup} sunflower seeds | Creamy sauces without nuts | Soak for 4 hours. |
peanuts | | 1 cup |
- {1 cup} cashews or almonds | Stir-fry, snacks | These are tree nuts. | n
- {1 cup} roasted soy nuts or sunflower seeds | Nut-free | Same amount. | s
peanut butter | nut butter | 1 cup |
- {1 cup} almond or cashew butter | Sandwiches, cookies, sauces | Stir it well. Runnier. | n
- {1 cup} sunflower seed butter | Nut-free | Cookies can turn green inside. That's harmless. |
- {1 cup} tahini | Sauces, dressings | More bitter. Add honey. | h
sesame seeds | | 1 Tbsp |
- {1 Tbsp} poppy, sunflower or hemp seeds | Bread, salads, stir-fry | Same amount. |
flaxseed | ground flax, flax meal | 1 Tbsp |
- {1 Tbsp} ground chia seeds | Egg swaps, smoothies, baking | Same amount. |
- {1 Tbsp} wheat germ or oat bran | Muffins, oatmeal | Doesn't thicken like flax. | g
chia seeds | | 1 Tbsp |
- {1 Tbsp} ground flaxseed | Egg swaps, oatmeal | Doesn't make pudding as well. |
tortilla chips | corn chips | 4 cups |
- {6} corn tortillas, cut up | Nachos, dips | Brush with oil and bake at 350°F for 12 to 15 minutes. |
croutons | | 1 cup |
- {2} slices of bread, cubed + {1 Tbsp} oil | Salads, soup | Bake at 375°F for 10 minutes. | g
- {½ cup} roasted chickpeas or nuts | Salads | For the crunch. | n
stuffing mix | stuffing, stove top | 1 box |
- {4 cups} dry bread cubes + {2 tsp} poultry seasoning + {½ tsp} each onion powder and salt + {1 cup} hot broth + {¼ cup} butter | Sides, casseroles | Cover for 5 minutes and fluff. | g d m
tomato-free pizza sauce | nomato, no tomato sauce | 1 cup |
- {1 cup} roasted red peppers, blended with {1 Tbsp} olive oil and {1 tsp} vinegar | Pizza, pasta | Add Italian seasoning. |
- {½ cup} pesto or Alfredo | Pizza | Use less than red sauce. | d n
`;
const HAS = { d: 'dairy', e: 'egg', g: 'gluten', n: 'nuts', s: 'soy', m: 'meat', f: 'fish', h: 'honey' };
export const FROM = { N: 'North Dakota State University Extension', M: 'University of Missouri Extension', I: 'University of Illinois Extension', K: 'King Arthur Baking' };
export const GROUPS = []; export const SWAPS = [];
{
  let cur = null;
  for (const line of TEXT.split('\n')) {
    if (!line.trim()) continue; if (line.startsWith('# ')) { GROUPS.push(line.slice(2)); continue; }
    if (!line.startsWith('- ')) { const [name, also = '', base = '', note = ''] = line.split('|').map(s => s.trim()); cur = { id: name.toLowerCase(), name: name[0].toUpperCase() + name.slice(1), also: also.split(',').map(s => s.trim()).filter(Boolean), base, note, group: GROUPS[GROUPS.length - 1], opts: [] }; SWAPS.push(cur); continue; }
    const p = line.slice(2).split('|').map(s => s.trim()), codes = (p[3] || '').split(/\s+/).filter(Boolean); cur.opts.push({ use: p[0], good: p[1] || '', how: p[2] || '', from: codes.filter(c => FROM[c]), has: codes.filter(c => HAS[c]).map(c => HAS[c]) });
  }
}
