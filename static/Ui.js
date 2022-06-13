class Ui {
    constructor(game, net) {
        document.getElementById("loginScreen").showModal();

        document.getElementById("login").addEventListener("click", function () {
            if (
                document.getElementById("username").value.toString() != "" &&
                document.getElementById("username").value.toString().length < 11
            )
                net.login(document.getElementById("username").value);
        });
        document.getElementById("reset").addEventListener("click", function () {
            net.reset();
        });
        document.getElementById("instructions").addEventListener("click", function () {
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
            net.checkCode(game.side, document.getElementById("code").value.toString());
        });
        document.getElementById("closeKeypad").addEventListener("click", function () {
            game.controls.lock();
            document.getElementById("keypad").close();
            game.shown = true;
        });
        document.getElementById("code").addEventListener("input", function () {
            this.value = this.value.replace(/[e\+\-]/gi, "");
        });
        document.getElementById("over").addEventListener("click", function () {
            window.location.reload();
        });
         document.getElementById("loginScreen").addEventListener('cancel', (event) => {
            event.preventDefault();
        });
    }
    static killModal() {
        document.getElementById("loginScreen").close();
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
    static setTimer(x) {
        if (x == "01:00") document.getElementById("clock").style.color = "red";
        document.getElementById("clock").innerText = x;
        if (x == "00:00") {
            document.exitPointerLock();
            document.getElementById("looser").showModal();
            document.getElementById("over").blur();
        }
    }
    static win(x) {
        document.getElementById("clock").innerText = "Wygraliście! Zajęło wam to: " + x + " czasu!!!";
    }
}
export default Ui;
