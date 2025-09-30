if (process.env.NODE_ENV !== "production") {
    require("dotenv").config();
}
const express = require("express");
const app = express();
const expressLayouts = require("express-ejs-layouts");
const path = require("path");
const indexRouter = require("./routes/index");
const authorRouter = require("./routes/authors");
const { connect } = require("./config/db");
const bodyParser = require("body-parser");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));
app.set("layout", "layouts/layout");
app.use(expressLayouts);
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ limit: "10mb", extended: false }));

app.use("/", indexRouter);
app.use("/authors", authorRouter);

const PORT = process.env.PORT || 4000;
(async () => {
    await connect(process.env.DATABASE_URL);
    app.listen(PORT, () => console.log(`🚀 http://localhost:${PORT}`));
})();
