import { _decorator, Component, Label, math, Node } from "cc";
import { EventManager } from "./EventManager";
const { ccclass, property } = _decorator;

@ccclass("MineSetting")
export class MineSetting extends Component {
  @property(Label)
  txtMineSize: Label = null;

  mineSize = 3;
  maxMineSize = 24;
  onLoad() {
    EventManager.instance.on(
      "max_mine_size_change",
      this.onMaxMineSizeChange,this,
    );
  }

  onMineSizeChange() {
    this.txtMineSize.getComponent(Label).string = this.mineSize.toString();
    EventManager.instance.emit("mine_seize_change", this.mineSize);
  }
  onMaxMineSizeChange(tileSize: number) {
    this.maxMineSize = Math.pow(tileSize, 2) - 1;
    switch (tileSize) {
      case 3:
        this.mineSize=2;
        this.onMineSizeChange();
        break;
      case 5:
        this.mineSize=3
        this.onMineSizeChange();
        break;
      case 7:
        this.mineSize=5
        this.onMineSizeChange();
        break;
      case 9:
        this.mineSize=10
        this.onMineSizeChange();
        break;
      default:
        this.mineSize=3
        this.onMineSizeChange();
        break;
    }
  }
  onIncrementMineSize() {
    if (this.mineSize < this.maxMineSize) {
      this.mineSize++;
    }
    this.onMineSizeChange();
    EventManager.instance.emit("click-sound-play");
  }

  onDecrementMineSize() {
    if (this.mineSize > 1) {
      this.mineSize--;
    }
    this.onMineSizeChange();
    console.log(this.mineSize);
    EventManager.instance.emit("click-sound-play");
  }
}
