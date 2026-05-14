import {
  _decorator,
  Animation,
  Button,
  Component,
  EventTouch,
  Input,
  Label,
  Node,
  Sprite,
  SpriteFrame,
  Tween,
  tween,
  Vec3,
} from "cc";
import { EventManager } from "./EventManager";
const { ccclass, property } = _decorator;

@ccclass("TilePrefab")
export class TilePrefab extends Component {
  pos: number;
  value: number;
  isOpen: boolean = false;
  @property(SpriteFrame)
  mineSprite: SpriteFrame = null;
  @property(SpriteFrame)
  blueSprite: SpriteFrame = null;
  @property(SpriteFrame)
  greenSprite: SpriteFrame = null;
  @property(SpriteFrame)
  purpleSprite: SpriteFrame = null;
  @property(Node)
  content: Node = null;
  sprite: Sprite = null;
  @property(Node)
  labelContainer: Node = null;
  @property(Label)
  txt_bet_amount: Label = null;
  @property(SpriteFrame)
  normalSpriteFrame: SpriteFrame = null;
  bet_amount: number = 3;
  current_rate: number = 1;
  cash: number = 0;
  onLoad() {
    this.bet_amount = parseInt(this.txt_bet_amount.string);
    this.sprite = this.getComponent(Sprite);
    this.sprite.spriteFrame = this.normalSpriteFrame;
    // this.normalSpriteFrame = this.sprite.spriteFrame;

    // hover vào
    this.node.on(Node.EventType.MOUSE_ENTER, this.onMouseEnter, this);

    // rời chuột
    this.node.on(Node.EventType.MOUSE_LEAVE, this.onMouseLeave, this);

    EventManager.instance.on("bet-amount-change", this.getBetAmount, this);
    EventManager.instance.on("current-rate-changed", this.getCurrentRate, this);
  }
  onDestroy() {
    EventManager.instance.off("bet-amount-change", this.getBetAmount);
    EventManager.instance.off("current-rate-changed", this.getCurrentRate);
  }
  start() {
    this.labelContainer.active = false;
  }
  //check is mine
  isMine(): boolean {
    return this.value == 0;
  }
  //init data for tile
  init(pos: number, value: number, isOpen: boolean) {
    this.pos = pos;
    this.value = value;
    this.isOpen = isOpen;
  }
  //init click event
  onEnable() {
    this.node.on(Input.EventType.TOUCH_END, this.onClick, this);
  }
  onDisable() {
    this.node.off(Input.EventType.TOUCH_END, this.onClick, this);
  }

  openTile() {
    if (this.isOpen) return;
    else {
      EventManager.instance.emit("open-tile-sound-play");

      this.isOpen = true;
      this.labelContainer.active = false;

      let anim = this.getComponent(Animation);
      anim.play("tile_animation");

      anim.once(Animation.EventType.FINISHED, () => {
        this.changeSpiteFrame(); // 🎯 đổi sau khi anim xong
      });
    }
  }
  changeSpiteFrame() {
    switch (this.value) {
      case 0:
        this.sprite.spriteFrame = this.mineSprite;
        EventManager.instance.emit("mine-sound-play");
        break;
      case 1:
        this.sprite.spriteFrame = this.blueSprite;
        EventManager.instance.emit("safe-sound-play");
        break;
      case 2:
        this.sprite.spriteFrame = this.greenSprite;
        EventManager.instance.emit("safe-sound-play");
        break;
      case 3:
        this.sprite.spriteFrame = this.purpleSprite;
        EventManager.instance.emit("safe-sound-play");
        break;
      default:
        break;
    }
  }
  //hover event
  onMouseEnter() {
    if (this.isOpen) return;

    this.updateLabel();
    this.labelContainer.active = true;

    Tween.stopAllByTarget(this.node);

    tween(this.node)
      .to(0.15, { scale: new Vec3(1.1, 1.1, 1) }, { easing: "quadOut" })
      .start();
  }

  onMouseLeave() {
    if (this.isOpen) return;

    this.labelContainer.active = false;

    Tween.stopAllByTarget(this.node);

    tween(this.node)
      .to(0.15, { scale: new Vec3(1, 1, 1) }, { easing: "quadOut" })
      .start();
  }
  onClick(event: EventTouch) {
    if (this.isOpen) return;

    try {
      this.node.getComponent(Button).interactable=false;
      EventManager.instance.emit("tile-click", this);
    } catch (e) {
      console.error("Tile click error:", e);
    }
  }
  getBetAmount(bet_amount: number) {
    this.bet_amount = bet_amount;
    if (this.labelContainer.active) {
      this.updateLabel();
    }
  }

  getCurrentRate(current_rate: number) {
    this.current_rate = current_rate;
  }
  updateLabel() {
    this.cash = this.current_rate * this.bet_amount;
    this.txt_bet_amount.string = this.cash.toString();
  }
  
}
