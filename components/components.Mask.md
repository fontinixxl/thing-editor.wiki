# [components](Components-Overview) : ![Component Icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/mask.png) Mask

Inherits from [Container](components.Container), and includes all its properties.

**Mask** - a component that allows you to clip the visible area of a container according to some arbitrary shape. The _Mask_ component clips its child objects.

The shape of the mask is set by a child object named **'mask'**, which becomes invisible when the game starts. The object defining the shape of the mask can be a _Sprite_ or a _Shape_. In the test project [thing-project-example](https://github.com/Megabyteceer/thing-project-example), which is installed along with Thing-Editor in the [installation instructions](/Megabyteceer/thing-editor#installation), there is an example on the main scene of using a mask for animating glare strips on the title. There, a text field acts as the object defining the shape of the mask.

> The mask is a performance-heavy component. It is recommended to avoid using masks, especially in objects that appear on the scene in large quantities.

[<- Previous page](components.Scissors.md)
[Next page ->](components.TextInput.md)

## Related topics:

[Properties inherited from Container](components.Container#name)

[Scissors](components.Scissors)

[Components](Components-Overview)

```

```
