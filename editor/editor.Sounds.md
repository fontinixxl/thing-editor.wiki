# Sound Library (Sounds)

By default, the _Sound Library_ window is located in the bottom right corner of the editor window, next to the scenes window, and appears as shown in Fig. 1.

![Sound Library](img/sounds.jpg)

Fig. 1

This window displays a list of all the sounds available in the project, in the _/snd/_ folder.

Clicking on a sound in the list starts or stops the playback of that sound. To stop all sounds that are playing, press the **Stop all** button at the top of the Sound List window.

Clicking on the name of a sound in the list while holding the _Ctrl_ key copies the sound name to the clipboard.

<a id="add-sounds" class="anchor" href="#add-sounds" aria-hidden="true"></a>
Adding Sounds to the Project

---

To make sounds available for use in the game, they need to be saved in the project's _/snd/_ folder or its subfolders. Sounds must be in _wav_ format, and Thing-Editor will automatically generate sound files in formats compatible with web browsers. The formats to be automatically generated are specified in the project setting [soundFormats](ProjectSettings#soundformats--arraystring).

## Playing Sound in the Game

Sound playback can be linked as an Action to an animation keyframe ([more details](editor.Timeline#Action)), or as an action to one of the game object's events (for example, [Button.onclick](components.Button#onclick)). Alternatively, sound playback can be invoked from _javascript_ ([Sound.play method](utils.Sound#sound-play)).

Background sound on a scene can be played using the [BGMusic](components.BGMusic) component.

<a id="bitrate" class="anchor" href="#bitrate" aria-hidden="true"></a>
Sound Quality Settings

---

For automatically generated sounds, you can set the quality (bitrate) at which they will be generated. At the top of the sound list, there is a "Default bitrate" dropdown menu that sets the default quality for all sounds. Changing this parameter is not applied immediately. Sounds will be reconverted upon [reloading assets](editor.Viewport#---reload-game-assets) or the next time the editor is launched.

Each sound has a separate quality setting in the form of a dropdown menu, the top item of which appears as two dots **".."**, and returns the sound to the default quality set for all sounds. Changing this setting causes the sound to be reconverted immediately.

<a id="loading" class="anchor" href="#loading" aria-hidden="true"></a>
Sound Loading Settings

---

Sounds, especially background music, can be large in size, and many sounds are used only in rarely opened scenes. To speed up loading and game start, sounds can be set to a loading mode where they are loaded from the server only before the start of the scene in which they are used. Each sound in the sound list has two dropdown settings, the first of which is responsible for the sound loading mode and can take the following values:

- **---** - default mode. A sound with this mode will be loaded in the initial game preloader before the game starts. This mode is the simplest to use, but loading large sounds before the game starts can significantly slow down the initial loading.
- **on demand** - sounds with this mode are not loaded in the initial preloader. This sound will be loaded before opening the scene in which it is used in the [BGMusic](components.BGMusic) component, or before opening the scene that loads this sound by calling the _javascript_ method [Lib.preloadSound](Lib#libpreloadsoundsoundid--string) from its [onShow](Custom-Components#onshow) handler.
- **precache** - this mode is identical to the _on demand_ mode, but in addition, sounds with this mode are preloaded in the background during the game, which reduces the scene loading time when it is time to show it.

## Music and Background Sound Profiler

At the top of the Sound List window, there is a **Profiler** button that opens the sound debugging window:

![Sound Profiler](img/sounds-profiler.jpg)

During the game execution, this window displays a table with all the [BGMusic](components.BGMusic) objects created by the game. Each object displays its current state, the name of the sound it is playing, and the current volume as a green bar. Clicking on a row in the table selects the _BGMusic_ object in the scene tree if it is in the active container, or displays information about the container it is in, and selecting it in the scene tree is not possible at the moment.

[<- Previous page](editor.Scenes.md)
[Next page ->](editor.Text.md)

## Related Topics:

[Game Editor Interface](editor.Overview)

[sndClick](components.Button#sndclick)

[BGMusic](components.BGMusic)

[Sound.play method](utils.Sound#sound-play)

```

```
