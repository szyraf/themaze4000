import Gate from "../Gate.js";
import BetterPressurePlate from "../BetterPressurePlate.js";

class LevelThree {
    constructor(positions, scene, objects, socket) {
        this.gates = [];
        this.pressureplates1 = [];
        this.pressureplates2 = [];
        this.level;

        this.gatesPositions = [
            [-40, -20, 1, false],
            [-100, -20, 1, false],
            [-160, -20, 1, false],
            [-40, -80, 1, false],
            [-100, -80, 1, false],
            [-160, -80, 1, false],
            [-70, -50, 1, true],
            [-130, -50, 1, true],
        ];

        this.gate;
        for (let i = 0; i < this.gatesPositions.length; i++) {
            this.gate = new Gate(
                this.gatesPositions[i][0] - 480,
                this.gatesPositions[i][1] - 20,
                this.gatesPositions[i][2],
                this.gatesPositions[i][3]
            );
            scene.add(this.gate);
            this.gates[i] = this.gate;
        }
        for (let i = 0; i < this.gatesPositions.length; i++) {
            this.gate = new Gate(
                this.gatesPositions[i][0] - 480,
                this.gatesPositions[i][1] - 20 - 100,
                this.gatesPositions[i][2],
                this.gatesPositions[i][3]
            );
            scene.add(this.gate);
            this.gates[i] = this.gate;
        }

        this.platesPositions1 = [
            [-20, -50, 0, 0],
            [-70, -20, 1, 1],
            [-70, -80, 2, 2],
            [-130, -20, 3, 3],
            [-130, -80, 4, 4],
            [-180, -50, 5, 5],
        ];

        this.pressureplate;
        for (let i = 0; i < this.platesPositions1.length; i++) {
            this.pressureplate = new BetterPressurePlate(
                this.platesPositions1[i][0] - 480,
                this.platesPositions1[i][1] - 20,
                this.platesPositions1[i][2],
                this.platesPositions1[i][3]
            );
            objects.push(this.pressureplate);
            scene.add(this.pressureplate); // hitbox
            scene.add(this.pressureplate.plate); // texturka
            this.pressureplates1[i] = this.pressureplate;
        }

        this.platesPositions2 = [
            [-70, -20, 0, 0],
            [-70, -80, 1, 1],
            [-130, -20, 2, 2],
            [-130, -80, 3, 3],
        ];

        for (let i = 0; i < this.platesPositions2.length; i++) {
            this.pressureplate = new BetterPressurePlate(
                this.platesPositions2[i][0] - 480,
                this.platesPositions2[i][1] - 20 - 100,
                this.platesPositions2[i][2],
                this.platesPositions2[i][3]
            );
            objects.push(this.pressureplate);
            scene.add(this.pressureplate); // hitbox
            scene.add(this.pressureplate.plate); // texturka
            this.pressureplates2[i] = this.pressureplate;
        }
    }
}
export default LevelThree;
