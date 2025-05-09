# Main Game Features and Properties (game module)

**game** - the main module of the game engine. This module is a global object that exists only in a single instance.

_game_ is responsible for initializing the game, loading the starting scene, transitions between scenes, displaying modal objects, and scene sizes. Additionally, _game_ includes several modules so that their methods and properties are available for calling from the [editor callback](editor.Properties#call) and [editor data-path](editor.Properties#data-path), for binding to editable events and properties of [components](Components-Overview).

Before using the **game** module in _javascript_ code, it must be imported as follows:

```javascript
import game from "thing-editor/js/engine/game.js";
```

In the [editor callback](editor.Properties#call), this module is available at the path **'game'**

---

## Properties:

#### currentScene : [Scene](components.Scene)

Returns the current scene displayed on the game screen.

---

#### currentContainer : DisplayObject

Returns the topmost [modal object](Development-Basics#modals) on the screen, or the current scene if no modal object is currently displayed.

---

#### currentFader : DisplayObject

Returns the current [fader](Development-Basics#fader) overlaying the scene, if it is present on the screen at the moment. Usually, _game.currentFader_ is available in the [init](Custom-Components#init) or [onShow](Custom-Components#onshow) method of the scene when it appears on the screen. _game.currentFader_ can be used as an owner for [SceneLinkedPromise](components.SceneLinkedPromise) objects, and the fader will not be removed from the screen until all linked _SceneLinkedPromise_ objects are resolved.

---

#### modalsCount : Number

The number of [modal objects](Development-Basics#modals) currently displayed. The property is read-only.

---

#### stage : [Container](components.Container)

The root container where the [current scene](#currentScene), [modal objects](Development-Basics#modals), and [fader](Development-Basics#fader) are placed. Usually, direct access to this container and adding objects to it by the developer is not required.

---

#### projectDesc : Object

_javascript_ object with [project settings](ProjectSettings).

---

#### time : Number

Global game frame counter. Returns the number of game frames that have passed since the game started.

---

#### fullscreen

This submodule contains methods and properties responsible for switching the game to fullscreen mode:

- **fullscreen.open()** - calling this method switches the game to fullscreen mode.
  The transition to fullscreen mode will only work if this method is called from the [onClick](components.Button#onClick) event of the [Button](components.Button) component, or from _mousedown_, _pointerdown_, _touchstart_ events in _javascript_.
  Some browsers do not support fullscreen mode, or fullscreen mode may be blocked by _iframe_ settings.
  Thing-Engine supports automatic transition to fullscreen mode on any click on the game screen. More details - project settings: [autoFullscreenDesktop](ProjectSettings#autofullscreendesktop--boolean), [autoFullscreenMobile](ProjectSettings#autofullscreenmobile--boolean)

- **fullscreen.close()** - exit fullscreen mode.
- **fullscreen.toggle()** - enter/exit fullscreen mode.
- **fullscreen.isFullscreen : Boolean** - the property is _true_ if the game is currently in fullscreen mode.
- **fullscreen.isAvailable : Boolean** - the property is _true_ if the transition to fullscreen mode is supported by the player's browser.

---

#### mouse

This submodule contains properties representing the current position and state of the player's cursor:

- **mouse.click : Boolean** - the property is _true_ if the left button is currently pressed by the player, or the player's finger is touching the screen if the game is running on a mobile device.
- **mouse.x : Number** - the position of the player's cursor along the _x_ axis relative to the [game.stage](Game#stage--container) container. The value is limited by the current width of the game screen.
- **mouse.y : Number** - the position of the player's cursor along the _y_ axis relative to the [game.stage](Game#stage--container) container. The value is limited by the current height of the game screen.

---

#### keys

This submodule contains methods and properties responsible for game input (the current state of keyboard buttons):

- **keys.left : Boolean** - the property is _true_ if the _left arrow_ or 'A' key is currently pressed;
- **keys.right : Boolean** - the property is _true_ if the _right arrow_ or 'D' key is currently pressed;
- **keys.up : Boolean** - the property is _true_ if the _up arrow_ or 'W' key is currently pressed;
- **keys.down : Boolean** - the property is _true_ if the _down arrow_ or 'S' key is currently pressed;

> The _left_, _up_, _right_, _bottom_ properties can be controlled without a keyboard by the [MobileJoystick](components.MobileJoystick) screen component if its [isKeysController](components.MobileJoystick#iskeyscontroller) property is enabled.

- **keys.shiftKey : Boolean** - the property is _true_ if the _Shift_ key is currently pressed;
- **keys.altKey : Boolean** - the property is _true_ if the _Alt_ key is currently pressed;
- **keys.ctrlKey : Boolean** - the property is _true_ if the _Ctrl_ key is currently pressed;
- **keys.all : Object** - this object contains the state of all keyboard buttons by button code as the key;
- **keys.isKeycodePressed(keyCode : Number) : Boolean** - the method returns _true_ if the key with the specified code is currently pressed;
  isKeycodePressed(keyCode)

```javascript
if (game.keys.isKeycodePressed(28)) {
  // 28 - code for the Esc key
  console.log("Esc is pressed");
}
```

- **keys.resetAll()** - resets the state of all buttons to _false_. This method is automatically called when the game loses focus.

In most cases, it is more convenient to use the [hotkey](components.Button#hotkey) property of the [Button](components.Button) component to capture keyboard button presses.

---

#### settings

This submodule contains methods responsible for storing game settings and data. The data is stored in [localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage), with the game identifier [from the project settings](ProjectSettings#id--string) used as the key. In the game editor, the project key is prefixed with 'editor.' to isolate game settings in the editor from game settings in the release build.

- **settings.setItem(name : String, value : any)** - saves the _value_ under the name _name_. Calls to this method are automatically grouped, and data is saved to storage in batches to optimize storage access;
- **settings.getItem(name : String, defaultValue : any)** - retrieves the previously saved value _name_, if the value with this name is not in storage, the _defaultValue_ will be returned;
- **settings.removeItem(name : String)** - removes the previously saved value _name_ from storage;

> A common source of errors when saving and restoring data in _game.settings_ storage is saving a non-primitive type, such as an object, and subsequently modifying the fields of such an object. The point is that a direct reference to the object is saved in storage, and any subsequent modifications to the fields of this object will affect the data in storage. To avoid such errors, use the _deepClone_ method, which creates a copy of the object:

```javascript
import { deepClone } from "thing-editor/js/engine/utils/utils.js";

game.settings.setItem("itemName", deepClone(objectItem));
```

---

#### Settings.globalOnChanged

Static global handler for settings changes. This method is introduced to add tracking of player actions.

```javascript
Settings.globalOnChanged = (name, value) => {
  console.log("Event trace: settings changed, " + name + "; " + value);
};
```

---

#### gameId : String

Stores the unique game identifier set when the [init](#init) method is called. Used by Thing-Engine as a key for storing data in the [settings](#settings) submodule.

---

#### Sound

Submodule for working with sound. Detailed description of methods and properties: [Sound](utils.Sound)

---

#### L

Localization submodule. Detailed description of methods and properties: [Localization Module](utils.L)

---

#### isMobile

This submodule contains information about the type of device on which the game is running. More details: [isMobile library](https://www.npmjs.com/package/ismobilejs)

---

#### isPortrait : Boolean

Is _true_ while the game screen is in portrait mode.

---

#### isFocused : Boolean

Is _true_ while the game page is active. When minimized or when the player leaves the page, this property becomes _false_.

---

#### \_isCanvasRotated : Boolean

Is _true_ if the [game.stage](Game#stage--container) container is rotated on a mobile device because the ([project orientation setting](ProjectSettings#screenorientation--string) does not match the current mobile screen orientation).

---

#### W : Number

The current width of the game screen in pixels.

---

#### H : Number

The current height of the game screen in pixels.

---

#### pixiApp

The [new PIXI.Application](https://pixijs.download/dev/docs/PIXI.Application.html) object created for the game.

---

#### isCanvasMode : Boolean

Is _true_ if the game is running without hardware acceleration in canvas mode.

---

#### isUpdateBeforeRender : Boolean

Game logic processing occurs at a fixed rate, however, scene rendering to the screen may occur less frequently on devices with a weak graphics processor. This is ensured by calling the game logic handler more than once per frame. Accessing the _isUpdateBeforeRender_ flag is meaningful only inside the [update](Custom-Components#update) method of a game component. The value of this flag will be _true_ if after the current _update_ call, the game scene will be rendered, not the next update.

---

#### FPS : Number

The current FPS value at which the game is running. This property is absent in the release build.

---

#### \_\_EDITOR_mode : Boolean

The property is _true_ when the game in the editor is stopped and is in scene editing mode. When [starting the game](editor.Viewport#----playstop-ctrl--space), this variable becomes _false_.

This property exists only when developing the game in the editor and is removed from the final build, so accessing it from _javascript_ should be wrapped in conditional compilation tags '/// #if EDITOR', '/// #endif'. Javascript code enclosed in such tags will be cut out during the game build. [More about conditional compilation tags](Custom-Components#tags).

```javascript
/// #if EDITOR
function myFunction() {
  if (game.__EDITOR_mode) {
    console.log("The game is in scene editing mode.");
    return;
  }

  /// #endif
  console.log(
    "The game is in execution mode or running outside the editor (release build)."
  );
}
```

---

## Methods:

<a id="init" class="anchor" href="#init" aria-hidden="true"></a>

#### init ( element : DOMElement = null, gameId : String = null, resourcesPath : String = '' )

Game initialization.
**element** - the DOM element of the HTML page where the game screen will be created. If this parameter is left empty, the game screen will be created at the root of the document _document.body_.

How the game screen fits into the page depends on the project settings. More details [game screen size settings](ProjectSettings#screen-settings)

**gameId** - the parameter allows overriding the unique game identifier used as a key for storing game data and settings in [localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage). (More details: [game.settings](Game#settings)). If this parameter is left empty, the [id from the project settings](ProjectSettings#id--string) will be used.

**resourcesPath** - the URL of the folder from which game resource files will be taken. By default, game resources are placed in the root folder of the game build and do not require specifying a path to them. Specify this parameter if you are using a CDN or storing resources in another folder.

---

#### showScene (sceneName: String, faderType : String = 'fader/default')

Player transition to the scene with the name **sceneName**. The current scene is placed in the [scenes stack](Development-Basics#scenes-stack) so that the player returns to it after closing the scene they are transitioning to.

**faderType** - determines the transition effect ([fader](Development-Basics#fader)) between the current and opening scenes.

---

#### replaceScene (sceneName: String, faderType : String = 'fader/default')

Player transition to the scene with the name **sceneName**. The current scene is removed and not placed in the [scenes stack](Development-Basics#scenes-stack).

**faderType** - determines the transition effect ([fader](Development-Basics#fader)) between the current and opening scenes.

---

#### closeCurrentScene (faderType : String = 'fader/default')

Closes and removes the current scene, and the player will transition to the scene taken from the top of the [scenes stack](Development-Basics#scenes-stack). If there are no scenes in the stack (the player was in the starting scene, for example, the main menu), an [error](Error-Messages#10035) will be thrown.

**faderType** - determines the transition effect ([fader](Development-Basics#fader)) between scenes.

---

#### closeAllScenes (faderType : String = 'fader/default')

Closes the current scene and all scenes in the [scenes stack](Development-Basics#scenes-stack) except the starting one. The player exits to the starting scene.

**faderType** - determines the transition effect ([fader](Development-Basics#fader)) between scenes.

---

#### showModal (displayObject : String | DisplayObject, callback : Function)

**Return Type:** DisplayObject
Displays a [modal object](Development-Basics#modals). The **displayObject** parameter can be the name of a prefab that will be loaded for display on the screen, or directly a ready-made screen object.

The **callback** parameter allows specifying a function that will be called when the displayed modal object is hidden.

The method returns the displayed modal object.

---

#### hideModal (displayObject : DisplayObject = null)

Hides and removes the modal object. If the **displayObject** parameter is specified, that particular modal object will be removed; otherwise, the topmost modal object is hidden.

---

<a id="show-question" class="anchor" href="#show-question" aria-hidden="true"></a>

#### showQuestion (title : String, message : String, yesLabel : String = null, onYes : Function = null, noLabel = null, onNo = null, easyClose = true, prefab = 'ui/sure-question')

**Return Type:** DisplayObject
Displays a text modal dialog that can be used as a message or question to the player. The appearance is determined by the [prefab](Development-Basics#prefab) specified in the _prefab_ parameter.

**title** - the dialog title text.
**message** - the main message text.
**yesLabel** - text or [key for multilingual text](editor.Text) that will be displayed on the 'OK' button. If this parameter is left empty, the 'OK' button will contain the text set in the [prefab](Development-Basics#prefab).
**onYes** - function that will be called when the player presses the 'OK' button.
**noLabel** - text or [key for multilingual text](editor.Text) that will be displayed on the 'CANCEL' button. If this parameter is left empty, the 'CANCEL' button will contain the text set in the [prefab](Development-Basics#prefab).
**onYes** - function that will be called when the player presses the 'CANCEL' button.

If the _noLabel_ and _onYes_ parameters are empty, the 'CANCEL' button will be hidden, and the 'OK' button will be centered.

**easyClose** - enables or disables the ability to close the dialog by clicking outside its boundaries.
**prefab** - the name of the [prefab](Development-Basics#prefab) that will determine the appearance of the dialog.

---

#### openUrl (url : String, target = '\_blank')

Opens the _url_ page. The _target_ parameter determines whether the page will be opened in a new or current window. [More about target](https://www.w3schools.com/tags/att_a_target.asp);

> Opening a page in a new window will only work if this method is called from the [onClick](components.Button#onClick) event of the [Button](components.Button) component, or from _mousedown_, _pointerdown_, _touchstart_ events in _javascript_. Otherwise, the new window may be blocked by the user's browser.

---

#### faderShoot ()

This method is called from the [fader](Development-Basics#fader) and signals that the fader has hidden the scene. When this method is called, the current scene is removed, and the next scene is displayed on the screen. [More about creating faders](Development-Basics#fader-flow).

---

#### faderEnd ()

This method is called from the [fader](Development-Basics#fader) and signals that the fader has finished working. When this method is called, the fader is removed from the screen. [More about creating faders](Development-Basics#fader-flow).

---

#### getLoadingCount ()

**Return Type:** Number
Returns the number of resources currently being loaded.
0 - means that the loading of all resources is complete, or resource loading is not required.

---

#### mouseEventToGlobalXY(mouseEvent : MouseEvent)

**Return Type:** PIXI.Point
Converts a _javascript_ _MouseEvent_ to a point containing global PIXI coordinates.

---

#### forAllChildrenEverywhere (callback : Function)

Calls the **callback** function for all existing screen objects located on the [game.stage](Game#stage--container) container, for scenes in the [scenes stack](Development-Basics#scenes-stack), and static scenes for which a scene instance has already been created.

---

#### \_\_showDebugError (text : String, errorCode = 90000)

Debug method for displaying errors. If the game is running in the editor, the error will be displayed in the [status window](editor.Notifications), in the debug build of the game, the error is displayed as a system _alert_ message. This method is cut out from the release build of the game, so all calls to it should be wrapped in [DEBUG conditional compilation tags](Custom-Components#tags).

```javascript
/// #if EDITOR
game.__showDebugError("Error message");
/// #endif
```

> It is preferable to use the global method [assert](utils#assertcondition--boolean-message--string) instead of the _\_\_showDebugError_ method, as the latter is more convenient for debugging in most cases and does not require the use of conditional compilation tags.

[<- Previous page](development/tileMapProcessor.md)
[Next page ->](Lib.md)

## Related topics:

[General information for Javascript developers](Development-Basics)

```

```
