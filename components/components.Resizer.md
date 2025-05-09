# [components](Components-Overview) : ![Component Icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/resizer.png) Resizer

Inherits from [Container](components.Container), and includes all its properties.

Thing-Editor supports the creation of games with a dynamic screen size (see [project settings, screen orientation, and sizes.](ProjectSettings#screenorientation--string). **Resizer** is a container that maintains its position and scale relative to the current screen proportions. Its position on the x, y axis can be set as a percentage of the screen width and height, and its scale on the x, y axis can be linked to the ratio of the current screen height and width to the target screen height and width set in the [project settings](ProjectSettings#width--number).

Using the _Resizer_ container makes sense only in projects with a dynamic screen size. See [project settings](ProjectSettings).

## Editable properties:

#### resizeX

Type: [Boolean](Fields-Overview#Boolean)

Enabling this field to _true_ links the _scale.x_ of this container to the ratio of the current screen width to the screen width set in the project settings.

---

#### resizeY

Type: [Boolean](Fields-Overview#Boolean)

Enabling this field to _true_ links the _scale.y_ of this container to the ratio of the current screen width to the screen width set in the project settings.

---

#### relativeX

Type: [Boolean](Fields-Overview#Boolean)

Enabling this field to _true_ enables this container's relative position on the x-axis. The field [xPos](#xPos) then becomes visible for editing.

---

#### xPos

Type: [Number](Fields-Overview#Number)

The relative position of the container on the x-axis. The field can take a value from 0 to 1, where 0 is the left edge of the screen, 1 is the right edge of the screen, 0.5 is the middle of the screen.

---

#### relativeY

Type: [Boolean](Fields-Overview#Boolean)

Enabling this field to _true_ enables this container's relative position on the y-axis. The field [yPos](#yPos) then becomes visible for editing.

---

#### yPos

Type: [Number](Fields-Overview#Number)

The relative position of the container on the y-axis. The field can take a value from 0 to 1, where 0 is the top edge of the screen, 1 is the bottom edge of the screen, 0.5 is the middle of the screen.

[<- Previous page](components.OrientationTrigger.md)
[Next page ->](components.NumberInput.md)

## Related topics:

[Properties inherited from Container](components.Container#name)

[Components](Components-Overview)

[project settings](ProjectSettings)

```

```
