# [components](Components-Overview) : ![Component Icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/music.png) BgMusic

Inherits from [Container](components.Container), and includes all its properties.

**BgMusic** - a component that plays a looped sound or music. Since _BgMusic_ is part of the scene hierarchy or game object, when the game object is deleted or the scene is closed, the looped sound will automatically stop. This makes it convenient to use the on-screen _BgMusic_ object for looped sounds and music. Additionally, the appearance of [modal dialogs](Development-Basics#modals) on the game screen will automatically mute or stop the music or sound playback depending on the _BgMusic_ object's settings. _BgMusic_ also allows creating modal dialogs or even [faders](Development-Basics#fader) with their own background music. Thing-Engine will automatically determine which music to play and which to stop at any given moment.

## Editable properties:

#### intro

Type: [String](Fields-Overview#String)

Introduction. Points to the sound file that will be played once at the beginning of this music. In the property editor, this field is a dropdown list with all the sounds available in the project.

---

#### loop

Type: [String](Fields-Overview#String)

Loop. Points to the sound file that will be played in a loop after the introduction ends, if the introduction [intro](#intro) is specified.

---

#### isPlaying

Type: [Boolean](Fields-Overview#Boolean)

Enable/disable this sound.

---

#### volume

Type: [Number](Fields-Overview#Number)

Playback volume for this sound. The actual volume will also depend on the value of the global variable [game.Sound.musicVol](utils.Sound#soundmusicvol--number), or the variable specified by the developer in the field [globalVolumePath](#globalVolumePath).

---

#### globalVolumePath

Type: [data-path](Fields-Overview#data-path)

This field specifies the path to a JavaScript variable (More: [Data-Path editor](editor.Properties#data-path)). The value of the specified variable will be used as a global volume regulator. By default, the global volume is taken from the variable [game.Sound.musicVol](utils.Sound#soundmusicvol--number), however, if the _BgMusic_ object is used as a looped sound effect for a certain game object, it is correct to set the _globalVolumePath_ value to _'game.Sound.soundsVol'_, which will bind the global volume of this sound to the global volume setting for sound effects. More [Sound class](utils.Sound).

---

#### fadeIn

Type: [Number](Fields-Overview#Number)

Sound fade-in speed in seconds when it starts.
If the introduction [intro](#intro) for this _BGMusic_ object is specified, then the fade will not be applied at the start of playback, as it is assumed that the intro always has a natural introduction.

---

#### fadeOut

Type: [Number](Fields-Overview#Number)

Sound fade-out speed in seconds when it stops.

---

#### volumeUnderModals

Type: [Number](Fields-Overview#Number)

The volume level that will be set for this sound if the scene it is on is covered by a [modal dialog](Development-Basics#modals). If the modal dialog contains its own _BGMusic_ object, then all sounds covered by such a dialog will stop completely. If this _BGMusic_ object is used as a looped sound effect, it is correct to set its _volumeUnderModals_ to zero.

---

#### onIntroFinish

Type: [call](Fields-Overview#call)

A field that allows binding an action that will be called upon the completion of the introduction [intro](#intro). More see [Callback editor](editor.Properties#call).

---

#### dynamicPreloading

Type: [Boolean](Fields-Overview#Boolean)

Setting this field to _true_ disables preloading of sound files before entering the scene. The scene will start executing without music, and as soon as the sound files are loaded from the server, the music will automatically start playing. More: [Deferred loading of sound resources](editor.Sounds#loading).

---

## Methods:

#### setVolume(volume : Number)

Sets the volume for this _BGMusic_ object. Using this method is equivalent to .volume = value. The method is introduced to allow volume control from button callbacks or from keyframes [timeline MovieClip](editor.Timeline#action).

---

#### play(fade : Number | undefined)

Starts playback. Sets [isPlaying](#isPlaying) to _true_;

---

#### stop(fade : Number | undefined)

Stops playback. Sets [isPlaying](#isPlaying) to _false_;

---

#### resetPosition()

Resets the current playback position to the very beginning. The [stop](#stop) method only pauses playback without resetting the position.

[<- Previous page](components.SpawnerRing.md)
[Next page ->](components.NineSlicePlane.md)

## Related topics:

[Sound Library](editor.Sounds)

[Properties inherited from Container](components.Container#name)

[Components](Components-Overview)

[Sound Settings](ProjectSettings#sound-settings)

```

```
