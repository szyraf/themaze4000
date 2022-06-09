class Mirror {
    constructor(x, z, angle, mode, set, len1, len2, len3, mirror, visible, id) {
        this.visible = visible;
        this.model = mirror;
        this.mirror = new THREE.Object3D();
        this.mirror.add(mirror);
        this.mirror.position.set(x, 0, z);
        this.mirror.rotation.y = angle;
        const geometry = new THREE.BoxGeometry(5, 30, 1);
        const material = new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.DoubleSide, visible: false });
        this.hitbox = new THREE.Mesh(geometry, material);
        this.mirror.add(this.hitbox);
        this.material = new THREE.MeshBasicMaterial({
            side: THREE.DoubleSide,
            wireframe: false,
            opacity: 0.3,
            color: 0xff0000,
            transparent: true,
            visible: false,
            depthWrite: false,
        });
        this.set = set;
        this.hitbox.name = "mirror";
        this.hitbox.uid = id;
        this.angles = [];
        if (mode == 0) {
            this.angles = [-Math.PI / 4, -Math.PI / 8, 0];
        } else if (mode == 1) {
            this.angles = [-Math.PI / 8, 0, Math.PI / 8];
        } else {
            this.angles = [0, Math.PI / 8, Math.PI / 4];
        }
        this.model.rotation.y = this.angles[this.set];
        this.lasers = [];
        this.createLaser(len1, -1);
        this.createLaser(len2, 0);
        this.createLaser(len3, 1);
        this.lasers[this.set].material.visible = this.visible;
    }
    createLaser(len, angle) {
        let helper = new THREE.Object3D();
        let laser = new THREE.Mesh(new THREE.BoxGeometry(1, 1, len), this.material.clone());
        laser.position.set(0, 8, len / 2);
        helper.add(laser);
        helper.rotation.y = (angle * Math.PI) / 4;
        this.mirror.add(helper);
        this.lasers.push(laser);
    }
    changeSet(set) {
        this.lasers[this.set].material.visible = false;
        this.lasers[set].material.visible = this.visible;
        this.model.rotation.y = this.angles[set];
        this.set = set;
    }
    makeVisible() {
        this.visible = true;
        this.lasers[this.set].material.visible = this.visible;
    }
    makeUnVisible() {
        this.visible = false;
        this.lasers[this.set].material.visible = this.visible;
    }
}
export default Mirror;
