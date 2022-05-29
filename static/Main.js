import Game from "./Game.js";
import Ui from "./Ui.js";
import Net from "./Net.js";
let net;
let game;
let ui;
let socket = io();
window.onload = () => {
    game = new Game(socket);
    net = new Net(socket, game);
    ui = new Ui(game, net);
};
