# [components](Components-Overview) : ![Component Icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/bitmap-text.png) BitmapText

Inherits from [Container](components.Container), and includes all its properties.

**BitmapText** is a static, visible text on the game screen that uses BitFont fonts available in the project's resources. BitmapText is a class directly taken from [pixi.js](https://pixijs.download/dev/docs/PIXI.BitmapText.html)

_BitmapText_ supports multilingualism (localization). [More details](editor.Text)

> <a id="adding-fonts" class="anchor" href="#adding-fonts" aria-hidden="true"></a>

## Adding BitmapFont fonts to the project

Generate a font using the utility [http://www.angelcode.com/products/bmfont/](http://www.angelcode.com/products/bmfont/) in '.xml' format and rename the resulting _.fnt_ file to _.xml_. The texture should be in PNG format. Copy the .xml and .png files to the project folder _img/fonts_, after which the font will be available for selection in the editable field [font.name](#font.name) of the _BitmapFont_ object added to the scene.

> To fix font rendering errors in the release build, the font name must start with the '@1x\_' prefix.

Thing-Editor extends the standard _pixi BitmapText_ with several properties for its compatibility with the properties editor.

## Editable properties:

#### text

Type: [String](Fields-Overview#String)

String value responsible for what text will be displayed on the game screen. The field is directly inherited from [pixi](https://pixijs.download/dev/docs/PIXI.BitmapText.html#text)

---

#### translatableText

Type: [String](Fields-Overview#String)

Thing-Editor supports multilingual projects [More details](editor.Text). This field is responsible for which specific text string from the text resources will be displayed on the game screen. In the properties editor, this field appears as a dropdown list with all the text resources available in the project. More details: [Text Resource Editor](editor.Text)

---

#### font.name

Type: [String](Fields-Overview#String)

Font of the text field. Dropdown list with available BitmapFont fonts in the project. [More details on adding fonts to the project](#adding-fonts).

---

#### font.size

Type: [Number](Fields-Overview#Number)

Font size in pixels.

---

#### letterSpacing

Type: [Number](Fields-Overview#Number)

Spacing between characters in pixels.

---

#### tint

Type: [Number](Fields-Overview#Number)

Property of [pixi.js BitmapText](https://pixijs.download/dev/docs/PIXI.BitmapText.html#tint) responsible for its color correction. In the properties editor, this value is displayed in hexadecimal form. The field is of Number type, so adding the # sign at the beginning of this field is not necessary.

---

#### font.align

Type: [String](Fields-Overview#String)

Horizontal alignment of the text field. In the properties editor, this field appears as a dropdown list with available alignment options.

---

#### verticalAlign

Type: [String](Fields-Overview#String)

Vertical alignment of the text field. In the properties editor, this field appears as a dropdown list with available alignment options.

---

### textProvider

Type: [data-path](Fields-Overview#data-path)

This field specifies the path to the [Label](components.Label) object, whose text value will be used for display. This field allows applying the logic of [Label](components.Label) to a [BitmapText](components.BitmapText) object.

---

#### maxWidth

Type: [Number](Fields-Overview#Number)

This field is inherited from PIXI and manages line breaks.

---

#### maxW

Type: [Number](Fields-Overview#Number)

Maximum text width in pixels. When setting this field's value greater than 0, a width limitation mechanism is enabled for the text object. This makes sense for multilingual fields, where the text width may change depending on the active language, or for text fields with dynamically generated text, where the text size is not known in advance, and the screen area allocated for text is limited.

The width of the text field is limited by setting its _scale.x_ and _scale.y_, making manual editing of _scale.x_ and _scale.y_ of the text field impossible.

> After setting _maxW_ to zero to disable width limitation, _scale.x_ and _scale.y_ may remain not equal to one, in which case manual correction may be needed.

---

## Service fields:

#### Edit Text

In the properties editor, this field appears as a button for quick access to the [text resource editor](editor.Text). When clicked, it will transition to editing the text resource linked to this _Text_ object (when the [translatableText](#translatableText) field is set), or it will open a dialog to create a new text resource if the [translatableText](#translatableText) field is not set. This field is not available in JavaScript.

[<- Previous page](components.Delay.md)
[Next page ->](components.ParticleContainer.md)

## Related topics:

[text resource editor](editor.Text)

[localization functions](utils.L)

[Properties inherited from Container](components.Container#name)

[Components](Components-Overview)

[Editable fields](Fields-Overview)

[PIXI.BitmapText](https://pixijs.download/dev/docs/PIXI.BitmapText.html)

```

```
