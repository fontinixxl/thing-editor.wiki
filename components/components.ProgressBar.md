# [components](Components-Overview) : ![Component Icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/progress.png) ProgressBar

Inherits from [Container](components.Container), and includes all its properties.

**ProgressBar** - a component that allows displaying the value of a certain JavaScript variable or a property of a screen object as a scale or slider. Additionally, _ProgressBar_ can be made interactive, allowing the player to control the current value of the variable linked to the _ProgressBar_ object by dragging or clicking on the _ProgressBar_ object.

When added to the scene in the editor, _ProgressBar_ automatically creates three child objects named **bg**, **bar**, and **cap** (background, scale, slider). If needed, the developer can change their type to [Fill](components.Fill) or [NineSlicePlane](components.NineSlicePlane), or delete them. However, at least one of the child objects **bar** or **cap** must remain, otherwise, _ProgressBar_ will not work.

By default, _ProgressBar_ has interactivity enabled, allowing the player to control the position of the slider or scale. To disable interactivity, you need to disable the [interactive](components.Container#interactive) property of the _ProgressBar_ object.

_ProgressBar_ does not have a setting for its vertical or horizontal orientation. To get a horizontal _ProgressBar_, simply rotate it a quarter turn on the scene.

## Editable properties:

#### dataPath

Type: [data-path](Fields-Overview#data-path)

This field specifies the path to a JavaScript variable (or the path to an object property on the screen) that will serve as the current value. More about variable paths: [Data-Path Editor](editor.Properties#data-path) If the interactivity of this _ProgressBar_ object is enabled, the player can change the value of the specified variable by dragging the slider.

---

#### height

Type: [Number](Fields-Overview#Number)

Height of the _ProgressBar_ in pixels.

---

#### capMargin

Type: [Number](Fields-Overview#Number)

Slider margin in pixels from the top and bottom edges of the _ProgressBar_.

---

#### refreshInterval

Type: [Number](Fields-Overview#Number)

Interval in frames (60 frames equals 1 second), setting the frequency of checking the variable specified in [dataPath](#dataPath). And updating the slider value if it changes.

---

#### onChanged

Type: [call](Fields-Overview#call)

Field allowing you to bind an action that will be called when the value of the variable specified in [dataPath](#dataPath) changes.

---

#### afterSlide

Type: [call](Fields-Overview#call)

Field allowing you to bind an action that will be called at the end of the _ProgressBar_ value change by the player. See more [Callback Editor](editor.Properties#call)

---

#### max

Type: [Number](Fields-Overview#Number)

Maximum value.

---

#### min

Type: [Number](Fields-Overview#Number)

Minimum value.

---

#### step

Type: [Number](Fields-Overview#Number)

Value change step.

---

## Methods:

##### refreshNow ()

Updates the counter value from the variable specified in [dataPath](#dataPath) ignoring [refreshInterval](#refreshInterval).

---

[<- Previous page](components.NumberInput.md)
[Next page ->](components.Tilemap.md)

## Related topics:

[Data-Path Editor](editor.Properties#data-path)

[Properties inherited from Container](components.Container#name)

[Components](Components-Overview)

[Editable fields](Fields-Overview)

```

```
