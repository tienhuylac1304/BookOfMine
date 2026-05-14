import {
  _decorator,
  Component,
  instantiate,
  Label,
  Node,
  Prefab,
  Sprite,
} from "cc";
import { RateText } from "./RateText";
import { TilePrefab } from "./TilePrefab";
import { EventManager } from "./EventManager";
const { ccclass, property } = _decorator;

@ccclass("BetRate")
export class BetRate extends Component {
  @property(Prefab)
  labelPrefab: Prefab = null;
  rate: number[] = [1, 1.5, 2, 2.5, 3, 3.5];
  board: Node = null;
  currentIndex: number = 0;
  start() {
    this.board = this.node;
    this.generateRateList(this.rate.length);
  }
  onLoad() {
    EventManager.instance.on("bet_rate_changed", this.onRateChange,this);
    EventManager.instance.on(
      "bet_rate_refreshed",
      this.onRefeshRate,this
    );
    EventManager.instance.on("refesh-tile",this.onRefeshRate,this);
  }
  generateRateList(cols: number) {
    for (let i = 0; i < cols; i++) {
      let item = instantiate(this.labelPrefab);
      item.setParent(this.board);

      // set text
      let label = item.getComponent(Label);
      label.string = "x" + this.rate[i];
      //set data
      item.getComponent(RateText).value = this.rate[i];
      item.getComponent(RateText).index = i;
    }
  }
  update(deltaTime: number) {}
  onRateChange() {
    if (this.currentIndex < this.rate.length-1) {
      this.currentIndex++;
      EventManager.instance.emit("current-rate-changed", this.rate[this.currentIndex]);
    }
  }
  onRefeshRate() {
    this.currentIndex = 0;

    EventManager.instance.emit("current-rate-changed", this.rate[this.currentIndex]);
  }
}
