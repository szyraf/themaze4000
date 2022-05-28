class Playground {
    constructor() {
        this.color = new THREE.Color();
        this.floorGeometry = new THREE.PlaneGeometry(2000, 2000, 100, 100);
        this.floorGeometry.rotateX(-Math.PI / 2);

        // vertex displacement

        this.position = this.floorGeometry.attributes.position;

        this.floorGeometry = this.floorGeometry.toNonIndexed(); // ensure each face has unique vertices

        this.position = this.floorGeometry.attributes.position;
        this.colorsFloor = [];

        for (let i = 0, l = this.position.count; i < l; i++) {
            this.color.setHSL(Math.random() * 0.3 + 0.5, 0.75, Math.random() * 0.25 + 0.75);
            this.colorsFloor.push(this.color.r, this.color.g, this.color.b);
        }

        this.floorGeometry.setAttribute("color", new THREE.Float32BufferAttribute(this.colorsFloor, 3));
        this.Object3d = new THREE.Group();
        this.floorMaterial = new THREE.MeshBasicMaterial({ vertexColors: true });

        this.floor = new THREE.Mesh(this.floorGeometry, this.floorMaterial);

        // objects

        this.boxGeometry = new THREE.BoxGeometry(20, 20, 20).toNonIndexed();

        this.position = this.boxGeometry.attributes.position;
        this.colorsBox = [];

        for (let i = 0, l = this.position.count; i < l; i++) {
            this.color.setHSL(Math.random() * 0.3 + 0.5, 0.75, Math.random() * 0.25 + 0.75);
            this.colorsBox.push(this.color.r, this.color.g, this.color.b);
        }

        this.boxGeometry.setAttribute("color", new THREE.Float32BufferAttribute(this.colorsBox, 3));

        this.boxMaterial = new THREE.MeshBasicMaterial({
            specular: 0xffffff,
            flatShading: true,
            vertexColors: true,
        });
        this.boxMaterial.color.setHSL(Math.random() * 0.2 + 0.5, 0.75, Math.random() * 0.25 + 0.75);

        this.box = new THREE.Mesh(this.boxGeometry, this.boxMaterial);
        this.box.position.x = 20;
        this.box.position.y = 10;
        this.box.position.z = 20;
        this.Object3d.add(this.box);
    }
}
export default Playground;
