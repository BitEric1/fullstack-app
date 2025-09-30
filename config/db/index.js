const mongoose = require("mongoose");

async function connect(url) {
    mongoose.set("strictQuery", true);
    await mongoose.connect(url, { autoIndex: true });
    console.log("Connected to Mongoose");
}

module.exports = { connect };
