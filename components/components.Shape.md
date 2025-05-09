# [components](Components-Overview) : ![Component Icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/shape.png) Shape

Inherits from [Container](components.Container), and includes all its properties.

**Shape** - a component inheriting from [pixi.js Graphics](https://pixijs.download/dev/docs/PIXI.Graphics.html), allowing the display of geometric shapes on the screen.

<a id="shape-as-hit-area" class="anchor" href="#shape-as-hit-area" aria-hidden="true"></a>

##### Changing the Clickable Area Shape Using the Shape Component

In games, there is often a need to set the shape of the clickable area for a certain object (most often for a button). To do this in Thing-Editor, simply add a child object Shape with the [isItHitArea](#isItHitArea) property enabled to the button or another object. In this case, the Shape will be visible only in edit mode, and when the game is launched, the Shape will become invisible and will set the parent's [hitArea](https://pixijs.download/dev/docs/PIXI.Container.html#hitArea) according to its shape.

## Editable properties:

#### shape

Type: [String](Fields-Overview#String)

This property specifies what shape the Shape object will have. In the property editor, this field is a dropdown list.
Available values:

- 'Rect' - rectangle
- 'Round Rect' - rectangle with rounded corners
- 'Circle' - circle
- 'Ellipse' - oval
- 'Polygon' - arbitrary polygon.

In _polygon_ mode, child objects - vertices - are temporarily added to _Shape_. The shape of the polygon is set by moving, copying, and deleting these vertices. Manipulations with vertices are carried out exactly as with other scene objects. [More about manipulating scene objects](editor.Viewport#objects-manipulation).

---

#### width

Type: [Number](Fields-Overview#Number)

Sets the width of the shape. Depending on the value set in the [shape](#shape) field, this field may be unavailable.

---

#### height

Type: [Number](Fields-Overview#Number)

Sets the height of the shape. Depending on the value set in the [shape](#shape) field, this field may be unavailable.

---

#### shapeRadius

Type: [Number](Fields-Overview#Number)

The radius of corner rounding or the radius of the circle. Depending on the value set in the [shape](#shape) field, this field may be unavailable.

---

#### shapeLineWidth

Type: [Number](Fields-Overview#Number)

Line thickness.

---

#### shapeLineColor

Type: [Number](Fields-Overview#Number)

Line color. In the property editor, this value is displayed in hexadecimal form. The field has a Number type, so there is no need to add a # sign at the beginning of this field.

---

#### shapeLineAlpha

Type: [Number](Fields-Overview#Number)

Line color.

---

#### shapeLineAlignment

Type: [Number](Fields-Overview#Number)

Line alignment relative to the fill.

---

#### shapeFillColor

Type: [Number](Fields-Overview#Number)

Fill color. In the property editor, this value is displayed in hexadecimal form. The field has a Number type, so there is no need to add a # sign at the beginning of this field.

---

#### isItHitArea

Type: [Boolean](Fields-Overview#Boolean)

Setting this field to _true_ turns Shape into a hitArea for its parent object. [More](components.Shape#shape-as-hit-area)

[<- Previous page](components.Label.md)
[Next page ->](components.Fill.md)

## Related topics:

[Properties inherited from Container](components.Container#name)

[Components](Components-Overview)

[Editable fields](Fields-Overview)

[PIXI.Graphics](https://pixijs.download/dev/docs/PIXI.Graphics.html)

```

```
