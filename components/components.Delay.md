# [components](Components-Overview) : ![Component Icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/timer.png) Delay

**Delay** - a component similar to the _javascript_ function [setTimeout](https://developer.mozilla.org/en-US/docs/Web/API/WindowOrWorkerGlobalScope/setTimeout), which is used for a one-time function call with a specified delay. _Delay_ is not available for adding to the scene through the scene editor and is only used from _javascript_ by calling the static method [Delay.delay()](#delay).

> Why should the _Delay.delay()_ method be used in game logic instead of the standard _setTimeout()_ for javascript? A timer created through _Delay.delay()_ is automatically linked to the current scene, and if the player closes the scene and returns to the main menu of the game, or a modal dialog appears on the screen, the timer will be paused until the player returns to the scene where the timer was created. If the scene or object to which the timer is linked is destroyed, the timer will be automatically canceled. This helps avoid a large number of errors during game development. Additionally, in the game editor, the game can be paused for debugging purposes. All timers created at this moment are displayed in the scene tree, and the current time of each timer can be edited in the properties editor.

For game events occurring with a certain delay, it is not necessary to use _javascript_ and _Delay_. You can use the [MovieClip](components.MovieClip) component and place keyframes on its timeline to call the necessary methods at the right time.

## Editable properties:

#### delay

Type: [Number](Fields-Overview#Number)

This field stores the delay in frames (60 frames equal one second) remaining until the timer triggers.

---

## Methods:

##### Delay.delay (callback : Function, delayFrames : Number, container : DisplayObject = game.currentContainer)

**Return type:** [Delay]

Creates a scene-bound timer, upon expiration of which the function passed in the **callback** parameter will be called.

The **delayFrames** parameter determines the duration of the delay in frames (60 frames equal one second) after which the timer will trigger.

The **container** parameter can specify the screen object to which the created timer will be linked as a child object. If this parameter is left empty, the created timer will be linked to [game.currentContainer](Game#currentcontainer--displayobject).

```javascript
import Delay from "thing-editor/js/engine/components/delay";

function callback() {
  console.log("Half of second has past.");
}

let d = Delay.delay(callback, 30); //30 frames (half of second) delay

d.remove(); // to cancel delay.
```

---

#### remove()

This inherited method can be used for early cancellation of the delay and removal of the _Delay_ object from the scene.

---

#### skip()

Immediate execution of the _callback_ handler and removal of the _Delay_ object from the scene.

[<- Previous page](components.SceneLinkedPromise.md)
[Next page ->](components.BitmapText.md)

## Related topics:

[SceneLinkedPromise](components.SceneLinkedPromise)

[HTTP requests SceneLinkedRequest](components.SceneLinkedRequest)

[General information for Javascript developers](Development-Basics)

```

```
