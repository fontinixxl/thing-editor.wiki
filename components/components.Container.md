# [components](Components-Overview) : ![Component Icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/container.png) Container

**Container** - the simplest component in Thing-Editor. Container is a class directly taken from [pixi.js](https://pixijs.download/dev/docs/PIXI.Container.html)

Container is invisible on the screen and is used to group other components into groups (layers).

## Editable properties:

#### name

Type: [String](Fields-Overview#String)

The name of the object. Used to access scene elements by name from javascript code, or simply for convenience when navigating the [scene tree](editor.SceneTree) in the editor. Additionally, objects that are named become visible in the [editor path for reference fields](editor.Properties#data-path).

> Objects whose names start with triple underscores \_\_\_ are considered auxiliary objects (guides) that help layout the scene during editing. Such objects are removed from the game at launch. This also applies to the names of all game resources, including prefabs, scenes, sounds, and images.

> Objects whose names start with double underscores \_\_ are considered debug objects (e.g., buttons that enable debug cheats). Such objects are removed from the release build of the game but remain when the game is launched in the editor and in the debug build of the game. This also applies to the names of all game resources, including prefabs, scenes, sounds, and images.

---

#### x

Type: [Number](Fields-Overview#Number)

The horizontal position of the object.

---

#### y

Type: [Number](Fields-Overview#Number)

The vertical position of the object.

---

#### rotation

Type: [Number](Fields-Overview#Number)

The rotation of the object in radians.

---

#### alpha

Type: [Number](Fields-Overview#Number)

The transparency of the object.

---

#### visible

Type: [Boolean](Fields-Overview#Boolean)

Makes the object visible or invisible.

---

#### interactive

Type: [Boolean](Fields-Overview#Boolean)

The clickability of the object. More details in the [PIXI documentation](https://pixijs.download/dev/docs/PIXI.Container.html#interactive). By default, this field is disabled #### false#### for all components except [Button](components.Button), so any sprite added to the scene will be clicked through by the player, and the click will trigger on the button hidden under the sprite. To make the sprite not pass the click, set the _interactive_ property to _true_. A regular sprite has a clickable shape in the form of a rectangle. To change the clickable shape (HitArea) of a button or sprite, use the component [Shape as hit area](components.Shape#shape-as-hit-area).

---

#### \_\_lockSelection

Type: [Boolean](Fields-Overview#Boolean)

A service field that makes the element unselectable by clicking on the scene in the [viewport](editor.Viewport). The value of this field is saved in the scene file but is cut out in the release build of the game, like any editable field whose name starts with double underscores. [More details](editor.Timeline#Action).

---

#### \_\_hideChildren

Type: [Boolean](Fields-Overview#Boolean)

A service field that hides the child objects of the component in the [scene tree](editor.SceneTree). Clicking on such an object in the [Game Screen Window](editor.Viewport) selects this object, not one of its child components. Setting this property to _true_ allows you to "protect" the internals of the container from accidental changes and hides excessive detail of the game scene.

---

#### \_\_\_id

Type: [Number](Fields-Overview#Number)

A service field introduced to facilitate debugging. The value of this field is generated automatically and displayed in the [scene tree](editor.SceneTree). The value of the field can change between game launches, during scene transitions, and retains its value only within the execution of the scene. This field does not appear in the final build of the game. The value of this field is temporary and is not saved in the scene file, like any editable field whose name starts with triple underscores [more details](Fields-Overview#name).

## Transformation properties:

#### scale.x

Type: [Number](Fields-Overview#Number)

The horizontal scaling of the object. 1 is the default value at which the object has its actual width.

> The scale.x field is a nested field, to ensure compatibility with the "flat" property editor, Thing-Editor adds a component alias (getter and setter) with the name #### scale.x#### [more details](editor.Timeline#Action).

---

#### scale.y

Type: [Number](Fields-Overview#Number)

The vertical scaling of the object. 1 is the default value at which the object has its actual height.

---

#### skew.x

Type: [Number](Fields-Overview#Number)

The horizontal skew of the object.

---

#### skew.y

Type: [Number](Fields-Overview#Number)

The vertical skew of the object.

---

#### pivot.x

Type: [Number](Fields-Overview#Number)

The horizontal offset of the pivot point. The pivot point is the point relative to which the object and its child objects are transformed.

---

#### pivot.y

Type: [Number](Fields-Overview#Number)

The vertical offset of the pivot point.

---

#### isCanBePressed

Type: [Boolean](Fields-Overview#Boolean)

A read-only property accessible only from javascript code. Determines whether the object can be pressed by the player at the moment. This property checks the [interactive](components.Container#interactive) field of this object and the _interactiveChildren_ fields of all parent objects. If [interactiveChildren](https://pixijs.download/dev/docs/PIXI.Sprite.html#interactiveChildren) of at least one parent is _false_, the property will return _false_. Additionally, this field takes into account the scene's lifecycle. A scene in the closing state blocks player interaction with its objects. The _isCanBePressed_ property is widely used in interactive components inheriting from _Container_, such as [Button](components.Button), [ScrollLayer](components.ScrollLayer), and others.

---

## Methods:

#### remove()

Removes the object from the scene and sends it and all its child objects to the [object pool](Custom-Components#pool). An invisible placeholder object - [RemoveHolder](RemoveHolder) is added in place of the removed object, temporarily holding the place in the parent's children array to avoid skipping updates for the next child object.

---

#### removeWithoutHolder()

Removes the object from the scene and sends it and all its child objects to the [object pool](Custom-Components#pool). The difference from [remove()](#remove) is that no temporary placeholder [RemoveHolder](RemoveHolder) is added in place of the removed object.

---

#### detachFromParent()

Detaches the object from its parent.

---

#### findChildByName(name : String)

**Return type:** DisplayObject

Recursively searches for an object with the given name among all child objects of the container, including nested ones.

> In the editor, this method additionally checks for more than one object with the given name to avoid errors during development. If more than one object is found, error [10006](Error-Messages#10006) will be thrown. In the final build of the game, such a check is not performed.

---

#### findChildrenByName(name : String)

**Return type:** Array\<DisplayObject\>

Recursively searches for objects with the given name among all child objects of the container, including nested ones.

---

#### findChildrenByType(c: DisplayObjectConstructor)

**Return type:** Array\<DisplayObject\>

Recursively searches for objects of the given type and types inherited from the given one among all child objects of the container, including nested ones.

---

#### findParentByType(c: DisplayObjectConstructor)

**Return type:** DisplayObject

Searches for a parent object of the given type.

---

#### addFilter(filter : PIXI.filter)

Adds a filter to the object's [filters](https://pixijs.download/dev/docs/PIXI.Container.html#filters). This method is used in Thing-Editor to add an outline effect to selected objects.

---

#### removeFilter(filter : PIXI.filter)

Removes a filter from the object's [filters](https://pixijs.download/dev/docs/PIXI.Container.html#filters).

---

#### forAllChildren(callback : Function<DisplayObject>)

Recursively calls the callback function for each child element of the container, including nested ones.

---

#### getGlobalRotation()

**Return type:** Number

Returns the absolute rotation of the object relative to the [game.stage](Game#stage--container) container.

---

#### getScenePosition(to : [PIXI.Point](https://pixijs.download/dev/docs/PIXI.Point.html), skipUpdate = false)

**Return type:** [PIXI.Point](https://pixijs.download/dev/docs/PIXI.Point.html)

Returns the absolute position of the object relative to the [game.stage](Game#stage--container) container. The method is similar to the inherited PIXI [getGlobalPosition](https://pixijs.download/dev/docs/PIXI.Container.html#getGlobalPosition). However, since the [game.stage](Game#stage--container) container may be rotated on a mobile device if the [project orientation settings](ProjectSettings#screenorientation--string) do not match the current orientation of the mobile screen.

---

#### getRootContainer()

**Return type:** DisplayObject

Returns the topmost parent object up to the [game.stage](Game#stage--container).

---

#### gotoLabelRecursive (_labelName_ : [String](Fields-Overview#String))

A method closely related to the MovieClip component, so its description is in the [MovieClip](components.MovieClip) section.

---

> Additionally, the _Container_ component has several methods that do not require a developer's call but are available for overriding in _javascript_. These methods are described in the [Custom Components Development](Custom-Components) section.

[<- Previous page](components/Components-Overview.md)
[Next page ->](components.Sprite.md)

## Related topics:

[Components](Components-Overview)

[Editable fields](Fields-Overview)

[PIXI.js Container](https://pixijs.download/dev/docs/PIXI.Container.html)

```

```
