# [components](Components-Overview) : ![Component Icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/fly-text.png) FlyText

Inherits from [Text](components.Text), and includes all its properties.

**FlyText** - flying text.

In games, it is very often necessary to denote some game action with a short text flying upwards. Dealing damage - "-20", collecting coins - "+30". Or a short hint when trying to open a closed game door "Locked". The _FlyText_ class is added to the _Thing-Engine_ so that the developer doesn't shy away from seasoning the game with such hints.

_FlyText_ is the only component whose addition to the scene through the scene editor, in most cases, doesn't make sense. It has no editable properties of its own, except for the inherited ones. Objects of this type are encountered only in the form of [prefabs](Development-Basics#prefab), serving as a template for the flying hint.

Example of use:

```javascript
import FlyText from "thing-editor/js/engine/components/fly-text";

FlyText.flyText("My Flying Text", 300, 300);
```

---

## Methods:

##### FlyText.flyText(...)

Parameters: **text** : String, **X** = null, **Y** = null, **type** = 'flytext', **lengthAdd** = 0, **container** = null

Return value: [*FlyText*] - instance of the created hint.

Calling this method creates a short flying hint on the screen.

- **text** - the text to be displayed.
- **X** - the _x_ coordinate of the point where the text should appear. X will be adjusted so that the hint fits entirely on the screen. If this parameter is left empty or null is passed, the hint will appear at the center of the screen.
- **Y** - the _y_ coordinate of the point where the text should appear. If this parameter is left empty or null is passed, the hint will appear at the center of the screen.
- **type** - the name of the [prefab](Development-Basics#prefab) that will be used as a template for the hint. By default, this is the 'flytext' prefab. By editing this prefab (more details: [Editing Prefabs](Development-Basics#prefab)), you set the default appearance of the flying hints.
- **lengthAdd** - extends the duration of the hint's flight in frames. The flight duration of the hint is calculated based on the length of the text. If the automatically calculated duration doesn't suit you, adjust it by passing an additional flight duration value as this parameter.
- **container** - DisplayObject into which the text will be added, or a text path to it. If this parameter is left empty, the text will be added to [game.currentContainer](Game#currentcontainer--displayobject).

---

#### hide()

Calling this method for a hint instance created by the [FlyText.flyText](components.FlyText#flytextflytext) method hides the hint before it disappears on its own.

[<- Previous page](components.Tilemap.md)
[Next page ->](components.Scene.md)

## Related topics:

[test resource editor](editor.Text)

[Properties inherited from Text](components.Text#text)

[Components](Components-Overview)

[Editable fields](Fields-Overview)

```

```
