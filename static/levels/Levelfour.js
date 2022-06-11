import Mirror from "../Mirror.js";
import { GLTFLoader } from "GLTFLoader";
import Doors from "../Doors.js";
import TeleportingPlate from "../TeleportingPlate.js";
class Levelfour {
    constructor(positions, scene, clickable, socket, doors, objects, player, camera) {
        this.mirrorsTab = positions.levelfour.mirrorPositions;
        this.doors1 = new Doors(
            positions.levelfour.doors1.x,
            positions.levelfour.doors1.y,
            positions.levelfour.doors1.z,
            1
        );
        this.doors2 = new Doors(
            positions.levelfour.doors2.x,
            positions.levelfour.doors2.y,
            positions.levelfour.doors2.z,
            2
        );
        scene.add(this.doors1);
        scene.add(this.doors2);
        doors.push(this.doors1);
        doors.push(this.doors2);
        this.correct;
        this.mirrors = [];
        this.mirrorSets = [];
        this.mirrors.push(0);
        this.mirrorSets.push(0);
        const loader = new GLTFLoader();
        this.allMirrors = new THREE.Object3D();

        this.allMirrors.position.set(
            positions.levelfour.allMirrors.x,
            positions.levelfour.allMirrors.y,
            positions.levelfour.allMirrors.z
        );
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

        this.tp1 = new TeleportingPlate(
            positions.levelfour.tpPlate1.x,
            positions.levelfour.tpPlate1.z,
            positions.levelfour.tpPlate1.x2,
            positions.levelfour.tpPlate1.z2,
            player,
            camera
        );
        this.tp2 = new TeleportingPlate(
            positions.levelfour.tpPlate2.x,
            positions.levelfour.tpPlate2.z,
            positions.levelfour.tpPlate2.x2,
            positions.levelfour.tpPlate2.z2,
            player,
            camera
        );

        scene.add(this.tp1);
        scene.add(this.tp1.plate);
        objects.push(this.tp1);

        scene.add(this.tp2);
        scene.add(this.tp2.plate);
        objects.push(this.tp2);

        loader.load("../models/mirror/scene.gltf", (gltf) => {
            gltf.scene.traverse((c) => {
                c.castShadow = true;
            });
            gltf.scene.scale.set(0.05, 0.05, 0.05);
            this.model = gltf.scene;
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
            let set = this.mirrors[id].set;
            set++;
            if (set > 2) set = 0;
            this.mirrors[id].changeSet(set);
            this.mirrorSets[id] = set;
            let checker = true;

            if (this.mirrorSets.toString() == this.correct.toString()) {
                this.doors1.open();
                this.doors2.open();
            }

            for (let i = 1; i < 13; i++) {
                if (checker)
                    if (this.mirrorSets[i - 1] == this.correct[i - 1]) this.mirrors[i].makeVisible();
                    else {
                        this.mirrors[i].makeUnVisible();
                        checker = false;
                    }
                else this.mirrors[i].makeUnVisible();
            }
        });
    }
    setMirrors(x) {
        this.correct = x;
    }
}
export default Levelfour;
