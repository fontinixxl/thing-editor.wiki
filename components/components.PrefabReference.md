# [components](Components-Overview) : ![Component Icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/ref.png) PrefabReference

Inherits from [Container](components.Container), and includes all its properties.

**PrefabReference** - a component that allows you to insert a reference to a prefab from the prefab library into the scene. More details: [Prefab Library](editor.Prefabs). When the scene is loaded in the game, the _PrefabReference_ object will be replaced with the corresponding prefab.

## Editable Properties:

#### prefabName

Type: [String](Fields-Overview#String)

Specifies the name of the prefab that will be inserted into the scene. In the properties editor, the field is a dropdown list, listing all prefabs in the library.

---

#### dynamicPrefabName

Type: [data-path](Fields-Overview#data-path)

This field specifies the path to a JavaScript variable whose value will be used as the prefab name. More about variable paths: [Data-Path Editor](editor.Properties#data-path). This field allows you to substitute the prefab that will be loaded for this _PrefabReference_ object at the moment the scene is loaded.

---

#### inheritProps

Type: [Boolean](Fields-Overview#Boolean)

Determines whether the property values of the _PrefabReference_ object will be assigned to the prefab itself after it is loaded and inserted into the scene. Resetting this property to _false_ will leave the prefab in the state and position it has when edited in the library.

---

#### \_\_preview

Type: [Boolean](Fields-Overview#Boolean)

Enables prefab preview on the scene during editing. The value of this field is saved in the scene file but is cut out in the release build of the game, as with any editable field whose name starts with a double underscore. [More details](Fields-Overview#name--string).

---

---

## Service Fields:

#### EDIT

In the properties editor, this field is a button for quickly transitioning to editing the prefab to which this _PrefabReference_ object is linked. Hotkey (Ctrl + E).

[<- Previous Page](components.ClickOutsideTrigger)
[Next Page ->](components.Trigger)

## Related Topics:

[Prefab](Development-Basics#prefab)

[Prefab Library](editor.Prefabs)

[Properties inherited from Container](components.Container#name)

[Components](Components-Overview)

[Project Settings](ProjectSettings)

```

```
