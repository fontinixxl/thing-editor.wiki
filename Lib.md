# Resource Library Lib

Before using the **Lib** module in _javascript_ code, it must be imported as follows:

```javascript
import Lib from "thing-editor/js/engine/lib.js";
```

---

## Static Methods:

#### Lib.loadPrefab(prefabName : String)

**Return Type:** DisplayObject

Returns a new instance of the [prefab](Development-Basics#prefab) as it appears in the prefab library. [More about working with prefabs](editor.Prefabs)

---

#### Lib.hasPrefab(prefabName : String)

**Return Type:** Boolean

Checks for the existence of a [prefab](Development-Basics#prefab) with the specified name. [More about working with prefabs](editor.Prefabs)

---

#### Lib.loadScene(sceneName : String)

**Return Type:** [Scene](components.Scene)

Returns a new instance of a scene or an existing instance for those scenes where the [isStatic](components.Scene#isstatic) property is set to _true_.

In usual cases, calling this method is not required. Transition between scenes is done by calling the [game.showScene(sceneName)](Game#showscene-scenename-string-fadertype--string--faderdefault) method. [More about scene management](Development-Basics#scenes-stack)

---

#### Lib.hasScene(sceneName : String)

**Return Type:** Boolean

Checks for the existence of a scene with the specified name. [More about working with scenes](editor.Scenes)

---

#### Lib.hasSound(soundId : String)

**Return Type:** Boolean

Checks for the existence of a sound in the project with the specified identifier. The sound identifier is the path to the sound file, without extension, starting from the '/snd/' folder in the project directory. [More about working with sound](editor.Sounds)

---

#### Lib.preloadSound(soundId : String)

**Return Type:** Boolean

Starts loading a sound with the specified identifier if the sound has not been loaded previously. Returns _true_ if the sound loading has started.

In Thing-Editor, each sound in the project can be set to load from the server. Calling the _Lib.preloadSound_ method makes sense for sounds with delayed loading. The call should be made in the [onShow](Custom-Components#onshow) method of the scene where the sound is planned to be used. The scene's [fader](Development-Basics#fader) will wait for the loading to complete for all sounds being loaded.
[More about working with sound](editor.Sounds)

---

#### Lib.hasTexture(imageId : String)

**Return Type:** Boolean

Checks for the existence of an image in the project with the specified identifier. The image identifier is the path to the image file starting from the '/img/' folder in the project directory.

---

#### Lib.getTexture(imageId : String)

**Return Type:** [PIXI.Texture](https://pixijs.download/dev/docs/PIXI.Texture.html)

Returns a texture by its name. This method is used in Thing-Engine to obtain a texture for a sprite based on the [Sprite.image](components.Sprite#image) field value.

Usually, using this method in game code is not required. The texture currently used by a sprite can be obtained through the [texture](https://pixijs.download/dev/docs/PIXI.Sprite.html#texture) property, inherited by _Thing-Engine_ components from PIXI classes, and assigning a texture to a sprite is best done by assigning its identifier to the [image](components.Sprite#image) property.

---

#### Lib.\_loadClassInstanceById(className : String)

**Return Type:** DisplayObject

Returns an instance of a class. The class name is determined by the **className** parameter. The class must be either one of the [built-in components of Thing-Editor](Components-Overview#components-list) or a custom component created by the developer (More: [Creating Custom Components](Custom-Components).

The difference in using this method to obtain a class instance, compared to calling the constructor with the keyword _new MyClass()_, lies in several points:

- if there is an existing instance of this class in the [object pool](Custom-Components#pool), this instance will be returned. A new instance will be created only if the object pool of this class is empty. (More about [object pooling](Custom-Components#pool)).
- editable fields of the returned instance will be assigned default values.
- the initialization method [init()](Custom-Components#init) will be called on the returned instance.

Creating class instances is rarely necessary in Thing-Engine. It is preferable to use [Lib.loadPrefab](Lib#libloadprefabprefabname--string), as this allows pre-defining the properties and nested hierarchy of the created object in the visual editor.

[<- Previous page](Game.md)
[Next page ->](utils/utils.L.md)

## Related Topics:

[Pooling of Screen Objects](Custom-Components#pool)

[Working with Prefabs](editor.Prefabs)

[Working with Sound Resources](editor.Sounds)

[Working with Images](editor.Textures)

[Working with Scenes](editor.Scenes)

[General Information for Javascript Developer](Development-Basics)

```

```
