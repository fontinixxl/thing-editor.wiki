# General Information about the Game Editor

## Introduction

To launch the game editor, you need to execute the command _npm start_ in the _Thing-editor_ folder. This command starts the server part of the editor and opens the editor window in the browser.

The Thing-Engine game editor runs as a browser page at the address http://127.0.0.1:32023/thing-editor/. This page points to the local Thing-Editor server, which must be running for the editor page to work.

This documentation is integrated into Thing-Editor. To get help on the interface element you are interested in, click on that element in the game editor and press the F1 key. The corresponding section of the documentation will automatically open in a new tab.

If there are any unresolved notifications or error messages in the game editor window, pressing the F1 key will open the documentation section containing the description of such an error and recommendations for its resolution.

For convenience in development and debugging, it is recommended to use Thing-Editor in conjunction with a code editor and debugger. More details: [Setting up VSCode](VSCode.settings).

> When you right-click on any Thing-Engine button, a debug message is displayed on the screen. This message is intended for the convenience of the developers of Thing-Editor itself and does not hold value for the game developer - the user of Thing-Editor.

## User Interface

Thing-Editor consists of several windows and a main menu (Fig. 1). The size and position of each window can be adjusted to your liking by dragging the edges of the window.

![General view of the game editor](img/full-editor.jpg)

Fig. 1

#### Detailed description of windows and interface elements:

[Main Menu](editor.MainMenu)

[Game Screen Window](editor.Viewport)

[Scene Tree Window](editor.SceneTree)

[Properties Editor](editor.Properties)

[Components Window](editor.Classes)

[Prefabs Library](editor.Prefabs)

[Animation Window](editor.Timeline)

[Scenes List](editor.Scenes)

[Sounds Library](editor.Sounds)

[Text Resources Window](editor.Text)

[Textures Window](editor.Textures)

[Tile Map Editor](editor.TileEditor)

[Notifications Window](editor.Notifications)

[<- Previous page](../Home.md)

[Next page ->](editor.MainMenu.md)

## Related Topics:

[Thing-Editor](editor.Overview)

```

```
