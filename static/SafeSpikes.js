import Spikes from "./Spikes.js";
class SafeSpikes extends Spikes {
    constructor(x, z, material) {
        super(x, z, material);
        this.material.color.setHex(0x00ff00);
        this.name = "safeSpikes";
    }
    onTouch() {
        console.log("jest bezpiecznie");
    }
}
export default SafeSpikes;
