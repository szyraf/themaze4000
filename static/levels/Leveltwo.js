import Doors from "../Doors.js";
import Spikes from "../Spikes.js";
import SafeSpikes from "../SafeSpikes.js";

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

        socket.on("spikes", (id) => {
            console.log(scene);
            this.spikes.find((obj) => obj.id === id).releaseSpikes();
        });
    }
    setMap(x) {
        if (x == 1) {
            console.log("tak");
        } else {
            console.log(tak);
        }
    }
    generateSpikes(x, mapka) {
        console.log(x);
        console.log(mapka);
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
                console.log(i * 10 - 45, j * -10 + 45);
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
