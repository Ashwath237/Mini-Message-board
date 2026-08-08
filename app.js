const path = require('node:path'); 
const express = require('express');
const { title } = require('node:process');
const { getMessages, addMessage } = require('./database');
const { createTable } = require('./database');
createTable();
const app = express();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));

app.post("/new", (req,res)=>{
    const {text, user}=req.body;
    addMessage(text, user);
    res.redirect("/");

})

app.get("/", (req, res) => {
    getMessages((err, messages) => {
        res.render("index", { title: "Messages", messages: messages });
    });
});

    app.get('/new', (req, res) => {
    res.render('form');
});

app.get("/messages/:id", (req, res) => {
    const id = Number(req.params.id);
    getMessages((err, messages) => {
        const message = messages.find(m => m.id === id);
        res.render("messageDetails", {title:"IDs", message: message });
    });
});

app.listen(3000, ()=>console.log("Server running on port 3000"))
