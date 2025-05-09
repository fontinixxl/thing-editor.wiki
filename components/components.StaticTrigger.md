# [components](Components-Overview) : ![Component Icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/static-trigger.png) StaticTrigger

**StaticTrigger** - a component that deletes the parent screen object based on a static global condition. The parent object of the static trigger will be removed at the library data level at the start of the game, so when loading a scene or prefab, the target object will not be created if the trigger condition [dataPath](#dataPath) is met.

The most common use of this component is to create objects that should only be present in the mobile or desktop version of the game. This is why the [dataPath](#dataPath) field has a default value of ['isMobile.any'](Game#isMobile). However, there is the possibility to assign custom static properties to the object `game.data.myCustomCondition = true`, and refer to it by assigning the value `'data.myCustomCondition'` to the [dataPath](#dataPath) field.

## Editable properties:

#### dataPath

Type: [data-path](Fields-Overview#data-path)

This field specifies the path to a JavaScript variable, the value of which will indicate whether to delete or keep the parent object. This field can only refer to global variables that exist at the start of the game.
More about variable paths: [Data-Path Editor](editor.Properties#data-path)

---

#### invert

Type: [Boolean](Fields-Overview#Boolean)

Inverts the value read from [dataPath](#dataPath)

[<- Previous page](components.Trigger.md)
[Next page ->](components.Scissors.md)

## Related topics:

[Data-Path Editor](editor.Properties#data-path)

[Properties inherited from Container](components.Container#name)

[Components](Components-Overview)

```

```
