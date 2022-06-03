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
        this.rotation.y = 1.5 * Math.PI;
        this.uid = id;
    }
}

export default Doors;
