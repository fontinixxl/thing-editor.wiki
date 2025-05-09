# [components](Components-Overview) : ![Component Icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/text.png) Text

Inherits from [Sprite](components.Sprite), and includes all its properties except _image_.

**Text** - static text visible on the game screen, using the browser's font. Text is a class directly taken from [pixi.js](https://pixijs.download/dev/docs/PIXI.Text.html)

_Text_ supports multilingualism (localization). [More details](editor.Text)

Thing-Editor extends the standard _pixi Text_ with several properties for its compatibility with the property editor. Additionally, for center-aligned text, Thing-Editor rounds the pivot to ensure that text fields with odd sizes do not blur due to WebGL features.

## Editable properties:

#### text

Type: [String](Fields-Overview#String)

String value responsible for what text will be displayed on the game screen. The field is directly inherited from [pixi](https://pixijs.download/dev/docs/PIXI.Text.html#text)

---

#### translatableText

Type: [String](Fields-Overview#String)

Thing-Editor supports multilingual projects [More details](editor.Text). This field determines which text string from the text resources will be displayed on the game screen. In the property editor, this field appears as a dropdown list with all the text resources available in the project. More details: [Text Resource Editor](editor.Text)

---

## Style fields:

#### style.fontSize

Type: [Number](Fields-Overview#Number)

Font size. The field is a wrapper for [pixi TextStyle.fontSize](https://pixijs.download/dev/docs/PIXI.TextStyle.html)

---

#### style.align

Type: [String](Fields-Overview#String)

Text field alignment by width. In the property editor, this field appears as a dropdown list with available alignment options. In addition to being a wrapper for [pixi TextStyle.align](https://pixijs.download/dev/docs/PIXI.TextStyle.html), in Thing-Editor this field controls the anchor point of the text object, allowing text to be aligned relative to the anchor point.

---

#### verticalAlign

Type: [String](Fields-Overview#String)

Text field alignment by height. In the property editor, this field appears as a dropdown list with available alignment options.

---

#### style.fill

Type: [String](Fields-Overview#String)

Text fill color. The field is a wrapper for [pixi TextStyle.fill](https://pixijs.download/dev/docs/PIXI.TextStyle.html). Values valid for CSS colors are supported. #FFFFFF, red, rgb(122,122,140). To use gradient fill, add several color values separated by commas.

---

#### style.fillGradientStops

Type: [String](Fields-Overview#String)

This field controls the fill gradient [style.fill](#style.fill) and is activated if more than one color component is specified in the fill separated by commas. More about gradients in _PIXI_ [pixi gradients](https://pixijs.download/dev/docs/PIXI.TextStyle.html#fillGradientStops). Numeric values in this field are specified separated by commas.

---

#### style.strokeThickness

Type: [Number](Fields-Overview#Number)

Text stroke thickness. The field is a wrapper for [pixi TextStyle.strokeThickness](https://pixijs.download/dev/docs/PIXI.TextStyle.html).

---

#### style.stroke

Type: [String](Fields-Overview#String)

Stroke color. The field is a wrapper for [pixi TextStyle.stroke](https://pixijs.download/dev/docs/PIXI.TextStyle.html). Values valid for CSS colors are supported. #FFFFFF, red, rgb(122,122,140). The field is active only if the value of the field [strokeThickness](#strokeThickness) is greater than zero.

---

#### style.fontFamily

Type: [String](Fields-Overview#String)

Font of the text field. The field is a wrapper for [pixi TextStyle.fontFamily](https://pixijs.download/dev/docs/PIXI.TextStyle.html). Values valid for the [CSS font-family](https://developer.mozilla.org/en-US/docs/Web/CSS/font-family) property are supported. If this field is empty, the [default project font](ProjectSettings#defaultfont--string) will be used.

---

#### style.fontWeight

Type: [String](Fields-Overview#String)

Font of the text field. The field is a wrapper for [pixi TextStyle.fontWeight](https://pixijs.download/dev/docs/PIXI.TextStyle.html). In the property editor, this field appears as a dropdown list with available font weight options. The font used to render the field must support the selected weight, otherwise changing this field will have no effect.

---

#### style.leading

Type: [Number](Fields-Overview#Number)

Line spacing. The field is a wrapper for [pixi TextStyle.leading](https://pixijs.download/dev/docs/PIXI.TextStyle.html).

---

#### style.padding

Type: [Number](Fields-Overview#Number)

Text texture trimming. The field is a wrapper for [pixi TextStyle.padding](https://pixijs.download/dev/docs/PIXI.TextStyle.html). Usually, the value of this field should remain zero, but often, some fonts and text can cause a letter clipping effect. Increasing the value of this field allows expanding the texture allocated for text rendering, eliminating the clipping effect.

---

#### style.letterSpacing

Type: [Number](Fields-Overview#Number)

Distance between characters. The field is a wrapper for [pixi TextStyle.letterSpacing](https://pixijs.download/dev/docs/PIXI.TextStyle.html).

---

#### textTransform

Type: [Number](Fields-Overview#Number)

Allows applying uppercase or lowercase to the text, or capitalizing the first letters of all words.

---

#### style.lineHeight

Type: [Number](Fields-Overview#Number)

Distance between lines. The field is a wrapper for [pixi TextStyle.lineHeight](https://pixijs.download/dev/docs/PIXI.TextStyle.html).

---

#### maxWidth

Type: [Number](Fields-Overview#Number)

Maximum text width in pixels. When setting the value of this field greater than 0, a width limitation mechanism is enabled for the text object. This makes sense for multilingual fields when the text width can change depending on the active language, or for text fields with dynamically generated text when the text size is unknown in advance, and the screen area allocated for text is limited.

The width of the text field is limited by setting its _scale.x_ and _scale.y_, making manual editing of _scale.x_ and _scale.y_ of the text field impossible.

> After setting _maxWidth_ to zero to disable width limitation, _scale.x_ and _scale.y_ may remain not equal to one, in which case manual adjustment may be needed.

---

## Methods:

#### setAlign (_labelName_ : [String](Fields-Overview#String))

This method allows setting the alignment method of the text field. This method is introduced to manage field alignment depending on the game screen orientation, through [OrientationTrigger](components.OrientationTrigger) by calling the _setAlign_ method through the fields [onPortrait](components.OrientationTrigger#onportrait), [onLandscape](components.OrientationTrigger#onlandscape).

---

#### setTextByPath (_path_ : [String](Fields-Overview#String))

This method allows setting the value of the [text](#text) field through the [data-path](Fields-Overview#data-path) path to the variable whose value will be taken as the target.

---

---

## Service fields:

#### Edit Text

In the property editor - this field appears as a button for quick access to the [text resource editor](editor.Text). When pressed, it will navigate to editing the text resource linked to this _Text_ object (when the value of the field [translatableText](#translatableText) is set), or it will open a dialog for creating a new text resource if the value of the field [translatableText](#translatableText) is not set. In javascript, this field is not available.

---

#### Copy style

#### Paste style

Buttons that allow copying the style of the selected text object to an internal buffer and applying it to another text object.

---

[<- Previous page](components.MovieClip.md)
[Next page ->](components.MultilineText.md)

## Related topics:

[text resource editor](editor.Text)

[localization functions](utils.L)

[Properties inherited from Sprite](components.Sprite#image)

[Components](Components-Overview)

[Editable fields](Fields-Overview)

[PIXI.Text](https://pixijs.download/dev/docs/PIXI.Text.html)

```

```
