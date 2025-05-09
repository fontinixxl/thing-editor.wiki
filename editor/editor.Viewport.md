# Game Screen Window (Viewport)

By default, the Game Screen Window is located in the upper right corner of the editor window and appears as shown in Figure 1.

![Game Screen Window](img/viewport.jpg)

Figure 1
<a id="objects-manipulation" class="anchor" href="#objects-manipulation" aria-hidden="true"></a>
Working with Scene Objects

---

The main space of the Game Screen Window is occupied by the scene display as seen by the player. Clicking on the scene with the left mouse button selects one of the screen objects under the cursor. A repeated click selects the next object under the cursor. Selection when clicking on the scene can be disabled for any of the objects by enabling the [\_\_lockSelection](components.Container#__lockselection) property. Clicking on an object while holding the _Ctrl_ key adds the clicked object to the group of selected objects or deselects it if it is already selected.
<a id="transformation" class="anchor" href="#transformation" aria-hidden="true"></a>
The selected object has a flickering yellow outline and two transformation markers:

- **Pivot** (pivot point)" ![Pivot](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/overlay/pivot.png). This marker is located at the 0,0 coordinates of the selected object. Dragging this marker with the mouse moves the selected object across the scene. If you hold the _Shift_ key while dragging, the movement will be constrained to a horizontal, vertical, or diagonal guide. If you hold the _Alt_ key before starting to drag, the selected object will be cloned.
- **Rotator** (rotation)" ![Rotator](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/overlay/rotator.png). This marker indicates the rotation direction of the selected object. Zero rotation corresponds to the right direction. Dragging this marker with the mouse sets the rotation angle ([rotation](components.Container#rotation)) for the selected object. If you hold the _Shift_ key while dragging, the rotation will be in steps of 25.5 degrees, which equals 1/16 of a circle. If you hold the _Alt_ key before starting to drag, the selected object will be cloned. Right-clicking resets the object's rotation to 0.

Clicking and dragging with the _right mouse button_ moves the selected object to the clicked point of the scene. If you hold the _Shift_ key while right-clicking, the object will move along a horizontal, vertical, or diagonal guide relative to its original position. If you hold the _Alt_ key while right-clicking, the selected object will be cloned and placed at the clicked point. <a id="move-without-children" class="anchor" href="#move-without-children" aria-hidden="true"></a>Dragging an object while holding the _Ctrl_ key moves the container while maintaining the global positions of all its child objects.

Dragging with the middle button (pressed mouse wheel) scrolls the game scene across the screen. Scrolling the mouse wheel zooms in or out of the scene (changes the scene view scale). When changing the view scale or scrolling the scene with the middle button, a white, semi-transparent frame appears on the scene, indicating the area visible to the player, and a [Reset zoom](#reset-zoom) button appears in the Game Screen Window title area, clicking which returns the scene to the position it will have in the game.

The Game Screen Window title displays the name of the current scene open for editing, the cursor coordinates relative to the scene, the cursor coordinates relative to the currently selected object, and the current scene display scale if it is not equal to 1.

## Game Screen Window Controls

Controls that manage the scene display mode, scene start and stop, are located on the left side of the Game Screen Window and will be described in order from top to bottom.

##### reset zoom

This button appears in the window title as a cross when the current scene is shifted or has a scale other than one. The scene scale resets to its original state when pressed or by double-clicking the game screen while holding the **Ctrl** key.

---

##### Hide Helpers (Ctrl + H)

This Checkbox hides the transformation markers of the selected object. The flickering selection outline is also hidden and only appears for a short period during selection.

---

<a id="language" class="anchor" href="#language" aria-hidden="true"></a>

##### Language Switching

◀ en ▶
This field displays the current scene language and allows switching between languages on the fly if more than one language is available in the localization resources. See [Text Resource Editing Window](editor.Text).

---

##### ![Play](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/play.png) ![Stop](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/stop.png) - Play/Stop (Ctrl + Space)

Starts the current scene execution. This function is one of the main features of the game editor and allows debugging the game on the fly. Transitions between scenes and other behavior implemented in the game accurately reproduce the game's behavior in the final build.

When the game is started, a backup of the current scene is saved. If an error occurs during the scene's operation, or the developer restarts the editor, the developer will be prompted to restore the scene from the backup or delete the backup and open the last saved version upon the next editor start.

While the game is running, the change history is temporarily disabled. When the scene is stopped, any changes made to the scene during its operation will be undone.

---

##### ![Reload Custom components](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/recompile.png) - Reload Custom components

Reloads the source code of Custom components. This button should be pressed after making changes to the _javascript_ code of your game objects. More details: [Custom Components Development](Custom-Components).

---

##### ![Reload Game Assets](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/reload-assets.png) - Reload Game Assets

Reloads all textures and sounds in the game. Changes in sound Wav files will be checked, and WEB formats of sound files will be generated for changed sounds. More details [working with sounds](editor.Sounds)
Thing-Editor tracks changes in textures and sounds on the fly and automatically reloads them. If automatic texture or sound updates do not work, use this button for a full reload of all textures.

---

##### ![Pause](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/pause.png) - Pause (Ctrl + P)

This button is available during scene execution. Pressing this button pauses the logic update in the current scene, and pressing it again resumes scene execution. While the scene is stopped, all objects are available for selection and viewing their properties.

When the scene is paused, a **"One step" ( Ctrl + [ )** button appears on the panel, pressing which performs one frame of logic update. Step-by-step execution is convenient for detailed debugging of animations and game logic.

---

##### ![Switch screen orientation](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/orientation-toggle.png) - Switch screen orientation (Ctrl + O)

Switches the game screen to portrait mode and back. This button is available only in projects with [automatic screen orientation](ProjectSettings#screenorientation--string) enabled in [Project Settings](ProjectSettings).

This button allows adapting the scene for both modes at once, setting the [OrientationTrigger](components.OrientationTrigger) properties of containers in portrait and landscape modes alternately.

---

##### ⛶ Go fullscreen

Switches the game screen to fullscreen mode. To exit fullscreen mode, press the _Esc_ key.

---

> When switching to [prefab editing mode](editor.Prefabs#prefab-edit), the buttons on the left panel of the Game Screen Window are replaced with the prefab editing panel, the buttons of which are described in the section [Prefab Library Window](Development-Basics#prefab).

[<- Previous page](editor.MainMenu.md)
[Next page ->](editor.SceneTree.md)

## Related topics:

[Game Editor Interface](editor.Overview)

[Scene List](editor.Scenes)

[Exporting the Finished Game](editor.MainMenu#build)

```

```
