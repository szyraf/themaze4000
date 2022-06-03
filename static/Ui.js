class Ui {
    constructor(game, net) {
        document.getElementById("loginScreen").showModal();
        document.getElementById("login").addEventListener("click", function () {
            net.login(document.getElementById("username").value);
        });
        document.getElementById("reset").addEventListener("click", function () {
            console.log(123);
            net.reset();
        });
        document.getElementById("instructions").addEventListener("click", function () {
            console.log(game.controls);
            game.controls.lock();
        });
        game.controls.addEventListener("lock", function () {
            document.getElementById("instructions").style.display = "none";
            document.getElementById("blocker").style.display = "none";
            document.getElementById("kropka").style.display = "";
            game.shown = true;
        });

        game.controls.addEventListener("unlock", function () {
            document.getElementById("blocker").style.display = "block";
            document.getElementById("instructions").style.display = "";
            document.getElementById("kropka").style.display = "none";
            game.shown = false;
            game.moveForward = false;
            game.moveLeft = false;
            game.moveBackward = false;
            game.moveRight = false;
            game.isSpace = false;
            game.sprint = 1;
        });
        document.getElementById("code").addEventListener("focus", function () {
            game.controls.unlock();
        });
        document.getElementById("approve").addEventListener("click", function () {
            console.log(document.getElementById("code").value.toString());
            console.log(game.Levelone.answer);
            if (document.getElementById("code").value.toString() == game.Levelone.answer) {
                console.log("udało się!");
            } else {
                console.log("porażka");
            }
            // game.controls.lock();
            // document.getElementById("keypad").close();
            // game.shown = true;
        });
        document.getElementById("closeKeypad").addEventListener("click", function () {
            game.controls.lock();
            document.getElementById("keypad").close();
            game.shown = true;
        });
    }
    static killModal() {
        document.getElementById("loginScreen").close();
        //console.log("aaaaaaaaaaaa");
        // game.moveForward = false;
        // game.moveLeft = false;
        // game.moveBackward = false;
        // game.moveRight = false;
        // game.isSpace = false;
        // game.sprint = 1;
    }
    static cantLog() {
        document.getElementById("header").innerText = "Za dużo użytkowników, nie można się zalogować";
    }
    static userExists() {
        document.getElementById("header").innerText = "Taki użytkownik już się zalogował";
    }
    static biggerKropka() {
        document.getElementById("kropka").classList.add("biggerKropka");
    }
    static smallerKropka() {
        document.getElementById("kropka").classList.remove("biggerKropka");
    }
    static displayKeypad() {
        document.getElementById("keypad").showModal();
        document.getElementById("code").focus();
    }
}
export default Ui;
