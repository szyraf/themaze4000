import PressurePlate from "./PressurePlate.js";
class Spikes extends PressurePlate {
    constructor(x, z, material2, player, camera, position, socket) {
        super(x, z);
        this.player = player;
        this.camera = camera;
        this.pos = position;
        this.socket = socket;
        //this.material.visible = true;
        this.material.color.setHex(0xff0000);
        this.scale.x = 1.428;
        this.scale.z = 1.428;
        let spikes = new THREE.Object3D();

        const geometry = new THREE.BoxGeometry(0.75, 15, 0.75);
        const material = material2;

        const spike1 = new THREE.Mesh(geometry, material);
        const spike2 = new THREE.Mesh(geometry, material);
        const spike3 = new THREE.Mesh(geometry, material);
        const spike4 = new THREE.Mesh(geometry, material);
        const spike5 = new THREE.Mesh(geometry, material);

        spike1.position.set(-3, 0, 3);
        spike2.position.set(3, 0, 3);
        spike3.position.set(0, 0, 0);
        spike4.position.set(3, 0, -3);
        spike5.position.set(-3, 0, -3);

        spikes.add(spike1);
        spikes.add(spike2);
        spikes.add(spike3);
        spikes.add(spike4);
        spikes.add(spike5);

        spikes.position.set(x, -5, z);

        this.plate = spikes;
        this.didTouch = false;
        this.name = "spikesLethal";
    }
    releaseSpikes() {
        if (!this.didTouch) {
            this.didTouch = true;

            new TWEEN.Tween(this.plate.position) // co
                .to({ y: 5 }, 100) // do jakiej pozycji, w jakim czasie
                .repeat(0) // liczba powtórzeń
                .easing(TWEEN.Easing.Cubic.Out) // typ easingu (zmiana w czasie)
                .onUpdate(() => {})
                .onComplete(() => {
                    console.log(this.camera.rotation);
                    new TWEEN.Tween(this.plate.position) // co
                        .to({ y: -5 }, 300) // do jakiej pozycji, w jakim czasie
                        .repeat(0) // liczba powtórzeń
                        .easing(TWEEN.Easing.Cubic.Out) // typ easingu (zmiana w czasie)
                        .onUpdate(() => {})
                        .onComplete(() => {
                            this.didTouch = false;
                        }) // funkcja po zakończeniu animacji
                        .start();
                }) // funkcja po zakończeniu animacji
                .start();
        }
    }
    onTouch() {
        this.socket.emit("spikes", this.id);
        this.player.position.set(this.pos.x, 10, this.pos.z);
        this.camera.position.set(this.pos.x, 10, this.pos.z);
        this.camera.rotation.x = -2.1816264269815395;
        this.camera.rotation.y = 1.5512640053307307;
        this.camera.rotation.z = 2.1817160592168383;
    }
}
export default Spikes;
