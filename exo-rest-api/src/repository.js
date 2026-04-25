const fs = require("fs").promises;
const path = require("path");

const filepath = path.join(__dirname, "..", "data", "products.json");
async function readData() {
     const data = await fs.readFile(filePath, "utf-8"); 
     return JSON.parse(data);
}


async function findAll() {
  return await readData();
}

async function findById(id) {
  const products = await readData();
  return products.find(p => p.id === id) || null;
}

async function create(product) {
  const products = await readData();


module.exports = { findAll, findById, create, update, remove };