import Gate from "../Gate.js";
import BetterPressurePlate from "../BetterPressurePlate.js";

class LevelThree {
    constructor(positions, scene, objects, socket, gates, player, camera) {
        this.gates = [];
        this.pressureplates1 = [];
        this.pressureplates2 = [];
        this.level;
        this.side;

        this.gatesPositions = [
            [-40, -20, 0, false],
            [-40, -80, 1, false],
            [-70, -50, 2, true],
            [-100, -20, 3, false],
            [-100, -80, 4, false],
            [-130, -50, 5, true],
            [-160, -20, 6, false],
            [-160, -80, 7, false],
            
        ];

        this.gate;
        for (let i = 0; i < this.gatesPositions.length; i++) {
            this.gate = new Gate(
                this.gatesPositions[i][0] - 480,
                this.gatesPositions[i][1] - 20,
                this.gatesPositions[i][2],
                this.gatesPositions[i][3],
                socket
            );
            scene.add(this.gate);
            gates.push(this.gate)
            this.gates[i] = this.gate;
        }
        for (let i = 0; i < this.gatesPositions.length; i++) {
            this.gate = new Gate(
                this.gatesPositions[i][0] - 480,
                this.gatesPositions[i][1] - 20 - 100,
                this.gatesPositions[i][2],
                this.gatesPositions[i][3],
                socket
            );
            scene.add(this.gate);
            gates.push(this.gate)
            this.gates[i + 8] = this.gate;
        }

        this.platesPositions1 = [
            [-20,  -50,  8,  9],  // 0
            [-70,  -20, 10, 12],  // 1
            [-70,  -80,  9, 12],  // 2
            [-130, -20, 10, 11],  // 3
            [-130, -80, 12, 13],  // 4
            [-180, -50, 12, 15],  // 5
        ];

        this.pressureplate;
        for (let i = 0; i < this.platesPositions1.length; i++) {
            this.pressureplate = new BetterPressurePlate(
                this.platesPositions1[i][0] - 480,
                this.platesPositions1[i][1] - 20,
                this.platesPositions1[i][2],
                this.platesPositions1[i][3],
                socket
            );
            objects.push(this.pressureplate);
            scene.add(this.pressureplate); // hitbox
            scene.add(this.pressureplate.plate); // texturka
            this.pressureplates1[i] = this.pressureplate;
        }

        this.platesPositions2 = [
            [-70,  -20, 3, 5],  // 1
            [-70,  -80, 1, 2],  // 2
            [-130, -20, 4, 5],  // 3
            [-130, -80, 5, 6],  // 4
        ];

        for (let i = 0; i < this.platesPositions2.length; i++) {
            this.pressureplate = new BetterPressurePlate(
                this.platesPositions2[i][0] - 480,
                this.platesPositions2[i][1] - 20 - 100,
                this.platesPositions2[i][2],
                this.platesPositions2[i][3],
                socket
            );
            objects.push(this.pressureplate);
            scene.add(this.pressureplate); // hitbox
            scene.add(this.pressureplate.plate); // texturka
            this.pressureplates2[i] = this.pressureplate;
        }


        socket.on("openGates", (gates) => {
            this.gates[gates[0]].open()
            this.gates[gates[1]].open()
        });
        socket.on("closeGates", (gates) => {
            this.gates[gates[0]].close()
            this.gates[gates[1]].close()
        });

        this.player = player;
        this.camera = camera;

        socket.on("kill3", (gate) => {
            if (this.gates[gate].getIsOpen() === false) {
                if (this.side == 1) {
                    this.player.position.set(-480, 10, -70);
                    this.camera.position.set(-480, 10, -70);
                }
                else {
                    this.player.position.set(-480, 10, -170);
                    this.camera.position.set(-480, 10, -170);
                }
                
                this.camera.rotation.x = -2.1816264269815395;
                this.camera.rotation.y = 1.5512640053307307;
                this.camera.rotation.z = 2.1817160592168383;
            }
        });
        


    }

    setCodes(side) {
        this.side = side
    }
}
export default LevelThree;
