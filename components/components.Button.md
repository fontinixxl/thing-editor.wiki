# [components](Components-Overview) : ![Component Icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/button.png) Button

Inherits from [DSprite](components.DSprite) and includes all its properties.

**Button** - a simple clickable game interface component that provides interaction with the player.

## Editable properties:

#### hoverImage

Type: [String](Fields-Overview#String)

By default, the button has an appearance defined by the [image](components.Sprite#image) property inherited from [Sprite](components.Sprite). _hoverImage_ allows you to define how the button will look when the cursor is hovered over it. If the _hoverImage_ property is set to 'none' (in JavaScript it will take the value _null_), the Button implements a _hover_ effect by increasing the button size by 10%. To disable this enlargement effect, set the _hoverImage_ value equal to the _image_ value.

Additionally, when the cursor hovers over the button, the [gotoLabelRecursive](components.MovieClip#gotolabelrecursive-labelname--string) method is called with the label **'btn-over'**. When the cursor leaves the button, this method is called with the label **'btn-out'**. This allows animating the button's _over_ effect using child animated [MovieClip components](components.MovieClip).

---

#### pressImage

Type: [String](Fields-Overview#String)

By default, the button has an appearance defined by the [image](components.Sprite#image) property inherited from [Sprite](components.Sprite). _pressImage_ allows you to define how the button will look when it is pressed. If the _pressImage_ property is set to 'none' (in JavaScript it will take the value _null_), the Button implements a _press_ effect by reducing the button size by 0.9 times. To disable this effect, set the _pressImage_ value equal to the _image_ value.

---

#### disabledImage

Type: [String](Fields-Overview#String)

By default, the button has an appearance defined by the [image](components.Sprite#image) property inherited from [Sprite](components.Sprite). _disabledImage_ allows you to define how the button will look in a disabled state (when its [interactive](components.Container#interactive) property, inherited from [Container](components.Container), is set to _false_). If the _disabledImage_ property is set to 'none' (in JavaScript it will take the value _null_), the Button implements a _disabled_ effect by making the button transparent. To disable this transparency effect, set the _disabledImage_ value equal to the _image_ value, or [disabledAlpha](#disabledAlpha) equal to 1;

---

#### disabledAlpha

Type: [Number](Fields-Overview#Number)

Sets the button's transparency in a _disabled_ state, for cases when [disabledImage](#disabledImage) is not specified.

---

#### onClick

Type: [call](Fields-Overview#call)

A field that allows you to bind an action that will be triggered by clicking the button. This can be a method call of any object present on the scene, any JavaScript method built into Thing-editor, or a method written by the developer for a specific game. This field has a string value, but in the properties editor, it has buttons that allow you to select an action from a list of available values. For example, the [ShowScene](Game#showscene-scenename-string-fadertype--string--faderdefault) method (Show Scene), which, when selected, will prompt you to choose the scene to be displayed.

See more [Callback editor](editor.Properties#call)

---

#### afterClick

Type: [call](Fields-Overview#call)

The field has the same purpose as [onClick](#onClick). Added for rare cases when you need to call two simple actions with one button press. It is more suitable to write your own JavaScript method _onMyButtonClick_ and call it, but sometimes, the ability to avoid an extra method can be justified for lightweight no-code UI constructions. See more [Callback editor](editor.Properties#call)

---

#### hotkey

Type: [Number](Fields-Overview#Number)

This field defines the keyCode that will trigger this button when pressed on the keyboard. The most common keyCodes: 32 (Space), 17 (Enter), 28 (Esc).

---

#### sndClick

Type: [String](Fields-Overview#String)

The field sets the sound that will be played when this button is clicked. In the properties editor, this property appears as a dropdown list. In JavaScript code, it has a string value, which is the path to the sound file, without extension, starting from the project's '/snd/' folder. [More about working with sound](editor.Sounds)

For a newly created button, this value is automatically set to 'click' if a sound with that name is present in the _/snd/_ folder.

---

#### sndOver

Type: [String](Fields-Overview#String)

The field sets the sound that will be played when the cursor hovers over this button. In the properties editor, this property appears as a dropdown list. In JavaScript code, it has a string value, which is the path to the sound file, starting from the project's '/snd/' folder, without extension. [More about working with sound](editor.Sounds)

For a newly created button, this value is automatically set to 'over' if a sound with that name is present in the _/snd/_ folder.

---

#### repeatDelay

Type: [Number](Fields-Overview#Number)

The button can trigger an auto-repeat click when held down for a long time. This can be useful for '+' '-' buttons controlling some counters. _repeatDelay_ determines how long the button needs to be held down before it starts repeating. The delay is set in frames. 60 frames equal one second.

---

#### repeatInterval

Type: [Number](Fields-Overview#Number)

Sets the interval between automatic repeats of the button's action. The interval is set in frames. 60 frames equal one second.

---

#### isOvered

Type: [Boolean](Fields-Overview#Boolean)

A read-only property that determines if the player's cursor is over this button.

---

#### isDowned

Type: [Boolean](Fields-Overview#Boolean)

A read-only property that determines if the button is currently pressed.

---

#### Button.downedButton

Type: [Button | null]

A static property that returns the button currently being pressed.

---

#### Button.overredButton

Type: [Button | null]

A static property that returns the button over which the user's cursor is currently hovering.

---

## Methods:

#### enable ()

A method that sets the [interactive](components.Container#interactive) field to _true_ and applies the default appearance of the button if it was previously in a _disabled_ state.
Using this method is preferable to directly assigning _true_ to the [interactive](components.Container#interactive) field, as in the latter case, the button's appearance will be ignored.

---

#### disable ()

A method that sets the [interactive](components.Container#interactive) field to _false_ and applies the _disabled_ appearance of the button according to the settings of the [disabledImage](#disabledImage) and [disabledAlpha](#disabledAlpha) fields.
Using this method is preferable to directly assigning _false_ to the [interactive](components.Container#interactive) field, as in the latter case, the button's appearance will be ignored.

---

#### callClick ()

Calling this method simulates a button press. The press will only occur if the [isCanBePressed](components.Container#isCanBePressed) property of this button returns _true_.

---

#### Button.globalOnClick

A static global button click handler. This method is introduced to add player action tracking.

```javascript
Button.globalOnClick = (button, clickSource) => {
  console.log("Event trace: button click, " + button.name + "; " + clickSource);
};
```

[<- Previous page](components.MultilineText.md)
[Next page ->](components.Label.md)

## Related topics:

[Changing the shape of the clickable area using the Shape component](components.Shape#shape-as-hit-area)

[Callback editor](editor.Properties#call)

[Properties inherited from DSprite](components.DSprite#xSpeed)

[Editable fields](Fields-Overview)

```

```
