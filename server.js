const http = require("http");

const mongodb = require("mongodb");

let db;
const connectionString = "mongodb+srv://davlatovdavlat101_db_user:kpYHQPbUntv0Od1v@cluster0.vbeix0v.mongodb.net/Reja"

mongodb.MongoClient.connect(connectionString,{
    useNewUrlParser: true, 
    useUnifiedTopology: true,
    }, (err,client) => {
    if (err) console.log("ERROR on connecting MONGODB");
    else { 
        console.log("MongoDb Connection is Succeed");
        module.exports = client;
        
        const app = require("./app");
        const server = http.createServer(app);
        let PORT = 3006;
        server.listen(PORT, function () {
        console.log(`The sever is running successfully on port: ${PORT}, http://localhost:${PORT}`);
        });
    }
});


