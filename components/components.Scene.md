# [components](Components-Overview) : ![Component Icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/scene.png) Scene

Inherits from [Container](components.Container), and includes all its properties.

**Scene** - a component that serves as the root element for game (and non-game) scenes. Thing-Engine supports the presence of multiple scenes in the game and transitions between them, with automatic dynamic loading and unloading of resources. At any given time, one of the scenes is on the screen, which is the current one. (For more details, see [Scene and Modal Object Management.](Development-Basics#flow))

The _name_ property of the scene is locked for changes and always matches the name under which this scene is saved in the library to avoid confusion. Moreover, the scene name is used in the internal mechanisms of Thing-Engine for managing the lifecycle of scenes.

## Editable properties:

#### isStatic

Type: [Boolean](Fields-Overview#Boolean)

A field that controls the lifecycle of the scene. Thing-Engine transitions between scenes through a scene stack (for more details, see [Scene and Modal Object Management.](Development-Basics#flow)). When transitioning to a certain scene B, the current scene A is placed in the scene stack, and when scene B is closed, scene A, which is at the top of the stack, returns to the screen. This allows for organizing a navigation tree through scenes, with deep diving into the scene tree and returning back to the start screen or game menu. Usually, when a scene is closed, it is destroyed, and all objects present in it are released. However, some scenes may require saving their state when returning to them. For such scenes, it is enough to set the isStatic flag in the property editor. Static scenes are not destroyed upon closing but are stored in memory. Upon subsequent entry into such a scene, its existing instance will be displayed on the screen as it was upon exit. An example of such a case could be a game upgrade shop, which can be entered from many places, and each time you enter, you need to remember which item the player chose or which section of the shop they were in.

---

#### isNoStackable

Type: [Boolean](Fields-Overview#Boolean)

A field that controls the lifecycle of the scene. Thing-Engine transitions between scenes through a scene stack (for more details, see [Scene and Modal Object Management.](Development-Basics#flow)). NoStackable scenes are not placed in the scene stack and are destroyed immediately upon closing the current NoStackable scene or when opening a new scene over the current NoStackable scene. This is useful for CutScenes (introductory, plot scenes) that appear before the start of a level, when upon closing the level, you need to return to the game menu, not to the CutScene.

---

#### backgroundColor

Type: 'color'(Fields-Overview#color)

The background color for the scene. The value of this property is numeric, but in the property editor, it is displayed as a ColorPick button.

---

#### faderType

Type: [String](Fields-Overview#String)

Sets the transition effect between scenes. As soon as Thing-Engine receives a command to transition to a new scene or close the current scene, a special animation clip MovieClip fader first appears on the screen, which smoothly shades the screen. In the shaded state, it triggers the scene change and then smoothly opens the new scene to the player. The _faderType_ field is a dropdown list with all the faders available in the project. For JavaScript code, this field stores a string with the fader's name. [More about creating faders.](Development-Basics#fader-flow)

---

#### all

Type: [Object]

Not displayed in the scene property editor and is intended for access from JavaScript code.

This property stores references to all named objects in the scene. It allows you to access any object in the scene without needing to search for it in the scene hierarchy. This field is not maintained in an up-to-date state during the scene's lifecycle, only before and after the _init_ method call. If you need to update references to all objects in the scene at some point, call the scene method \_refreshAllObjectRefs(). Although not documented separately, it is officially supported for developer use.

In development mode, the _all_ object has a validation mechanism that throws an error when trying to access an object that is not in the scene, or an object whose name appears more than once in the scene, or an object that was present in the scene during initialization but was removed during the scene's lifecycle. These checks are added to identify development errors at the moment they occur. In the final game build, these checks are absent. To check the presence of a reference with a given name in _all_, use the `all.hasOwnProperty('object-name')` construct.

---

> Additionally, the _Scene_ component has several methods available for overriding in _JavaScript_. These methods are described in the section [Developing Custom Scenes](Custom-Components#custom-scenes-methods).

[<- Previous page](components.FlyText.md)
[Next page ->](components.MobileJoystick.md)

## Related topics:

[Scenes Window](editor.Scenes)

[Scene and Modal Object Management.](Development-Basics#flow)

[Properties inherited from Container](components.Container#name)

[Developing Custom Scenes](Custom-Components)

[Editable Fields](Fields-Overview)

```

```
