import { _decorator, Component, Label, Node } from 'cc';
import { EventManager } from './EventManager';
const { ccclass, property } = _decorator;

@ccclass('TileSetting')
export class TileSetting extends Component {

    @property(Label)
    txtTileSize:Label=null;

    tileSize=[3,5,7,9];
    currentIndex = 1;
    tileSizeText="5x5";

    onTileSizeChange(){
        this.tileSizeText=this.tileSize[this.currentIndex]
                        +"x"+this.tileSize[this.currentIndex]
        this.txtTileSize.getComponent(Label).string=this.tileSizeText;
        EventManager.instance.emit("tile_seize_change",this.tileSizeText);
        EventManager.instance.emit("max_mine_size_change", this.tileSize[this.currentIndex]);
    }
    onIncrementTileSize(){
        if(this.currentIndex < this.tileSize.length - 1){
            this.currentIndex++;
        }
        this.onTileSizeChange();
        EventManager.instance.emit("click-sound-play");
    }

    onDecrementTileSize(){
        if(this.currentIndex > 0){
            this.currentIndex--;
            
        }
        this.onTileSizeChange();
        EventManager.instance.emit("click-sound-play");
    }


}

