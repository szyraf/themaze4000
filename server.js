const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;
const http = require("http");
var path = require("path");
app.use(express.static("static"));
const server = http.createServer(app);
const { Server } = require("socket.io");
const io = new Server(server);
const Datastore = require("nedb");
const base = new Datastore({
    filename: "kolekcja.db",
    autoload: true,
});
let countDown;
let secs = "";

app.get("/", function (req, res) {
    res.sendFile(path.join(__dirname + "/static/index.html"));
    console.log(__dirname);
});

app.post("/positions", function (req, res) {
    console.log("hej");
    base.findOne({ name: "position" }, function (err, doc) {
        console.log(doc);
        res.json(doc);
    });
});

io.on("connection", (socket) => {
    console.log("a user connected");
    socket.on("disconnect", () => {
        console.log("user disconnected");
    });
    socket.on("login", (username) => {
        base.findOne({ name: "users" }, function (err, doc) {
            let tab = doc.players;
            if (tab.length != 2) {
                if (tab.indexOf(username) >= 0) {
                    socket.emit("userExists", tab.length);
                } else {
                    console.log("username: " + username);
                    tab.push(username);
                    base.update({ name: "users" }, { $set: { players: tab } }, function (err, newDoc) {});
                    base.findOne({ name: "codes", player: tab.length }, function (err, doc) {
                        base.findOne({ name: "mirrorsCorrect" }, function (err2, mirrorsCorrect) {
                            socket.emit("logged", {
                                player: tab.length,
                                code: doc.code,
                                answer: doc.answer,
                                mirrorsCorrect: mirrorsCorrect.mirrors,
                            });
                            if (tab.length == 2) {
                                startCountdown();
                                io.emit("setNickNames", tab);
                            }
                        });
                    });
                }
            } else {
                socket.emit("cantLog", tab.length);
            }
        });
    });
    socket.on("showCodes", (x) => {
        io.emit("showCodes");
    });
    socket.on("checkCode", (x) => {
        console.log(x);
        base.findOne({ name: "codes", player: x.player }, function (err, doc) {
            console.log(doc);
            console.log(x.code);
            if (x.code == doc.answer) {
                console.log("lol");
                io.emit("openLevelOneDoors", x.player);
            }
        });
    });
    socket.on("move", (position) => {
        socket.broadcast.emit("moveScnd", position);
    });
    socket.on("spikes", (id) => {
        io.emit("spikes", id);
    });
    socket.on("openGates", (gates) => {
        io.emit("openGates", gates);
    });
    socket.on("closeGates", (gates) => {
        io.emit("closeGates", gates);
    });
    socket.on("kill3", (gate) => {
        io.emit("kill3", gate);
    });
    socket.on("openSuperGate", (id) => {
        io.emit("openSuperGate", id);
    });
    socket.on("onDoorPlate", (id) => {
        io.emit("onDoorPlate", id);
    });
    socket.on("openLevelTwoDoors", () => {
        base.findOne({ name: "levelTwoDoors" }, function (err, doc) {
            let open = doc.open;
            open++;
            console.log(open);
            if (open == 2) {
                io.emit("openLevelTwoDoors");
            } else {
                base.update({ name: "levelTwoDoors" }, { $set: { open: open } }, function (err, newDoc) {});
            }
        });
    });
    socket.on("openLevelThreeDoors", () => {
        base.findOne({ name: "levelThreeDoors" }, function (err, doc) {
            let open = doc.open;
            open++;
            console.log(open);
            if (open == 2) {
                io.emit("openLevelThreeDoors");
            } else {
                base.update({ name: "levelThreeDoors" }, { $set: { open: open } }, function (err, newDoc) {});
            }
        });
    });
    socket.on("openLevelFiveDoors", () => {
        base.findOne({ name: "levelFiveDoors" }, function (err, doc) {
            let open = doc.open;
            open++;
            console.log(open);
            if (open == 2) {
                secs = 1800 - secs;
                let min = Math.floor(secs / 60),
                    remSec = secs % 60;

                if (remSec < 10) {
                    remSec = "0" + remSec;
                }
                if (min < 10) {
                    min = "0" + min;
                }
                let text = min + ":" + remSec;
                io.emit("openLevelFiveDoors", text);
                clearInterval(countDown);
                base.findOne({ name: "winners" }, function (err, doc) {
                    let winners = doc.plays;
                    base.findOne({ name: "users" }, function (err2, doc2) {
                        let obj = { players: doc2.players, time: text };
                        winners.push(obj);
                        let tab = winners.map((el) => {
                            let m = el.time.split(":")[0];
                            let s = el.time.split(":")[1];
                            return m * 60 + s * 1;
                        });
                        tab.sort((a, b) => {
                            return a - b;
                        });
                        min = Math.floor(tab[0] / 60);
                        remSec = tab[0] % 60;

                        if (remSec < 10) {
                            remSec = "0" + remSec;
                        }
                        if (min < 10) {
                            min = "0" + min;
                        }
                        text = min + ":" + remSec;
                        io.emit("showHighScore", text);
                        console.log(tab);
                        base.update({ name: "winners" }, { $set: { plays: winners } }, function (err3, newDoc) {});
                    });
                });
                base.update({ name: "levelFiveDoors" }, { $set: { open: open } }, function (err, newDoc) {});
            } else {
                base.update({ name: "levelFiveDoors" }, { $set: { open: open } }, function (err, newDoc) {});
            }
        });
    });
    socket.on("mirrorTurn", (id) => {
        console.log(id);
        io.emit("mirrorTurn", id);
    });
    socket.on("reset", (socket) => {
        clearInterval(countDown);
        base.update({ name: "users" }, { $set: { players: [] } }, function (err, newDoc) {});
        base.update({ name: "levelTwoDoors" }, { $set: { open: 0 } }, function (err, newDoc) {});
        base.update({ name: "levelThreeDoors" }, { $set: { open: 0 } }, function (err, newDoc) {});
        base.update({ name: "levelFiveDoors" }, { $set: { open: 0 } }, function (err, newDoc) {});

        Math.floor(Math.random() * (3 - 1)) + 1;
        let code1 = "";
        let code2 = "";
        for (let i = 0; i < 10; i++) {
            let x = Math.floor(Math.random() * (4 - 1)) + 1;
            code1 += x;
        }
        for (let i = 0; i < 10; i++) {
            let x = Math.floor(Math.random() * (4 - 1)) + 1;
            code2 += x;
        }
        console.log(code1);
        console.log(code2);
        let answer1 = "";
        let answer2 = "";
        let counter = 1;
        code1.split("").forEach((element, i) => {
            if (i > 0) {
                if (code1[i - 1] != element) {
                    answer1 += counter.toString() + code1[i - 1];
                    counter = 1;
                } else {
                    counter++;
                }
            }
            if (i + 1 == 10) {
                answer1 += counter.toString() + code1[i];
            }
        });
        counter = 1;
        code2.split("").forEach((element, i) => {
            if (i > 0) {
                if (code2[i - 1] != element) {
                    answer2 += counter.toString() + code2[i - 1];
                    counter = 1;
                } else {
                    counter++;
                }
            }
            if (i + 1 == 10) {
                answer2 += counter.toString() + code2[i];
            }
        });
        base.update({ name: "codes", player: 1 }, { $set: { code: code1, answer: answer1 } });
        base.update({ name: "codes", player: 2 }, { $set: { code: code2, answer: answer2 } });
        io.emit("hardReset");

        console.log("zresetowano");
    });
});

function startCountdown() {
    let sec = 1800;
    countDown = setInterval(function () {
        let min = Math.floor(sec / 60),
            remSec = sec % 60;

        if (remSec < 10) {
            remSec = "0" + remSec;
        }
        if (min < 10) {
            min = "0" + min;
        }
        secs = sec;
        io.emit("clock", min + ":" + remSec);
        if (sec > 0) {
            sec = sec - 1;
        } else {
            clearInterval(countDown);
            console.log("czas skończony");
        }
    }, 1000);
}

server.listen(PORT, () => {
    console.log("start serwera na porcie " + PORT);
});
