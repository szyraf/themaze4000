import PressurePlate from "./PressurePlate.js";
class BetterPressurePlate extends PressurePlate {
    constructor(x, z, gate1, gate2, socket) {
        super(x, z);
        this.name = "BetterPressurePlate";

        this.gates = [gate1, gate2]

        this.socket = socket;
    }
    onTouch() {
        console.log("AUUUUUUUUU");
        console.log(this.gates);
        this.socket.emit("openGates", this.gates)
        
        return this.gates
    }
}
export default BetterPressurePlate;
