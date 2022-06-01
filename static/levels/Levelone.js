import { GLTFLoader } from "GLTFLoader";
class Levelone {
    constructor(positions, scene, clickable) {
        console.log(positions);
        this.keypadOne;
        this.keypadTwo;
        const loaderer = new GLTFLoader();
        const geometry = new THREE.BoxGeometry(3, 3, 2);
        const material = new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.DoubleSide, visible: false });
        this.hitboxOne = new THREE.Mesh(geometry, material);
        this.hitboxOne.name = "keypad";
        this.hitboxTwo = this.hitboxOne.clone();
        loaderer.load("../models/keypad/scene.gltf", (gltf) => {
            console.log(gltf.scene);
            gltf.scene.traverse((c) => {
                c.castShadow = true;
            });
            gltf.scene.position.set(positions.keypad1.x, positions.keypad1.y, positions.keypad1.z);

            gltf.scene.rotation.y = 1.5 * Math.PI;
            gltf.scene.scale.set(50, 50, 50);
            console.log(gltf.scene);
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
            clickable.push(this.hitboxOne);
            clickable.push(this.hitboxTwo);
        });
    }
}
export default Levelone;
