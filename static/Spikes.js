import PressurePlate from "./PressurePlate.js";
class Spikes extends PressurePlate {
    constructor(x, z) {
        super(x, z);
        console.log(this.plate);
        let spikes = new THREE.Object3D();
        let texture = new THREE.TextureLoader().load("./textures/spikes.jpg");
        const geometry = new THREE.BoxGeometry(0.5, 15, 0.5);
        const material = new THREE.MeshBasicMaterial({
            side: THREE.DoubleSide,
            wireframe: false,
            transparent: true,
            opacity: 1,
            map: texture,
        });
        const spike1 = new THREE.Mesh(geometry, material);
        const spike2 = new THREE.Mesh(geometry, material);
        const spike3 = new THREE.Mesh(geometry, material);
        const spike4 = new THREE.Mesh(geometry, material);
        const spike5 = new THREE.Mesh(geometry, material);

        spike1.position.set(-2, 0, 2);
        spike2.position.set(2, 0, 2);
        spike3.position.set(0, 0, 0);
        spike4.position.set(2, 0, -2);
        spike5.position.set(-2, 0, -2);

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
    onTouch() {
        if (!this.didTouch) {
            this.didTouch = true;

            new TWEEN.Tween(this.plate.position) // co
                .to({ y: 5 }, 100) // do jakiej pozycji, w jakim czasie
                .repeat(0) // liczba powtórzeń
                .easing(TWEEN.Easing.Cubic.Out) // typ easingu (zmiana w czasie)
                .onUpdate(() => {})
                .onComplete(() => {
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
}
export default Spikes;
