import PressurePlate from "./PressurePlate.js";

class DoorOpeningPlate extends PressurePlate {
    constructor(x, z, doors, socket) {
        super(x, z);
        this.socket = socket;
        this.doors = doors;
        this.pressed = false;
        this.plate.material.color.setHex(0xff0000);
        socket.on("onDoorPlate", (id) => {
            if (id == this.id) {
                this.plate.material.color.setHex(0x00ff00);
            }
        });
    }
    onTouch() {
        if (!this.pressed) {
            this.socket.emit(this.doors);
            this.socket.emit("onDoorPlate", this.id);
            this.pressed = true;
        }
    }
}
export default DoorOpeningPlate;
