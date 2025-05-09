# Functions for Working with Sound

Before using the **Sound** module in _javascript_ code, you need to import it as follows:

```javascript
import Sound from "thing-editor/js/engine/utils/sound.js";
```

In the [callback editor](editor.Properties#call), this module is available at the path **'Sound'**

---

## Static Properties:

#### Sound.soundsVol : Number

Global volume level for sounds played through the [Sound.play](utils.Sound#sound-play) method. Acceptable values range from 0 to 1. This property is used in the game menu to adjust the volume of sound effects in the game. The default value for this property is set in the project settings [defaultSoundsVol](ProjectSettings#defaultsoundsvol--number)

---

#### Sound.musicVol : Number

Global volume level for music played through the [BGMusic](components.BGMusic) component. Acceptable values range from 0 to 1. This property is used in the game menu to adjust the volume of background music in the game. The default value for this property is set in the project settings [defaultMusVol](ProjectSettings#defaultmusvol--number)

---

#### Sound.fullVol : Number

Global volume level for music and sound. Acceptable values range from 0 to 1. This property can be used in a game that does not have separate volume settings for music, using a single volume control for all sound at once. Assigning a value to this property sets the value for both [soundsVol](#soundsVol) and [musicVol](#musicVol) simultaneously.

---

#### Sound.musicEnabled : Boolean

Enables/disables music.

When music is disabled, the [musicVol](#musicVol) field is set to 0, while the old value is saved in the [game settings storage](Game#settings) under the name _musicVolEnabling_. When music is enabled, the saved volume value is restored.

---

#### Sound.soundEnabled : Boolean

Enables/disables sound effects.

When sound effects are disabled, the [soundsVol](#soundsVol) field is set to 0, while the old value is saved in the [game settings storage](Game#settings) under the name _soundsVolEnabling_. When sound effects are enabled, the saved volume value is restored.

---

#### Sound.isSoundsLockedByBrowser : Boolean

At the start of the game, it is more likely that sound playback will be blocked by the browser until the first click by the player. This is due to a policy prohibiting unwanted sounds on web pages. If _Sound.isSoundsLockedByBrowser_ is _true_, then sound playback is indeed unavailable. All instances of [BGMusic](components.BGMusic) will be temporarily paused and will automatically start on the player's first click. At this point, _Sound.isSoundsLockedByBrowser_ will become _false_. However, in some circumstances, sound playback is initially available, in which case _Sound.isSoundsLockedByBrowser_ will never be _true_.

---

## Static Methods:

<a id="sound-play" class="anchor" href="#sound-play" aria-hidden="true"></a>

#### Sound.play(soundId : String, volume = 1.0, rate = 1.0, seek = 0.0, multiInstanced = false)

Plays a sound effect with the name **soundId**. All available sounds in the project can be viewed in the game editor window [List of sound effects](editor.Sounds).
When playing a sound, the previous sound with the same _soundId_ is interrupted. A repeated call to the method with the same _soundId_ within one game frame will be ignored.

**volume** - the volume at which the sound effect will be played. Acceptable values range from 0 to 1. The actual volume will also depend on the global volume level of sound effects [soundsVol](#soundsVol)

**rate** - the speed at which the sound effect will be played. 1 - normal playback speed.

**seek** - Time in seconds from which the sound effect will be played. 0 - will play the sound from the very beginning.

**multiInstanced** - _true_ plays the sound without interrupting the previous sound with the same _soundId_.

---

#### Sound.setSoundsVol (vol : Number)

Sets the value for [soundsVol](#soundsVol). The method is added to allow setting the volume value from an [editable callback](editor.Properties#call)

---

#### Sound.setMusicVol (vol : Number)

musicEnabled
Sets the value for [musicVol](#musicVol). The method is added to allow setting the music volume value from an [editable callback](editor.Properties#call)

---

#### Sound.toggleMusic ()

Inverts the value of the [musicEnabled](#musicEnabled) field.

---

#### Sound.toggleSounds ()

Inverts the value of the [soundEnabled](#soundEnabled) field.

---

#### Sound.toggleFullSound ()

Inverts the values of the [soundEnabled](#soundEnabled) and [musicEnabled](#musicEnabled) fields simultaneously.

[<- Previous page](utils.L.md)
[Next page ->](utils.md)

## Related Topics:

[General Information for Javascript Developer](Development-Basics)

[Sound Library](Sounds)

```

```
