# [components](Components-Overview) : ![Component Icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/promise.png) SceneLinkedPromise

> It is expected that the developer has knowledge of _javascript_ [Promise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise) before reading this section.

**SceneLinkedPromise** - a component similar to _javascript_ [Promise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise), which is used as an interface for asynchronous operations. _SceneLinkedPromise_ is not available for adding to the scene through the scene editor and is used only from _javascript_ by calling the static method [SceneLinkedPromise.promise()](components.SceneLinkedPromise#scenelinkedpromisepromiseexecutor--function-owner--displayobject--gamecurrentcontainer).

> **Why should _SceneLinkedPromise_ be used in game logic instead of the standard javascript [Promise()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)?** A Promise created through _SceneLinkedPromise.promise()_ is automatically linked to the current scene, and if the player closes the scene and returns to the main menu of the game, or a modal dialog appears on the screen, the Promise will be paused until the player returns to the scene where the Promise was created. Additionally, in the game editor, the game can be paused for debugging purposes. If the scene or object to which the Promise is linked is destroyed, the Promise will be automatically canceled, and only the finally handlers will be called. This helps avoid a large number of errors during development. Moreover, SceneLinkedPromise facilitates debugging errors occurring inside handlers, as it does not catch exceptions when running the game in the editor and in the debug build.

## Methods:

#### SceneLinkedPromise.promise(executor : Function, owner : DisplayObject = game.currentContainer)

**Return type:** SceneLinkedPromise

This method creates a new SceneLinkedPromise, linked to the scene object passed as the **owner** parameter. The **executor** parameter should be a function that takes two callbacks, resolve and reject, similar to the standard _Promise_.

```javascript
	import SceneLinkedPromise from "thing-editor/js/engine/components/scene-linked-request.js";

	var promise1 = SceneLinkedPromise.promise(function(resolve, reject, promise) {
		setTimeout(function() {
			if(Math.random() > 0.5) {
				resolve('foo');
			} else {
				reject('error');
			}
		}, 300);
	});
	promise1.then((value) {
		console.log(value);
		// expected output: "foo"
	});
	promise1.catch((err) {
		console.log(err);
		// expected output: "error"
	});
	promise1.finally(() {
		// SceneLinkedPromise was finished or removed from the scene before it was finished.
		console.log('Promise finished or removed from scene before it was finished.');
	});
```

In fact, the resolution of the Promise occurs inside the [update](Custom-Components#update) method of the _SceneLinkedPromise_ component. This automatically pauses the Promise if the scene to which the Promise is linked is currently inactive.

If the _SceneLinkedPromise.promise_ method is called from the scene's [onShow](Custom-Components#onshow) method, and the **owner** is specified as the [game.currentFader](Game#currentfader--displayobject) object, then the created Promise will be linked to the fader, and the scene will not start displaying until the Promise is resolved.

---

#### SceneLinkedPromise.all(array : Array\<SceneLinkedPromise\>)

**Return type:** SceneLinkedPromise

The method works similarly to the standard javascript method [Promise.all](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all)

---

#### SceneLinkedPromise.resolve(value : \*)

**Return type:** SceneLinkedPromise

The method works similarly to the standard javascript method [Promise.resolve](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/resolve)

---

[<- Previous page](components.SceneLinkedRequest.md)
[Next page ->](components.Delay.md)

## Related topics:

[Scene-timed game timeout (Delay)](components.Delay)

[Components](Components-Overview)

[Editable fields](Fields-Overview)

```

```
