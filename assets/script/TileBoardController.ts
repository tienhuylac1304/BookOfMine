import {
  _decorator,
  Button,
  Color,
  Component,
  instantiate,
  Label,
  Layout,
  Prefab,
  Sprite,
  UITransform,
} from "cc";
import { TilePrefab } from "./TilePrefab";
import { EventManager } from "./EventManager";
const { ccclass, property } = _decorator;

@ccclass("TileBoardController")
export class TileBoardController extends Component {
  @property(Label)
  txtTileNum: Label = null;
  @property(Label)
  txtMineNum: Label = null;
  tiles: TilePrefab[] = [];
  @property(Prefab)
  tilePrefab: Prefab = null;
  @property(Button)
  btn_mine: Button = null;
  @property(Button)
  btn_safe: Button = null;
  nextTileIsMine: boolean = false;
  currentBetRate: number = 1;
  onLoad() {
    this.btn_safe.getComponent(Sprite).color = new Color(255, 215, 0, 255);
    this.btn_mine.getComponent(Sprite).color = new Color(255, 255, 255, 255);
    EventManager.instance.on("tile-click", this.onTileClicked,this);
    EventManager.instance.on("respawn-tile", this.respawnTiles,this);
    EventManager.instance.on(
      "current-rate-changed",
      this.getCurrentBetRate,this
    );
    this.onGenerateTile();
    //EventManager.instance.on("block-all-tile",this.blockAllTile,this);
  }
  onDestroy() {
  EventManager.instance.off("tile-click", this.onTileClicked,this);
  EventManager.instance.off("respawn-tile", this.respawnTiles,this);
  EventManager.instance.off(
    "current-rate-changed",
    this.getCurrentBetRate,this
  );
}

  getTileCols(): number {
    if (this.txtTileNum.string != "" && this.txtTileNum.string != null) {
      switch (this.txtTileNum.string) {
        case "3x3":
          return 3;
        case "7x7":
          return 7;
        case "9x9":
          return 9;
        default:
          return 5;
      }
    } else return 5;
  }
  getMineNum(): number {
    if (this.txtMineNum != null && this.txtMineNum.string != "") {
      return parseInt(this.txtMineNum.string);
    } else return 3;
  }

  onGenerateTile() {
    //set up layout
    this.setupLayout();

    let numeTile = Math.pow(this.getTileCols(), 2);
    for (let i = 0; i < numeTile; i++) {
      let tile = instantiate(this.tilePrefab);
      // set parent
      tile.setParent(this.node);

      this.tiles.push(tile.getComponent(TilePrefab));
    }
    EventManager.instance.emit("tiles-gen", this.tiles);
    this.node.getComponent(Layout)?.updateLayout();
    this.updateTileSize();
  //    this.scheduleOnce(() => {
  //   this.playDropEffect();
  // }, 0);
  }
  onTileClicked(tile: TilePrefab) {
    if (this.nextTileIsMine) {
      tile.value = 0;
      tile.openTile();
      EventManager.instance.emit("bet_rate_refreshed");
      //response game over for gameplay
      EventManager.instance.emit("game-over", this.getMineNum(), this.tiles);
      return;
    } else {

    const value = this.getValueSafeTile(this.currentBetRate);

    tile.value = value;
    tile.openTile();
    console.log("tile cash: "+tile.cash);

    EventManager.instance.emit("cash-change", tile);
    EventManager.instance.emit("bet_rate_changed", 1);
    EventManager.instance.emit("check-win", tile, this.getMineNum(), this.tiles);
}
  }
  respawnTiles() {
  this.node.removeAllChildren(); 

  this.tiles = [];

  this.onGenerateTile();
  EventManager.instance.emit("refesh-tile");
}

  setupLayout() {
    let layout = this.node.getComponent(Layout);
    if (layout) {
      layout.constraint = Layout.Constraint.FIXED_COL;

      layout.constraintNum = this.getTileCols();
    }
  }
  //resize tile size
  updateTileSize() {
    const boardTrans = this.node.getComponent(UITransform);
    const layout = this.node.getComponent(Layout);

    const cols = this.getTileCols();
    const rows = cols;

    const spacingX = layout.spacingX;
    const spacingY = layout.spacingY;

    const paddingLeft = layout.paddingLeft;
    const paddingRight = layout.paddingRight;
    const paddingTop = layout.paddingTop;
    const paddingBottom = layout.paddingBottom;

    const totalSpacingX = spacingX * (cols - 1);
    const totalSpacingY = spacingY * (rows - 1);

    const sizeW =
      (boardTrans.width - totalSpacingX - paddingLeft - paddingRight) / cols;

    const sizeH =
      (boardTrans.height - totalSpacingY - paddingTop - paddingBottom) / rows;

    const size = Math.min(sizeW, sizeH);

    this.node.children.forEach((child) => {
      const trans = child.getComponent(UITransform);
      if (trans) {
        trans.setContentSize(size, size);
      }
    });
  }
  onSafeTileButtonClick() {
    this.nextTileIsMine = false;
    this.btn_safe.getComponent(Sprite).color = new Color(255, 215, 0, 255);
    this.btn_mine.getComponent(Sprite).color = new Color(255, 255, 255, 255);
    console.log(this.nextTileIsMine);
  }
  onMineButtonClick() {
    this.nextTileIsMine = true;
    this.btn_mine.getComponent(Sprite).color = new Color(255, 215, 0, 255);
    this.btn_safe.getComponent(Sprite).color = new Color(255, 255, 255, 255);
  }
  getCurrentBetRate(currentBetRate: number) {
    this.currentBetRate = currentBetRate;
  }
  getValueSafeTile(currentBetRate: number): number {
    if(currentBetRate>=2&&currentBetRate<3) return 2
    if(currentBetRate>=3)return 3
    return 1
  }
  updateBoardSize() {
  const parentTrans = this.node.parent!.getComponent(UITransform);
  const boardTrans = this.node.getComponent(UITransform);

  const size = parentTrans.contentSize;

  // lấy cạnh nhỏ hơn để giữ vuông
  const min = Math.min(size.width, size.height);

  boardTrans.setContentSize(min, min);
}
// playDropEffect() {
//     this.tiles.forEach((tile, index) => {
//         tile.playDrop(index);
//     });
// }
}
