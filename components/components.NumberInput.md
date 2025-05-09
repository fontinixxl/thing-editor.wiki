# [components](Components-Overview) : ![Component Icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/number-input.png) NumberInput

Inherits from [Container](components.Container), and includes all its properties.

**NumberInput** is an interactive component that allows the player to input a number without using the keyboard. Input is done by dragging the counter up/down, scrolling with the mouse wheel, or using the increase/decrease buttons tied to the _increase_, _decrease_ methods of the _NumberInput_ object. _NumberInput_ stores the current numerical value in a JavaScript variable specified by the developer.

## Editable properties:

#### value

Type: [Number](Fields-Overview#Number)

Current value.

---

#### max

Type: [Number](Fields-Overview#Number)

Maximum value.

---

#### min

Type: [Number](Fields-Overview#Number)

Minimum value.

---

#### step

Type: [Number](Fields-Overview#Number)

Step value for changes.

---

#### decimalsCount

Type: [Number](Fields-Overview#Number)

Number of displayed decimal zeros.

---

#### textView

Type: [String](Fields-Overview#String)

Name of the [prefab](Development-Basics#prefab) that will define the appearance of the numerical value. To create a scrolling effect, _NumberInput_ creates several [Text](components.Text) objects and uses them to display the numerical value on the screen. _textView_ allows replacing the regular Text with a prefab that has a developer-defined design. The prefab must contain at least one _Text_ object, which will be used to display the number.

---

#### dataPath

Type: [data-path](Fields-Overview#data-path)

This field specifies the path to the JavaScript variable (or the path to the object property on the screen) that will act as the value changed by the user. More about variable paths: [Data-Path Editor](editor.Properties#data-path) The _dataPath_ field can be empty, in which case the current value will only be accessible through the [value](#value) property.

---

#### refreshInterval

Type: [Number](Fields-Overview#Number)

Interval in frames (60 frames equals 1 second), setting the frequency of checking the variable specified in [dataPath](#dataPath). And updating the counter value if it changes.

---

#### onChanged

Type: [call](Fields-Overview#call)

Field that allows binding an action that will be called when the _NumberInput_ value changes. See more in [Callback Editor](editor.Properties#call)

---

#### valuesList

Type: [String](Fields-Overview#String)

A fixed set of numerical values available for player input, specified by commas.

---

#### wrapValue

Type: [Boolean](Fields-Overview#Boolean)

Enabling this property to _true_ loops the number input by the player.

---

## Properties available from JavaScript:

#### canDecrease

Type: [Boolean](Fields-Overview#Boolean)

Returns _true_ if increasing the counter value is possible. If the counter looping [wrapValue](#wrapValue) is enabled, then _canDecrease_ always returns true.

---

#### canIncrease

Type: [Boolean](Fields-Overview#Boolean)

Returns _true_ if decreasing the counter value is possible. If the counter looping [wrapValue](#wrapValue) is enabled, then _canIncrease_ always returns true.

---

#### canDecreaseVisual

Type: [Boolean](Fields-Overview#Boolean)

Returns _true_ if increasing the counter value is possible, taking into account the availability of the _NumberInput_ object itself for the player ([isCanBePressed](components.Container#isCanBePressed)).

---

#### canIncreaseVisual

Type: [Boolean](Fields-Overview#Boolean)

Returns _true_ if decreasing the counter value is possible, taking into account the availability of the _NumberInput_ object itself for the player ([isCanBePressed](components.Container#isCanBePressed)).

---

---

## Methods:

##### increase ()

Increases the current value.

---

##### decrease ()

Decreases the current value.

---

##### setValuesList (valuesArray : Array\<Number\>)

This method allows overriding the set of values available for player input.

---

##### formatValue (val)

return value: String

This method is useful when creating custom components inheriting from _NumberInput_. Overriding this method allows adding custom processing for the value before displaying it on the screen. For example, displaying arbitrary text instead of numerical values, or the infinity sign instead of zero.

---

##### setValue (val : Number)

Sets the current value.

---

##### resetValue ()

Resets the current value to the default value.

---

##### refreshNow ()

Updates the counter value from the variable specified in [dataPath](#dataPath) ignoring [refreshInterval](#refreshInterval).

---

[<- Previous page](components.Resizer.md)
[Next page ->](components.ProgressBar.md)

## Related topics:

[Data-Path Editor](editor.Properties#data-path)

[Prefab Library](editor.Prefabs)

[Properties inherited from Container](components.Container#name)

[Components](Components-Overview)

[Editable Fields](Fields-Overview)

```

```
