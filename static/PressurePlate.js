class PressurePlate extends THREE.Mesh {
    constructor(x, z) {
        super();
        this.position.set(x, 0, z);
        this.geometry = new THREE.BoxGeometry(5, 20, 5);
        this.material = new THREE.MeshBasicMaterial({
            side: THREE.DoubleSide,
            wireframe: false,
            transparent: true,
            opacity: 1,
            color: "#000000",
            visible: false,
        });
        const geometry = new THREE.BoxGeometry(7, 1, 7);
        const material = new THREE.MeshBasicMaterial({ color: 0x000000 });
        const cube = new THREE.Mesh(geometry, material);
        cube.position.set(x, 0, z);
        this.plate = cube;
    }
    onTouch() {
        console.log("pomacano");
    }
}
export default PressurePlate;
