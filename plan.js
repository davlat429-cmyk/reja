console.log("web serverni boshlash");
const express = require("express");
const app = express(); 
const http = require("http")
const fs = require("fs");

let user;
fs.readFile("database/user.json", "utf8", (err, data) => {
    if(err) {
        console.log("ERROR:", err);
    } else {
        user = JSON.parse(data)
    }
});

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
    // console.log(req.body);
    console.log(req);
    res.json({ test: "successlar"});
});

app.get("/portfolio", function (req, res) {
    res.render('portfolio', { user: user });
});



app.get("/hello", function (req, res){
    res.end(`<h1 style="background:red">Salom dunyo by Jayce</h1>`);
});
app.get("/gift", function (req, res){
    res.end("<h1>sizga sovga olib keldimm</h1>");
});

const server = http.createServer(app);
let PORT = 3006;
server.listen(PORT, function (){
    console.log(`The sever is running successfully on port: ${PORT}`);
});


