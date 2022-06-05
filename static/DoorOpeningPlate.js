import PressurePlate from "./PressurePlate.js";

class DoorOpeningPlate extends PressurePlate {
    constructor(x, z, doors, socket) {
        super(x, z);
        console.log(doors);
        this.socket = socket;
        this.doors = doors;
        this.pressed = false;
    }
    onTouch() {
        if (!this.pressed) {
            this.socket.emit(this.doors);
            this.pressed = true;
        }
    }
}
export default DoorOpeningPlate;
