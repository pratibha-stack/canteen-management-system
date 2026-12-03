// Data taken from menu.csv and inventory_50000.csv
const MENU = [
 {
  "id": "M001",
  "name": "Coffee",
  "category": "Drinks",
  "price": 20,
  "veg": true,
  "available": true
 },
 {
  "id": "M002",
  "name": "Cold Coffee",
  "category": "Drinks",
  "price": 40,
  "veg": true,
  "available": true
 },
 {
  "id": "M003",
  "name": "Fruit Juice",
  "category": "Drinks",
  "price": 45,
  "veg": true,
  "available": true
 },
 {
  "id": "M004",
  "name": "Lime Soda",
  "category": "Drinks",
  "price": 25,
  "veg": true,
  "available": true
 },
 {
  "id": "M005",
  "name": "Soft Drink",
  "category": "Drinks",
  "price": 30,
  "veg": true,
  "available": true
 },
 {
  "id": "M006",
  "name": "Tea",
  "category": "Drinks",
  "price": 10,
  "veg": true,
  "available": true
 },
 {
  "id": "M007",
  "name": "Chicken Biryani",
  "category": "Meals",
  "price": 110,
  "veg": false,
  "available": true
 },
 {
  "id": "M008",
  "name": "Chole Bhature",
  "category": "Meals",
  "price": 70,
  "veg": true,
  "available": true
 },
 {
  "id": "M009",
  "name": "Idli (2 pcs)",
  "category": "Meals",
  "price": 30,
  "veg": true,
  "available": true
 },
 {
  "id": "M010",
  "name": "Masala Dosa",
  "category": "Meals",
  "price": 50,
  "veg": true,
  "available": true
 },
 {
  "id": "M011",
  "name": "Pav Bhaji",
  "category": "Meals",
  "price": 60,
  "veg": true,
  "available": true
 },
 {
  "id": "M012",
  "name": "Poha",
  "category": "Meals",
  "price": 25,
  "veg": true,
  "available": true
 },
 {
  "id": "M013",
  "name": "Upma",
  "category": "Meals",
  "price": 25,
  "veg": true,
  "available": true
 },
 {
  "id": "M014",
  "name": "Veg Biryani",
  "category": "Meals",
  "price": 80,
  "veg": true,
  "available": true
 },
 {
  "id": "M015",
  "name": "Veg Fried Rice",
  "category": "Meals",
  "price": 70,
  "veg": true,
  "available": true
 },
 {
  "id": "M016",
  "name": "Veg Noodles",
  "category": "Meals",
  "price": 65,
  "veg": true,
  "available": true
 },
 {
  "id": "M017",
  "name": "Veg Thali",
  "category": "Meals",
  "price": 90,
  "veg": true,
  "available": true
 },
 {
  "id": "M018",
  "name": "French Fries",
  "category": "Snacks",
  "price": 40,
  "veg": true,
  "available": true
 },
 {
  "id": "M019",
  "name": "Grilled Sandwich",
  "category": "Snacks",
  "price": 50,
  "veg": true,
  "available": true
 },
 {
  "id": "M020",
  "name": "Gulab Jamun",
  "category": "Snacks",
  "price": 30,
  "veg": true,
  "available": true
 },
 {
  "id": "M021",
  "name": "Ice Cream",
  "category": "Snacks",
  "price": 35,
  "veg": true,
  "available": true
 },
 {
  "id": "M022",
  "name": "Samosa",
  "category": "Snacks",
  "price": 15,
  "veg": true,
  "available": true
 },
 {
  "id": "M023",
  "name": "Vada Pav",
  "category": "Snacks",
  "price": 20,
  "veg": true,
  "available": true
 },
 {
  "id": "M024",
  "name": "Veg Puff",
  "category": "Snacks",
  "price": 25,
  "veg": true,
  "available": true
 },
 {
  "id": "M025",
  "name": "Veg Sandwich",
  "category": "Snacks",
  "price": 35,
  "veg": true,
  "available": true
 }
];

const INVENTORY = [
 {
  "id": "M001",
  "name": "Coffee",
  "category": "Drinks",
  "opening": 50,
  "sold": 36,
  "wastage": 2,
  "closing": 12,
  "reorder": 15,
  "supplier": "Cool Drinks Agency"
 },
 {
  "id": "M002",
  "name": "Cold Coffee",
  "category": "Drinks",
  "opening": 32,
  "sold": 15,
  "wastage": 0,
  "closing": 17,
  "reorder": 14,
  "supplier": "Cool Drinks Agency"
 },
 {
  "id": "M003",
  "name": "Fruit Juice",
  "category": "Drinks",
  "opening": 31,
  "sold": 8,
  "wastage": 2,
  "closing": 21,
  "reorder": 21,
  "supplier": "Cool Drinks Agency"
 },
 {
  "id": "M004",
  "name": "Lime Soda",
  "category": "Drinks",
  "opening": 66,
  "sold": 30,
  "wastage": 0,
  "closing": 36,
  "reorder": 24,
  "supplier": "Cool Drinks Agency"
 },
 {
  "id": "M005",
  "name": "Soft Drink",
  "category": "Drinks",
  "opening": 51,
  "sold": 28,
  "wastage": 3,
  "closing": 20,
  "reorder": 15,
  "supplier": "Cool Drinks Agency"
 },
 {
  "id": "M006",
  "name": "Tea",
  "category": "Drinks",
  "opening": 71,
  "sold": 49,
  "wastage": 2,
  "closing": 20,
  "reorder": 16,
  "supplier": "Cool Drinks Agency"
 },
 {
  "id": "M007",
  "name": "Chicken Biryani",
  "category": "Meals",
  "opening": 30,
  "sold": 18,
  "wastage": 3,
  "closing": 9,
  "reorder": 22,
  "supplier": "Annapurna Traders"
 },
 {
  "id": "M008",
  "name": "Chole Bhature",
  "category": "Meals",
  "opening": 43,
  "sold": 18,
  "wastage": 2,
  "closing": 23,
  "reorder": 22,
  "supplier": "Annapurna Traders"
 },
 {
  "id": "M009",
  "name": "Idli (2 pcs)",
  "category": "Meals",
  "opening": 61,
  "sold": 22,
  "wastage": 0,
  "closing": 39,
  "reorder": 16,
  "supplier": "Annapurna Traders"
 },
 {
  "id": "M010",
  "name": "Masala Dosa",
  "category": "Meals",
  "opening": 43,
  "sold": 25,
  "wastage": 3,
  "closing": 15,
  "reorder": 22,
  "supplier": "Annapurna Traders"
 },
 {
  "id": "M011",
  "name": "Pav Bhaji",
  "category": "Meals",
  "opening": 37,
  "sold": 19,
  "wastage": 2,
  "closing": 16,
  "reorder": 21,
  "supplier": "Annapurna Traders"
 },
 {
  "id": "M012",
  "name": "Poha",
  "category": "Meals",
  "opening": 35,
  "sold": 29,
  "wastage": 0,
  "closing": 6,
  "reorder": 21,
  "supplier": "Annapurna Traders"
 },
 {
  "id": "M013",
  "name": "Upma",
  "category": "Meals",
  "opening": 24,
  "sold": 10,
  "wastage": 2,
  "closing": 12,
  "reorder": 24,
  "supplier": "Annapurna Traders"
 },
 {
  "id": "M014",
  "name": "Veg Biryani",
  "category": "Meals",
  "opening": 50,
  "sold": 17,
  "wastage": 1,
  "closing": 32,
  "reorder": 13,
  "supplier": "Annapurna Traders"
 },
 {
  "id": "M015",
  "name": "Veg Fried Rice",
  "category": "Meals",
  "opening": 33,
  "sold": 16,
  "wastage": 3,
  "closing": 14,
  "reorder": 15,
  "supplier": "Annapurna Traders"
 },
 {
  "id": "M016",
  "name": "Veg Noodles",
  "category": "Meals",
  "opening": 30,
  "sold": 11,
  "wastage": 0,
  "closing": 19,
  "reorder": 14,
  "supplier": "Annapurna Traders"
 },
 {
  "id": "M017",
  "name": "Veg Thali",
  "category": "Meals",
  "opening": 46,
  "sold": 23,
  "wastage": 3,
  "closing": 20,
  "reorder": 18,
  "supplier": "Annapurna Traders"
 },
 {
  "id": "M018",
  "name": "French Fries",
  "category": "Snacks",
  "opening": 42,
  "sold": 31,
  "wastage": 0,
  "closing": 11,
  "reorder": 15,
  "supplier": "City Bakery"
 },
 {
  "id": "M019",
  "name": "Grilled Sandwich",
  "category": "Snacks",
  "opening": 60,
  "sold": 31,
  "wastage": 0,
  "closing": 29,
  "reorder": 15,
  "supplier": "City Bakery"
 },
 {
  "id": "M020",
  "name": "Gulab Jamun",
  "category": "Snacks",
  "opening": 25,
  "sold": 6,
  "wastage": 2,
  "closing": 17,
  "reorder": 14,
  "supplier": "City Bakery"
 },
 {
  "id": "M021",
  "name": "Ice Cream",
  "category": "Snacks",
  "opening": 35,
  "sold": 15,
  "wastage": 0,
  "closing": 20,
  "reorder": 21,
  "supplier": "City Bakery"
 },
 {
  "id": "M022",
  "name": "Samosa",
  "category": "Snacks",
  "opening": 49,
  "sold": 34,
  "wastage": 3,
  "closing": 12,
  "reorder": 22,
  "supplier": "City Bakery"
 },
 {
  "id": "M023",
  "name": "Vada Pav",
  "category": "Snacks",
  "opening": 78,
  "sold": 48,
  "wastage": 1,
  "closing": 29,
  "reorder": 22,
  "supplier": "City Bakery"
 },
 {
  "id": "M024",
  "name": "Veg Puff",
  "category": "Snacks",
  "opening": 33,
  "sold": 19,
  "wastage": 0,
  "closing": 14,
  "reorder": 10,
  "supplier": "City Bakery"
 },
 {
  "id": "M025",
  "name": "Veg Sandwich",
  "category": "Snacks",
  "opening": 50,
  "sold": 41,
  "wastage": 1,
  "closing": 8,
  "reorder": 23,
  "supplier": "City Bakery"
 }
];
