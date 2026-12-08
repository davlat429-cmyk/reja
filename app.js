console.log("web serverni boshlash");
const express = require("express");
const app = express(); 





//Mongo DB chaqirish
const db = require("./server").db();

//1- Kirish
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true}));


//2-session

//3-Korinish
app.set("views", "korinish");
app.set("view engine", "ejs");


//4-Routing

// app.get("/hello", function (req, res){
//     res.end(`<h1 style="background:red">Salom dunyo by Jayce</h1>`);
// });
// app.get("/gift", function (req, res){
//     res.end("<h1>sizga sovga olib keldim</h1>");
// });
app.post("/create-item", (req, res) => {
    console.log("user enetered /create-item");
    const new_reja = req.body.reja;
    db.collection("plans").insertOne({reja: new_reja}, (err, data) => {
        if(err) {
            console.log(err);
            res.end('something went wrong qayta tekshir');
        } else {
            res.end("succesfully added malades");
        }
    });
    
});


// app.get("/portfolio", function (req, res) {
//     res.render('portfolio', { user: user });
// });



app.get("/", function (req, res){
    console.log("user enetered /");
    db.collection("plans")
    .find()
    .toArray((err, data) => {
        if(err) {
            console.log(err);
            res.end('something is wrong');
        }   else {
            res.render("reja", { items: data });
        }
    });  
});
// app.get("/gift", function (req, res){
//     res.end("<h1>sizga sovga olib keldimm</h1>");
// });

module.exports = app;


