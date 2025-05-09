# Components

Any project created in Thing-Editor consists of components.

A component is a node of the scene tree with editable properties. By combining components and setting their properties, the developer determines what the player will ultimately see on the screen. Since Thing-Editor is based on [pixi.js](https://www.pixijs.com/), all Thing-Editor components are descendants of the PIXI class [PIXI.DisplayObject](https://pixijs.download/dev/docs/PIXI.DisplayObject.html). Many Thing-Editor components extend a certain pixi class, and some Thing-Editor components are directly pixi classes, supplemented with descriptions of editable fields to ensure compatibility with the game editor.

Thing-Editor has a large list of built-in components (Fig. 1) that can be useful in any game.

![Components window](img/classes.jpg)

Fig. 1

If necessary, depending on the genre of the game being developed, the developer can add their own custom components inherited from built-in components.

[More about creating custom components](Custom-Components)

<a id="components-list" class="anchor" href="#components-list" aria-hidden="true"></a>
List of standard Thing-Editor components:

---

- [![Component icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/container.png) Container](components.Container)
- [![Component icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/sprite.png) Sprite](components.Sprite)
- [![Component icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/dsprite.png) DSprite](components.DSprite)
- [![Component icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/movie.png) MovieClip](components.MovieClip)
- [![Component icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/text.png) Text](components.Text)
- [![Component icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/button.png) Button](components.Button)
- [![Component icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/label.png) Label](components.Label)
- [![Component icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/shape.png) Shape](components.Shape)
- [![Component icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/fill.png) Fill](components.Fill)
- [![Component icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/spawner.png) Spawner](components.Spawner)
- [![Component icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/spawner-ring.png) SpawnerRing](components.SpawnerRing)
- [![Component icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/music.png) BgMusic](components.BgMusic)
- [![Component icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/slice9.png) NineSlicePlane](components.NineSlicePlane)
- [![Component icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/select.png) SelectionHighlighter](components.SelectionHighlighter)
- [![Component icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/scroll.png) ScrollLayer](components.ScrollLayer)
- [![Component icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/click-outside.png) ClickOutsideTrigger](components.ClickOutsideTrigger)
- [![Component icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/ref.png) PrefabReference](components.PrefabReference)
- [![Component icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/trigger.png) Trigger](components.Trigger)
- [![Component icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/static-trigger.png) StaticTrigger](components.StaticTrigger)
- [![Component icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/scissor.png) Scissors](components.Scissors)
- [![Component icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/mask.png) Mask](components.Mask)
- [![Component icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/text-input.png) TextInput](components.TextInput)
- [![Component icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/orientation-trigger.png) OrientationTrigger](components.OrientationTrigger)
- [![Component icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/resizer.png) Resizer](components.Resizer)
- [![Component icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/number-input.png) NumberInput](components.NumberInput)
- [![Component icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/progress.png) ProgressBar](components.ProgressBar)
- [![Component icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/tileGrid.png) Tilemap](components.Tilemap)
- [![Component icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/fly-text.png) FlyText](components.FlyText)
- [![Component icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/scene.png) Scene](components.Scene)
- [![Component icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/scroll.png) MobileJoystick](components.MobileJoystick)
- [![Component icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/html.png) HTMLOverlay](components.HTMLOverlay)
- [![Component icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/spine.png) Spine](components.Spine)

## Components available from javascript

- [![Component icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/timer.png) Delay](components.Delay)
- [![Component icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/promise.png) SceneLinkedPromise](components.SceneLinkedPromise)
- [![Component icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/promise.png) SceneLinkedRequest](components.SceneLinkedRequest)

[<- Previous page](editor/editor.Notifications.md)
[Next page ->](components/components.Container.md)

## Related topics:

[Developing Custom Components](Custom-Components)

[Editable fields](Fields-Overview)

[PIXI.js Container](https://pixijs.download/dev/docs/PIXI.Container.html)

```

```
