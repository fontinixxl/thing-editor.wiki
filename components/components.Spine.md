# [components](Components-Overview) : ![Component Icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/spine.png) Spine

Inherits from [Container](components.Container), and includes all its properties.

**Spine** - a component that allows you to place an animation created in [Spine](https://esotericsoftware.com) on the scene.

To add Spine animations to the project, you need to copy the .json file and its resources into a subfolder of the project's **/img/** folder.

An example of using Spine animation can be found in the test project [thing-project-example](https://github.com/Megabyteceer/thing-project-example), which is installed together with Thing-Editor in the [installation instructions](/Megabyteceer/thing-editor#installation).

## Editable properties:

#### spineData

Type: [String](Fields-Overview#String)

In the property editor, this field is a dropdown list enumerating all available Spine resources in the project. In JavaScript, the value of this field is a string as it appears in the dropdown list (path to the .json file of the Spine resource).

---

#### currentAnimation

Type: [String](Fields-Overview#String)

Each Spine resource can contain several animations. In the property editor, this field is a dropdown list enumerating all available animations in the Spine resource specified in the [spineData](#spineData) field. In JavaScript, the value of this field is a string with the name of the animation.

---

#### isPlaying

Type: [Boolean](Fields-Overview#Boolean)

Starts/stops the playback of the Spine animation.

---

#### loop

Type: [Boolean](Fields-Overview#Boolean)

Enables/disables looping of the Spine animation.

---

#### speed

Type: [Number](Fields-Overview#Number)

Playback speed of the Spine animation.

---

#### mixDuration

Type: [Number](Fields-Overview#Number)

Time for smooth transition between animations.

---

#### tint

Type: [Number](Fields-Overview#Number)

Property responsible for color correction of the _Spine_ object.

---

#### tintR

Type: [Number](Fields-Overview#Number)

Property added in Thing-Editor to control the **tint** part responsible for the red (Red) color.

---

#### tintG

Type: [Number](Fields-Overview#Number)

Property added in Thing-Editor to control the **tint** part responsible for the green (Green) color.

---

#### tintB

Type: [Number](Fields-Overview#Number)

Property added in Thing-Editor to control the **tint** part responsible for the blue (Blue) color.

---

#### useParentTint

Type: [Boolean](Fields-Overview#Boolean)

When this option is enabled, the _Spine_ object continuously assigns its [tint](#tint) value to the parent's _tint_. This allows animating the color of the _Spine_ object through the animation of the parent [MovieClip](components.MovieClip).

---

#### spinesPooling

Type: [Boolean](Fields-Overview#Boolean)

Enables pooling of spine content. When a spine object is removed, it will be saved in the pool and reused if necessary.

---

## Methods:

##### setCurrentAnimation (animationName : String)

Sets the value for the [currentAnimation](#currentAnimation) field.

---

##### play ()

Starts the playback of the animation.

---

##### playIfDifferent ()

Starts the playback of the animation if it is not currently playing.

---

##### stop ()

Stops the playback of the animation.

---

##### hackTextureBySlotName (slotName: String, texture: PIXI.Texture | string)

Replaces the texture of the slot named **slotName** with the texture **texture**. If **texture** is a string, it assumes it is a path to the texture and uses [getValueByPath](utils#getvaluebypathpath--string-_this--object).

---

##### Spine.allocatePool (spineDataName : String, count : Number)

Static method.
Creates several instances of Spine in the pool. **spineDataName** is the text name of the resource. The value of **spineDataName** matches the value of the [spineData](#spineData) field. **count** specifies the number of objects to be created.

---

##### Spine.clearPool (spineDataName : String)

Clears the pool of spine resources. If **spineDataName** is specified, only resources for that spine resource are cleared. The value of **spineDataName** matches the value of the [spineData](#spineData) field.

> When clearing the pool, Spine objects currently present on the scene may be retained.

---

[<- Previous page](components.HTMLOverlay.md)
[Next page ->](components.SceneLinkedRequest.md)

## Related topics:

[Properties inherited from Container](components.Container#name)

[Components](Components-Overview)

[Editable fields](Fields-Overview)

[Spine animation](https://esotericsoftware.com)

```

```
