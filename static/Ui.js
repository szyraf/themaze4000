class Ui {
    constructor(game) {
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
}
export default Ui;
