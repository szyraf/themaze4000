import PressurePlate from "./PressurePlate.js";
class TeleportingPlate extends PressurePlate {
    constructor(x, z, x2, z2, player, camera) {
        super(x, z);
        this.player = player;
        this.camera = camera;
        this.x = x2;
        this.z = z2;
    }
    onTouch() {
        this.player.position.x = this.x;
        this.player.position.z = this.z;
        this.camera.position.x = this.x;
        this.camera.position.z = this.z;
    }
}
export default TeleportingPlate;
