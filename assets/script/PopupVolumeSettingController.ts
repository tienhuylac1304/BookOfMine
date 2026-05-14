import { _decorator, Button, Component, EditBox, Node } from 'cc';
import { EventManager } from './EventManager';
const { ccclass, property } = _decorator;

@ccclass('PopupVolumeSettingCOntroller')
export class PopupVolumeSettingCOntroller extends Component {
    @property(EditBox) edt_nick_name:EditBox=null;
    protected onLoad(): void {
        this.node.active=false;
        if(localStorage.getItem("nick_name")){
            this.edt_nick_name.string=localStorage.getItem("nick_name")
        }
    }
    onCloseButtonClick(){
        EventManager.instance.emit("click-sound-play");
        this.node.active=false;
        if(this.edt_nick_name.string){
            localStorage.setItem("nick_name", this.edt_nick_name.string);
        }
    }
}

