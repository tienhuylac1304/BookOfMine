import { _decorator, Component, Label, Node } from 'cc';
import { EventManager } from './EventManager';
const { ccclass, property } = _decorator;

@ccclass('BalanceController')
export class BalanceController extends Component {
    @property(Label)
    txt_balance:Label=null;
    onLoad(){

        EventManager.instance.on("bet", this.onBet,this);
        EventManager.instance.on("cash-out", this.onCashOut,this);

        this.getBalance();
    }

    onBet(betAmount: number){
        let balance=parseFloat(this.txt_balance.string);
        balance-=betAmount;
        this.txt_balance.string=balance.toString();
        localStorage.setItem("balance", balance.toString())
        EventManager.instance.emit("balance-change", balance);

    }
    onCashOut(cash:number){
        let balance=parseFloat(this.txt_balance.string);
        balance+=cash;
        this.txt_balance.string=balance.toString();
        localStorage.setItem("balance", balance.toString());
        EventManager.instance.emit("balance-change",balance);
        // if(balance==0){
        //     EventManager.instance.emit("not-enough-balance")
        // }
    }
    onBalanceChange(){
        EventManager.instance.emit("balance-change", parseFloat(this.txt_balance.string))
    }
    getBalance(){
        if(localStorage.getItem("balance")){
            this.txt_balance.string=localStorage.getItem("balance");
        }
        else{
            localStorage.setItem("balance", "1000")
            this.txt_balance.string=localStorage.getItem("balance");
        }
    }
}

