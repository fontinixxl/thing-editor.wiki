# [components](Components-Overview) : ![Component Icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/spawner-ring.png) SpawnerRing

Inherits from [Container](components.Container), and includes all its properties.

**SpawnerRing** - a component whose action is similar to [Spawner](components.Spawner). SpawnerRing generates a ring of instances of a [prefab](Development-Basics#prefab) and adds them to a specified container. The most common use is an explosion of particles. However, _SpawnerRing_ can be used to generate bullets or spawn enemies.

## Editable properties:

#### prefabToSpawn

Type: [String](Fields-Overview#String)

Specifies the name of the [prefab](Development-Basics#prefab) that will be spawned on the scene. In the properties editor, the field is a dropdown list enumerating all prefabs in the library.

---

#### speed

Type: [Number](Fields-Overview#Number)

Sets the speed that will be assigned to the xSpeed, ySpeed fields of the spawned objects, considering their position in the generated ring. The speed will be directed radially from the center of the spawner.

---

#### speedRandom

Type: [Number](Fields-Overview#Number)

Sets the maximum value of random speed dispersion. The random speed dispersion is added to the fixed speed [speed](#speed).

---

#### count

Type: [Number](Fields-Overview#Number)

The number of objects that will be generated with a single call of the [spawn](#spawn) method.

---

#### countRandom

Type: [Number](Fields-Overview#Number)

Sets the maximum value of random dispersion of the number of spawning objects. The random dispersion is added to the fixed number [count](#count).

---

#### container

Type: [data-path](Fields-Overview#data-path)

A text path pointing to the container where the spawning objects will be added. More about object paths: [Data-Path editor](editor.Properties#data-path)
If the container is not specified, objects will be spawned in the current scene or the current modal element.

> It is important to note: a large number of particles spawning in the root of the scene may cause lags when rendering the scene tree in the editor.

---

## Methods:

#### spawn ()

Triggers the spawn of a ring of objects.

[<- Previous page](components.Spawner.md)
[Next page ->](components.BGMusic.md)

## Related topics:

[Prefab Library](editor.Prefabs)

[Properties inherited from Container](components.Container#name)

[Components](Components-Overview)

```

```
