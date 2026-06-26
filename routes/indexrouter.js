const { Router } = require("express");
const indexrouter = Router();
const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];

indexrouter.get("/", (req, res) => {
    res.render("index", {
        title: "Mini Message Board",
        messages: messages
    });
})
indexrouter.get("/new", (req, res) => {
    res.render("form")
})
indexrouter.post("/new", (req, res) => {
    messages.push({
        text: req.body.text ,
        user: req.body.username ,
        added: new Date()
    });
    res.redirect("/");
})
module.exports = indexrouter;