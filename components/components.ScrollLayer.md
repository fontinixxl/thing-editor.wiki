# [components](Components-Overview) : ![Component Icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/scroll.png) ScrollLayer

Inherits from [Container](components.Container), and includes all its properties.

**ScrollLayer** - a component that allows you to add a scroll area to the game. The current absolute position of the scroll area is determined by the current coordinates _x_, _y_ of the _ScrollLayer_ object, so when editing the scene it can only be at the 0, 0 coordinates. To move the _ScrollLayer_ object across the scene, you need to wrap it in a container and move this container instead of the _ScrollLayer_ object itself.

## Editable properties:

##### visibleArea

Type: [rect](Fields-Overview#rect)

A rectangular area defining the size of the "visible" part of the scroll area.
_ScrollLayer_ does not provide real clipping of the visible area, so additional wrapping of the scroll area in a [Scissors](components.Scissors) or [Mask](components.Mask) object may be needed.

---

##### fullArea

Type: [rect](Fields-Overview#rect)

A rectangular area defining the full size of the scroll area.

---

##### mouseHandler

Type: [data-path](Fields-Overview#data-path)

A text path pointing to the object that will be used to capture scroll gestures or mouse wheel. More about variable paths: [Data-Path editor](editor.Properties#data-path). The _interactive_ property of the specified object must be set to _true_, otherwise the user will not be able to scroll this area.

If the _mouseHandler_ field is left empty, scrolling will work for gestures on the entire game screen. This is useful for scroll areas occupying the entire screen.

---

##### desktopInertia

Type: [Number](Fields-Overview#Number)

Allows you to adjust the inertia strength for the scroll area on the Desktop platform. The default value corresponds to the most comfortable behavior.

---

##### mobileInertia

Type: [Number](Fields-Overview#Number)

Allows you to adjust the inertia strength for the scroll area on Mobile platforms. The default value corresponds to the most comfortable behavior.

---

##### bouncingBounds

Type: [Boolean](Fields-Overview#Boolean)

Enables or disables the "soft bounce" effect when reaching the edge of the scroll area.

---

## Properties available from Javascript:

##### relativeScrollX

Type: [Number](Fields-Overview#Number)

The current scroll position along the _x_ axis relative to the full width of the scroll area.

---

##### relativeScrollY

Type: [Number](Fields-Overview#Number)

The current scroll position along the _y_ axis relative to the full height of the scroll area.

---

##### isXScrollAvailable

Type: [Boolean](Fields-Overview#Boolean)

Read-only property.

Returns _true_ if the full width of the scroll area is greater than the visible width. Otherwise, scrolling along the _x_ axis is not possible.

---

##### isYScrollAvailable

Type: [Boolean](Fields-Overview#Boolean)

Read-only property.

Returns _true_ if the full height of the scroll area is greater than the visible height. Otherwise, scrolling along the _y_ axis is not possible.

---

## Methods:

##### scrollRight (_pow_ : [Number](Fields-Overview#Number) = 16)

Scrolls the scroll area to the right with the specified strength. To scroll to the left, you need to pass a negative value to the _pow_ parameter.

---

##### scrollDown (_pow_ : [Number](Fields-Overview#Number) = 16)

Scrolls the scroll area down with the specified strength. To scroll up, you need to pass a negative value to the _pow_ parameter.

---

##### scrollTo (object : DisplayObject, callback : Function, instantly : Boolean)

Scrolls the scroll area to the specified **object**, which must be a child object of the scroll area. **callback** - a function that will be called upon completion of the scrolling. The **instantly** parameter indicates whether the scrolling should occur instantly, without animation effect.

[<- Previous page](components.SelectionHighlighter.md)
[Next page ->](components.ClickOutsideTrigger.md)

## Related topics:

[Properties inherited from Container](components.Container#name)

[Components](Components-Overview)

```

```
