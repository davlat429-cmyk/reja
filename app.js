console.log("web serverni boshlash");
const express = require("express");
const app = express(); 





//Mongo DB chaqirish
const db = require("./server").db();
const mongodb = require("mongodb");

//1- Kirish
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true}));


//2-session

//3-Korinish
app.set("views", "korinish");
app.set("view engine", "ejs");


//4-Routing

app.post("/create-item", (req, res) => {
    console.log("user enetered /create-item");
    const new_reja = req.body.reja;
    db.collection("plans").insertOne({reja: new_reja}, (err, data) => {
        // if(err) {
        //     console.log(err);
        //     res.end('something went wrong qayta tekshir');
        // } else {
        //     res.end("succesfully added malades");
        // }
        console.log(data.ops);
        res.json(data.ops[0]);
    });
});


//delete-item
app.post("/delete-item", (req, res) => {
    const id = req.body.id;
    db.collection("plans").deleteOne({ _id: new mongodb.ObjectId(id) },
    function(err, data){
        res.json({state: "success" });
    })
});


//edit-item
app.post("/edit-item", (req, res) => {
    const data = req.body;
    console.log(data);
    db.collection("plans").findOneAndUpdate(
    {_id: new mongodb.ObjectId(data.id)},
    { $set: { reja: data.new_input } },
    function(err, data) {
        res.json({ state: "success" });
    });
})


//delete-all
app.post("/delete-all", (req,res) => {
    if(req.body.delete_all) {
        db.collection("plans").deleteMany(function() {
            res.json({ state: "hamma rejalar ochirildi" });
        });
    }
})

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


module.exports = app;


