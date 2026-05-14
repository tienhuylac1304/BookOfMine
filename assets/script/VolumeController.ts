import { _decorator, Component, Slider } from "cc";
import { EventManager } from "./EventManager";
const { ccclass, property } = _decorator;

@ccclass("VolumeController")
export class VolumeController extends Component {
  @property(Slider)
  sld_music: Slider = null;
  @property(Slider)
  sld_sound: Slider = null;

  isInit: boolean = false;

  onLoad() {
    // Lắng nghe sự kiện kéo thanh trượt
    this.sld_music.node.on("slide", this.onMusicSliderChange, this);
    this.sld_sound.node.on("slide", this.onSoundSliderChange, this);

    // Lắng nghe thay đổi từ nút Mute tổng để cập nhật giao diện Slider
    EventManager.instance.on("mute-sound-state-change", this.syncVisuals, this);
    EventManager.instance.on("mute-music-state-change", this.syncVisuals, this);
  }

  protected onEnable(): void {
    this.scheduleOnce(() => {
      this.syncVisuals();
    }, 0);
  }

  onMusicSliderChange(slider: Slider) {
    if (this.isInit) return;
    const value = slider.progress;

    if (value <= 0) {
      // Nếu kéo về 0 -> Tắt tiếng nhạc
      EventManager.instance.emit("mute-music", true);
    } else {
      // Nếu đang tắt tiếng mà người chơi kéo lên -> Bật tiếng lại
      if (localStorage.getItem("mute_music") === "true") {
        EventManager.instance.emit("mute-music", false);
      }
      EventManager.instance.emit("set-music-volume", value);
    }
  }

  onSoundSliderChange(slider: Slider) {
    if (this.isInit) return;
    const value = slider.progress;

    if (value <= 0) {
      // Nếu kéo về 0 -> Tắt tiếng hiệu ứng
      EventManager.instance.emit("mute-sound", true);
    } else {
      // Nếu đang tắt tiếng mà người chơi kéo lên -> Bật tiếng lại
      if (localStorage.getItem("mute_sound") === "true") {
        EventManager.instance.emit("mute-sound", false);
      }
      EventManager.instance.emit("set-sound-volume", value);
    }
  }

  loadMusicVolume(): number {
    let v = localStorage.getItem("music_volume");
    return v ? parseFloat(v) : 1;
  }

  loadSoundVolume(): number {
    let v = localStorage.getItem("sound_volume");
    return v ? parseFloat(v) : 1;
  }

  // Hàm gộp chung logic khởi tạo & đồng bộ UI
  syncVisuals() {
    this.isInit = true; // Bật cờ để tránh phát event ngược lại khi set value bằng code

    const isMusicMute = localStorage.getItem("mute_music") === "true";
    const isSoundMute = localStorage.getItem("mute_sound") === "true";

    // Nếu đang mute thì slider nằm ở mức 0, ngược lại thì nằm ở mức volume đã lưu
    this.sld_music.progress = isMusicMute ? 0 : this.loadMusicVolume();
    this.sld_sound.progress = isSoundMute ? 0 : this.loadSoundVolume();

    this.isInit = false;
  }
}