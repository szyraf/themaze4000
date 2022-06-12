import Playground from "./Playground.js";
import PointerLockControls from "./libs/PointerLockControls.js";
import PressurePlate from "./PressurePlate.js";
import Spikes from "./Spikes.js";
import SafeSpikes from "./SafeSpikes.js";
import * as THREE from "three";
import { GLTFLoader } from "GLTFLoader";
import Net from "./Net.js";
import Levelone from "./levels/Levelone.js";
import Leveltwo from "./levels/Leveltwo.js";
import LevelThree from "./levels/LevelThree.js";
import Levelfour from "./levels/Levelfour.js";
import Levelfive from "./levels/Levelfive.js";
import SuperGate from "./SuperGate.js";
import Ui from "./Ui.js";
import { FBXLoader } from "FBXLoader";
import { FontLoader, Font } from "FontLoader";
import { TextGeometry } from "TextGeometry";

class Game {
    constructor(socket) {
        this.player;
        this.playerRotationY = 0;
        this.box;
        this.socket = socket;
        this.objects = [];
        this.collidableMesh = [];
        this.positions;
        this.moveForward = false;
        this.moveBackward = false;
        this.moveLeft = false;
        this.moveRight = false;
        this.isSpace = false;
        this.canJump = false;
        this.sprint = 1;
        this.oldYAngle;
        this.clickable = [];
        this.Levelone;
        this.Leveltwo;
        this.LevelThree;
        this.Levelfour;
        this.Levelfive;
        this.canClick = false;
        this.clickObject = null;
        this.shown = true;
        this.doors = [];
        this.gates = [];
        this.prevTime = performance.now();
        this.velocity = new THREE.Vector3();
        this.direction = new THREE.Vector3();
        this.vertex = new THREE.Vector3();
        this.gatesToClose;
        this.secondPlayer;
        this.secondPlayerOldX;
        this.secondPlayerOldZ;
        this.secondPlayerSprint = false;
        this.jumpBuffor = 3;
        this.walkBuffor = 3;

        this.mixer;
        this.mixer2;
        this.mixer3;
        this.mixer4;

        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 1, 1000);

        this.scene = new THREE.Scene();

        this.controls = new PointerLockControls(this.camera, document.body);

        this.scene.add(this.controls.getObject());

        document.addEventListener("keydown", this.onKeyDown);
        document.addEventListener("keyup", this.onKeyUp);

        this.raycasterForMouse = new THREE.Raycaster();
        this.mouseVector = new THREE.Vector2();
        this.raycaster = new THREE.Raycaster(new THREE.Vector3(), new THREE.Vector3(0, 1, 0), -3.5, 10);

        this.boxMaterial = new THREE.MeshBasicMaterial({
            specular: 0xffffff,
            flatShading: true,
            vertexColors: true,
            color: 0xff0000,
        });

        this.boxGeomeplayer = new THREE.CylinderGeometry(3.5, 3.5, 7, 100);
        this.player = new THREE.Mesh(this.boxGeomeplayer, this.boxMaterial);
        this.scene.add(this.player);

        this.secondPlayer = new THREE.Mesh(new THREE.BoxGeometry(20, 10, 20), this.boxMaterial);
        this.nick = new THREE.Object3D();

        this.narutoAnimation; // animation 1
        this.jumpAnimation; // animation 2
        this.stayAnimation; // animation 3
        this.slowrunAnimation; // animation 4

        this.lastAnimation = 3;

        const loader = new FBXLoader();
        loader.setPath("./models/player/");
        loader.load("ybot.fbx", (fbx) => {
            fbx.scale.setScalar(0.062);
            fbx.traverse((c) => {
                c.castShadow = true;
            });

            const anim = new FBXLoader();
            anim.setPath("./models/player/");
            anim.load("Naruto.fbx", (anim) => {
                this.mixer = new THREE.AnimationMixer(fbx);
                this.narutoAnimation = this.mixer.clipAction(anim.animations[0]);
            });
            anim.load("Jump.fbx", (anim) => {
                this.mixer2 = new THREE.AnimationMixer(fbx);
                this.jumpAnimation = this.mixer2.clipAction(anim.animations[0]);
            });
            anim.load("Stay.fbx", (anim) => {
                this.mixer3 = new THREE.AnimationMixer(fbx);
                this.stayAnimation = this.mixer3.clipAction(anim.animations[0]);
                this.stayAnimation.play();
            });
            anim.load("Slow_Run.fbx", (anim) => {
                this.mixer4 = new THREE.AnimationMixer(fbx);
                this.slowrunAnimation = this.mixer4.clipAction(anim.animations[0]);
            });

            this.secondPlayer = fbx;
            this.scene.add(this.secondPlayer);
        });

        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.outputEncoding = THREE.sRGBEncoding;
        document.body.appendChild(this.renderer.domElement);

        window.addEventListener("resize", this.onWindowResize);

        this.board = new Playground();
        this.scene.add(this.board.floor);
        this.side = 0;
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
        this.scene.add(ambientLight);

        window.addEventListener("mousemove", (e) => {
            this.mouseVector.x = (window.innerWidth / 2 / window.innerWidth) * 2 - 1;
            this.mouseVector.y = -(window.innerHeight / 2 / window.innerHeight) * 2 + 1;
            this.raycasterForMouse.setFromCamera(this.mouseVector, this.camera);
            const intersects = this.raycasterForMouse.intersectObjects(this.clickable);
            if (intersects.length > 0 && intersects[0].distance < 10) {
                this.canClick = true;
                this.clickObject = intersects[0].object;
                Ui.biggerKropka();
            } else {
                this.canClick = false;
                this.clickObject = null;
                Ui.smallerKropka();
            }
        });

        window.addEventListener("mousedown", (e) => {
            this.clickAnObject();
        });

        this.init();
    }

    async init() {
        await fetch("/positions", { method: "post" }) // fetch
            .then((response) => response.json())
            .then(
                (data) => {
                    this.positions = data.positions;
                } // dane odpowiedzi z serwera
            );

        this.Levelone = new Levelone(this.positions, this.scene, this.clickable, this.socket, this.doors);
        this.Leveltwo = new Leveltwo(
            this.positions,
            this.scene,
            this.socket,
            this.doors,
            this.objects,
            this.player,
            this.camera
        );
        this.LevelThree = new LevelThree(
            this.positions,
            this.scene,
            this.objects,
            this.socket,
            this.gates,
            this.player,
            this.camera,
            this.doors
        );
        this.Levelfour = new Levelfour(
            this.positions,
            this.scene,
            this.clickable,
            this.socket,
            this.doors,
            this.objects,
            this.player,
            this.camera
        );
        this.Levelfive = new Levelfive(
            this.positions,
            this.scene,
            this.clickable,
            this.socket,
            this.doors,
            this.objects
        );

        this.allWalls = [];
        for (let i = 0; i < 5; i++) {
            let loader = new THREE.ObjectLoader();
            let walls = await loader.loadAsync("./maps/scene.json");
            walls.children.forEach((el) => {
                if (el.name != "szyba") {
                    let texture = new THREE.TextureLoader().load("./textures/wall.png");
                    texture.wrapS = THREE.RepeatWrapping;
                    texture.wrapT = THREE.RepeatWrapping;

                    let tab = [];
                    if (el.scale.x == 0.01) {
                        tab = [el.scale.z, el.scale.y];
                    } else if (el.scale.y == 0.01) {
                        tab = [el.scale.x, el.scale.z];
                    } else if (el.scale.z == 0.01) {
                        tab = [el.scale.x, el.scale.y];
                    }

                    texture.repeat.set(tab[0] / 20 / 2, tab[1] / 20 / 2);
                    el.material.emissive.setHex(0x000000);
                    el.material.map = texture;
                    el.material.needsUpdate = true;
                }
            });
            walls.position.x = -i * 20 * 12;
            this.scene.add(walls);
            this.allWalls.push(walls);

            // levels

            loader = new THREE.ObjectLoader();
            if (i == 0 || i == 2 || i == 3 || i == 4) {
                walls = await loader.loadAsync("./maps/level" + (i + 1) + ".json");
                walls.children.forEach((el) => {
                    if (el.name != "szyba") {
                        let texture = new THREE.TextureLoader().load("./textures/wall.png");
                        texture.wrapS = THREE.RepeatWrapping;
                        texture.wrapT = THREE.RepeatWrapping;

                        let tab = [];
                        if (el.scale.x == 0.01) {
                            tab = [el.scale.z, el.scale.y];
                        } else if (el.scale.y == 0.01) {
                            tab = [el.scale.x, el.scale.z];
                        } else if (el.scale.z == 0.01) {
                            tab = [el.scale.x, el.scale.y];
                        }

                        texture.repeat.set(tab[0] / 20 / 2, tab[1] / 20 / 2);
                        el.material.emissive.setHex(0x000000);
                        el.material.map = texture;
                        el.material.needsUpdate = true;
                    }
                });
                walls.position.x = -i * 20 * 12;
                if (i == 4) {
                    walls.position.x = 530;
                }
                this.scene.add(walls);
                this.allWalls.push(walls);
            }
        }
        // let superGate = new SuperGate(-50, -70, 0, false, "yellow", -80, 10, -80, this.socket);
        // this.scene.add(superGate);
        // this.doors.push(superGate);
        // this.scene.add(superGate.button);
        // this.clickable.push(superGate.button);

        // let superGate2 = new SuperGate(-60, -90, 1, true, "blue", -90, 10, -100, this.socket);
        // this.scene.add(superGate2);
        // this.doors.push(superGate2);
        // this.scene.add(superGate2.button);
        // this.clickable.push(superGate2.button);

        this.render();
    }
    clickAnObject() {
        if (this.shown) {
            if (this.canClick) {
                if (this.clickObject.name == "keypad") {
                    Ui.displayKeypad();
                    this.shown = false;
                } else if (this.clickObject.name == "look") {
                    this.socket.emit("showCodes");
                } else if (this.clickObject.name == "mirror") {
                    this.socket.emit("mirrorTurn", this.clickObject.uid);
                } else if (this.clickObject.name == "superGateBtn") {
                    this.socket.emit("openSuperGate", this.clickObject.uid);
                }
            }
        }
    }

    onKeyDown = (event) => {
        switch (event.code) {
            case "ArrowUp":
            case "KeyW":
                this.moveForward = true;
                break;

            case "ArrowLeft":
            case "KeyA":
                this.moveLeft = true;
                break;

            case "ArrowDown":
            case "KeyS":
                this.moveBackward = true;
                break;

            case "ArrowRight":
            case "KeyD":
                this.moveRight = true;
                break;
            case "KeyE":
                this.clickAnObject();
                break;
            case "Space":
                this.isSpace = true;
                break;
            case "KeyJ":
                console.log(this.player.position);
                break;
            case "KeyP":
                this.player.position.set(256.42499720219473, 0, -43.0093429382743);
                this.camera.position.set(256.42499720219473, 0, -43.0093429382743);
                break;
        }
        if (event.shiftKey == true) {
            this.sprint = 1.5;
        }
    };

    onKeyUp = (event) => {
        switch (event.code) {
            case "ArrowUp":
            case "KeyW":
                this.moveForward = false;
                break;

            case "ArrowLeft":
            case "KeyA":
                this.moveLeft = false;
                break;

            case "ArrowDown":
            case "KeyS":
                this.moveBackward = false;
                break;

            case "ArrowRight":
            case "KeyD":
                this.moveRight = false;
                break;
            case "Space":
                this.isSpace = false;
                break;
        }
        if (event.shiftKey == false) {
            this.sprint = 1;
        }
    };

    onWindowResize = () => {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();

        this.renderer.setSize(window.innerWidth, window.innerHeight);
    };

    detectCollisionCubes = (object1, object2) => {
        object1.geometry.computeBoundingBox(); //not needed if its already calculated
        object2.geometry.computeBoundingBox();
        object1.updateMatrixWorld();
        object2.updateMatrixWorld();

        var box1 = object1.geometry.boundingBox.clone();
        box1.applyMatrix4(object1.matrixWorld);

        var box2 = object2.geometry.boundingBox.clone();
        box2.applyMatrix4(object2.matrixWorld);

        return box1.intersectsBox(box2);
    };

    isOnObject() {
        //return false;
        for (let i = 0; i < this.allWalls.length; i++) {
            for (let j = 0; j < this.allWalls[i].children.length; j++) {
                if (this.detectCollisionCubes(this.player, this.allWalls[i].children[j])) {
                    if (this.allWalls[i].children[j].uuid != "1c720aaf-f68d-475d-b3ad-d22b54955cdc") {
                        console.log(this.allWalls[i].children[j]);
                        return true;
                    }
                }
            }
        }
        for (let i = 0; i < this.doors.length; i++) {
            if (this.detectCollisionCubes(this.player, this.doors[i]))
                if (this.doors[i].isOpen == false || this.doors[i].isOpen == undefined) return true;
        }
        return false;
    }

    isOnGate() {
        for (let i = 0; i < this.gates.length; i++) {
            if (this.detectCollisionCubes(this.player, this.gates[i])) return i;
        }
        return false;
    }

    logged = (x) => {
        this.side = x.player;
        if (x.player == 1) {
            this.camera.position.set(this.positions.p1.x, this.positions.p1.y + 10, this.positions.p1.z);
            this.player.position.set(this.positions.p1.x, this.positions.p1.y, this.positions.p1.z);
        } else {
            this.camera.position.set(this.positions.p2.x, this.positions.p2.y + 10, this.positions.p2.z);
            this.player.position.set(this.positions.p2.x, this.positions.p2.y, this.positions.p2.z);
        }

        this.Levelone.setCodes(x.code, x.answer);
        this.Leveltwo.setMap(x.player);
        this.LevelThree.setSide(this.side);
        this.Levelfour.setMirrors(x.mirrorsCorrect);
    };
    setNicks(x) {
        let i = 0;
        if (this.side == 1) i = 1;
        const loader = new FontLoader();
        loader.load("https://threejs.org/examples/fonts/helvetiker_regular.typeface.json", (font) => {
            const material = new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.DoubleSide });
            const geometry = new TextGeometry(x[i], {
                font: font,
                size: 1,
                height: 0.3,
                curveSegments: 12,
            });

            let nick = new THREE.Mesh(geometry, material);
            this.nick.add(nick);
            nick.position.set(-x[i].length / 2, 0, -0.5);
            this.scene.add(this.nick);
        });
    }

    moveScnd = (pos) => {
        this.secondPlayer.position.set(pos.x, pos.y, pos.z);
        this.secondPlayer.rotation.y = pos.rot + Math.PI;
        if (pos.player != this.side) {
            this.secondPlayerSprint = pos.sprint;
        }
        this.nick.position.set(pos.x, pos.y + 12, pos.z);
        if (this.side == 2) this.nick.rotation.y = -this.camera.rotation.y + Math.PI;
        else this.nick.rotation.y = this.camera.rotation.y;
    };

    animate = () => {
        if (this.secondPlayer.position.y != 0 || this.jumpBuffor > 0) {
            if (this.secondPlayer.position.y != 0) {
                this.jumpBuffor = 3;
            } else {
                this.jumpBuffor--;
            }
            this.changeAnimation(2);
        } else if (
            Math.abs(this.secondPlayer.position.x - this.secondPlayerOldX) > 0.2 ||
            Math.abs(this.secondPlayer.position.z - this.secondPlayerOldZ) > 0.2 ||
            this.walkBuffor > 0
        ) {
            if (
                Math.abs(this.secondPlayer.position.x - this.secondPlayerOldX) > 0.2 ||
                Math.abs(this.secondPlayer.position.z - this.secondPlayerOldZ) > 0.2
            ) {
                this.walkBuffor = 3;
            } else {
                this.walkBuffor--;
            }
            if (this.secondPlayerSprint) {
                this.changeAnimation(1);
            } else {
                this.changeAnimation(4);
            }
        } else {
            this.changeAnimation(3);
        }

        this.secondPlayerOldX = this.secondPlayer.position.x;
        this.secondPlayerOldZ = this.secondPlayer.position.z;
    };

    whichAnimation = (anim) => {
        if (anim == 1) return this.narutoAnimation;
        else if (anim == 2) return this.jumpAnimation;
        else if (anim == 3) return this.stayAnimation;
        else if (anim == 4) return this.slowrunAnimation;
    };

    changeAnimation = (anim) => {
        if (this.lastAnimation != anim) {
            this.whichAnimation(anim).reset();
            this.whichAnimation(anim).play();
            this.whichAnimation(this.lastAnimation).stop();
            this.lastAnimation = anim;
        }
    };

    render = () => {
        requestAnimationFrame(this.render);

        const time = performance.now();

        if (this.controls.isLocked === true) {
            if (this.isSpace == true) {
                if (this.canJump === true) this.velocity.y = 120;
                this.canJump = false;
            }
            let deltaNoSprint = (time - this.prevTime) / 1000;
            if (deltaNoSprint >= 0.1) deltaNoSprint = 0.1;
            const delta = deltaNoSprint * this.sprint;

            this.velocity.x -= this.velocity.x * 7.5 * delta;
            this.velocity.z -= this.velocity.z * 7.5 * delta;

            this.velocity.y -= 9.8 * 40.0 * deltaNoSprint; // 100.0 = mass

            this.direction.z = Number(this.moveForward) - Number(this.moveBackward);
            this.direction.x = Number(this.moveRight) - Number(this.moveLeft);
            this.direction.normalize(); // this ensures consistent movements in all directions

            if (this.moveForward || this.moveBackward) this.velocity.z -= this.direction.z * 400.0 * delta;
            if (this.moveLeft || this.moveRight) this.velocity.x -= this.direction.x * 400.0 * delta;

            let oldX = this.player.position.x;
            let oldZ = this.player.position.z;

            this.controls.moveRight(-this.velocity.x * delta);
            this.controls.moveForward(-this.velocity.z * delta);

            this.player.position.x = this.controls.getObject().position.x;
            this.player.position.z = this.controls.getObject().position.z;

            let newX = this.player.position.x;
            let newZ = this.player.position.z;

            this.playerRotationY = this.controls.getDirection()._y;

            if (this.isOnObject() === true) {
                this.controls.moveRight(this.velocity.x * delta);
                this.controls.moveForward(this.velocity.z * delta);
                this.player.position.x = this.controls.getObject().position.x;
                this.player.position.z = this.controls.getObject().position.z;

                this.playerRotationY = this.oldYAngle;

                this.player.position.x = newX;
                this.camera.position.x = newX;
                this.player.position.z = oldZ;
                this.camera.position.z = oldZ;
                if (this.isOnObject()) {
                    this.player.position.x = oldX;
                    this.camera.position.x = oldX;
                    this.player.position.z = newZ;
                    this.camera.position.z = newZ;
                    if (this.isOnObject()) {
                        this.player.position.x = oldX;
                        this.camera.position.z = oldX;
                        this.player.position.z = oldZ;
                        this.camera.position.z = oldZ;
                    }
                }
            } else {
                this.oldYAngle = this.controls.getDirection()._y;
            }

            // tutaj dopiero
            this.raycaster.ray.origin.copy(this.player.position);
            const intersections = this.raycaster.intersectObjects(this.objects, false);

            if (this.isOnGate() !== false) {
                this.socket.emit("kill3", this.isOnGate());
            }

            if (intersections.length > 0) {
                this.gatesToClose = intersections[0].object.onTouch();
            } else {
                if (this.gatesToClose != undefined) {
                    this.socket.emit("closeGates", this.gatesToClose);
                    this.gatesToClose = undefined;
                }
            }

            this.controls.getObject().position.y += this.velocity.y * deltaNoSprint; // new behavior
            this.player.position.y = this.controls.getObject().position.y - 10;

            if (this.player.position.y < 0) {
                this.player.position.y = 0;
                this.velocity.y = 0;
                this.controls.getObject().position.y = 10;

                this.canJump = true;
            }
            if (this.mixer) this.mixer.update(deltaNoSprint);
            if (this.mixer2) this.mixer2.update(deltaNoSprint);
            if (this.mixer3) this.mixer3.update(deltaNoSprint);
            if (this.mixer4) this.mixer4.update(deltaNoSprint);

            this.animate();
        }

        this.prevTime = time;
        TWEEN.update();
        this.socket.emit("move", {
            x: this.player.position.x,
            y: this.player.position.y,
            z: this.player.position.z,
            rot: this.playerRotationY,
            player: this.side,
            sprint: this.sprint == 1.5,
        });

        this.renderer.render(this.scene, this.camera);
    };
}
export default Game;
