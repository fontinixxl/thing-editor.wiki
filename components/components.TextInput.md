# [components](Components-Overview) : ![Component Icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/text-input.png) TextInput

Inherits from [Text](components.Text), and includes all its properties.

**TextInput** - input field. A component for entering arbitrary text by the player. An example of using the _TextInput_ component can be found in the test project [thing-project-example](https://github.com/Megabyteceer/thing-project-example), which is installed along with Thing-Editor in the [installation instructions](/Megabyteceer/thing-editor#installation). _TextInput_ is used in the [prefab](Development-Basics#prefab) 'ui/prompt'

If you add a child object named _"cursor"_ to _TextInput_, this object will be aligned to the right edge of the text. This allows you to style the cursor and animate the cursor blinking at the developer's discretion. The cursor's visibility will be active only when the input focus is on this input field.

> On mobile platforms, when the on-screen keyboard is activated, the game screen may be significantly reduced or covered. This should be taken into account when using the _TextInput_ component.

## Editable properties:

#### maxInputLen

Type: [Number](Fields-Overview#Number)

Limits the length of the input text. 0 - disables the limit.

---

#### onChanged

Type: [call](Fields-Overview#call)

A field that allows you to bind an action that will be called when the text entered by the player changes. For more details, see [Callback editor](editor.Properties#call)

---

## Properties available from Javascript:

#### isFocused

Type: [Boolean](Fields-Overview#Boolean)

Returns _true_ if the input focus is on this field.

---

#### isEmpty

Type: [Boolean](Fields-Overview#Boolean)

Returns _true_ if the input field is empty.

---

## Methods:

##### focus ()

Sets the input focus to this field. It should be noted that clicking on the _TextInput_ object itself does not activate the input focus. It is necessary to place an invisible button over or inside the _TextInput_ object and bind the [onClick](components.Button#onClick) callback of this button to the focus method of the _TextInput_ object. This approach makes focus management more flexible.

---

##### TextInput.prompt (...)

**parameters:** **title** : String, **message** : String, **defaultValue** = '', **maxLen** = 16, **yesLabel** = null, **onYes** = null, **noLabel** = null, **onNo** = null, **easyClose** = true, **prefab** = 'ui/prompt'

This method calls a modal text input dialog on the game screen. More details: [Modal objects](Development-Basics#modals). The _TextInput.prompt_ method is very similar in action and parameters to the [game.showQuestion](Game#show-question) method. However, it is included in _TextInput_ because text input is a rare requirement for games. Since Thing-Engine does not include the source code of components not used in the project in the final build of the game, the code of the _TextInput.prompt_ method will be removed from the project along with the unused _TextInput_.

**title** - the title of the input dialog
**message** - the message of the input dialog
**defaultValue** - the default text that will be assigned to the input field when the dialog is opened.
**maxLen** - the maximum length available for input. The value will be passed to the [maxInputLen](#maxInputLen) of the input field.
**yesLabel** - sets the text on the input confirmation button. If the parameter is empty, the button will have the default text set in the dialog [prefab](Development-Basics#prefab).
**onYes** - javascript function - callback to which the text entered by the user will be passed.
**noLabel** - sets the text on the input rejection button. If the parameter is empty, the button will have the default text set in the dialog [prefab](Development-Basics#prefab).
**onNo** - javascript function - callback that will be called when the player refuses to input.
**easyClose** - enables or disables the ability to quickly close the dialog by clicking outside the dialog.
**prefab** - the name of the [prefab](Development-Basics#prefab) that will be used for the input dialog. If the field is empty, the default prefab 'ui/prompt' will be used. An example implementation of this prefab is provided in the test project [thing-project-example](https://github.com/Megabyteceer/thing-project-example), which is installed along with Thing-Editor in the [installation instructions](/Megabyteceer/thing-editor#installation).

---

[<- Previous page](components.Mask.md)
[Next page ->](components.OrientationTrigger.md)

## Related topics:

[test resources editor](editor.Text)

[Properties inherited from Text](components.Text#text)

[Components](Components-Overview)

[Editable fields](Fields-Overview)

```

```
