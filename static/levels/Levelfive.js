import Doors from "../Doors.js";
import DoorOpeningPlate from "../DoorOpeningPlate.js";
import SuperGate from "../SuperGate.js";

import { FontLoader, Font } from "FontLoader";
import { TextGeometry } from "TextGeometry";
class Levelfive {
    constructor(positions, scene, clickable, socket, doors, objects) {
        this.timer;
        this.doors1 = new Doors(
            positions.levelfive.doors1.x,
            positions.levelfive.doors1.y,
            positions.levelfive.doors1.z,
            1
        );
        this.doors2 = new Doors(
            positions.levelfive.doors2.x,
            positions.levelfive.doors2.y,
            positions.levelfive.doors2.z,
            2
        );
        this.doors1.rotation.y = Math.PI;
        this.doors2.rotation.y = Math.PI;
        scene.add(this.doors1);
        scene.add(this.doors2);
        doors.push(this.doors1);
        doors.push(this.doors2);

        this.plate1 = new DoorOpeningPlate(
            positions.levelfive.plate1.x,
            positions.levelfive.plate1.z,
            "openLevelFiveDoors",
            socket
        );
        this.plate2 = new DoorOpeningPlate(
            positions.levelfive.plate2.x,
            positions.levelfive.plate2.z,
            "openLevelFiveDoors",
            socket
        );

        scene.add(this.plate1);
        scene.add(this.plate1.plate);
        objects.push(this.plate1);

        scene.add(this.plate2);
        scene.add(this.plate2.plate);
        objects.push(this.plate2);
        socket.on("openLevelFiveDoors", (x) => {
            this.doors1.open();
            this.doors2.open();
            const loader = new FontLoader();
            loader.load("https://threejs.org/examples/fonts/helvetiker_regular.typeface.json", (font) => {
                const material2 = new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.DoubleSide });
                const geometry2 = new TextGeometry(x, {
                    font: font,
                    size: 10,
                    height: 1,
                    curveSegments: 12,
                });

                this.timer = new THREE.Mesh(geometry2, material2);
                this.timer.position.set(277, 10, 0);
                this.timer.rotation.y = Math.PI;
                scene.add(this.timer);
            });
        });

        let superGates = [];
        let gatesPositions = [
            [120, -275, true,  "yellow", 370, 10, -201], // A
            [70,  -245, true,  "blue",   380, 10, -271], // B
            [225, -180, false, "red",    529, 10, -150], // C
            [520, -195, true,  "purple", 209, 10, -300], // 1
            [460, -195, true,  "green",  51,  10, -290], // 2
            [440, -125, true,  "cyan",   229, 10, -150], // 3
            [505, -310, false, "pink",   211, 10, -120], // 4
        ];

        for (let i = 0; i < gatesPositions.length; i++) {
            let tab = gatesPositions[i];
            superGates[i] = new SuperGate(tab[0], tab[1], i, tab[2], tab[3], tab[4], tab[5], tab[6], socket);
            scene.add(superGates[i]);
            doors.push(superGates[i]);
            scene.add(superGates[i].button);
            clickable.push(superGates[i].button);
        }
    }
}
export default Levelfive;
