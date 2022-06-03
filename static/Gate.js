import Doors from "./Doors.js";
class Gate extends Doors {
    constructor(x, z, id, rot) {
        super(x, 30, z, id);
        if (rot) this.rotation.y = Math.PI;
        this.scale.x = 1.5;
        this.scale.y = 2;
        this.material = new THREE.MeshBasicMaterial({
            side: THREE.DoubleSide,
            wireframe: false,
            opacity: 0.3,
            color: 0xff0000,
            transparent: true,
            visible: true,
        });
        this.isOpen = false;
    }
    open() {
        this.material.visible = false;
        this.isOpen = false;
    }
    close() {
        this.material.visible = false;
        this.isOpen = true;
    }
}
export default Gate;
