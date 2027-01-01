// Tool and produce quality costs from the Coral Island Guide database.
// https://github.com/koenigderluegner/coral-island-guide/tree/12ced0ceb1f8a49e022638828d61275b7df788ee/packages/guide/src/assets/live/database
// https://coralisland.fandom.com/wiki/Laboratory#Develop_Equipment
// https://coralisland.fandom.com/wiki/Carpenter
// https://coralisland.fandom.com/wiki/Farmhouse
const upgrades = {
  "Blacksmith": [
    {"name": "Bronze Hoe", "price": 1500, "days": 1, "materials": [["Hoe", 1], ["Bronze bar", 5], ["Wood", 20]]},
    {"name": "Bronze Watering Can", "price": 1500, "days": 1, "materials": [["Watering Can", 1], ["Bronze bar", 5]]},
    {"name": "Silver Hoe", "price": 3000, "days": 2, "materials": [["Bronze Hoe", 1], ["Silver bar", 5], ["Wood", 20]]},
    {"name": "Silver Watering Can", "price": 3000, "days": 2, "materials": [["Bronze Watering Can", 1], ["Silver bar", 5]]},
    {"name": "Gold Axe", "price": 10000, "days": 2, "materials": [["Silver Axe", 1], ["Gold bar", 3], ["Hardwood", 5]]},
    {"name": "Gold Hoe", "price": 10000, "days": 2, "materials": [["Silver Hoe", 1], ["Gold bar", 3], ["Hardwood", 5]]},
    {"name": "Gold Pickaxe", "price": 10000, "days": 2, "materials": [["Silver Pickaxe", 1], ["Gold bar", 3], ["Hardwood", 5]]},
    {"name": "Gold Watering Can", "price": 10000, "days": 2, "materials": [["Silver Watering Can", 1], ["Gold bar", 3], ["Resin", 3]]},
    {"name": "Gold Scythe", "price": 10000, "days": 2, "materials": [["Silver Scythe", 1], ["Gold bar", 3], ["Hardwood", 5]]},
    {"name": "Osmium Axe", "price": 20000, "days": 4, "materials": [["Gold Axe", 1], ["Osmium bar", 3], ["Hardwood", 5]]},
    {"name": "Osmium Hoe", "price": 20000, "days": 4, "materials": [["Gold Hoe", 1], ["Osmium bar", 3], ["Hardwood", 5]]},
    {"name": "Osmium Pickaxe", "price": 20000, "days": 4, "materials": [["Gold Pickaxe", 1], ["Osmium bar", 5], ["Hardwood", 5]]},
    {"name": "Osmium Watering Can", "price": 20000, "days": 4, "materials": [["Gold Watering Can", 1], ["Osmium bar", 3], ["Resin", 5]]},
    {"name": "Osmium Scythe", "price": 20000, "days": 4, "materials": [["Gold Scythe", 1], ["Osmium bar", 3], ["Hardwood", 5]]}
  ],
  "Beach Shack": [
    {"name": "Bronze Fishing Pole", "price": 2000, "days": 2, "materials": [["Fishing Pole", 1], ["Bronze kelp essence", 5], ["Wood", 20]]},
    {"name": "Silver Fishing Pole", "price": 5000, "days": 2, "materials": [["Bronze fishing pole", 1], ["Silver kelp essence", 5], ["Wood", 20]]},
    {"name": "Gold Fishing Pole", "price": 10000, "days": 2, "materials": [["Silver Fishing Pole", 1], ["Gold kelp essence", 5], ["Hardwood", 5]]},
    {"name": "Osmium Fishing Pole", "price": 15000, "days": 4, "materials": [["Gold Fishing Pole", 1], ["Osmium kelp essence", 5], ["Hardwood", 20]]},
    {"name": "Bronze Bug Net", "price": 2000, "days": 2, "materials": [["Bug Net", 1], ["Bronze kelp essence", 5], ["Wood", 20]]},
    {"name": "Silver Bug Net", "price": 5000, "days": 2, "materials": [["Bronze bug net", 1], ["Silver kelp essence", 5], ["Wood", 20]]},
    {"name": "Gold Bug Net", "price": 10000, "days": 2, "materials": [["Silver Bug Net", 1], ["Gold kelp essence", 5], ["Hardwood", 5]]},
    {"name": "Osmium Bug Net", "price": 15000, "days": 4, "materials": [["Gold Bug Net", 1], ["Osmium kelp essence", 5], ["Hardwood", 20]]}
  ],
  "Laboratory": [
    {"name": "Bronze Seeds", "price": 2000, "days": 2, "materials": [["Bronze kelp essence", 5]]},
    {"name": "Bronze Seedling", "price": 2000, "days": 2, "materials": [["Bronze kelp essence", 6]]},
    {"name": "Bronze Sapling", "price": 2000, "days": 2, "materials": [["Bronze kelp essence", 7]]},
    {"name": "Bronze Hay", "price": 2000, "days": 2, "materials": [["Bronze kelp essence", 8]]},
    {"name": "Silver Seeds", "price": 5000, "days": 2, "materials": [["Silver kelp essence", 5]]},
    {"name": "Silver Seedling", "price": 5000, "days": 2, "materials": [["Silver kelp essence", 6]]},
    {"name": "Silver Sapling", "price": 5000, "days": 2, "materials": [["Silver kelp essence", 7]]},
    {"name": "Silver Hay", "price": 5000, "days": 2, "materials": [["Silver kelp essence", 8]]},
    {"name": "Gold Seeds", "price": 10000, "days": 2, "materials": [["Gold kelp essence", 5]]},
    {"name": "Gold Seedling", "price": 10000, "days": 2, "materials": [["Gold kelp essence", 6]]},
    {"name": "Gold Sapling", "price": 10000, "days": 2, "materials": [["Gold kelp essence", 7]]},
    {"name": "Gold Hay", "price": 10000, "days": 2, "materials": [["Gold kelp essence", 8]]},
    {"name": "Osmium Seeds", "price": 20000, "days": 2, "materials": [["Osmium kelp essence", 5]]},
    {"name": "Osmium Seedling", "price": 20000, "days": 2, "materials": [["Osmium kelp essence", 6]]},
    {"name": "Osmium Sapling", "price": 20000, "days": 2, "materials": [["Osmium kelp essence", 7]]},
    {"name": "Osmium Hay", "price": 20000, "days": 2, "materials": [["Osmium kelp essence", 8]]},
    {"name": "Auto fertilizer", "price": 4000, "days": null, "materials": [["Battery", 1], ["Silver kelp essence", 5], ["Scrap", 50]], "benefit": "Applies fertilizer", "rank": "E", "equipment": true},
    {"name": "Auto seed", "price": 4000, "days": null, "materials": [["Battery", 2], ["Gold kelp essence", 5], ["Scrap", 50]], "benefit": "Plants seeds", "rank": "E", "equipment": true},
    {"name": "Auto harvest", "price": 8000, "days": null, "materials": [["Battery", 4], ["Gold kelp essence", 5], ["Hardwood", 40]], "benefit": "Harvests crops", "rank": "E", "equipment": true},
    {"name": "Auto SFH", "price": 15000, "days": null, "materials": [["Battery", 5], ["Osmium kelp essence", 5], ["Scrap", 50]], "benefit": "Fertilizes, plants and harvests", "rank": "E", "equipment": true},
    {"name": "Temperature machine", "price": 1500, "days": null, "materials": [["Battery", 1], ["Flame essence", 2], ["Water essence", 2], ["Scrap", 50]], "benefit": "Regulates barn and coop temperature", "rank": "D", "equipment": true},
    {"name": "Auto feeder", "price": 15000, "days": null, "materials": [["Battery", 2], ["Silver kelp essence", 5], ["Hay", 20], ["Scrap", 100]], "benefit": "Feeds animals from the silo", "rank": "D", "equipment": true},
    {"name": "Auto petter", "price": 15000, "days": null, "materials": [["Battery", 5], ["Gold kelp essence", 5], ["Large wool", 5], ["Scrap", 100]], "benefit": "Pets animals", "rank": "D", "equipment": true},
    {"name": "Auto collector", "price": 40000, "days": null, "materials": [["Battery", 5], ["Osmium kelp essence", 5], ["Silver ore", 20], ["Scrap", 100]], "benefit": "Collects animal products", "rank": "D", "equipment": true},
    {"name": "Sturdy computer", "price": 40000, "days": null, "materials": [["Battery", 10], ["Silver bar", 10], ["Bronze ore", 20], ["Scrap", 100]], "benefit": "Enables online shopping", "rank": "D", "equipment": true},
    {"name": "Catching component", "price": 15000, "days": null, "materials": [["Battery", 5], ["Osmium ore", 10], ["Gold ore", 10], ["Wind essence", 5]], "benefit": "Insect and critter forecasts", "rank": "D", "equipment": true},
    {"name": "Fishing component", "price": 15000, "days": null, "materials": [["Battery", 5], ["Osmium ore", 10], ["Gold ore", 10], ["Water essence", 5]], "benefit": "Fish forecasts", "rank": "D", "equipment": true},
    {"name": "Forage component", "price": 15000, "days": null, "materials": [["Battery", 5], ["Osmium ore", 10], ["Gold ore", 10], ["Earth essence", 5]], "benefit": "Foraging forecasts", "rank": "D", "equipment": true},
    {"name": "Auto trash collector", "price": 25000, "days": null, "materials": [["Battery", 5], ["Gold kelp essence", 5], ["Scrap", 200], ["Wind essence", 5]], "benefit": "Collects ocean trash", "rank": "C", "equipment": true},
    {"name": "Ultimate scarecrow", "price": 40000, "days": null, "materials": [["Hardwood", 20], ["Fiber", 50], ["Resin", 5], ["Osmium bar", 5]], "benefit": "Covers a 19 × 19 area", "rank": "C", "equipment": true},
    {"name": "Automation chest", "price": 60000, "days": null, "materials": [["Battery", 10], ["Osmium kelp essence", 5], ["Osmium bar", 5], ["Scrap", 200]], "benefit": "Transfers items between adjacent machines", "rank": "C", "equipment": true}
  ],
  "Carpenter": [
    {"name": "Coop", "price": 2000, "days": 2, "materials": [["Wood", 100], ["Stone", 50], ["Bronze bar", 5], ["Fiber", 10]], "benefit": "Houses 4 coop animals", "building": true},
    {"name": "Barn", "price": 3000, "days": 2, "materials": [["Wood", 200], ["Stone", 100], ["Bronze bar", 5], ["Fiber", 10]], "benefit": "Houses 4 barn animals", "building": true},
    {"name": "Silo", "price": 2500, "days": 2, "materials": [["Scrap", 20], ["Stone", 300], ["Resin", 2]], "benefit": "Stores hay", "building": true},
    {"name": "Mill", "price": 2000, "days": 2, "materials": [["Scrap", 20], ["Wood", 50], ["Bronze bar", 2]], "benefit": "Processes grain", "building": true},
    {"name": "Well", "price": 2000, "days": 2, "materials": [["Stone", 60], ["Wood", 10], ["Bronze kelp essence", 1]], "benefit": "Provides water", "building": true},
    {"name": "Stable", "price": 15000, "days": 2, "materials": [["Scrap", 50], ["Stone", 200], ["Silver bar", 5]], "benefit": "Houses a horse", "building": true},
    {"name": "Fish pond", "price": 7000, "days": 2, "materials": [["Scrap", 20], ["Stone", 50], ["Seaweed", 20], ["Gold kelp essence", 1]], "benefit": "Breeds fish", "building": true},
    {"name": "Insect house", "price": 7000, "days": 2, "materials": [["Compost", 20], ["Hardwood", 15], ["Sap", 10], ["Gold bar", 1]], "benefit": "Breeds insects", "building": true},
    {"name": "Shed", "price": 5000, "days": 2, "materials": [["Wood", 200], ["Stone", 200], ["Gold bar", 5]], "benefit": "Provides indoor workspace", "building": true},
    {"name": "Coop (Level 2)", "price": 4500, "days": 2, "materials": [["Hardwood", 20], ["Stone", 50], ["Fiber", 10], ["Silver bar", 3]]},
    {"name": "Coop (Level 3)", "price": 10000, "days": 2, "materials": [["Hardwood", 35], ["Stone", 70], ["Fiber", 20], ["Gold bar", 3]]},
    {"name": "Barn (Level 2)", "price": 6500, "days": 2, "materials": [["Hardwood", 40], ["Stone", 100], ["Fiber", 10], ["Silver bar", 5]]},
    {"name": "Barn (Level 3)", "price": 15000, "days": 2, "materials": [["Hardwood", 60], ["Stone", 120], ["Fiber", 20], ["Gold bar", 5]]},
    {"name": "Farmhouse (Level 3)", "price": 40000, "days": 3, "materials": [["Wood", 200], ["Stone", 150], ["Silver bar", 10]], "benefit": "Second floor and spouse room"},
    {"name": "Farmhouse (Level 4)", "price": 120000, "days": 3, "materials": [["Hardwood", 200], ["Stone", 300], ["Gold bar", 10]], "benefit": "Two children’s rooms"}
  ]
};
