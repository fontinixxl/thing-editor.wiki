# [components](Components-Overview) : ![Component Icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/fill.png) Fill

Inherits from [Sprite](components.Sprite), and includes all its properties.

**Fill** is a component that allows you to display an image with a cyclically repeating pattern. In addition, _Fill_ has built-in scrolling and wave animations that can be enabled and configured by editing the corresponding object properties.

> Important! For the cyclic repetition of the pattern to work, you need to set the [wrapping mode](editor.Textures#wrapping) for the corresponding texture, and the texture sizes used by the Fill component must be a power of two.

## Editable properties:

#### verticesX

Type: [Number](Fields-Overview#Number)

Number of vertices in width. Increasing this value makes sense only when the [wave effect](#xWaveAmp) is enabled. A too large value of this property may lead to a decrease in performance.

---

#### verticesY

Type: [Number](Fields-Overview#Number)

Number of vertices in height. Increasing this value makes sense only when the [wave effect](#yWaveAmp) is enabled. A too large value of this property may lead to a decrease in performance.

---

#### xRepeat

Type: [Number](Fields-Overview#Number)

Number of pattern repetitions in width. Usually, to keep the pattern size relative to the original image, you need to set the same values for _xRepeat_ and _scale.x_.

---

#### yRepeat

Type: [Number](Fields-Overview#Number)

Number of pattern repetitions in height. Usually, to keep the pattern size relative to the original image, you need to set the same values for _yRepeat_ and _scale.y_.

---

#### xShift

Type: [Number](Fields-Overview#Number)

Pattern shift along the _x_ axis. The value is set relative to the width of the original image.

---

#### yShift

Type: [Number](Fields-Overview#Number)

Pattern shift along the _y_ axis. The value is set relative to the height of the original image.

---

#### xShiftSpeed

Type: [Number](Fields-Overview#Number)

Scrolling speed of the pattern along the _x_ axis.

---

#### yShiftSpeed

Type: [Number](Fields-Overview#Number)

Scrolling speed of the pattern along the _y_ axis.

---

## Wave effect control fields:

---

#### xWaveAmp

Type: [Number](Fields-Overview#Number)

Wave amplitude along the _x_ axis. The value is set relative to the width of the original image.

---

#### xWaveStep

Type: [Number](Fields-Overview#Number)

Wave step along the _x_ axis. The value is set relative to the width of the original image.

---

#### xWavePhase

Type: [Number](Fields-Overview#Number)

Wave phase along the _x_ axis. The value is set relative to the width of the original image.

---

#### xWaveSpeed

Type: [Number](Fields-Overview#Number)

Wave speed along the _x_ axis. The value is set relative to the width of the original image.

---

#### yWaveAmp

Type: [Number](Fields-Overview#Number)

Wave amplitude along the _y_ axis. The value is set relative to the width of the original image.

---

#### yWaveStep

Type: [Number](Fields-Overview#Number)

Wave step along the _y_ axis. The value is set relative to the width of the original image.

---

#### yWavePhase

Type: [Number](Fields-Overview#Number)

Wave phase along the _y_ axis. The value is set relative to the width of the original image.

---

#### yWaveSpeed

Type: [Number](Fields-Overview#Number)

Wave speed along the _y_ axis. The value is set relative to the width of the original image.

---

#### transparentTop

Type: [Boolean](Fields-Overview#Boolean)

Assigning the value _true_ to this property enables transparency mode for the top horizontal row of polygons. The top edge becomes completely transparent.

---

#### transparentBottom

Type: [Boolean](Fields-Overview#Boolean)

Assigning the value _true_ to this property enables transparency mode for the bottom horizontal row of polygons. The bottom edge becomes completely transparent.

---

#### transparentLeft

Type: [Boolean](Fields-Overview#Boolean)

Assigning the value _true_ to this property enables transparency mode for the left vertical row of polygons. The left edge becomes completely transparent.

---

#### transparentRight

Type: [Boolean](Fields-Overview#Boolean)

Assigning the value _true_ to this property enables transparency mode for the right vertical row of polygons. The right edge becomes completely transparent.

---

## Methods:

#### cropLeftRight(leftSize : Number, rightSize : Number)

Crops the image on the left and right. The sizes of the cropped fields are set in pixels.

---

#### cropTopBottom(topSize : Number, bottomSize : Number)

Crops the image on the top and bottom. The sizes of the cropped fields are set in pixels.

---

[<- Previous page](components.Shape.md)
[Next page ->](components.Spawner.md)

## Related topics:

[Properties inherited from Sprite](components.Sprite#image)

[Components](Components-Overview)

[Editable fields](Fields-Overview)

```

```
