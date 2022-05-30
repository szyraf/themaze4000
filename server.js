const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;
const http = require("http");
var path = require("path");
app.use(express.static("static"));
const server = http.createServer(app);
const { Server } = require("socket.io");
const io = new Server(server);
let tab = [];
const Datastore = require("nedb");
const base = new Datastore({
    filename: "kolekcja.db",
    autoload: true,
});

app.get("/", function (req, res) {
    res.sendFile(path.join(__dirname + "/static/index.html"));
    console.log(__dirname);
});

io.on("connection", (socket) => {
    console.log("a user connected");
    socket.on("disconnect", () => {
        console.log("user disconnected");
    });
    socket.on("login", (username) => {
        base.findOne({ name: "users" }, function (err, doc) {
            tab = doc.players;
            if (tab.length != 2) {
                if (tab.indexOf(username) >= 0) {
                    socket.emit("userExists", tab.length);
                } 
                else {
                    console.log("username: " + username);
                    tab.push(username);
                    base.update({ name: "users" }, { $set: { players: tab } }, function (err, newDoc) {});
                    socket.emit("logged", tab.length);
                }
            } 
            else {
                socket.emit("cantLog", tab.length);
            }
        });
    });
    socket.on("move", (position) => {
        socket.broadcast.emit("moveScnd", position);
    });
    socket.on("reset", (socket) => {
        base.update({ name: "users" }, { $set: { players: [] } }, function (err, newDoc) {});
        console.log("zresetowano");
    });
});

server.listen(PORT, () => {
    console.log("start serwera na porcie " + PORT);
});
