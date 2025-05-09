# Additional Functions

#### assert(condition : Boolean, message : String)

This function is located in the global scope, so it does not require an import before calling. It is intended to check the truth of a certain condition and throw an error message if the condition is false. In the game's release build, all calls to this function are stripped out using a simple webpack plugin located in the file _thing-engine/scripts/assert-strip-loader.js_. The call to the _assert_ function should be on one line; otherwise, during the release build, assert-strip-loader will not be able to correctly remove the call.

In Thing-Editor, the _assert_ function is widely used to check the correctness of the types of passed parameters, the correctness of method usage, and the validation of the scene state after performing complex editor operations. Each assert has its own error code and description in this documentation. [Full list of editor error messages.](Error-Messages) The technique of asserts is a very effective tool for testing and supporting large projects, so try to use asserts when developing your game components. It is advisable that the _message_ parameter describes in detail the cause of the error and how to fix it.

```javascript
// example usage
let t = this.findChildrenByName("label");
// check if the found object is a Text field. If not, an error will be thrown.
assert(t instanceof Text, "The object 'label' must be of type Text.");

t.text = "My text";
```

---

#### callByPath(path : String, \_this : Object)

Finds a JavaScript function by the path specified in **path** and calls it. The _path_, besides the path to the function, can contain string and numeric parameters that will be passed to the found function when called. The _callByPath_ method is used in Thing-Engine to call callbacks attached to component events. More about the syntax of _path_ and binding methods to events: [Callback editor](editor.Properties#call).

The **\_this** parameter is an object that will be taken as the root object from which the function search will begin if the _path_ starts with **'this.'**.

```javascript
// example usage
import callByPath from "thing-editor/js/engine/utils/call-by-path.js";

callByPath(this.myEditableCallbackPath, this);
```

---

#### getValueByPath(path : String, \_this : Object)

Finds a JavaScript variable by the path specified in **path** and returns its value. If the found value is a function, then this function will be called, and the result of its execution will be returned instead of the function itself. The _getValueByPath_ method is used in Thing-Engine to bind components to data sources. More about the syntax of _path_: [Data-Path editor](editor.Properties#data-path).

If an empty or non-existent value is encountered in the value chain, the first empty value or undefined will be returned as the result.

The **\_this** parameter is an object that will be taken as the root object from which the function search will begin if the _path_ starts with **'this.'**.

```javascript
// example usage
import getValueByPath from "thing-editor/js/engine/utils/get-value-by-path.js";

this.text = getValueByPath(this.myEditableDataPath, this);
```

---

#### setValueByPath(path : String, value: \*, \_this : Object)

Finds a JavaScript variable by the path specified in **path** and assigns it the **value**.
The **\_this** parameter is an object that will be taken as the root object from which the function search will begin if the _path_ starts with **'this.'**.

The main purpose of this method is the ability to set a variable's value from an animation keyframe or [onClick](components.Button#onClick) button event. See more: [Callback editor](editor.Properties#call)

```javascript
// example usage
import setValueByPath from "thing-editor/js/engine/utils/get-value-by-path.js";

this.text = setValueByPath(this.myEditableDataPath, this);
```

---

#### stepTo(value : Number, targetValue : Number, step : Number)

**Return type:** Number

Approaches a certain numerical value _value_ to a given target value _targetValue_ by a specified step _step_.

```javascript
import { stepTo } from "thing-editor/js/engine/utils/utils.js";
this.xSpeed = stepTo(this.xSpeed, 0, 1.0); // approach this.xSpeed to zero by one unit.
```

---

#### stepToR(angle : Number, targetAngle : Number, step : Number)

**Return type:** Number

Approaches an angle _angle_ given in radians to a specified target angle _targetAngle_ in radians by a specified step _step_ in radians. The difference of this method from [stepTo](#stepTo) is that 0 and 2 \* PI (full circle) are considered the same angle, and the approach is made to the nearest from the original angle. The method is convenient for rotating a game object in a certain direction by the shortest path.

```javascript
import { stepToR } from "thing-editor/js/engine/utils/utils.js";
this.rotation = stepToR(this.rotation, 0, 1.0);
```

---

#### deepClone(val : any)

**Return type:** any

Creates an exact copy of an object. This method is useful for saving objects in the game settings storage [game.settings](Game#settings);

[<- Previous page](utils.Sound.md)
[Next page ->](utils/Error-Messages.md)

## Related topics:

[General information for JavaScript developers](Development-Basics)
