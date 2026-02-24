const XLSX = require("xlsx");
const mongoose = require("mongoose");
const Teacher = require("./models/Teacher");

async function start() {
  try {
    // CONNECT TO DB
    await mongoose.connect("mongodb://127.0.0.1:27017/savra");
    console.log("MongoDB Connected!");

    // READ EXACT FILE (same name as uploaded)
    const workbook = XLSX.readFile("./data/Savra_Teacher Data Set.xlsx");
    const sheet = workbook.Sheets[workbook.SheetNames[0]];

    let jsonData = XLSX.utils.sheet_to_json(sheet);

    // CONVERT Created_at string → actual Date format
    jsonData = jsonData.map((item) => ({
      ...item,
      Created_at: new Date(item.Created_at)
    }));

    // INSERT DATA IN DB
    await Teacher.deleteMany({});
    await Teacher.insertMany(jsonData);

    console.log("Data Imported Successfully!");
    process.exit();
  } catch (err) {
    console.error("Error:", err);
    process.exit(1);
  }
}

start();