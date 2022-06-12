import PressurePlate from "./PressurePlate.js";

class DoorOpeningPlate extends PressurePlate {
    constructor(x, z, doors, socket) {
        super(x, z);
        this.socket = socket;
        this.doors = doors;
        this.pressed = false;
        this.plate.material.color.setHex(0xff0000);
    }
    onTouch() {
        if (!this.pressed) {
            this.socket.emit(this.doors);
            this.pressed = true;
            this.plate.material.color.setHex(0x00ff00);
        }
    }
}
export default DoorOpeningPlate;
