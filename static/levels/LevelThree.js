import Gate from "../Gate.js";
import BetterPressurePlate from "../BetterPressurePlate.js";
import Doors from "../Doors.js";
import DoorOpeningPlate from "../DoorOpeningPlate.js";
class LevelThree {
    constructor(positions, scene, objects, socket, gates, player, camera, doors, betterPlates) {
        this.gates = [];
        this.pressureplates1 = [];
        this.pressureplates2 = [];
        this.level;
        this.side;
        this.positions = positions.levelthree;
        this.gatesPositions = this.positions.gatesPositions;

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
            gates.push(this.gate);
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
            gates.push(this.gate);
            this.gates[i + 8] = this.gate;
        }

        this.platesPositions1 = this.positions.platesPositions1;

        this.pressureplate;
        for (let i = 0; i < this.platesPositions1.length; i++) {
            this.pressureplate = new BetterPressurePlate(
                this.platesPositions1[i][0] - 480,
                this.platesPositions1[i][1] - 20,
                this.platesPositions1[i][2],
                this.platesPositions1[i][3],
                socket
            );
            betterPlates.push(this.pressureplate);
            scene.add(this.pressureplate); // hitbox
            scene.add(this.pressureplate.plate); // texturka
            this.pressureplates1[i] = this.pressureplate;
        }

        this.platesPositions2 = this.positions.platesPositions2;

        for (let i = 0; i < this.platesPositions2.length; i++) {
            this.pressureplate = new BetterPressurePlate(
                this.platesPositions2[i][0] - 480,
                this.platesPositions2[i][1] - 20 - 100,
                this.platesPositions2[i][2],
                this.platesPositions2[i][3],
                socket
            );
            betterPlates.push(this.pressureplate);
            scene.add(this.pressureplate); // hitbox
            scene.add(this.pressureplate.plate); // texturka
            this.pressureplates2[i] = this.pressureplate;
        }

        socket.on("openGates", (gates) => {
            this.gates[gates[0]].open();
            this.gates[gates[1]].open();
        });
        socket.on("closeGates", (gates) => {
            this.gates[gates[0]].close();
            this.gates[gates[1]].close();
        });

        this.player = player;
        this.camera = camera;
        this.doors1 = new Doors(
            positions.levelthree.doors1.x,
            positions.levelthree.doors1.y,
            positions.levelthree.doors1.z,
            1
        );
        this.doors2 = new Doors(
            positions.levelthree.doors2.x,
            positions.levelthree.doors2.y,
            positions.levelthree.doors2.z,
            2
        );
        scene.add(this.doors1);
        scene.add(this.doors2);
        doors.push(this.doors1);
        doors.push(this.doors2);

        this.plate1 = new DoorOpeningPlate(
            positions.levelthree.plate1.x,
            positions.levelthree.plate1.z,
            "openLevelThreeDoors",
            socket
        );
        this.plate2 = new DoorOpeningPlate(
            positions.levelthree.plate2.x,
            positions.levelthree.plate2.z,
            "openLevelThreeDoors",
            socket
        );

        scene.add(this.plate1);
        scene.add(this.plate1.plate);
        objects.push(this.plate1);

        scene.add(this.plate2);
        scene.add(this.plate2.plate);
        objects.push(this.plate2);
        socket.on("openLevelThreeDoors", (x) => {
            this.doors1.open();
            this.doors2.open();
        });
        socket.on("kill3", (gate) => {
            if (this.gates[gate].getIsOpen() === false) {
                if (this.side == 1) {
                    this.player.position.set(
                        this.positions.player1.x,
                        this.positions.player1.y,
                        this.positions.player1.z
                    );
                    this.camera.position.set(
                        this.positions.player1.x,
                        this.positions.player1.y,
                        this.positions.player1.z
                    );
                } else {
                    this.player.position.set(
                        this.positions.player2.x,
                        this.positions.player2.y,
                        this.positions.player2.z
                    );
                    this.camera.position.set(
                        this.positions.player2.x,
                        this.positions.player2.y,
                        this.positions.player2.z
                    );
                }

                this.camera.rotation.x = -2.1816264269815395;
                this.camera.rotation.y = 1.5512640053307307;
                this.camera.rotation.z = 2.1817160592168383;
            }
        });
    }

    setSide(side) {
        this.side = side;
    }
}
export default LevelThree;
