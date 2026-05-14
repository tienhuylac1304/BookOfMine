import {
  _decorator,
  AudioClip,
  AudioSource,
  Button,
  Component,
  Input,
  instantiate,
  Label,
  Layout,
  Node,
  Prefab,
} from "cc";
import { TilePrefab } from "./TilePrefab";
import { EventManager } from "./EventManager";
const { ccclass, property } = _decorator;

@ccclass("GamePlay")
export class GamePlay extends Component {
  @property(Prefab)
  cellPrefab: Prefab = null;
  @property(Label)
  txt_cell_count: Label = null;
  @property(Label)
  txt_mine_count: Label = null;
  @property(Node) settingBoard: Node = null;
  @property(Button) btn_setting:Button=null;
  @property(Node) pop_up_volume_setting:Node=null;
  isPlaying: boolean = false;
  bet_amount: number = 2;

  openedTiles: TilePrefab[] = [];
  minePositions: number[] = [];


  start() {}
  onLoad() {
    //EventManager.instance.on("open-tile", this.onTileClicked(this));
    EventManager.instance.on("check-win", this.checkWin,this);
    EventManager.instance.on("game-over", this.endGame,this);
    EventManager.instance.on("refesh-tile", this.refesh,this);
    EventManager.instance.on("restart-game", this.restartGame,this);
    EventManager.instance.on("bet-amount-change", this.getBetAmount,this);
    //EventManager.instance.on("not-enough-balance",this.blockAllTile,this);
  }

  checkWin(tile: TilePrefab, mineNum: number, tiles: TilePrefab[]) {
    if (this.openedTiles.length == 0) {
      this.isPlaying = true;
      
      EventManager.instance.emit("game-state-change", this.isPlaying);
      EventManager.instance.emit("bet", this.bet_amount);
    }
    this.openedTiles.push(tile);
    if (this.openedTiles.length == tiles.length - mineNum) {
      this.isPlaying = false;
      EventManager.instance.emit("game-state-notification", "You win!!");
      EventManager.instance.emit("win-sound-play");
      
      this.disableAllTile(tiles);
      this.scheduleOnce(() => {
        EventManager.instance.emit("cash-out-sound-play");
        EventManager.instance.emit("auto-cash-out");
        this.restartGame();
      }, 3);
    }
  }
  endGame(mineNum: number, tiles: TilePrefab[]) {
    EventManager.instance.emit("disable-cash-out");
    let tileClosePos = [];

    if (this.isPlaying == false)
      EventManager.instance.emit("bet", this.bet_amount);
    for (let i = 0; i < tiles.length; i++) {
      if (!tiles[i].getComponent(TilePrefab).isOpen) {
        tileClosePos.push(i);
      }
    }
    let minePos = this.randomMinePos(tileClosePos, mineNum - 1);
    console.log(minePos);

    for (let i = 0; i < minePos.length; i++) {
      tiles[minePos[i]].value = 0;
      tiles[minePos[i]].openTile();
    }
    this.isPlaying = false;
    this.disableAllTile(tiles);
    EventManager.instance.emit("game-state-notification", "You lose!!");
    this.scheduleOnce(() => {
      this.restartGame();
    }, 3);
  }
  restartGame() {
    this.refesh();
    EventManager.instance.emit("respawn-tile");
    EventManager.instance.emit("enable-cash-out");
    EventManager.instance.emit("bet-amount-change", this.bet_amount);
    EventManager.instance.emit("game-state-change", this.isPlaying);
    EventManager.instance.emit("refesh-cash");
  }

  onSettingButtonClick() {
    this.settingBoard.active = true;
    EventManager.instance.emit("click-sound-play");
  }
  randomMinePos(arr: number[], count: number): number[] {
    const copy = [...arr];

    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }

    return copy.slice(0, count);
  }
  disableAllTile(tiles: TilePrefab[]) {
    tiles.forEach((tile) => {
      tile.isOpen = true;
      tile.getComponent(Button).interactable=false;
    });
  }
  refesh() {
    this.openedTiles = [];
    this.minePositions = [];
    this.isPlaying = false;
  }
  getBetAmount(bet_amount: number) {
    this.bet_amount = bet_amount;
  }
  onVolummeSettingButtonClick(){
    EventManager.instance.emit("click-sound-play");
    this.pop_up_volume_setting.active=true;
  }
}
