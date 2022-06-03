class Doors extends THREE.Mesh {
    constructor(x, y, z, id) {
        super();
        this.position.set(x, y, z);
        this.geometry = new THREE.BoxGeometry(20, 30, 5);
        this.material = new THREE.MeshBasicMaterial({
            side: THREE.DoubleSide,
            wireframe: false,
            transparent: true,
            visible: true,
            map: new THREE.TextureLoader().load("./textures/doors.jpg"),
        });
        this.rotation.y = 0.5 * Math.PI;
        this.uid = id;
        this.move = 30;
    }
    open() {
        new TWEEN.Tween(this.position) // co
            .to({ y: this.position.y + this.move }, 100) // do jakiej pozycji, w jakim czasie
            .repeat(0) // liczba powtórzeń
            .easing(TWEEN.Easing.Cubic.Out) // typ easingu (zmiana w czasie)
            .onUpdate(() => {})
            .onComplete(() => {}) // funkcja po zakończeniu animacji
            .start();
    }
    close() {
        new TWEEN.Tween(this.position) // co
            .to({ y: this.position.y - this.move }, 300) // do jakiej pozycji, w jakim czasie
            .repeat(0) // liczba powtórzeń
            .easing(TWEEN.Easing.Cubic.Out) // typ easingu (zmiana w czasie)
            .onUpdate(() => {})
            .onComplete(() => {}) // funkcja po zakończeniu animacji
            .start();
    }
}

export default Doors;
