import { GLTFLoader } from "GLTFLoader";
import Doors from "../Doors.js";
class Levelone {
    constructor(positions, scene, clickable, socket) {
        this.keypadOne;
        this.keypadTwo;
        this.code = "";
        this.answer = "";
        const loaderer = new GLTFLoader();
        const geometry = new THREE.BoxGeometry(3, 3, 2);
        const material = new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.DoubleSide, visible: false });
        this.hitboxOne = new THREE.Mesh(geometry, material);
        this.hitboxOne.name = "keypad";
        this.hitboxTwo = this.hitboxOne.clone();
        this.doors1 = new Doors(-203, 15, -70, 1);
        this.doors2 = new Doors(-203, 15, -170, 1);
        loaderer.load("../models/keypad/scene.gltf", (gltf) => {
            gltf.scene.traverse((c) => {
                c.castShadow = true;
            });
            gltf.scene.position.set(positions.keypad1.x, positions.keypad1.y, positions.keypad1.z);

            gltf.scene.rotation.y = 1.5 * Math.PI;
            gltf.scene.scale.set(50, 50, 50);

            this.keypadOne = gltf.scene;
            const clone = this.keypadOne.clone();
            clone.position.set(positions.keypad2.x, positions.keypad2.y, positions.keypad2.z);
            this.keypadTwo = clone;
            this.hitboxOne.position.set(positions.keypad1.x, positions.keypad1.y, positions.keypad1.z);
            this.hitboxTwo.position.set(positions.keypad2.x, positions.keypad2.y, positions.keypad2.z);
            scene.add(this.keypadOne);
            scene.add(this.keypadTwo);
            scene.add(this.hitboxOne);
            scene.add(this.hitboxTwo);
            scene.add(this.doors1);
            scene.add(this.doors2);
            clickable.push(this.hitboxOne);
            clickable.push(this.hitboxTwo);
        });
        socket.on("openLevelOneDoors", (x) => {
            console.log(x);
            if (x == 1) this.doors1.open();
            else this.doors2.open();
        });
    }
    setCodes(code, answer) {
        this.code = code;
        this.answer = answer;
    }
}
export default Levelone;
