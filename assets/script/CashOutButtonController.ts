import {
  _decorator,
  Button,
  Component,
  EventTouch,
  Label,
  Node,
  Sprite,
  SpriteFrame,
  Tween,
  tween,
  Vec3,
} from "cc";
import { EventManager } from "./EventManager";
import { TilePrefab } from "./TilePrefab";
const { ccclass, property } = _decorator;

@ccclass("CashOutButtonController")
export class CashOutButtonController extends Component {
  @property(Label)
  txt_state: Label = null;
  isBetting: boolean = false;
  @property(SpriteFrame)
  cash_out_frame: SpriteFrame = null;
  @property(SpriteFrame)
  start_game_frame: SpriteFrame = null;
  @property(Label)
  txt_cash: Label = null;
  @property(Node)
  cash_label_container: Node = null;
  cash: number = 0;
  bet_amount: number = 2;
  onLoad() {
    this.cash_label_container.active = false;
    this.buttonStateChange(this.isBetting);
    EventManager.instance.on("game-state-change", this.onStateChange, this);
    EventManager.instance.on("cash-change", this.onCashChange, this);
    EventManager.instance.on("refesh-cash", this.refeshCash, this);
    EventManager.instance.on(
      "game-state-notification",
      this.onGameStateNoti,
      this,
    );
    EventManager.instance.on("bet-amount-change", this.getBetAmount, this);
    EventManager.instance.on("auto-cash-out", this.cashOut, this);
  }
  onStateChange(isPlaying: boolean) {
    this.isBetting = isPlaying;
    this.buttonStateChange(isPlaying);
    this.onTextChange();
    this.cashOutChangeFrame();
  }
  onTextChange() {
    if (this.isBetting) {
      this.txt_state.string = "Cash Out";
    } else {
      this.txt_state.string = "Start game";
    }
  }
  cashOutChangeFrame() {
    if (this.isBetting) {
      this.node.getComponent(Sprite).spriteFrame = this.cash_out_frame;
    } else {
      this.node.getComponent(Sprite).spriteFrame = this.start_game_frame;
    }
  }
  onCashChange(tile: TilePrefab) {
    this.cashOfTileClick(tile);
    if (this.cash == 0) {
      this.cash_label_container.active = false;
    } else {
      this.txt_cash.string = this.cash.toString();
      this.cash_label_container.active = true;
    }
  }
  cashOfTileClick(tile: TilePrefab) {
    console.log(tile.isMine());
    if (!tile.isMine()) {
      this.cash += tile.cash;
    } else this.cash = 0;
  }
  refeshCash() {
    this.cash = 0;
    this.cash_label_container.active = false;
  }
  onGameStateNoti(msg: string) {
    // this.cashOut();
    this.txt_state.string = msg;
  }
  cashOut() {
    EventManager.instance.emit("cash-out", this.cash);
  }
  onClick() {
    this.cashOut();
    EventManager.instance.emit("cash-out-sound-play");
    EventManager.instance.emit("restart-game");
  }
  getBetAmount(bet_amonut: number) {
    this.bet_amount = bet_amonut;
  }
  buttonStateChange(isPlaying: boolean) {
    this.node.getComponent(Button).interactable = isPlaying;
  }
}
