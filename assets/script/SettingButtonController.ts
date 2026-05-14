import { _decorator, Button, Component, Node } from 'cc';
import { EventManager } from './EventManager';
const { ccclass, property } = _decorator;

@ccclass('SettingButtonController')
export class SettingButtonController extends Component {

    onLoad(){
        EventManager.instance.on("game-state-change", this.buttonStateChange, this);
    }
    buttonStateChange(isPlaying: boolean){
        this.node.getComponent(Button).interactable=!isPlaying;
    }
}

