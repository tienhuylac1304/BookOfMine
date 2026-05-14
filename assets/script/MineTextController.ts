import { _decorator, Component, Label, Node } from 'cc';
import { EventManager } from './EventManager';
const { ccclass, property } = _decorator;

@ccclass('MineTextController')
export class MineTextController extends Component {
        onLoad(){
            EventManager.instance.on("mine_seize_change", this.mineTextChange.bind(this));
        }
        mineTextChange(text: string){
            this.node.getComponent(Label).string=text;
        }
}

