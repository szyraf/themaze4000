import Mirror from "../Mirror.js";
import { GLTFLoader } from "GLTFLoader";
import Doors from "../Doors.js";
class Levelfour {
    constructor(positions, scene, clickable, socket, doors, player, camera) {
        this.mirrorsTab = [
            [0, 0, 0, 2, 1, 50, 100, 75, true],
            [10, 0, 0, 0, 1, 50, 100, 75, true],
            [20, 0, 0, 2, 1, 50, 100, 75, true],
            [30, 0, 0, 0, 1, 50, 100, 75, true],
            [40, 0, 0, 1, 1, 50, 100, 75, true],
            [50, 0, 0, 0, 1, 50, 100, 75, true],
            [60, 0, 0, 2, 1, 50, 100, 75, true],
            [70, 0, 0, 1, 1, 50, 100, 75, true],
            [80, 0, 0, 2, 1, 50, 100, 75, true],
            [90, 0, 0, 0, 1, 50, 100, 75, true],
            [100, 0, 0, 2, 1, 50, 100, 75, true],
            [110, 0, 0, 0, 1, 50, 100, 75, true],
        ];
        this.correct = [0, 1, 1, 0, 2, 2, 1, 0, 0, 0, 2, 1, 2];
        this.mirrors = [];
        this.mirrorSets = [];
        this.mirrors.push(0);
        this.mirrorSets.push(0);
        const loader = new GLTFLoader();
        this.allMirrors = new THREE.Object3D();
        this.allMirrors.position.set(-820, 0, -120);
        const geometry = new THREE.BoxGeometry(5, 5, 5);
        const material = new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.DoubleSide });
        this.laserGen = new THREE.Mesh(geometry, material);
        this.laserTk = this.laserGen.clone();
        this.allMirrors.add(this.laserGen);
        this.allMirrors.add(this.laserTk);
        this.laserGen.position.set(75, 8, 100);
        this.laserTk.position.set(-85, 8, -100);
        let laser = new THREE.Mesh(
            new THREE.BoxGeometry(1, 1, 57),
            new THREE.MeshBasicMaterial({
                side: THREE.DoubleSide,
                wireframe: false,
                opacity: 0.3,
                color: 0xff0000,
                transparent: true,
                visible: true,
                depthWrite: false,
            })
        );
        laser.position.set(75, 8, 75);
        this.allMirrors.add(laser);

        loader.load("../models/mirror/scene.gltf", (gltf) => {
            gltf.scene.traverse((c) => {
                c.castShadow = true;
            });
            gltf.scene.scale.set(0.05, 0.05, 0.05);
            this.model = gltf.scene;
            console.log(this.model);
            this.mirrorsTab.forEach((el, index) => {
                let mirror = new Mirror(
                    el[0],
                    el[1],
                    el[2],
                    el[3],
                    el[4],
                    el[5],
                    el[6],
                    el[7],
                    this.model.clone(),
                    el[8],
                    index + 1
                );
                this.mirrors.push(mirror);
                this.allMirrors.add(mirror.mirror);
                clickable.push(mirror.hitbox);
                doors.push(mirror.hitbox);
                this.mirrorSets.push(mirror.set);
            });

            scene.add(this.allMirrors);
        });
        socket.on("mirrorTurn", (id) => {
            console.log("siema kurwa");
            let set = this.mirrors[id].set;
            set++;
            if (set > 2) set = 0;
            this.mirrors[id].changeSet(set);
            this.mirrorSets[id] = set;
        });
    }
}
export default Levelfour;
