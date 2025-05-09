# Component Window (Classes)

By default, the _Component Window_ is located in the lower-left corner of the editor window and appears as shown in Figure 1.

![Component Window](img/classes.jpg)

Figure 1

The component window contains a list of game objects (building blocks) available for adding to the scene. Components are grouped. Clicking on a group header collapses or expands the group. At the beginning of the Component list are the built-in Thing-Editor components, detailed descriptions of which are provided in the section [Components](Components-Overview). At the end of the list is the "Custom" group, which displays Custom components added to the game by the developer. (More details in [Developing Custom Components.](Custom-Components)).

<a id="search" class="anchor" href="#search" aria-hidden="true"></a>
Each component in the list has two type search buttons: **<**, **>**. Clicking one of these buttons searches for an object of that type on the scene, and if such an object is found, it is highlighted in the scene tree. This search finds both objects that have the given type directly and objects that have a type inherited from the given one. Clicking the type search button while holding the _Ctrl_ key highlights all objects of that type on the scene.

Double-clicking a component in the list opens the _javascript_ code in which the component is implemented for editing. The _javascript_ file opens in the text editor associated by default in your system for _.js_ files.

> Currently, Thing-Editor does not support adding new objects to the scene by dragging them from the component window to the scene or the scene tree. New objects are added through the add buttons described below.

<a id="adding" class="anchor" href="#adding" aria-hidden="true"></a>
Component Window Controls

---

At the top of the Component window are buttons for adding objects to the scene and creating new types of Custom components:

Before adding a new object to the scene, you need to select its type by clicking a component from the list.

#### Add

Adds a new object to the root of the current scene. The type of the added object is determined by the active component in the Component list. This operation is also performed by clicking a component in the Component list while holding the Alt + Ctrl keys.

---

#### Child

Adds a new object to the currently selected container in the scene tree. This operation is also performed by clicking a component in the Component list while holding the Alt key.

---

#### Wrap

Wraps the currently selected object on the scene in a new container. The container type is determined by the active component in the Component list. This operation is also performed by clicking a component in the list while holding the Ctrl key.

---

#### New

Launches the [new Custom component wizard](Custom-Components#wizard).

---

[<- Previous page](editor.Properties.md)
[Next page ->](editor.Prefabs.md)

## Related topics:

[Game Editor Interface](editor.Overview)

```

```
