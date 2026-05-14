import { _decorator, BlockInputEvents, Button, Component, Node} from 'cc';
import { EventManager } from './EventManager';
const { ccclass, property } = _decorator;

@ccclass('SettingContainer')
export class SettingContainer extends Component {
    @property(Button)
    btnClose: Node = null;

    onLoad(){
        EventManager.instance.on("increase-mine", this.onCloseButtonClick,this);
    }
    onCloseButtonClick(){
        EventManager.instance.emit("click-sound-play");
        this.node.active = false;
        EventManager.instance.emit("restart-game");
    }
}

