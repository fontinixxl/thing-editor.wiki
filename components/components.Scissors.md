# [components](Components-Overview) : ![Component Icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/scissor.png) Scissors

Inherits from [Container](components.Container), and includes all its properties.

**Scissors** - a component that allows you to clip the visible area of a container in the shape of a rectangle.

> Compared to [Mask](components.Mask), _Scissors_ creates significantly less rendering load. It is recommended to use _Scissors_ instead of _Mask_ wherever possible.

> The disadvantage of _Scissors_ is its incompatibility with [pixi.js filters](https://pixijs.io/pixi-filters/docs/). If the parent or child object of _Scissors_ has a filter, then the clipping of the visible area will not work correctly. In Thing-Editor, a stroke filter is used to highlight the currently selected object. Because of this, when selecting an object located in the hierarchy of a _Scissors_ object, clipping does not work until the selection is removed. To work around this problem, you can use the Hide-Helpers option (Ctrl + H) (more details [working with Viewport](editor.Viewport#hide-helpers-ctrl--h)), which disables the stroke of the selected object.

## Editable properties:

#### state

Type: [rect](Fields-Overview#rect)

Sets the dimensions of the clipping area.

---

#### enabled

Type: [Boolean](Fields-Overview#Boolean)

Disables/enables clipping.

---

## Methods:

#### enable ()

A method that sets the [enabled](#enabled) field to _true_ and enables clipping.

---

#### disable ()

A method that sets the [enabled](#enabled) field to _false_ and disables clipping.

[<- Previous page](components.StaticTrigger.md)
[Next page ->](components.Mask.md)

## Related topics:

[Properties inherited from Container](components.Container#name)

[Mask](components.Mask)

[Components](Components-Overview)

```

```
