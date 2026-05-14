import { _decorator, Component, Label, Node } from 'cc';
import { EventManager } from './EventManager';
const { ccclass, property } = _decorator;

@ccclass('TileTexttController')
export class TileTexttController extends Component {
    onLoad(){
        EventManager.instance.on("tile_seize_change", this.tileTextChange,this);
    }
    tileTextChange(text: string){
        this.node.getComponent(Label).string=text;
    }
}

