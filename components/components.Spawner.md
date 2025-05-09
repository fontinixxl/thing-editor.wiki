# [components](Components-Overview) : ![Component Icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/spawner.png) Spawner

Inherits from [Container](components.Container) and includes all its properties.

**Spawner** is a component that continuously creates instances of a [prefab](Development-Basics#prefab) and adds them to a specified container. The most common use is as a particle source. However, it can be used to generate bullets when shooting or spawn enemies.

> If the spawner itself or any of its parents has _visible_ set to _false_, particle generation is disabled.

## Editable properties:

#### prefabToSpawn

Type: [String](Fields-Overview#String)

Specifies the name of the [prefab](Development-Basics#prefab) that will be spawned on the scene. In the property editor, the field is a dropdown list enumerating all prefabs in the library.

---

#### enabled

Type: [Boolean](Fields-Overview#Boolean)

This field disables the spawning of objects.

---

#### delay

Type: [Number](Fields-Overview#Number)

Sets the initial delay in frames (60 frames equal one second), during which object spawning is disabled. If the [enabled](#enabled) field is set to _false_, the delay countdown stops.

---

#### interval

Type: [Number](Fields-Overview#Number)

Sets the delay in frames (60 frames equal one second) between object spawns.

---

#### intervalRandom

Type: [Number](Fields-Overview#Number)

Sets the maximum value of random delay between object spawns, which is added to the fixed delay [interval](#interval).

---

#### speed

Type: [Number](Fields-Overview#Number)

Sets the speed that will be assigned to the xSpeed, ySpeed fields of the generated object, taking into account the current direction of the Spawner.

---

#### speedRandom

Type: [Number](Fields-Overview#Number)

Sets the maximum value of random speed variation. Random speed variation is added to the fixed speed [speed](#speed).

---

#### applyRotation

Type: [Boolean](Fields-Overview#Boolean)

If this trigger option is enabled, the generated object is assigned _rotation_ in the direction of its assigned speed.

---

#### container

Type: [data-path](Fields-Overview#data-path)

Text path indicating the container to which the spawned objects will be added. More about object paths: [Data-Path editor](editor.Properties#data-path)
If no container is specified, objects will be spawned in the current scene or the current modal element.

> It is important to note: a large number of particles spawning in the root of the scene can cause lags when rendering the scene tree in the editor.

---

## Methods:

#### enable ()

Sets the [enabled](#enabled) field to _true_.

---

#### disable ()

Sets the [enabled](#enabled) field to _false_.

---

#### spawn ()

Triggers the spawn of a single object according to the spawner settings.

---

#### setSpeed (speed: Number)

Sets a new value for the [speed](#speed) parameter. This method is intended for controlling particle speed from [MovieClip](components.MovieClip) animations.

[<- Previous page](components.Fill.md)
[Next page ->](components.SpawnerRing.md)

## Related topics:

[Prefab Library](editor.Prefabs)

[Properties inherited from Container](components.Container#name)

[Components](Components-Overview)

```

```
