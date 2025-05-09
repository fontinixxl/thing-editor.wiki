# [components](Components-Overview) : ![Component Icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/label.png) Label

Inherits from [Text](components.Text), and includes all its properties.

**Label** - a component that allows displaying the value of a certain JavaScript variable as text on the screen.

## Editable properties:

#### dataPath

Type: [data-path](Fields-Overview#data-path)

This field specifies the path to a JavaScript variable (or the path to an object's property on the screen) that will serve as the value displayed as text.
More about variable paths: [Data-Path editor](editor.Properties#data-path)
If the value of the variable, whose path is specified, turns out to be _undefined_, the label will automatically become invisible.

---

#### refreshInterval

Type: [Number](Fields-Overview#Number)

This field specifies how often to update the label's value. The update interval is set in frames (60 frames equals 1 second). For labels whose value never changes after scene initialization, a very large interval can be set for performance optimization.

---

#### template

Type: [String](Fields-Overview#String)

The label can have a text display template, where the combination **'%d'** corresponds to the insertion point of the displayed variable's value.
If the label has a localization text resource set (field [translatableText](components.Text#translatableText)), the _template_ field will be ignored, and the **'%d'** combination should be specified within the localized text. More details: [Text Resource Editor](editor.Text)

---

#### isNumeric

Type: [Boolean](Fields-Overview#Boolean)

Enables formatting the label as a number with grouping of three digits by a space.

---

#### plusMinus

Type: [Boolean](Fields-Overview#Boolean)

Enables the display of the '+' sign for positive numbers.

---

#### counterSpeed

Type: [Number](Fields-Overview#Number)

Controls the scrolling step of the label's value when the value of the variable it is bound to changes. In games, counter values often change with a scrolling effect, and this field indicates how fast this scrolling will occur. 1 - instantly, 0.1 - one-tenth of the interval between the new variable value and the current label value. The refresh frequency of the label during scrolling is determined by the _refreshInterval_ field value.

---

#### decimalsCount

Type: [Number](Fields-Overview#Number)

Specifies the number of decimal zeros to which the value will be rounded when displayed on the screen.

---

#### onChanged

Type: [call](Fields-Overview#call)

A field that allows binding an action that will be called when the label's value changes. More details: [Callback Editor](editor.Properties#call)

---

## Methods:

##### refreshNow ()

The label has a customizable update interval. Calling this method resets the current interval, and the label's value will update in the next game frame.

---

##### customizeVal (val)

return value: String

This method is useful when creating custom components inheriting from _Label_. Overriding this method allows adding custom processing for the value before displaying it on the screen.

---

##### Label.formatMoney (val : Number, decimalDigitsCount : Number = 0)

return value: String

A static method that formats a number for display in the game. Numbers are grouped in groups of three. This method is used in the label to display numerical values.

[<- Previous page](components.Button.md)
[Next page ->](components.Shape.md)

## Related topics:

[text resource editor](editor.Text)

[Data-Path editor](editor.Properties#data-path)

[Properties inherited from Text](components.Text#text)

[Components](Components-Overview)

[Editable fields](Fields-Overview)

```

```
