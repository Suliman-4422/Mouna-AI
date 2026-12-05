# Data catalogue

## Stores (names as requested)
| Store | Area | Delivery | Time | Hours |
|---|---|---|---|---|
| A | Nasr City | EGP 15 | 25–40 min | 08:00–02:00 |
| B | Heliopolis | EGP 20 | 20–35 min | 07:00–01:00 |
| C | Maadi | EGP 10 | 35–55 min | 24 h |

## Products
30 product families, 53 products (2026-12-05: 23 variants added). 30 well-known products made or sold in Egypt (most carry the Egyptian `622` barcode prefix; a few are local factories of
international brands such as Pepsi, Heinz, Nestlé, Almarai, Indomie). Full list: `supabase/seed/products.csv`.

Dairy: Juhayna milk, Almarai milk, Almarai Treats chocolate milk, Juhayna Zabado, Juhayna Rayeb, Domty feta, Domty light white cheese.
Staples: El Doha rice, Regina spaghetti, Indomie. Oils: Afia corn oil.
Drinks: El Arosa tea, Isis hibiscus, Juhayna apple juice, Faragello cocktail, Faragello guava, Nestlé Pure Life, Aquafina, Pepsi.
Canned & spreads: Heinz ketchup, Heinz mayonnaise, El Rashidi El Mizan halawa, Americana hummus, Dolphin tuna.
Snacks: Chipsy, Tiger, Molto, Hohos, Bisco Misr Datto, Fresca.

Variants (families in `product_families.csv`; each variant is a row in `products.csv` with `family_key`, `variant_*`, `size_*`):
- Juhayna milk: full / half / skimmed, 200 ml, 1 L, 1.5 L. Almarai milk: full / half, 1 L, 1.5 L.
- Zabado: strawberry, peach, mango, mixed berry, 440 ml and 220 ml. Juhayna Rayeb: 900 ml, 440 ml, 220 ml.
- Indomie: chicken, vegetable, chicken curry, beef (regular) and chicken Jumbo. Chipsy: salt & vinegar, salt, tomato, cheese & onion.
- Afia: corn oil 800 ml, 1.6 L, 2.2 L; sunflower oil 700 ml, 1.6 L.
Not every type × size combination exists (as in real shops); the app shows missing combinations as dashed chips.

## Images
Photos (2026-12-05) are the brands' standard white-background packshots from Carrefour Egypt product pages (49 products, including all 23 variants); Faragello guava, Faragello cocktail, El Arosa tea and Chipsy salt & vinegar keep their Open Food Facts photos (CC BY-SA 3.0). Each product row keeps its source URL. All are 800×800 JPEG on white.
Resized to 800×800 on white, self-hosted in `assets/products/<key>.jpg` (not Supabase Storage).
Brand names and packaging belong to their owners; they are shown to identify real products in a student prototype.

## Prices (simulated)
`store_products.csv`: 145 offers. **Prices are estimates for the demo (dated 2026-12-01), not quotes from real shops.**
Pack sizes differ between stores on purpose (e.g. rice 1 kg vs 5 kg, oil 0.8 L vs 1.5 L) so the per-unit comparison matters.
Built-in cases: Faragello guava not sold at B; Tiger not sold at A; Almarai chocolate milk not at C;
Isis hibiscus out of stock at B; Faragello cocktail switched off at B.

## Consumption norms (v0 estimates)
`consumption_norms.csv`: 424 rows = 53 products × 4 age groups × 2 sexes. An adult-male daily amount per product
multiplied by energy ratios in the style of FAO/WHO/UNU (2004): child 0.6/0.55, teen 1.0/0.85, adult 1.0/0.8, older adult 0.85/0.7 (male/female).
**These are estimates, not survey data**; replace them with HIECS/FAOSTAT-derived values when available (bump `version`).
