# Game Project Settings

The game project settings for Thing-Editor are located in the **thing-project.json** file in the project folder. To quickly open the settings of an open project in Thing-Editor, you can click the [Project Settings](editor.MainMenu#project-settings) menu button. The settings file will open in the text editor assigned by the system for editing 'json' format files.

In _javascript_, access to the project settings is as follows:

```javascript
import game from "thing-editor/js/engine/game.js";

console.log(game.projectDesc.title);
```

Below is a description of all the game project settings for Thing-Editor:

---

## General Settings:

#### title : String

The project name that will be displayed in the project list when [opening a project](editor.MainMenu#open-project) in Thing-Editor.

---

#### id : String

A unique game identifier used as a key for storing game data and settings in [localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage). (More details: [game.settings](Game#settings)). It can be overridden by the game developer during [game initialization](Game#init).

---

#### icon : String

Path to the icon that will be displayed in the project list when [opening a project](editor.MainMenu#open-project) in Thing-Editor. Additionally, if the path points to an icon located in the project folder _/img/_, this icon will be assigned to new sprites added to the scene in the scene editor.

---

#### \_\_group : String

This field is used for grouping projects in the project list displayed when [opening a project](editor.MainMenu#open-project). The field should contain the text name of the group in which the project will be placed. Groups can have subgroups, for this, the subgroup name should be separated by the '/' symbol.

---

<a id="screen-settings" class="anchor" href="#screen-settings" aria-hidden="true"></a>
Screen Size and Position Settings:

---

#### screenOrientation : String

Sets the screen orientation of the game. Acceptable values for this parameter:

- **'landscape'** - forced horizontal orientation.
  On mobile devices, if the player holds the screen vertically, or the screen orientation is fixed in a vertical position, the root container of the game ([game.stage](Game#stage--container)) will be rotated 90 degrees to make the most efficient use of screen space.
- **'portrait'** - forced vertical orientation.
  On mobile devices, if the player holds the screen horizontally, or the screen orientation is fixed in a horizontal position, the root container of the game ([game.stage](Game#stage--container)) will be rotated 90 degrees to make the most efficient use of screen space.
- **'auto'** - automatic determination of orientation based on the size of the area available for placing the game screen. If the width of the available area is greater than the height, the horizontal mode will be enabled, and vice versa.
  > You can check the actual screen orientation during game execution through the variable [game.isPortrait](Game#isportrait--boolean);

> Enabling the **auto** mode implies that all scenes, faders, and modal dialogs in the game support two orientations, using the components [OrientationTrigger](components.OrientationTrigger) and [Resizer](components.Resizer), and the game logic written by the developer in _javascript_ is also designed for two orientations. Supporting this mode significantly complicates game development and may be impractical.

---

#### width : Number

The width of the game screen in horizontal mode, in pixels.

---

#### height : Number

The height of the game screen in horizontal mode, in pixels.

---

#### portraitWidth : Number

The width of the game screen in vertical mode, in pixels.

---

#### portraitHeight : Number

The height of the game screen in vertical mode, in pixels.

---

#### dynamicStageSize : Boolean

By default, this setting is **false** - this makes the game screen size fixed. The width and height of the screen strictly correspond to the sizes specified in [width](#width), [height](#height) or [portraitWidth](#portraitWidth), [portraitHeight](#portraitHeight), for horizontal and vertical modes respectively. The game screen fits into the maximum available area, maintaining proportions.

Setting the _dynamicStageSize_ to **true** enables the dynamic size of the game screen. Either the width or height of the game screen increases until the screen takes on the proportions necessary to fill the entire available space. The point with coordinates 0,0 remains in the upper left corner.

> Enabling the _dynamicStageSize_ mode implies that all scenes, faders, and modal dialogs in the game support dynamic screen size, using the components [Resizer](components.Resizer), which positions scene elements in relative units. The game logic written by the developer in _javascript_ should also be designed for dynamic screen size. Supporting this mode significantly complicates game development and may be impractical.

---

#### preventUpscale : Boolean

Enabling this setting to _true_ limits the maximum screen size to prevent texture stretching.

If this option is enabled simultaneously with [dynamicStageSize](#dynamicStageSize), then if the area available for the game screen is larger than the sizes specified in [width](#width), [height](#height) or [portraitWidth](#portraitWidth), [portraitHeight](#portraitHeight), both the height and width of the game screen will be increased to the sizes necessary to fill the entire available area. Scene objects will have a pixel size matching the sizes of real screen pixels, and texture stretching will not occur.

---

#### mipmap : Boolean

Enables mipmap filtering for all textures in the game. This option helps fix "graininess" on small objects in the game, which occurs if the object has a scale of 0.5 or less.

---

#### renderResolution : Number

A coefficient that increases the render resolution when launching the game in desktop browsers. Assigning this setting a value of 2 or more increases the sharpness of fonts. However, this may lead to reduced performance. For mobile devices, this parameter is set separately with the parameter [renderResolutionMobile](#renderResolutionMobile).

---

#### renderResolutionMobile : Number

A coefficient that increases the render resolution when launching the game on mobile devices. Assigning this setting a value of 2 or more increases the sharpness of fonts. However, this may lead to reduced performance.

---

#### framesSkipLimit : Number

Limits the number of game logic updates per rendered frame.

The game logic in Thing-Engine operates at a fixed rate of 60 frames per second. On weak devices, rendering the scene may take too long to render the scene 60 times per second. To prevent the game speed from slowing down on such weak devices, the game logic is updated more than once per rendered frame. The _framesSkipLimit_ parameter sets the maximum allowable number of game logic updates per rendered frame.

---

#### autoFullscreenDesktop : Boolean

Enables automatic transition to fullscreen mode when clicking the game screen in a desktop browser.

---

#### autoFullscreenMobile : Boolean

Enables automatic transition to fullscreen mode when clicking the game screen on a mobile device.

---

#### loadOnDemandTextures : Object

This object stores the loading mode for each texture. This parameter has a user interface in the [texture viewer window](editor.Textures) and usually does not require manual editing. More details: [Texture loading setup.](editor.Textures#load-mode)

---

#### \_\_loadOnDemandTexturesFolders : Object

This object stores the loading, wrapping, and mipmap filtering modes for subfolders with textures. This parameter has a user interface in the [texture viewer window](editor.Textures) and usually does not require manual editing. More details: [Texture loading setup.](editor.Textures#load-mode)

---

#### jpgQuality : Number

This setting is responsible for the compression quality of _jpg_ textures when [exporting the release build of the game](editor.MainMenu#build). The value is passed to the [mozjpeg](https://github.com/mozilla/mozjpeg) plugin [webpack](https://webpack.js.org/), and can take any value acceptable for this plugin.

---

#### pngQuality : Array\<Number\>

This setting is responsible for the compression quality of _png_ textures when [exporting the release build of the game](editor.MainMenu#build). The value is passed to the [pngquant](https://www.npmjs.com/package/pngquant) plugin [webpack](https://webpack.js.org/), and can take any value acceptable for this plugin.

---

#### \_\_proxyFetchesViaNodeServer : String

Enables proxying of requests sent via the _javascript_ method _fetch_.

When developing a game that sends requests to a game server, there may be a situation where requests are blocked due to cross-domain policy. Enabling this parameter sends all requests through the _node.js_ server of Thing-Editor, ignoring the cross-domain policy. This setting works only in the game editor and does not appear in the release build of the game.

---

#### \_\_lastSceneName : String

The name of the scene that will be loaded the next time the game editor is launched. This setting is needed only in the game editor and does not appear in the release build of the game.

---

#### \_\_suspendWarnings : Array\<Number\>

A list of warning codes whose display will be disabled.

---

## Font Settings:

#### defaultFont : String

The name of the font that will be used by text fields ([Text component](components.Text)) by default. Values supported are those valid for the [CSS font-family](https://developer.mozilla.org/en-US/docs/Web/CSS/font-family) property.

---

#### webfontloader : WebFontLoaderOptions

This block of options is passed to the [webfontloader](https://github.com/typekit/webfontloader) module responsible for loading fonts. Detailed settings for this module are described [here](https://github.com/typekit/webfontloader#configuration).

---

#### fontHolderText : String

A text block that will be attached to the page body. This block should contain at least one character from each language used in the game. Otherwise, some browsers may unload fonts during the game for optimization purposes, and the text in the game will be displayed with the system font.

---

<a id="sound-settings" class="anchor" href="#sound-settings" aria-hidden="true"></a>
Sound Settings:

---

#### soundFormats : Array\<String\>

This setting contains a list of sound formats that will be generated for each sound. Since different browsers support a limited list of sound formats, the release build should contain sounds in multiple formats to ensure sound works on the maximum number of platforms. Usually, the formats _ogg_ and _aac_ are sufficient for this field. More about [working with sounds](editor.Sounds#add-sounds).

---

#### loadOnDemandSounds : Object

This object stores the loading mode for each sound. This parameter has a user interface in the [sounds window](editor.Sounds) and usually does not require manual editing. More details: [Sound loading setup.](editor.Sounds#loading)

---

#### muteOnFocusLost : Boolean

Responsible for muting sound when the game is minimized or when switching to another tab.

---

#### soundDefaultBitrate : Number

This parameter sets the default sound quality (bitrate) when converting sounds to the formats specified in the [soundFormats](ProjectSettings#soundformats--arraystring) setting. Values allowed for this field are limited to the bitrate values supported by the codecs of the ffmpeg library. Typically these values are: 48, 64, 80, 96, 112, 128, 160. But some formats support both lower and higher bitrates.

---

#### soundBitrates : Object

This object allows setting the conversion quality (bitrate) for each sound individually. This parameter has a user interface in the [sounds window](editor.Sounds) and usually does not require manual editing. More details: [Sound quality setup.](editor.Sounds#bitrate)

---

#### defaultSoundsVol : Number

Sets the default sound volume level. More details: [game.Sound.soundsVol](utils.Sound#soundsoundsvol--number)

---

#### defaultMusVol : Number

Sets the default music volume level. More details: [game.Sound.musicVol](utils.Sound#soundmusicvol--number)

---

#### keepSoundWhilePageUpdate : Boolean

By default, when focus is lost, the sound on the game page automatically fades out, even if the game page is still visible. If this option is set to _true_, the sound on the page will not disappear as long as the game page remains in the foreground.

---

## Localization Settings:

#### defaultLanguage : String

Determines the language that will be enabled in the game by default if the game lacks the language set in the player's browser as the system language.

---

#### embedLocales : Boolean

Determines whether localization data in the final build will be stored inside the assets.js file or loaded separately from an external file. Generally, this setting does not require changes and is set to _true_. Set it to _false_ only if required by your existing localization project infrastructure.

---

#### \_\_localesNewKeysPrefix : String

Allows setting an automatically substituted prefix for newly created keys in the [text resources window](editor.Text). This setting does not appear in the final build and is used only in the game editor.

---

#### \_\_externalLocalesSource : String

This setting allows specifying the path to an external file with localization data. The text loaded from this file will be available for use in scene text fields. Use this setting if you have your own localization project infrastructure.

---

## Other Settings:

#### \_\_webpack : Object

Specifies paths to the debug and production webpack configuration files used for building the project.

[<- Previous page](components/components.ParticleContainer.md)
[Next page ->](development/Development-Basics.md)

## Related Topics:

[Text Resource Editor](editor.Text)

[Text Field Text](components.Text)

[Switching the current language in the scene window](editor.Viewport#language)
