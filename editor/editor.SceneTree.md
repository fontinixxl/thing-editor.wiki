# Scene Tree Window

By default, the Scene Tree window is located in the upper left corner of the editor window and appears as shown in Figure 1.

![Scene Tree Window](img/scene-tree.jpg)

Figure 1

## Working with Scene Tree Nodes

The main space of the Scene Tree is occupied by scene nodes (screen objects) nested within each other. This resembles the file and folder tree on your computer, except that each folder is a screen object located on the scene. Each scene has one root object - the scene itself, and child screen objects nested within it. Any of the screen objects can have its own child objects. If a scene node has child nodes, a caret symbol **▸** appears on its right side, in the form of a triangle, clicking on which expands or collapses the list of child nodes. Clicking on the caret while holding the _Alt_ key expands all nested child objects recursively.

When you click on a scene node, it is highlighted on the game screen and outlined with a flashing yellow border. At the same time, the properties of the selected object are displayed in the [editable properties window](editor.Properties).

The Scene Tree supports group selection. Clicking on a node while holding the Ctrl key adds or removes a single object to/from the selected group, and clicking while holding the Shift key selects all objects located in the tree between the clicked object and the object clicked before it. Ctrl + Shift, held simultaneously, selects a group of objects when clicked without deselecting already selected objects.

Double-clicking on a scene node opens the _javascript_ code for editing, in which the logic of this object is described. The _javascript_ file opens in the text editor associated by default in your system for _.js_ files.

## Scene Tree Editing Buttons

The buttons used for copying, pasting, deleting, and other manipulations with selected scene objects are located on the left side of the _Scene Tree Window_ (Figure 1). Each button has a tooltip displayed when you hover over it with the mouse cursor. All buttons are described in order from top to bottom:

##### ![Bring selected up](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/bring-up.png) - Bring selected up

Moves the selected object to the top of the container. On the game screen, the object moves to the background among the objects adjacent to it in the container.

---

##### ![Move selected up](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/move-up.png) - Move selected up

Moves the selected object one step (layer) higher within the container.

---

##### ![Move selected down](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/move-down.png) - Move selected down

Moves the selected object one step (layer) lower within the container.

---

##### ![Bring selected down](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/bring-down.png) - Bring selected down

Moves the selected object to the bottom of the container. On the game screen, the object moves to the foreground among the objects adjacent to it in the container.

---

##### ![Copy selected in to clipboard](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/copy.png) - Copy selected in to clipboard (Ctrl + C)

Copies the selected objects to the clipboard. This copying does not affect the contents of the system clipboard and is only available in Thing-Editor.

---

##### ![Cut selected](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/cut.png) - Cut selected (Ctrl + X)

Cuts the selected objects to the clipboard. This operation does not affect the contents of the system clipboard.

---

##### ![Paste](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/paste.png) - Paste (Ctrl + V)

Pastes the objects contained in the clipboard into the currently selected container, or into the root of the scene if no objects are selected.

---

##### ![Paste wrap](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/paste-wrap.png) - Paste wrap

Wraps the selected objects with a container from the clipboard. The clipboard should contain only one object (child objects within it are allowed), and the selected objects to be wrapped must have a common parent container.

---

##### ![Remove selected](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/paste-wrap.png) - Remove selected (Del)

Deletes the selected objects from the scene.

---

##### ![Clone](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/clone.png) - Clone selected (Ctrl + D)

Creates a copy of the selected object. The copy is shifted 10 pixels down so that the original object does not overlap it.

---

##### ![Unwrap](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/unwrap.png) - Remove selected (Del)

Deletes the selected object, but its child objects remain on the scene in place of the deleted object. The global position of the child objects on the game screen remains unchanged.

---

##### ![Export selected](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/export-selected.png) - Export selected

Saves the selected object as a _png_ image. The image is x4 in size to compensate for possible quality loss. This option is experimental.

---

##### ![Isolate selected](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/isolate-selected.png) - Isolate selected (Ctrl + I)

Isolates the selected object for convenient editing. This is useful in complex scenes to focus on a specific object. Other scene objects are hidden until you exit isolation mode by pressing this button again.

<a id="search-in-tree" class="anchor" href="#search-in-tree" aria-hidden="true"></a>
Search in Scene Tree

---

At the top of the scene tree is the "Search" text input field. When editing text in this field or pressing the _Enter_ key while the input focus is on this field, a cyclic text search is performed through the scene tree. This search checks object names and all properties for matches. It also searches in the [Timeline](editor.Timeline) for all animated [MovieClip](components.MovieClip) objects. For more details, see [Animation Editor](editor.Timeline).

To search for objects by type, use the [type search buttons](editor.Classes#search) in the [Components Window](editor.Classes).

> Since all scenes and prefabs are stored as _.json_ files, which have a text format, you can use a text editor for a global search of the text you need throughout the project. From the location of the found text, you can infer the name of the _scene_ or _prefab_ in which it is located and the location of the object containing the found text.

[<- Previous page](editor.Viewport.md)
[Next page ->](editor.Properties.md)

## Related topics:

[Game Editor Interface](editor.Overview)

```

```
