import PressurePlate from "./PressurePlate.js";
class BetterPressurePlate extends PressurePlate {
    constructor(x, z, gate1, gate2) {
        super(x, z);
        this.name = "BetterPressurePlate";

        this.gates = [gate1, gate2]
    }
    onTouch() {
        console.log("AUUUUUUUUU");
        console.log(this.gates);
    }
}
export default BetterPressurePlate;
