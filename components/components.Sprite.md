# [components](Components-Overview) : ![Component Icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/sprite.png) Sprite

Inherits from [Container](components.Container), and includes all its properties.

**Sprite** - a static object (image) visible on the game screen. Sprite is a class directly taken from [pixi.js](https://pixijs.download/dev/docs/PIXI.Sprite.html)

Thing-Editor extends the standard pixi Sprite with several properties for its compatibility with the property editor.

By default, the pivot point of the sprite is located at the top left corner. To move the pivot point, use its editable properties pivot.x, pivot.y, inherited from Container.

## Editable properties:

#### image

Type: [String](Fields-Overview#String)

The name of the image that this sprite will take the appearance of. In the property editor, this field appears as a dropdown list [More details](editor.Properties#select), which contains all images from the `img` folder. In the code, this property takes a string value, which is the path to the image file, starting from the project's '/img/' folder.

The EMPTY value is empty, and when selected, the sprite becomes invisible. The WHITE value corresponds to a built-in PIXI system texture, representing a white square of 16 x 16 pixels, which is often useful for creating solid fills.

In the editor, for each newly created sprite or any component inherited from it, the _image_ field is automatically assigned the value of the [icon](ProjectSettings#icon--string) field (if the icon refers to an image in the _img/_ folder) from the project settings file. See more [project settings](ProjectSettings). This ensures that the sprite will be visible immediately after being added to the scene. However, for a newly created [Button](components.Button), this field is assigned the value 'ui/button.png', if such an image is present at the path /img/ui/button.png.

---

#### tint

Type: [Number](Fields-Overview#Number)

The [pixi.js sprite](https://pixijs.download/dev/docs/PIXI.Sprite.html#tint) property responsible for its color correction. In the property editor, this value is displayed in hexadecimal form. The field has a Number type, so adding a # sign at the beginning of this field is not necessary.

---

#### tintR

Type: [Number](Fields-Overview#Number)

A property added in Thing-Editor to control the **tint** part responsible for the red (Red) color. The value 255 is the default value. 0 completely disables the red color in the sprite. This property is accessible from javascript. This property is marked as _notSeriazable_, and its value is not saved to a file, as the value is already saved inside the **tint** field.

---

#### tintG

Type: [Number](Fields-Overview#Number)

A property added in Thing-Editor to control the **tint** part responsible for the green (Green) color. The value 255 is the default value. 0 completely disables the green color in the sprite. This property is accessible from javascript. This property is marked as _notSeriazable_, and its value is not saved to a file, as the value is already saved inside the **tint** field.

---

#### tintB

Type: [Number](Fields-Overview#Number)

A property added in Thing-Editor to control the **tint** part responsible for the blue (Blue) color. The value 255 is the default value. 0 completely disables the blue color in the sprite. This property is accessible from javascript. This property is marked as _notSeriazable_, and its value is not saved to a file, as the value is already saved inside the **tint** field.

---

#### blendMode

Type: [String](Fields-Overview#String)

The [pixi.js sprite](https://pixijs.download/dev/docs/PIXI.Sprite.html#blendMode) property responsible for the blending mode for this sprite. In the property editor, this field appears as a dropdown list with multiple modes, however, at the time of writing this documentation, WebGL only supports NORMAL, ADD, MULTIPLY, and SCREEN.

[<- Previous page](components.Container.md)
[Next page ->](components.DSprite.md)

## Related topics:

[Properties inherited from Container](components.Container#name)

[Texture window](Components-Overview)

[Components](Components-Overview)

[Editable fields](Fields-Overview)

[PIXI.Sprite](https://pixijs.download/dev/docs/PIXI.Sprite.html)

```

```
