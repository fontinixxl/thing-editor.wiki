# [components](Components-Overview) : ![Component Icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/click-outside.png) ClickOutsideTrigger

Inherits from [Container](components.Container), and includes all its properties.

**ClickOutsideTrigger** - a component that allows tracking clicks outside the container. This component is useful for automatically collapsing interface panels, hiding tooltips. Simply wrap the object, outside of which you need to track clicks, in this component.

## Editable properties:

#### onClickOutside

Type: [call](Fields-Overview#call)

A text field defining the path to the method that will be called when clicking outside this container. See more in [Callback editor](editor.Properties#call)
Most often points to the [hide](components.Trigger#hide) method of the [Trigger](components.Trigger) object.

---

#### additionalContainers

Type: [Number](Fields-Overview#Number)

A list of additional containers that are not child containers of the **ClickOutsideTrigger** instance, clicking on which will be considered internal and will not trigger the [onClickOutside](#onClickOutside) event. The values of this field represent one or multiple entries in the [data-path editor](Fields-Overview#data-path) format, separated by commas.

[<- Previous page](components.ScrollLayer.md)
[Next page ->](components.PrefabReference.md)

## Related topics:

[Properties inherited from Container](components.Container#name)

[Callback editor](editor.Properties#call)

[Components](Components-Overview)

```

```
