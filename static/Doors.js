class Doors extends THREE.Mesh {
    constructor(x, y, z, id) {
        super();
        this.position.set(x, y, z);
        this.geometry = new THREE.BoxGeometry(20, 30, 5);
        this.material = new THREE.MeshBasicMaterial({
            side: THREE.DoubleSide,
            wireframe: false,
            visible: true,
            map: new THREE.TextureLoader().load("./textures/doors.jpg"),
        });
        this.rotation.y = 0.5 * Math.PI;
        this.uid = id;
        this.move = 30;
        this.isOpen = false;
    }
    open() {
        new TWEEN.Tween(this.position) // co
            .to({ y: this.position.y + this.move }, 200) // do jakiej pozycji, w jakim czasie
            .repeat(0) // liczba powtórzeń
            .easing(TWEEN.Easing.Cubic.Out) // typ easingu (zmiana w czasie)
            .onUpdate(() => {})
            .onComplete(() => {}) // funkcja po zakończeniu animacji
            .start();
        this.isOpen = true;
    }
    close() {
        new TWEEN.Tween(this.position) // co
            .to({ y: this.position.y - this.move }, 200) // do jakiej pozycji, w jakim czasie
            .repeat(0) // liczba powtórzeń
            .easing(TWEEN.Easing.Cubic.Out) // typ easingu (zmiana w czasie)
            .onUpdate(() => {})
            .onComplete(() => {}) // funkcja po zakończeniu animacji
            .start();
        this.isOpen = false;
    }
}

export default Doors;
