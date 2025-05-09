# [components](Components-Overview) : SceneLinkedRequest

**SceneLinkedRequest** - a component similar to the _javascript_ function [fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch), which is used for sending HTTP requests. _SceneLinkedRequest_ is not available for adding to the scene through the scene editor and is used only from _javascript_ by calling the static method [SceneLinkedRequest.fetch()](components.SceneLinkedRequest#scenelinkedrequestfetchowner--displayobject-url--string-resultformat--json-options--object).

> **Why should you use _SceneLinkedRequest_ in game logic instead of the standard javascript [fetch()](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)?** An HTTP request created through _SceneLinkedRequest.fetch()_ is automatically linked to the current scene, and if the player closes the scene and returns to the main menu of the game, or a modal dialog appears on the screen, the request will be paused until the player returns to the scene where the request was created. Additionally, in the game editor, the game can be paused for debugging purposes. If the scene or object to which the request is linked is destroyed, the request will be automatically canceled. This helps avoid a large number of errors during development.

## Methods:

#### SceneLinkedRequest.fetch(owner : DisplayObject, url : String, resultFormat = "json", options : [Object])

**Return type:** [SceneLinkedPromise](components.SceneLinkedPromise)

Sends an HTTP request. The **url** and **options** parameters match exactly with the parameters of the standard _javascript_ method [fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch), as it is used by the _SceneLinkedRequest_ component internally.
The returned [SceneLinkedPromise](components.SceneLinkedPromise) passes data in the format of _json_, _text_, _blob_, or _arrayBuffer_, depending on the value of the **resultFormat** parameter.

```javascript
import SceneLinkedRequest from "thing-editor/js/engine/components/scene-linked-request.js";

let r = SceneLinkedRequest.fetch(game.currentContainer, "https://google.com", "text")
  .then((txt) => {
    console.log(txt); //use response as you want.
  })
  .catch((error) => {
    console.log("error");
  })
  .finally(() => {
    console.log(
      "Promise was resolved, rejected, or deleted from scene before it was finished."
    );
  });
```

In fact, the sending of the request and receiving the response occur inside the [update](Custom-Components#update) method of the _SceneLinkedRequest_ component. This automatically pauses and cancels the request if the scene to which the request is linked is not currently active.

The **owner** parameter can specify the display object to which the created request will be linked as a child object. If this parameter is left empty, the created request will be linked to [game.currentContainer](Game#currentcontainer--displayobject).

If the _SceneLinkedRequest.fetch_ method is called from the [onShow](Custom-Components#onshow) method of the scene, and the **owner** is specified as the [game.currentFader](Game#currentfader--displayobject) object, the created request will be linked to the fader, and the scene will not start displaying until the request is fully completed. This mechanism is described in more detail in the [SceneLinkedPromise](components.SceneLinkedPromise) section.

[<- Previous page](components.Spine.md)
[Next page ->](components.SceneLinkedPromise.md)

## Related topics:

[SceneLinkedPromise](components.SceneLinkedPromise)
[Scene-timed game timeout (Delay)](components.Delay)

[Components](Components-Overview)

[Editable fields](Fields-Overview)

```

```
