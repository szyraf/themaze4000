import Ui from "./Ui.js";
class Net {
    constructor(socket, game) {
        this.socket = socket;
        this.socket.on("logged", function (msg) {
            Ui.killModal();
            game.logged(msg);
        });
        this.socket.on("cantLog", function (msg) {
            Ui.cantLog();
        });
        this.socket.on("userExists", function (msg) {
            Ui.userExists();
        });
        this.socket.on("moveScnd", function (position) {
            game.moveScnd(position);
        });
        this.socket.on("hardReset", () => {
            window.location.reload();
        });
        this.socket.on("openLevelOneDoors", (x) => {
            game.controls.lock();
            document.getElementById("keypad").close();
            game.shown = true;
        });
        this.socket.on("setNickNames", (x) => {
            game.setNicks(x);
        });
        this.socket.on("clock", (x) => {
            Ui.setTimer(x);
        });
    }
    login(username) {
        this.socket.emit("login", username);
    }
    reset() {
        this.socket.emit("reset");
    }
    checkCode(x, y) {
        this.socket.emit("checkCode", { player: x, code: y });
    }
}
export default Net;
