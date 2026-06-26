const express = require("express");
const indexrouter = require("./routes/indexrouter");
const app = express();
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");

app.use("/", indexrouter)
app.listen(3000, () => {
    console.log("Server running!");
})