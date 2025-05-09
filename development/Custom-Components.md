Developing Custom Components
==================

General Information
----------------------------

Thing-Editor allows developers to add their own "building blocks" - Custom components, which can be used to build game scenes.

**Custom component** - is a *javascript* file located in the ['game-objects'](https://github.com/Megabyteceer/thing-project-example/tree/master/src/game-objects) folder. Examples of simple components can be found in the test project [thing-project-example](https://github.com/Megabyteceer/thing-project-example), which is installed together with Thing-Editor in the [installation instructions](/Megabyteceer/thing-editor#installation).

Thing-Editor loads all *Custom components* from the *game-objects* folder when opening a project and makes them available for adding to the scene through the [Classes](editor.Classes) window.

After editing the source code of a *Custom component*, you need to press the [Reload Custom Components](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/recompile.png) button in the editor for the changes to take effect.

Thing-Editor has integration with [VSCode](https://code.visualstudio.com). Using this editor is recommended for Thing-Editor and is the most convenient. More details: [Setting up VSCode to work with Thing-Editor](VSCode.settings).

The source code of each Thing-Editor component consists of two blocks:
 * *javascript class*, inherited from one of the built-in Thing-Editor components, with a description of methods (class functions), defining the component's behavior in the game.
 * *Block of editable properties* - defining which component properties and in what form will be available for editing in the [properties editor](editor.Properties).

 This section will only cover the first block related to component programming, while the second block is detailed in the section [Editable Component Properties](Fields-Overview).

It is assumed that the reader of this section is familiar with the basic concepts of *javascript* development, particularly with [JavaScript Classes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes), [Class Methods](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes#prototype_methods).

<a id="tags" class="anchor" href="#tags" aria-hidden="true"></a>
Conditional Compilation Tags
----------------------------
To ensure integration of components with the game editor, components require special properties and methods to provide such integration. However, these methods and properties will be useless in the final game build and may slow down the game, so Thing-Editor uses conditional code compilation, allowing automatic "cutting out" of parts of the *javascript* code during the game build process.
Conditional compilation is implemented by adding special single-line comments in the code, starting with a triple slash '///', which do not affect the functionality of the uncompiled *javascript* code and serve as markers for code areas to be removed from the release and debug game builds. This approach allows not only to discard part of the method code, as with an if statement with a constant *false* expression, but also to discard the method declaration itself or individual method parameters used only in the editor. Additionally, conditional compilation tags allow discarding import code for external classes related only to the game editor. This approach is widely used in the C++ language.

#### Removing code responsible for integration with the game editor: 
**/// #if EDITOR** - tag opening the area to be removed outside the editor.
**/// #endif** - tag closing the area to be removed outside the editor.

*Lines of code enclosed between these two tags will be removed both in the debug and release game builds, which are launched outside the game editor.*

#### Removing code responsible for game debugging: 
**/// #if DEBUG** - tag opening the area to be removed in the release build.
**/// #endif** - tag closing the area to be removed in the release build (the closing tag does not differ from the closing tag of the previous pair of tags described above).

*Lines of code enclosed between these two tags will be removed from the release game build but will be retained in the debug build. This tag is useful for wrapping debug checks, tests, cheats, which are functional outside the editor but are not needed in the release build.*

Processing of conditional compilation tags during the game build is carried out by the [webpack](https://webpack.js.org/) plugin [ifdef-loader](https://github.com/nippur72/ifdef-loader).

<a id="wizard" class="anchor" href="#wizard" aria-hidden="true"></a>
Creating a Custom Component
----------------------------

Thing-Editor has a special tool (wizard) for quickly creating new components based on a template. At the end of the wizard's work, we will get a *javascript* file saved in the 'js/games-objects' folder, containing the implementation of the component with a set of empty methods. This file will immediately open for editing in your default text editor, and the created component will be available for adding to the scene in the [Class List Window](editor.Classes), or when [creating a new scene](editor.Scenes#new) if you created a component inherited from [Scene](components.Scene).

To launch the wizard, you need to press the [New](editor.Classes#new) button in the [Class List Window](editor.Classes).

### Choosing a Template for a Custom Component

First, you need to decide which template to choose for creating a new component. The following templates are available for selection:

* **Basic Game Object** - a simple game object containing three basic methods [init](#init), [update](#update), [onRemove](#onremove), required for most game objects. In most cases, you will use this one.

* **Basic Scene** - a simple scene with methods [onShow](Custom-Components#onshow), [onHide](Custom-Components#onhide), and other methods required for most game scenes. Recommended for creating any game scene.

* **Full Game Object** - a game object differing from **Basic Game Object** in that it contains all possible methods responsible for game behavior and behavior during scene editing. This template is usually of educational interest only, as most of the methods listed in it are rarely used, are used only in [built-in components](Components-Overview#components-list), and are subject to removal when developing a regular game object.

* **Full Scene** - a scene differing from **Basic Scene** in that it contains all possible methods responsible for game behavior and behavior during scene editing. This template is also introduced for educational purposes to familiarize the developer with all the methods of game scenes.

### Naming the Custom Component

The second step of the wizard is entering a name for the new component. The name can contain the name of a subfolder, separated by the '/' symbol, into which the source *javascript* file will be placed. The final name of the Component must be unique.

### Choosing a Base Class for the Custom Component

Any Custom Component created by the developer must inherit the properties and behavior of an existing component, either built-in or created by the developer.
The third (final) step of the wizard is responsible for choosing such a base component, from which properties will be inherited. Usually, game objects are conveniently inherited from [DSprite](components.DSprite) or [MovieClip](components.MovieClip), but it all depends on the functions the object will perform.
Later, the base object can be changed by editing its *javascript* code.

### What's Next
When all three steps of the wizard are completed, the source file of your component will be created and opened for editing, as promised above. Now you can add the first instance of your game object to the game screen (More details: [Adding new objects to the scene](editor.Classes#adding)).

Further work involves writing game logic responsible for the behavior of the game object, interaction with other objects, and reaction to player actions. Filling the game object's methods with *javascript* code.

After you have changed the component's source code, you need to reload it by pressing the [Reload Custom Components](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/recompile.png) button (Reloading the editor page is not required). If an error is found in the component's source code, an error loading window will be displayed, with information about which file and line the error is located. Further work of the editor will be blocked until the error in the code is corrected, as a working component is necessary for displaying the game scene.
In some cases, the component's source file may contain errors that are not detected by the Thing-Editor loader, and the loading "hangs". In such a situation, the error will be displayed in the browser's [DeveloperTools](https://developer.chrome.com/docs/devtools/open/) console.

_____________________________________________

The following sections will describe methods executed during the lifecycle of game objects. Calling these methods by the developer is not necessary, as they are event handlers occurring in the Thing-Engine during the game or when editing the scene during development.
By declaring these methods in the component's source code, the developer overrides the corresponding method of the base component, changing its behavior. This mechanism is part of JavaScript's Object-Oriented Programming, more about which can be found in the [JavaScript guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript).

As an example of implementing Custom component logic, it is best to familiarize yourself with the source code of [built-in components](https://github.com/Megabyteceer/thing-editor/tree/master/js/engine/components) or the source code of Custom components in existing [demonstration projects](https://github.com/Megabyteceer/thing-project-example/tree/master/src/game-objects).

<a id="custom-component-methods" class="anchor" href="#custom-component-methods" aria-hidden="true"></a>
Game Methods of a Custom Component
----------------------------
The methods described in this section relate to game logic and work both in the game editor when launching the scene for execution and in the final game build. The description of these methods is not included in the reference section on component methods, as calling these methods directly by the developer is meaningless, and as mentioned above, these methods are overridable event handlers.

#### init()

This method is called when the object is created. It should contain code responsible for preparing the object for work.

*init* method of the base class must be called.
```javascript
init() {
  super.init() // call 'init' method of the base class
}
```
Thing-Editor performs an automatic check for the call of the base *init* method to detect development errors early.

> In *javascript* classes, there is a concept of a [constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes#constructor) method used for object initialization. However, the need for the *init* method is due to the fact that Thing-Engine uses [Pooling](Custom-Components#pool) (repeated reuse of the same object during its creation/deletion) for all screen objects. While the *javascript* constructor will be called only once, during the very first creation of the object, *init* is called every time the object is returned from the pool for reuse.
_____________________________________________

#### update()
Method responsible for the behavior/movement of the game object. Updating game logic. This method is called 60 times per second for objects located on the game screen in an [active container](Game#currentcontainer--displayobject).
```javascript
update() {
  super.update() // call 'update' method of the base class
}
``` 
Calling the *update* method of the base class is not mandatory, however, the absence of this call will "disable" the base behavior of the component and "freeze" all child objects, as 'update' for child objects is called in the 'update' method of the base for all components [Container](components.Container). This feature allows disabling the update of game logic for parts of the scene, which is used, for example, in the [Trigger](components.Trigger) component to stop child objects in an inactive, invisible trigger, and to stop the entire scene when a [modal object](Development-Basics#modals) appears.
_____________________________________________

#### onRemove()
This method is triggered when the object is destroyed through the [remove](components.Container#remove) method. After that, the object is removed from the scene tree and sent to the [object pool](Custom-Components#pool).
*onRemove* method of the base class must be called.
```javascript
onRemove() {
  super.onRemove() // call 'onRemove' method of the base class
}
```
Thing-Editor performs an automatic check for the call of the base *onRemove* method to detect development errors early.

Since Thing-Engine uses [Pooling](Custom-Components#pool) for all screen objects, when developing components, it is necessary to ensure that in the *onRemove* method, fields and data references that may affect the logic and behavior of the object in its "next life" are cleared. Keeping references to screen objects is especially dangerous and can cause difficult-to-catch errors, so Thing-Editor has added special validation of references to screen objects left in the object's fields after its removal. When attempting to access such a reference in the "next life", an [error message about accessing an outdated reference](Error-Messages#10041) will be thrown, which helps track uncleared references and add their clearing to the *onRemove* method.
_____________________________________________

#### _onRenderResize()
This method is triggered when the size or orientation of the game screen changes. Adding this method to a game object makes sense only in projects with a dynamic screen size (See project setting [dynamicStageSize](#dynamicStageSize)) or projects with automatic screen orientation (See project setting [screenOrientation](ProjectSettings#screenorientation--string)). When this method is called, the global values of the game screen width and height ([game.W](Game#w--number), [game.H](Game#h--number)) will contain the new screen sizes, and the global property [game.isPortrait](Game#isportrait--boolean) will contain information about the new screen orientation.
_____________________________________________

#### onLanguageChanged()
This method is triggered when the current game language is changed by calling the global method [L.setCurrentLanguage()](utils.L#lsetcurrentlanguagelanguageid--string). The *onLanguageChanged* method is necessary for objects that create dynamic text messages from text resources obtained by key from the [L](utils.L) method. For example, the built-in component [Text](components.Text) has this method and updates the text set through the [translatableText](#translatableText) property.
_____________________________________________

#### _onDisableByTrigger()
This method is triggered when the parent component [Trigger](components.Trigger), if any, in the object's parent chain, transitions to an inactive state. It may be useful when developing interactive (clickable) objects.

Scene Editing Time Methods
----------------------------

The methods described in this section are responsible only for the behavior of the object during scene editing in the game editor. The declarations of these methods should be enclosed in [conditional compilation tags](Custom-Components#tags), as they are not used in the release or debug game build (outside the game editor).

#### __EDITOR_onCreate()
This method is called after a new instance of this component is added to the scene through the [Classes](editor.Classes) window. It is not called when adding a prefab to the scene or pasting an object from the clipboard.
_____________________________________________
#### __beforeDestroy()
This method is called when the object is removed from the scene, both during scene editing and when the scene is running. The [onRemove](Custom-Components#onremove) method, on the other hand, is a game logic method and is called only when the object is removed while the scene is running.
_____________________________________________
#### __onSelect()
Triggered when the object is selected in the scene tree.
_____________________________________________
#### __onUnselect()
Triggered when the object is deselected.
_____________________________________________
#### __onChildSelected()
Triggered when any child object is selected.
_____________________________________________
#### __beforeSerialization()
Called before saving the scene to a file (before scene serialization). Allows clearing data or child hierarchy that should not be saved to the file.

> Serialization is the process of converting a scene into a set of data suitable for storage in a file, with the ability to subsequently restore the scene's state from this data. Since the undo/redo mechanism [undo/redo](editor.MainMenu#undo-redo) uses serialization, methods related to serialization are called after any scene editing, and methods related to deserialization are called when any action is undone or redone with the *Ctrl + Z*, *Ctrl + Y* keys.
_____________________________________________
#### __afterSerialization()
Called after saving the scene to a file (after scene serialization).
_____________________________________________
#### __beforeDeserialization()
Called before loading the scene from a file (before scene deserialization).
_____________________________________________
#### __afterDeserialization()
Called after loading the scene from a file (after scene deserialization).
_____________________________________________
#### __goToPreviewMode()
Called when the "Preview" button is pressed in the properties editor, the descriptor of which is generated by the [makePreviewModeButton](Fields-Overview#makepreviewmodebutton--title--string-helpurl--string) method.
_____________________________________________
#### __exitPreviewMode()
Called when exiting preview mode. More about the preview mode button: [makePreviewModeButton](Fields-Overview#makepreviewmodebutton--title--string-helpurl--string).

> <a id="custom-scenes-methods" class="anchor" href="#custom-scenes-methods" aria-hidden="true"></a>
Game Methods of a Custom Scene
----------------------------
In addition to the methods described above, the scene has several methods specific only to scenes. These methods manage the scene's lifecycle and interaction with the player.

#### onShow()
The method is triggered when the scene appears on the screen.
> If the project uses [sounds with delayed loading](editor.Sounds#loading), then for such sounds, if they are planned to be used in this scene, preloading should be called (method [Lib.preloadSound](Lib#libpreloadsoundsoundid--string)).

The scene can appear on the screen both for the first time and again when it returns from the [scenes stack](Development-Basics#scenes-stack).
An indefinite time may pass between the *onShow* method call and the first call of the scene's *update* method if there are objects on the scene requiring resource loading, or the current fader [game.currentFader](Game#currentfader--displayobject) has [SceneLinkedPromise](components.SceneLinkedPromise) objects attached to it.
_____________________________________________
#### onHide()
The method is triggered when the scene is hidden from the screen. The scene can be hidden both when it is closed (destroyed) and when it goes into the scenes stack when another scene opens on top of the current one.
_____________________________________________
#### onMouseDown(gameMouse, pixiEvent)
The method is triggered when the player presses the mouse button or touch screen.
**gameMouse** - a reference to the [game.mouse](Game#mouse) object containing simplified information about the current state of the game cursor on the scene.
**pixiEvent** - the original PIXI event [PIXI.interaction.InteractionEvent](http://pixijs.download/fix/color-utils-docs/docs/PIXI.interaction.InteractionEvent.html).
_____________________________________________
#### onMouseMove(gameMouse, pixiEvent)
The method is triggered when the game cursor moves across the scene. The arguments passed to this method match the arguments of the [onMouseDown](Custom-Components#onmousedowngamemouse-pixievent) method.
_____________________________________________
#### onMouseUp(gameMouse, pixiEvent)
The method is triggered when the player releases the mouse button or touch screen. The arguments passed to this method match the arguments of the [onMouseDown](Custom-Components#onmousedowngamemouse-pixievent) method.

<a id="pool" class="anchor" href="#pool" aria-hidden="true"></a>
Pooling Screen Objects
----------------------------

For memory optimization purposes, Thing-Engine uses Pooling (reuse) for all screen objects. When an object is removed from the screen, it is placed in a special storage - *Pool*. The next time a new object of a certain type needs to be created in the game, it first checks if there is a ready object of that type in the pool, and if such an object exists, it is used as newly created. All editable properties of such an object will be reset to the values set in the properties editor or to default values.
However, in addition to editable fields, the developer can create arbitrary properties for the object from *javascript*. The developer must independently monitor the clearing of such properties by initializing them in the [init](#init) method or clearing them in the [onRemove](Custom-Components#onremove) method.
> To track errors related to uncleared data, Thing-Editor has a mechanism to protect access to outdated references. When an object is created, all its properties are checked for references to screen objects left uncleared during its previous use. Such references are replaced with a special object that throws an [error](Error-Messages#10041) when attempting to access any of its properties.

Extended Object Data
----------------------------
In the game editor, each scene object requires storing additional information about the object necessary for scene editing. This information is taken outside the object to avoid overlapping with the object's game properties. To obtain this data, a global method is used:
### __getNodeExtendData ( displayObject ) : Object
This method returns an object containing fields of extended data. This object has the following reserved Thing-Editor properties:

#### childsExpanded : Boolean
Has a value of *true* if its child objects are currently expanded in the [scene tree](editor.SceneTree). The property is available for both reading and writing.
_____________________________________________
#### isSelected : Boolean
Has a value of *true* if the object is selected. This property is read-only.
_____________________________________________
#### hidePropsEditor : Boolean
Setting this field to *true* hides the properties editor for this object, but the object can be moved or rotated through the control elements of the [Viewport window](editor.Viewport). This field is used, for example, to hide vertex properties when editing a polygon in the [Shape](#shape) component.
_____________________________________________
#### rotatorLocked : Boolean
Setting this field to *true* hides the rotation control element in the [Viewport window](editor.Viewport) for this object.
_____________________________________________
#### hidden : Boolean
Setting this field to *true* makes the object invisible in the scene tree. It is used to hide service objects generated by components as preview objects.
_____________________________________________
#### noSerialize : Boolean
Setting this field to *true* disables saving the object to a file during serialization. It is used to prevent saving service objects generated by components as preview objects to a file. Setting this flag is not required if the [hidden](#hidden) flag is already set.
_____________________________________________
#### isPreviewObject : Boolean
Has a value of *true* if this object is a [prefab](Development-Basics#prefab) currently open for editing. More details: [Editing Prefabs](Development-Basics#prefab).
_____________________________________________

[<- Previous Page](Development-Basics)
[Next Page ->](Fields-Overview)

Related Topics:
----------------------------
[Components](Components-Overview)

[Editable Fields](Fields-Overview)

[PIXI.js](https://www.pixijs.com/)

[ifdef-loader](https://github.com/nippur72/ifdef-loader)