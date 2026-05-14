import { _decorator, AudioClip, AudioSource, Component, Node } from "cc";
import { EventManager } from "./EventManager";
const { ccclass, property } = _decorator;

@ccclass("SoundManager")
export class SoundManager extends Component {
  @property(AudioClip)
  click_sound: AudioClip = null;
  @property(AudioClip)
  win_sound: AudioClip = null;
  @property(AudioClip)
  open_tile_sound: AudioClip = null;
  @property(AudioClip)
  mine_sound: AudioClip = null;
  @property(AudioClip)
  safe_sound: AudioClip = null;
  @property(AudioClip)
  cash_out_sound: AudioClip = null;
  @property(AudioClip)
  music_clip: AudioClip = null;

  audio_source: AudioSource = null;
  music_source: AudioSource = null;

  // Tách riêng 2 biến trạng thái Mute
  isSoundMute: boolean = false;
  isMusicMute: boolean = false;

  // Lưu trữ lại volume để phục hồi khi Unmute
  savedSoundVolume: number = 1;
  savedMusicVolume: number = 1;

  onLoad() {
    this.audio_source = this.node.addComponent(AudioSource);
    this.music_source = this.node.addComponent(AudioSource);

    // Load trạng thái Mute từ LocalStorage
    this.isSoundMute = localStorage.getItem("mute_sound") === "true";
    this.isMusicMute = localStorage.getItem("mute_music") === "true";

    // Load mức Volume từ LocalStorage (mặc định là 1 nếu chưa có)
    const storedSoundVol = localStorage.getItem("sound_volume");
    this.savedSoundVolume = storedSoundVol ? parseFloat(storedSoundVol) : 1;

    const storedMusicVol = localStorage.getItem("music_volume");
    this.savedMusicVolume = storedMusicVol ? parseFloat(storedMusicVol) : 1;

    // Áp dụng cài đặt ban đầu
    this.applySoundSettings();
    this.applyMusicSettings();

    this.onGamePlayMusicPlay();

    // Đăng ký Event Play Sound
    EventManager.instance.on("click-sound-play", this.onClickSoundPlay, this);
    EventManager.instance.on("win-sound-play", this.onWinSoundPlay, this);
    EventManager.instance.on("open-tile-sound-play", this.onTileOpenSoundPlay, this);
    EventManager.instance.on("mine-sound-play", this.onMineSoundPlay, this);
    EventManager.instance.on("safe-sound-play", this.onSafeSoundPlay, this);
    EventManager.instance.on("cash-out-sound-play", this.onCashOutSoundPlay, this);
    
    // Các Event Mute
    EventManager.instance.on("mute-all", this.onMuteAll, this);
    EventManager.instance.on("mute-sound", this.onMuteSound, this);
    EventManager.instance.on("mute-music", this.onMuteMusic, this);

    // Các Event Set Volume
    EventManager.instance.on("set-music-volume", this.setMusicVolume, this);
    EventManager.instance.on("set-sound-volume", this.setSoundVolume, this);
  }

  onClickSoundPlay() {
    if (this.isSoundMute) return;
    this.audio_source.playOneShot(this.click_sound);
  }
  onTileOpenSoundPlay() {
    if (this.isSoundMute) return;
    this.audio_source.playOneShot(this.open_tile_sound);
  }
  onMineSoundPlay() {
    if (this.isSoundMute) return;
    this.audio_source.playOneShot(this.mine_sound);
  }
  onSafeSoundPlay() {
    if (this.isSoundMute) return;
    this.audio_source.playOneShot(this.safe_sound);
  }
  onWinSoundPlay() {
    if (this.isSoundMute) return;
    this.audio_source.playOneShot(this.win_sound);
  }
  onCashOutSoundPlay() {
    if (this.isSoundMute) return;
    this.audio_source.playOneShot(this.cash_out_sound);
  }

  onGamePlayMusicPlay() {
    this.music_source.clip = this.music_clip;
    this.music_source.playOnAwake = true;
    this.music_source.loop = true;
    this.music_source.play();
  }

  // --- QUẢN LÝ MUTE ---

  onMuteAll(isMute: boolean) {
    this.onMuteSound(isMute);
    this.onMuteMusic(isMute);
    EventManager.instance.emit("mute-all-state-change", isMute);
  }

  onMuteSound(isMute: boolean) {
    this.isSoundMute = isMute;
    localStorage.setItem("mute_sound", String(this.isSoundMute));
    this.applySoundSettings();
    EventManager.instance.emit("mute-sound-state-change", isMute);
  }

  onMuteMusic(isMute: boolean) {
    this.isMusicMute = isMute;
    localStorage.setItem("mute_music", String(this.isMusicMute));
    this.applyMusicSettings();
    EventManager.instance.emit("mute-music-state-change", isMute);
  }

  // --- QUẢN LÝ VOLUME ---

  setSoundVolume(volume: number) {
    this.savedSoundVolume = volume;
    localStorage.setItem('sound_volume', volume.toString());
    this.applySoundSettings();
  }

  setMusicVolume(volume: number) {
    this.savedMusicVolume = volume;
    localStorage.setItem('music_volume', volume.toString());
    this.applyMusicSettings();
  }

  // --- HÀM ÁP DỤNG THỰC TẾ VÀO AUDIO SOURCE ---

  applySoundSettings() {
    if (this.audio_source) {
      // Nếu đang mute thì volume = 0, nếu không thì lấy lại volume đã lưu
      this.audio_source.volume = this.isSoundMute ? 0 : this.savedSoundVolume;
    }
  }

  applyMusicSettings() {
    if (this.music_source) {
      // Nếu đang mute thì volume = 0, nếu không thì lấy lại volume đã lưu
      this.music_source.volume = this.isMusicMute ? 0 : this.savedMusicVolume;
    }
  }
}