import Spikes from "./Spikes.js";
class SafeSpikes extends Spikes {
    constructor(x, z) {
        super(x, z);
        this.name = "safeSpikes";
    }
    onTouch() {
        console.log("jest bezpiecznie");
    }
}
export default SafeSpikes;
