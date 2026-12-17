# Source register and integration policy

Research register, 2026-12-17. These were identified as relevant references, not imported dependencies. Verify upstream revisions, exact file licenses, dataset terms, third-party exceptions and security before committing code or data. Never copy unavailable or ambiguously licensed source. Store attributions per content item and preserve notices. License for original game code remains owner decision; public visibility alone does not grant reuse rights.

## Curriculum and research

| Source | Proposed use | Rights/status |
|---|---|---|
| [SkilledTradesBC Professional Cook 1](https://skilledtradesbc.ca/media/675/download) | Competencies and course sequencing | Reference only pending content-specific permission |
| [SkilledTradesBC Baker program](https://skilledtradesbc.ca/sites/default/files/2024-02/baker-harmonized-program-outline-january-2024.pdf) | Food science and fault analysis | Reference only |
| [Red Seal Cook exam information](https://red-seal.ca/eng/trades/cooks/exam-information.shtml) | Professional competency/assessment mapping | Reference only |
| [BCcampus Understanding Ingredients for the Canadian Baker](https://collection.bccampus.ca/resource/Tkkm8cgz/) | Ingredient functions | CC BY 4.0 except noted exceptions; attribute BC Cook Articulation Committee and go2HR |
| [BCcampus Modern Pastry and Plated Dessert Techniques](https://opentextbc.ca/modernpastryandplateddesserts/) | Baking, desserts and confectionery | CC BY 4.0 except noted exceptions; attribute BC Cook Articulation Committee |
| [BCcampus Food Safety](https://opentextbc.ca/foodsafety/) | Sanitation lessons | Verify exact license/edition; check authoritative local guidance before validation |
| [BCcampus Basic Kitchen and Food Service Management](https://opentextbc.ca/basickitchenandfoodservicemanagement/) | Management and kitchen operations | Verify exact license/edition |
| [Iowa State Scientific Food Preparation Lab Manual](https://open.umn.edu/opentextbooks/textbooks/basic-scientific-food-preparation-lab-manual) | Lab practicals and observations | Listed in OER catalogs as CC BY-NC-SA; verify exact edition and share-alike requirements before adaptation |
| [USDA FoodData Central](https://fdc.nal.usda.gov/api-guide/) | Food composition metadata | CC0 public-domain data; retain source and data revision for scientific traceability |
| [MIT Cook My Meat](https://up.csail.mit.edu/science-of-cooking/home-screen.html) | Thermal model inspiration and comparative observations | Reference only; source not verified for reuse |
| [USDA ComBase](https://combase.ars.usda.gov/) | Predictive microbiology references | Review data terms and authoritative guidance; no toy algorithm safety claims |

## Code candidates

| Repository | Use | Status |
|---|---|---|
| [cooklang/cooklang-rs](https://github.com/cooklang/cooklang-rs) | Recipe format and WASM JS parser | MIT; evaluate parser compatibility and bundled assets |
| [FoodOntology/foodon](https://github.com/FoodOntology/foodon) | Ingredient identifiers, categories and synonyms | CC BY 4.0; verify imported ontology terms |
| [lamypark/FlavorGraph](https://github.com/lamypark/FlavorGraph) | Contextual ingredient affinity | Apache-2.0 code; input data rights separate; scores are not taste predictions |
| [Dmitrykrz/Steak_frying_simulator](https://github.com/Dmitrykrz/Steak_frying_simulator) | Heat and carryover reference | No clear license found; reference only |
| [zhouxu-lab/Teaching-food-engineering-heat-transfer](https://github.com/zhouxu-lab/Teaching-food-engineering-heat-transfer) | Educational thermal solver | No clear license found; reference only |
| [needleworm/fermentation_simul](https://github.com/needleworm/fermentation_simul) | Fermentation research | Described as academic/research use; no redistribution assumed |
| [nickysemenza/ingredient-parser](https://github.com/nickysemenza/ingredient-parser) | Quantity/text parsing | Confirm source/data rights and runtime suitability |
| [recipe-scrapers/recipe-scrapers](https://github.com/recipe-scrapers/recipe-scrapers) | Structured recipe import | MIT code; recipe content rights are separate |
| [convert-units/convert-units](https://github.com/convert-units/convert-units) | Units | Verify exact release license; use ingredient-specific density for mass/volume |
| [phaserjs/phaser](https://github.com/phaserjs/phaser) | Proposed 2D rendering layer | Evaluate version and notices prior to vendoring |

## Integration priority
1. Source provenance schema and curated ingredient data (USDA/FoodOn).
2. Recipe format adapter after native contracts stabilize (Cooklang).
3. Original thermal, sugar, and dough implementation informed by published physical equations and documented experimental data. Do not copy unlicensed research implementation.
4. Optional flavor graph influence after validating data license, bias and appropriate real-world interpretation.
5. Recipe imports only where reuse is allowed; distinguish private recipe entry from redistributed content. No scraping as a substitute for permissions.

The scaffold itself has zero external dependencies and contains no adapted textbook text, third-party recipe corpus or imported source code.
