import Doors from "../Doors.js";
import Spikes from "../Spikes.js";
import SafeSpikes from "../SafeSpikes.js";
import DoorOpeningPlate from "../DoorOpeningPlate.js";

class Leveltwo {
    constructor(positions, scene, socket, doors, objects, player, camera) {
        let map1 = {
            map: [
                [0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
                [0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
                [0, 1, 1, 1, 1, 1, 1, 0, 1, 0],
                [0, 1, 0, 0, 0, 1, 0, 0, 1, 0],
                [0, 1, 0, 1, 1, 1, 0, 0, 1, 0],
                [0, 1, 0, 1, 0, 0, 0, 0, 1, 0],
                [0, 1, 0, 1, 0, 0, 0, 0, 1, 0],
                [0, 1, 0, 1, 1, 1, 1, 1, 1, 1],
                [0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
                [0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
            ],
            side: { x: -250, z: -70 },
        };
        let map2 = {
            map: [
                [0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
                [0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
                [0, 1, 1, 1, 1, 1, 1, 1, 1, 1],
                [0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
                [0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
                [0, 1, 1, 1, 1, 1, 1, 0, 0, 1],
                [0, 1, 0, 0, 0, 1, 0, 0, 0, 1],
                [1, 1, 1, 0, 0, 1, 1, 1, 1, 1],
                [0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
                [0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
            ],
            side: { x: -250, z: -170 },
        };
        this.doors1 = new Doors(
            positions.leveltwo.doors1.x,
            positions.leveltwo.doors1.y,
            positions.leveltwo.doors1.z,
            1
        );
        this.doors2 = new Doors(
            positions.leveltwo.doors2.x,
            positions.leveltwo.doors2.y,
            positions.leveltwo.doors2.z,
            2
        );
        scene.add(this.doors1);
        scene.add(this.doors2);
        doors.push(this.doors1);
        doors.push(this.doors2);
        this.spikes = [];
        this.objects = objects;
        this.player = player;
        this.camera = camera;
        this.socket = socket;
        this.positions = positions;
        this.spikeContainer1 = new THREE.Object3D();
        this.spikeContainer2 = new THREE.Object3D();
        this.spikeContainer1.position.set(-340, 0, -70);
        this.spikeContainer2.position.set(-340, 0, -170);
        scene.add(this.spikeContainer1);
        scene.add(this.spikeContainer2);
        this.generateSpikes(this.spikeContainer1, map1);
        this.generateSpikes(this.spikeContainer2, map2);
        let texture1 = new THREE.TextureLoader().load("../textures/map1.png");
        let texture2 = new THREE.TextureLoader().load("../textures/map2.png");
        const geometry = new THREE.BoxGeometry(100, 0.1, 100);
        const material = new THREE.MeshBasicMaterial({
            side: THREE.BackSide,
            visible: true,
            map: texture2,
            transparent: true,
        });
        const material2 = new THREE.MeshBasicMaterial({
            side: THREE.BackSide,
            visible: true,
            map: texture1,
            transparent: true,
        });
        this.map1 = new THREE.Mesh(geometry, material);
        this.map1.position.set(-340, 59, -70);
        this.map1.rotation.y = Math.PI / 2;
        scene.add(this.map1);
        this.map2 = new THREE.Mesh(geometry, material2);
        this.map2.position.set(-340, 59, -170);
        this.map2.rotation.y = Math.PI / 2;
        scene.add(this.map2);

        this.plate1 = new DoorOpeningPlate(-420, -70, "openLevelTwoDoors", socket);
        this.plate2 = new DoorOpeningPlate(-420, -170, "openLevelTwoDoors", socket);

        scene.add(this.plate1);
        scene.add(this.plate1.plate);
        objects.push(this.plate1);

        scene.add(this.plate2);
        scene.add(this.plate2.plate);
        objects.push(this.plate2);

        socket.on("spikes", (id) => {
            console.log(scene);
            this.spikes.find((obj) => obj.id === id).releaseSpikes();
        });
        socket.on("openLevelTwoDoors", (x) => {
            this.doors1.open();
            this.doors2.open();
        });
    }
    setMap(x) {
        if (x == 1) {
            this.map2.material.visible = false;
        } else {
            this.map1.material.visible = false;
        }
    }
    generateSpikes(x, mapka) {
        let texture = new THREE.TextureLoader().load("./textures/spikes.jpg");
        const material = new THREE.MeshBasicMaterial({
            side: THREE.DoubleSide,
            wireframe: false,
            opacity: 1,
            map: texture,
        });
        let map = mapka.map;
        let tp = mapka.side;
        for (let i = 0; i < map.length; i++) {
            for (let j = 0; j < map[i].length; j++) {
                let spike;
                if (map[i][j] == 1) {
                    spike = new SafeSpikes(i * 10 - 45, j * -10 + 45, material);
                } else {
                    spike = new Spikes(i * 10 - 45, j * -10 + 45, material, this.player, this.camera, tp, this.socket);
                }
                this.objects.push(spike);
                this.spikes.push(spike);
                x.add(spike);
                x.add(spike.plate);
            }
        }
    }
}
export default Leveltwo;
