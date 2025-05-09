# [components](Components-Overview) : ![Component Icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/html.png) HTMLOverlay

Inherits from [ScrollLayer](components.ScrollLayer) and includes all its properties.

**HTMLOverlay** - a component that allows displaying HTML content on the scene.

_HTMLOverlay_ does not embed HTML content directly into the scene. It only places HTML over the entire scene. The size and position of the HTML block correspond to the size and position of the _HTMLOverlay_ object on the game screen.

The most suitable use for _HTMLOverlay_ is displaying game descriptions in a pop-up window.

In scene editing mode, HTML content is not displayed on the screen. HTML content is only displayed when the scene is executed.

## Editable properties:

##### innerHTML

Type: [String](Fields-Overview#String)

HTML text that needs to be displayed on the screen.

It is more convenient to assign a value to this field from JavaScript code, as the property editor is not suited for editing large texts.

Any tags in this field are not escaped, so be careful when assigning unverified data to this field. [More about Cross Site Scripting vulnerability](https://www.google.com/search?q=xss+attack)

---

##### handleScroll

Type: [Boolean](Fields-Overview#Boolean)

By default, _HTMLOverlay_ takes responsibility for scrolling text by the player; this is why _HTMLOverlay_ inherits properties from [ScrollLayer](components.ScrollLayer).

If for some reason you need to disable the built-in scrolling of _HTMLOverlay_, set the _handleScroll_ field to _false_.

---

##### mouseHandler

Type: [data-path](Fields-Overview#data-path)

Text path pointing to the object that will be used to capture scroll gestures or mouse wheel. More about variable paths: [Data-Path editor](editor.Properties#data-path). The _interactive_ property of the specified object must be set to _true_, otherwise the user will not be able to scroll this scroll area.

If the _mouseHandler_ field is left empty, scrolling will work for gestures on the entire game screen. This is useful for scroll areas occupying the entire screen.

---

##### zIndex

Type: [Number](Fields-Overview#Number)

Sets the CSS z-index that will be assigned to the displayed HTML block. This property cannot be used to move the block within the game scene. The field is added to resolve possible conflicts with other HTML elements that the developer might add to the page by other means.

---

##### className

Type: [String](Fields-Overview#String)

Sets the class name that will be assigned to the displayed HTML block.

---

##### fadeSpeed

Type: [Number](Fields-Overview#Number)

The speed of appearance/disappearance of the HTML block from the screen in seconds.

[<- Previous page](components.MobileJoystick.md)
[Next page ->](components.Spine.md)

## Related topics:

[Properties inherited from ScrollLayer](components.ScrollLayer)

[Components](Components-Overview)

[project settings](ProjectSettings)

```

```
