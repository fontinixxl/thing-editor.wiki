# [components](Components-Overview) : ![Component Icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/orientation-trigger.png) OrientationTrigger

Inherits from [Container](components.Container), and includes all its properties.

Thing-Editor supports creating games that work in both portrait and landscape modes (see [project settings, screen orientation and sizes.](ProjectSettings#screenorientation--string), with automatic switching between these modes. **OrientationTrigger** is a container that switches its position depending on the current screen orientation. Properties for which mode switching is implemented: _x, y, alpha, rotation, scaleX, scaleY_. By editing these properties in landscape mode, you can switch the scene to portrait mode [switching Viewport orientation](editor.Viewport#---switch-screen-orientation-ctrl--o) and assign new values to these 5 properties. Now, when switching to landscape and back, these properties will switch their values. Thus, by wrapping screen objects in _OrientationTrigger_ you can control the position and visibility of these objects on the screen depending on the current orientation.

## Editable properties:

#### onPortrait

Type: [call](Fields-Overview#call)

A field that allows you to bind the call of an arbitrary method when the scene switches to portrait mode see [Callback editor](editor.Properties#call)

---

#### onLandscape

Type: [call](Fields-Overview#call)

A field that allows you to bind the call of an arbitrary method when the scene switches to landscape mode see [Callback editor](editor.Properties#call)

---

## Service fields:

---

#### Centralize

In the properties editor, this field is a button for quickly centralizing the object relative to its child objects. Added for convenience when editing the scene. In javascript, this field is not available.

---

##### landscapeX, landscapeY, landscapeAlpha, landscapeScaleX, landscapeScaleY, landscapeR, portraitX, portraitY, portraitAlpha, portraitScaleX, portraitScaleY, portraitR

Service fields, available in the properties editor for read-only. They store portrait and landscape values for switchable fields. Access to these fields from javascript is usually not necessary.

[<- Previous page](components.TextInput.md)
[Next page ->](components.Resizer.md)

## Related topics:

[Properties inherited from Container](components.Container#name)

[Components](Components-Overview)

[Callback editor](editor.Properties#call)

[project settings](ProjectSettings)

```

```
