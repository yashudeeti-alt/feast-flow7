'use strict';
const Database = require('better-sqlite3');
const path = require('node:path');
const fs = require('node:fs');
const dbPath = process.env.DB_PATH || path.join(__dirname, '..', 'data', 'feastflow.sqlite');
fs.mkdirSync(path.dirname(dbPath), { recursive: true });
const db = new Database(dbPath);
db.pragma('journal_mode = WAL');
db.exec(`CREATE TABLE IF NOT EXISTS vendors (id INTEGER PRIMARY KEY, name TEXT NOT NULL, rating REAL NOT NULL, reviews INTEGER NOT NULL, price INTEGER NOT NULL, min_guests INTEGER NOT NULL, tag TEXT, icon TEXT, description TEXT, inclusions TEXT);
CREATE TABLE IF NOT EXISTS menu_items (id INTEGER PRIMARY KEY AUTOINCREMENT, category TEXT NOT NULL, name TEXT NOT NULL UNIQUE, price INTEGER NOT NULL, diet TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS tasting_requests (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, email TEXT NOT NULL, vendor TEXT NOT NULL, date TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS quotations (id INTEGER PRIMARY KEY AUTOINCREMENT, event_type TEXT NOT NULL, guests INTEGER NOT NULL, diet TEXT NOT NULL, quote_json TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);`);
const vendorSeed = [
 ['Royal Feast Caterers',4.8,126,450,100,'Popular choice','🍽️','Classic crowd-pleasing menus with elegant presentation.','2 starters · 3 mains · dessert'],
 ['Spice Symphony',4.5,98,420,75,'Best value','🍛','Bold flavours, regional favourites and flexible packages.','3 starters · 2 mains · dessert'],
 ['Green Leaf Events',4.7,83,390,50,'Vegetarian favourite','🥗','Fresh vegetarian menus and thoughtful event service.','Vegetarian menu · 4 courses · drinks'],
 ['Celebration Kitchens',4.6,74,510,80,'Large events','🎉','Experienced teams for campus and family celebrations.','Buffet · service staff · desserts'],
 ['Saffron Table',4.9,61,650,25,'Premium','✨','Premium presentation and customizable menus.','Premium menu · live station options']
];
const insertVendor = db.prepare('INSERT OR IGNORE INTO vendors(name,rating,reviews,price,min_guests,tag,icon,description,inclusions) VALUES(?,?,?,?,?,?,?,?,?)');
for (const row of vendorSeed) insertVendor.run(...row);
const items = [ ['Starters','Paneer Tikka',95,'Veg'],['Starters','Veg Spring Rolls',75,'Veg'],['Starters','Chicken 65',120,'Non-Veg'],['Starters','Corn Cheese Balls',80,'Veg'],['Starters','Hara Bhara Kebab',85,'Veg'],['Starters','Crispy Baby Corn',90,'Veg'],['Main course','Veg Biryani',150,'Veg'],['Main course','Butter Paneer',145,'Veg'],['Main course','Chicken Biryani',185,'Non-Veg'],['Main course','Dal Makhani',110,'Veg'],['Main course','Veg Fried Rice',125,'Veg'],['Main course','Kadai Chicken',175,'Non-Veg'],['Breads','Butter Naan',35,'Veg'],['Breads','Tandoori Roti',25,'Veg'],['Breads','Garlic Naan',45,'Veg'],['Breads','Poori',30,'Veg'],['Desserts','Gulab Jamun',45,'Veg'],['Desserts','Brownie',70,'Veg'],['Desserts','Rasmalai',55,'Veg'],['Desserts','Fruit Custard',50,'Veg'],['Desserts','Ice Cream',65,'Veg'],['Desserts','Payasam',50,'Veg'] ];
const insertItem = db.prepare('INSERT OR IGNORE INTO menu_items(category,name,price,diet) VALUES(?,?,?,?)');
for (const row of items) insertItem.run(...row);
module.exports = db;
