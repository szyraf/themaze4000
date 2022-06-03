class Playground {
    constructor() {
        let texture = new THREE.TextureLoader().load("./textures/wall.png");
        texture.anisotropy = 32
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.RepeatWrapping;
        texture.repeat.set(250, 250);

        let geometry = new THREE.PlaneBufferGeometry(10000, 10000)
        let mateial = new THREE.MeshLambertMaterial({
            map: texture
        })

        this.floor = new THREE.Mesh(geometry, mateial);
        this.floor.position.set(0, 0, 0)
        this.floor.rotation.set(Math.PI / -2, 0, 0)
    }
}
export default Playground;
