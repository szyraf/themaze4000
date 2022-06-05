import Doors from "./Doors.js";
class Gate extends Doors {
    constructor(x, z, id, rot) {
        super(x, 30, z, id);
        if (rot) this.rotation.y = Math.PI;
        this.scale.x = 2 - 0.02;
        this.scale.y = 2 - 0.02;
        this.position.y -= 0.01;
        this.material = new THREE.MeshBasicMaterial({
            side: THREE.DoubleSide,
            wireframe: false,
            opacity: 0.3,
            color: 0xff0000,
            transparent: true,
            visible: true,
            depthWrite: false,
        });
        this.isOpen = false;
    }
    open() {
        this.material.visible = false;
        this.isOpen = true;
    }
    close() {
        this.material.visible = true;
        this.isOpen = false;
    }
    getIsOpen() {
        return this.isOpen
    }
    

}
export default Gate;
