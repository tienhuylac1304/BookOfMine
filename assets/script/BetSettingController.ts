import { _decorator, AudioClip, AudioSource, Button, Component, Label, Node, Tween, tween, Vec3 } from 'cc';
import { EventManager } from './EventManager';
const { ccclass, property } = _decorator;

@ccclass('BetSettingController')
export class BetSettingController extends Component {
    @property(Node)
    btn_increase_amount:Node=null;
    @property(Node)
    btn_decrease_amount:Node=null;
    @property(Label)
    txt_bet_amount:Label=null;
    @property(AudioClip)
    click_sound: AudioClip=null;
    balance:number=10;

    onLoad(){
        EventManager.instance.on("balance-change", this.getBalance,this);
        EventManager.instance.on("game-state-change", this.gameStateChange,this)

            // hover vào
    // this.btn_decrease_amount.on(Node.EventType.MOUSE_ENTER, this.onMouseEnter, this);

    // // rời chuột
    // this.btn_decrease_amount.on(Node.EventType.MOUSE_LEAVE, this.onMouseLeave, this);

    //     // hover vào
    // this.btn_increase_amount.on(Node.EventType.MOUSE_ENTER, this.onMouseEnter, this);

    // // rời chuột
    // this.btn_increase_amount.on(Node.EventType.MOUSE_LEAVE, this.onMouseLeave, this);
    }

    onIncreaseButtonClick(){
        this.node.addComponent(AudioSource).playOneShot(this.click_sound);
        let bet_amount=parseInt(this.txt_bet_amount.string)
        if(bet_amount<this.balance)
        {
            bet_amount++;
            this.txt_bet_amount.string=bet_amount.toString();
        }
        EventManager.instance.emit("bet-amount-change", bet_amount)
    }
    onDecrease(){
        this.node.addComponent(AudioSource).playOneShot(this.click_sound);
        let bet_amount=parseInt(this.txt_bet_amount.string)
        if(bet_amount>2)
        {
            bet_amount--;
            this.txt_bet_amount.string=bet_amount.toString();
        }
        EventManager.instance.emit("bet-amount-change", bet_amount)
    }
    getBalance(balance:number){
        this.balance=balance;
        let bet_amount=parseFloat(this.txt_bet_amount.string);
        if(balance<bet_amount){
            bet_amount=balance;
            this.txt_bet_amount.string=balance.toString();
            EventManager.instance.emit("bet-amount-change", bet_amount)
        }
    }
    gameStateChange(isPlaying:boolean){
        if(isPlaying){
            this.btn_decrease_amount.getComponent(Button).interactable=false;
            this.btn_increase_amount.getComponent(Button).interactable=false;
        }
        else
        {
            this.btn_decrease_amount.getComponent(Button).interactable=true;
            this.btn_increase_amount.getComponent(Button).interactable=true;
        }
    }
//      onMouseEnter() {

//   Tween.stopAllByTarget(this.node);

//   tween(this.node)
//     .to(0.15, { scale: new Vec3(1.1, 1.1, 1) }, { easing: 'quadOut' })
//     .start();
// }

// onMouseLeave() {

//   Tween.stopAllByTarget(this.node);

//   tween(this.node)
//     .to(0.15, { scale: new Vec3(1, 1, 1) }, { easing: 'quadOut' })
//     .start();
// }
    
}

