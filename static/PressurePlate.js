class PressurePlate extends THREE.Mesh {
    constructor(x, z) {
        super();
        this.position.set(x, 0, z);
        this.geometry = new THREE.BoxGeometry(7, 20, 7);
        this.material = new THREE.MeshBasicMaterial({
            side: THREE.DoubleSide,
            wireframe: false,
            transparent: true,
            opacity: 0.5,
            color: "#ff0000",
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
