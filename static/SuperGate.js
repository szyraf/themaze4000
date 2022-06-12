import Gate from "./Gate.js";
class SuperGate extends Gate {
    constructor(x, z, id, rot, color, x2, y2, z2, socket) {
        super(x, z, id, rot);
        this.material.color.set(color);
        this.position.y = 15;
        this.geometry.scale(0.5, 0.5, 0.5);
        const geometry = new THREE.BoxGeometry(2, 2, 2);
        const material = new THREE.MeshBasicMaterial({ color: color, side: THREE.DoubleSide });
        this.button = new THREE.Mesh(geometry, material);
        this.button.uid = id;
        this.button.name = "superGateBtn";
        this.button.position.set(x2, y2, z2);
        socket.on("openSuperGate", (id) => {
            if (id == this.uid) {
                this.button.material.visible = false;
                this.open();
            }
        });
        
    }
    open() {
        //this.material.visible = false;
        this.position.y = 27.5;
        this.geometry.scale(1, 1/6, 1)
        this.isOpen = true;
    }
}
export default SuperGate;
