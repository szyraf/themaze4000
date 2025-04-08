import { GLTFLoader } from "GLTFLoader";
import Doors from "../Doors.js";
import { FontLoader, Font } from "FontLoader";
import { TextGeometry } from "TextGeometry";
class Levelone {
    constructor(positions, scene, clickable, socket, doors) {
        this.codePos = positions.levelone.code;
        this.keypadOne;
        this.keypadTwo;
        this.code = "";
        this.answer = "";

        this.lookandsay;
        this.hint;
        this.loader = new FontLoader();
        const loaderer = new GLTFLoader();
        const geometry = new THREE.BoxGeometry(3, 3, 2);
        const material = new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.DoubleSide, visible: false });
        this.codeText = new THREE.Mesh(geometry, material);
        this.hitboxOne = new THREE.Mesh(geometry, material);
        this.hitboxOne.name = "keypad";
        this.hitboxTwo = this.hitboxOne.clone();
        this.doors1 = new Doors(
            positions.levelone.doors1.x,
            positions.levelone.doors1.y,
            positions.levelone.doors1.z,
            1
        );
        this.doors2 = new Doors(
            positions.levelone.doors2.x,
            positions.levelone.doors2.y,
            positions.levelone.doors2.z,
            2
        );
        this.shown = false;
        this.scene = scene;
        doors.push(this.doors1, this.doors2);

        this.loader.load("https://threejs.org/examples/fonts/helvetiker_regular.typeface.json", (font) => {
            const material2 = new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.DoubleSide });

            const geometry4 = new TextGeometry("Look and say", {
                font: font,
                size: 5,
                height: 1,
                curveSegments: 12,
            });

            const geometry5 = new TextGeometry("Hint: 2 111 33 1 => 12 31 23 11", {
                font: font,
                size: 5,
                height: 1,
                curveSegments: 12,
            });

            this.lookandsay = new THREE.Mesh(geometry4, material2);
            this.lookandsay.position.set(
                positions.levelone.looksay.x,
                positions.levelone.looksay.y,
                positions.levelone.looksay.z
            );
            this.lookandsay.scale.z = 0.05;

            this.lookandsay.rotation.y = (3 * Math.PI) / 2;
            this.lookandsay.name = "look";
            this.hint = new THREE.Mesh(geometry5, material2);
            this.hint.position.set(positions.levelone.hint.x, positions.levelone.hint.y, positions.levelone.hint.z);
            this.hint.rotation.x = Math.PI / 2;
            this.hint.rotation.z = (3 * Math.PI) / 2;
            this.hint.scale.z = 0.05;
            scene.add(this.hint);
            scene.add(this.lookandsay);
        });
        loaderer.load("../models/keypad/scene.gltf", (gltf) => {
            gltf.scene.traverse((c) => {
                c.castShadow = true;
            });
            gltf.scene.position.set(
                positions.levelone.keypad1.x,
                positions.levelone.keypad1.y,
                positions.levelone.keypad1.z
            );

            gltf.scene.rotation.y = 1.5 * Math.PI;
            gltf.scene.scale.set(50, 50, 50);

            this.keypadOne = gltf.scene;
            const clone = this.keypadOne.clone();
            clone.position.set(
                positions.levelone.keypad2.x,
                positions.levelone.keypad2.y,
                positions.levelone.keypad2.z
            );
            this.keypadTwo = clone;
            this.hitboxOne.position.set(
                positions.levelone.keypad1.x,
                positions.levelone.keypad1.y,
                positions.levelone.keypad1.z
            );
            this.hitboxTwo.position.set(
                positions.levelone.keypad2.x,
                positions.levelone.keypad2.y,
                positions.levelone.keypad2.z
            );
            scene.add(this.keypadOne);
            scene.add(this.keypadTwo);
            scene.add(this.hitboxOne);
            scene.add(this.hitboxTwo);
            scene.add(this.doors1);
            scene.add(this.doors2);
            clickable.push(this.hitboxOne);
            clickable.push(this.hitboxTwo);
            clickable.push(this.lookandsay);
        });
        socket.on("openLevelOneDoors", (x) => {
            if (x == 1) this.doors1.open();
            else this.doors2.open();
        });
        socket.on("showCodes", (x) => {
            if (!this.shown) {
                new TWEEN.Tween(this.codeText.position) // co
                    .to({ x: this.codeText.position.x - 2 }, 400) // do jakiej pozycji, w jakim czasie
                    .repeat(0) // liczba powtórzeń
                    .easing(TWEEN.Easing.Cubic.Out) // typ easingu (zmiana w czasie)
                    .onUpdate(() => {})
                    .onComplete(() => {}) // funkcja po zakończeniu animacji
                    .start();
                new TWEEN.Tween(this.hint.position) // co
                    .to({ y: this.hint.position.y - 1 }, 400) // do jakiej pozycji, w jakim czasie
                    .repeat(0) // liczba powtórzeń
                    .easing(TWEEN.Easing.Cubic.Out) // typ easingu (zmiana w czasie)
                    .onUpdate(() => {})
                    .onComplete(() => {}) // funkcja po zakończeniu animacji
                    .start();

                this.shown = true;
            }
        });
    }
    setCodes(code, answer, side) {
        this.code = code;
        this.answer = answer;
        let x = +30;
        if (side == 2) x = -40;
        this.loader.load("https://threejs.org/examples/fonts/helvetiker_regular.typeface.json", (font) => {
            const material2 = new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.DoubleSide });
            const geometry2 = new TextGeometry(this.code + " = ?", {
                font: font,
                size: 5,
                height: 1,
                curveSegments: 12,
            });

            this.codeText = new THREE.Mesh(geometry2, material2);
            this.codeText.scale.z = 0.02;
            this.codeText.position.set(this.codePos.x, this.codePos.y, this.codePos.z + x);
            this.codeText.rotation.y = (3 * Math.PI) / 2;
            this.scene.add(this.codeText);
        });
    }
}
export default Levelone;
