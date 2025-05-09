# Prefab Library

By default, the _Prefab Library_ window is located in the lower left corner of the editor window, next to the Components window, and appears as shown in Fig. 1.

![Prefab Library](img/prefabs.jpg)

Fig. 1

The Prefab Library displays a list of all [prefabs](Development-Basics#prefab) (templates) available in the project. Prefabs are grouped into folders (subfolders).

Double-clicking a prefab in the list opens the _javascript_ code of the prefab's root container for editing. The _javascript_ file opens in the text editor associated by default with _.js_ files in your system.

Clicking on a prefab name in the list while holding the _Ctrl_ key copies the prefab name to the clipboard.

Each prefab in the list has a delete button **"×"**, which, when clicked, asks for confirmation to delete the prefab. Deleted prefabs are stored in the _prefabs_ folder as _.log_ files for two days. To restore a prefab, simply rename the _.log_ file, keeping the part of the file name inside the brackets.

> When deleting a prefab, the presence of references to this prefab in the project is not checked. Deleting a prefab that has references will not result in an error. Later, when opening a scene that has a reference to a non-existent prefab, a notification will be shown.

<a id="prefab-edit" class="anchor" href="#prefab-edit" aria-hidden="true"></a>
Editing Prefabs

---

Clicking on a prefab opens it for editing, and the scene window enters prefab editing mode.

![Prefab Editing Mode](img/prefab-edit.jpg)

In this mode, the name of the prefab being edited is displayed on the left, along with the following buttons:

**"Accept" (Enter)** - saves the changes made to the prefab and closes the prefab.

**"Reject" (Esc)** - cancels the changes made to the prefab and closes the prefab.

**"BG Color"** - changes the background color displayed during prefab editing. This color does not affect the appearance of the prefab in the game.

## Prefab Window Controls

At the top of the Prefab window are buttons for adding a prefab to the scene and creating new prefabs:

Before adding a prefab to the scene, you need to select it by clicking the prefab in the list.

#### Add

Adds a new copy of the prefab to the root of the current scene.

If you hold the Alt key while clicking this button, the prefab will be added to the scene as a reference ([PrefabReference](components.PrefabReference)), rather than as a full copy independent of the original prefab.

---

#### Child

Adds a new copy of the prefab to the currently selected container in the scene tree.

If you hold the Alt key while clicking this button, the prefab will be added as a reference ([PrefabReference](components.PrefabReference)), rather than as a full copy independent of the original prefab.

---

#### Save...

Saves the currently selected scene object and its child objects as a new prefab. When this button is pressed, a name for the new prefab will be requested. The name must consist of lowercase Latin letters, numbers, and underscores. The name may also contain the '/' character, which is a subfolder (group) separator.

> To save a prefab, exactly one object on the scene must be selected. The scene cannot be saved as a prefab.

---

#### Search

Input field for searching a prefab by name.

---

[<- Previous page](editor.Classes.md)
[Next page ->](editor.Timeline.md)

## Related topics:

[Prefab Reference (PrefabReference)](components.PrefabReference)

[Game Editor Interface](editor.Overview)

```

```
