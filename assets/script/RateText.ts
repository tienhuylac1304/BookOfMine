import {
  _decorator,
  Color,
  Component,
  instantiate,
  Label,
  math,
  Node,
  Prefab,
  Widget,
} from "cc";
import { EventManager } from "./EventManager";
const { ccclass, property } = _decorator;

@ccclass("RateText")
export class RateText extends Component {
  isSelected: boolean = false;
  value: number;
  index: number;
  baseNode: Node = null;

  @property(Prefab)
  parentPrefab: Prefab = null;

  onLoad() {
    
    EventManager.instance.on(
      "current-rate-changed",
      this.onChangeSelectedRateFrame,this,
    );
  }

  isSelectedRate(currentRate: number): boolean {
    if (this.value === currentRate) {

      return true;
    } else {
      return false;
    }
  }
  onChangeSelectedRateFrame(currentRate: number) {
    if (this.isSelectedRate(currentRate)&&this.index!=0) {
      this.node.getComponent(Label).color=Color.YELLOW;
      EventManager.instance.emit("this-rate-is-choose",this.index, this.node.position);
    }
    else{
      this.node.getComponent(Label).color=Color.WHITE;
    }
  }
}
