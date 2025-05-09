# [components](Components-Overview) : ![Component Icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/trigger.png) Trigger

Inherits from [Container](components.Container), and includes all its properties.

**Trigger** is a frequently used, powerful tool in Thing-Editor that allows toggling game screen elements with customizable animation effects and binding to a certain JavaScript variable. The trigger acts as a container for objects that need to be toggled on/off.

When the trigger's [alphaShift](#alphaShift) is set to -1, upon deactivation, the trigger becomes completely invisible, and the update() method stops being called for all child objects of the trigger, which completely freezes the child objects. The animation of child objects stops. More details: [component lifecycle methods. update](Custom-Components#update)

## Editable properties:

#### state

Type: [Boolean](Fields-Overview#Boolean)

Field responsible for the current state of the trigger. On/Off.

---

#### dataPath

Type: [data-path](Fields-Overview#data-path)

This field specifies the path to a JavaScript variable (or the path to an object's property on the screen) that will serve as the dynamic state of the trigger. When a value is set for this field, the trigger starts monitoring the variable specified by this path and toggles on/off depending on the value of this variable.
More about variable paths: [Data-Path editor](editor.Properties#data-path)

---

#### invert

Type: [Boolean](Fields-Overview#Boolean)

Inverts the value read from [dataPath](#dataPath)
This field is useful when two triggers are bound to the same variable and need to toggle alternately. In this case, one of the triggers should have this field set to _true_.

---

#### pow

Type: [Number](Fields-Overview#Number)

Animation speed when toggling the trigger. The smaller this value, the smoother and slower the trigger will toggle. For instant toggling of the trigger, set this value to 1. The trigger's animation works according to a formula widely used in Thing-Engine for object animation. More details [physical animation of objects based on power and damping](editor.Timeline#power-damp-preset)

---

#### damp

Type: [Number](Fields-Overview#Number)

Damping force of the animation when toggling the trigger. The smaller this value, the more the trigger's animation will be damped and the animation will have less inertia. The trigger's animation works according to a formula widely used in Thing-Engine for object animation. More details [physical animation of objects based on power and damping](editor.Timeline#power-damp-preset)

---

#### preset

Dropdown list with pre-prepared combinations for the fields [pow](#pow) and [damp](#damp). This field has the same logic as the [preset field for animation _SMOOTH_ fields on the timeline](editor.Timeline#power-damp-preset).

---

#### alphaShift

Type: [Number](Fields-Overview#Number)

Sets how transparent the trigger will be in the off state. By default, this value is -1, which makes the trigger completely invisible. -0.5 will make it semi-transparent, and 0 will leave the trigger's transparency as is. This value is added to the original _alpha_ value when the trigger transitions to the off state.

---

#### scaleShift

Type: [Number](Fields-Overview#Number)

Sets the size change of the trigger in the off state. When transitioning to the off state, this value will be added to the original _scale.x_ and _scale.y_ of the trigger.

---

#### xShift

Type: [Number](Fields-Overview#Number)

Sets the shift of the trigger along the _x_ axis when transitioning to the off state. 0 will leave the trigger in place. This field is useful for creating the effect of an object appearing/disappearing off the edge of the screen.

---

#### yShift

Type: [Number](Fields-Overview#Number)

Sets the shift of the trigger along the _y_ axis when transitioning to the off state. 0 will leave the trigger in place. This field is useful for creating the effect of an object appearing/disappearing off the edge of the screen.

---

#### isApplyInteractivity

Type: [Boolean](Fields-Overview#Boolean)

Most often, when the trigger is off, it requires its child objects to become inactive for user interaction. However, there are cases when the trigger is used only to change the position of an element while maintaining its active state. In this case, _isApplyInteractivity_ should be set to _false_. Thing-Editor issues a [warning](Error-Messages#32030) for triggers that have an _alphaShift_ field equal to zero and _isApplyInteractivity_ equal to _true_, as disabling object interactivity without changing its transparency can mislead the player, or most likely such a combination of trigger properties is an oversight by the developer.

---

#### onEnable

Type: [call](Fields-Overview#call)

Field that allows binding an action that will be called when this trigger transitions to the on state. This can be a method call of any object present on the scene, or any JavaScript method built into Thing-editor, or written by the developer for a specific game. In JavaScript, this field has a string value, but in the property editor, it has buttons that allow selecting an action from a list of available values. More details see [Callback editor](editor.Properties#call)

---

#### onDisable

Type: [call](Fields-Overview#call)

Field that allows binding an action that will be called when this trigger transitions to the off state. This can be a method call of any object present on the scene, or any JavaScript method built into Thing-editor, or written by the developer for a specific game. In JavaScript, this field has a string value, but in the property editor, it has buttons that allow selecting an action from a list of available values. More details see [Callback editor](editor.Properties#call)

---

## Methods:

#### applyInstantly()

Calling this method immediately brings the trigger to the current state, ignoring the animation.

---

#### show()

Calling this method switches the trigger to the on state. Calling this method makes sense only for a trigger whose [dataPath](#dataPath) field is not set.

---

#### hide()

Calling this method switches the trigger to the off state. Calling this method makes sense only for a trigger whose [dataPath](#dataPath) field is not set.

---

#### toggle()

Calling this method switches the trigger to the state opposite to the current one. Calling this method makes sense only for a trigger whose [dataPath](#dataPath) field is not set.

---

## Service fields:

---

#### Centralize

In the property editor - this field is a button for quickly centralizing the _Trigger_ object relative to its child objects. Added for convenience when editing the scene. In JavaScript, this field is not available.

---

#### Preview switched

In the property editor - this field is a button that allows you to see how the trigger will look when transitioning to the off state. Pressing the button again or deselecting the trigger returns the trigger to its normal state. In JavaScript, this field is not available.

[<- Previous page](components.PrefabReference.md)
[Next page ->](components.StaticTrigger.md)

## Related topics:

[Data-Path editor](editor.Properties#data-path)

[Properties inherited from Container](components.Container#name)

[Components](Components-Overview)

```

```
