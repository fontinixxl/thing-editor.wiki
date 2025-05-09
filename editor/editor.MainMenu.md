# Main Menu

The main menu is located at the top of the window, in the form of a row of buttons (Fig. 1).

![Main Menu](img/main-menu.jpg)

Fig. 1

## Main Menu Buttons

### "Open Project..."

Open a project.
Clicking this button displays a list of Thing-Engine projects located in the _games_ folder of the game editor. You need to select the project you want to open. Clicking outside the dialog closes it. The icon and name of each project can be changed in the project settings file. See [project settings](ProjectSettings).

The hotkey (Enter) opens the first project in the list.

Each time the editor starts, the last opened project is opened automatically.

---

### "Build"

Build the release version of the game.
Clicking this button starts the game build via [webpack](https://webpack.js.org/). The build will be assembled in the _release_ folder in the game directory.
After a successful build, the game will automatically open in a new window. You need to allow pop-ups for this.
If there are errors during the build, the output of the [webpack](https://webpack.js.org/) builder will be displayed in the console of the Thing-Editor server window, which will help fix the error. The release settings file for [webpack](https://webpack.js.org/) is located in the _config/webpack.prod.js_ file.

All calls to the [assert](utils#assertcondition--boolean-message--string) function and code enclosed in [Conditional Compilation Tags](Custom-Components#tags) are removed from the release build.

---

### "Build debug"

Build the debug version of the game.
Clicking this button starts the game build via [webpack](https://webpack.js.org/). The build will be assembled in the _debug_ folder in the game directory.
The difference between this build and the [release build](editor.MainMenu#build) is that all _javascript_ optimizations are disabled, calls to the [assert](utils#assertcondition--boolean-message--string) function are not removed from the build, and code enclosed in the [DEBUG conditional compilation tag](Custom-Components#tags) remains in the build.

Use this build to identify errors in the game running outside the editor.

---

### "Open Text Editor"

Open the [Text Resource Editor](editor.Text). Hotkey _(Ctrl + E)_.
Clicking this button opens the window of text resources used for localizing the game into multiple languages. For more details, see [Text Resource Editor](editor.Text).

---

### "Open textures Viewer"

Open the [Texture Navigator](editor.Textures). Hotkey _(Ctrl + I)_.
Clicking this button opens a window with the textures available in the project. In this window, the loading mode for textures is configured, and in the future, settings for packing textures into atlases during the build will be added, which is currently not implemented. For more details, see [Texture Navigator](editor.Textures).

---

### "Undo", "Redo"

History of recent changes. Hotkeys _(Ctrl + Z)_, _(Ctrl + Y)_.
These buttons allow you to undo or redo actions performed on the scene or prefab. The history works only in scene editing mode and is disabled while the scene is running.

The change history of each scene is not cleared when switching between scenes. If you edit a scene and then switch to another scene without restarting the game editor, you can undo the editing done in the previous scene by returning to it.
The editing history of each prefab is also saved between entries into the prefab for editing. After saving changes in the prefab, the changes can be undone by returning to the prefab.

The change history stores 100 steps. The last 20 steps are stored as is, with full detail, and subsequent steps are thinned out with a progressive step, so that the further back in history the actions are undone, the more actions are undone in one step. The hundredth step always stores the scene in its original state, as it was at the time of the editor's launch.

---

### "Project Settings"

Opens the settings file of the current game project.
Clicking this button opens the project settings file [thing.project.json](ProjectSettings) for editing in the text editor set by default for _json_ files. Detailed [project settings are described in the corresponding section](ProjectSettings).

---

### "Help"

Open the documentation for the last interface element that was clicked in the game editor. Hotkey _(F1)_.
Clicking this button will open a new window with documentation most relevant to the last clicked interface element of the editor.

If there are unresolved error notifications on the screen, this button will be unavailable when pressing F1, as each error message has its own help button, which takes higher priority when pressing the F1 hotkey.

[<- Previous page](editor.Overview.md)
[Next page ->](editor.Viewport.md)

## Related topics:

[Game Editor Interface](editor.Overview)

[project settings](ProjectSettings)

```

```
