import { _decorator, Component, Node, Sprite, SpriteFrame } from 'cc';
import { EventManager } from './EventManager';
const { ccclass, property } = _decorator;

@ccclass('SoundButtonController')
export class SoundButtonController extends Component {
    isMute: boolean = false;

    @property(SpriteFrame)
    mute_frame: SpriteFrame = null;

    @property(SpriteFrame)
    sound_frame: SpriteFrame = null;

    onLoad() {
        // Đọc trạng thái riêng lẻ từ localStorage theo key mới
        const isSoundMute = localStorage.getItem("mute_sound") === "true";
        const isMusicMute = localStorage.getItem("mute_music") === "true";
        
        // Nếu 1 trong 2 (hoặc cả 2) đang bị tắt, nút tổng sẽ hiện trạng thái Mute
        this.isMute = isSoundMute && isMusicMute;

        this.updateUI();

        // Lắng nghe các sự kiện thay đổi trạng thái từ SoundManager
        EventManager.instance.on("mute-all-state-change", this.onMuteAllStateChange, this);
        EventManager.instance.on("mute-sound-state-change", this.onIndividualMuteChange, this);
        EventManager.instance.on("mute-music-state-change", this.onIndividualMuteChange, this);
    }

    onclick() {
        // Đảo ngược trạng thái hiện tại
        this.isMute = !this.isMute;
        
        // Phát âm thanh click
        EventManager.instance.emit("click-sound-play");
        
        // Emit sự kiện tắt/bật cho CẢ 2 cùng lúc
        EventManager.instance.emit("mute-all", this.isMute);
    }

    onMuteAllStateChange(isMute: boolean) {
        this.isMute = isMute;
        this.updateUI();
    }

    onIndividualMuteChange() {
        // Nếu có sự kiện thay đổi lẻ từ chỗ khác (ví dụ thanh slider âm thanh), cập nhật lại UI nút tổng
        const isSoundMute = localStorage.getItem("mute_sound") === "true";
        const isMusicMute = localStorage.getItem("mute_music") === "true";
        
        this.isMute = isSoundMute && isMusicMute;
        this.updateUI();
    }

    updateUI() {
        const sprite = this.node.getComponent(Sprite);
        if (sprite) {
            sprite.spriteFrame = this.isMute ? this.mute_frame : this.sound_frame;
        }
    }
}