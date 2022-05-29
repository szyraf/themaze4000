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
        });

        game.controls.addEventListener("unlock", function () {
            document.getElementById("blocker").style.display = "block";
            document.getElementById("instructions").style.display = "";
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
}
export default Ui;
