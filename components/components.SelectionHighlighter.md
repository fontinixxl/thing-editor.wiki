# [components](Components-Overview) : ![Component Icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/select.png) SelectionHighlighter

Inherits from [DSprite](components.DSprite), and includes all its properties.

**SelectionHighlighter** - a component designed to indicate the selection of a certain object on the screen.

_SelectionHighlighter_ requires the presence of four child corner elements named **lt, rt, lb, rb**, which correspond to the four corners. These elements will be positioned at the corners of the selected object.

## Properties available from Javascript:

#### selectedObject

Type: [DisplayObject]

The currently selected object.

---

## Methods:

#### select (object : DisplayObject | String | null)

Sets the selection on the screen object _object_ passed as a parameter.
If the method is called with an empty parameter, the selection will be removed, and _SelectionHighlighter_ will become invisible.
If a string is passed as a parameter, it will be used as a 'data-path' path to the target object.
When selecting an object for the _SelectionHighlighter_ object, the method [gotoLabelRecursive](components.MovieClip) is called with the label **'select'**.

[<- Previous page](components.NineSlicePlane.md)
[Next page ->](components.ScrollLayer.md)

## Related topics:

[Properties inherited from DSprite](components.DSprite#xSpeed)

[Editable fields](Fields-Overview)

```

```
