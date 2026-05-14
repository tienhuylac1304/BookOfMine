import { _decorator, Component, EditBox, Label, Node, tween, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('NickNamePlaceHolderController')
export class NickNamePlaceHolderController extends Component {
    @property(EditBox)
    editBox: EditBox = null;

    @property(Label)
    placeholder: Label = null;

    private startPos: Vec3 = new Vec3();
    private floatPos: Vec3 = new Vec3();

    start() {
        // vị trí ban đầu
        this.startPos = this.placeholder.node.position.clone();

        // vị trí float lên (cao hơn chút)
        this.floatPos = new Vec3(this.startPos.x, this.startPos.y + 5, this.startPos.z);

        // focus

        this.editBox.node.on(EditBox.EventType.EDITING_DID_BEGAN, this.onFocus, this);

        // blur
        this.editBox.node.on(EditBox.EventType.EDITING_DID_ENDED, this.onBlur, this);
    }

    onFocus() {
        console.log("Edit focus")
        tween(this.placeholder.node)
            .to(0.15, { position: this.floatPos, scale: new Vec3(0.8, 0.8, 1) })
            .start();
    }
     onBlur() {
        console.log("Edit Blur")
        if (this.editBox.string.length > 0) return;

        tween(this.placeholder.node)
            .to(0.15, { position: this.startPos, scale: new Vec3(1, 1, 1) })
            .start();
    }
}

