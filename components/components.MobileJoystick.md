# [components](Components-Overview) : ![Component Icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/scroll.png) MobileJoystick

Inherits from [DSprite](components.DSprite), and includes all its properties.

**MobileJoystick** - a component for adding a game controller to a touchscreen. Control is achieved by moving the _MobileJoystick_ object in the desired direction.

## Editable properties:

#### isKeysController

Type: [Boolean](Fields-Overview#Boolean)

If this property is set to _true_, then this _MobileJoystick_ controls the global game input variables [game.keys.left, game.keys.right, game.keys.up, game.keys.down](Game#keys).

---

## Properties available from Javascript:

#### isTouched

Type: [Boolean](Fields-Overview#Boolean)

Returns _true_ if the player is holding this _MobileJoystick_ pressed.

---

#### isActivated

Type: [Boolean](Fields-Overview#Boolean)
Returns _true_ if the player has moved the _MobileJoystick_ in any direction.

---

#### joystickAngle

Type: [Number](Fields-Overview#Number)
The angle in radians in the direction the player has moved this _MobileJoystick_ at the moment.

---

[<- Previous page](components.Scene.md)
[Next page ->](components.HTMLOverlay.md)

## Related topics:

[Changing the shape of the clickable area using the Shape component](components.Shape#shape-as-hit-area)

[Callback editor](editor.Properties#call)

[Properties inherited from Container](components.Container#name)

[Editable fields](Fields-Overview)

```

```
