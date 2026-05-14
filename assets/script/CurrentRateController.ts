import { _decorator, Component, Node, Vec3 } from 'cc';
import { EventManager } from './EventManager';
const { ccclass, property } = _decorator;

@ccclass('CurrentRateController')
export class CurrentRateController extends Component {
onLoad(){
    this.node.active=false;
    EventManager.instance.on("this-rate-is-choose", this.setPosition,this);
}
setPosition(index: number, position: Vec3){
    if(index>0){
        this.node.active=true;
        this.node.position=position
    }
    else{
        this.node.active=false;
        this.node.position=position;
    }
}
}

