# Textures Viewer Window

The _Textures Viewer_ window is opened by the [Open Textures viewer](editor.MainMenu#open-textures-viewer) button in the [main menu](editor.MainMenu) (shortcut Ctrl + I), and appears as shown in Figure 1.

![Scene List](img/textures-viewer.jpg)

Figure 1

This window displays a list of all textures available in the project, located in the _/img/_ folder.

Textures are grouped according to the subfolders in which they are located. Clicking on a group header collapses or expands the group.

Clicking on the texture name located below its image while holding the _Ctrl_ key copies the texture name to the clipboard.

The Textures Window supports dragging textures onto the [Scene Window](editor.Viewport) with the mouse. When dragging in this way, a [Sprite](components.Sprite) object will be added to the scene, and its [image](components.Sprite#image) property will be assigned the name of the texture that was dragged.

## Adding Textures to the Project

To make textures available for use in the game, they must be saved in the project's _/img/_ folder or its subfolders. Textures should be in _png_ or _jpg_ format.

> Thing-editor supports working with atlases. To add an atlas to the project, you need to move the atlas _.json_ file and its associated images into any subfolder created inside the project's _/img/_ folder. Currently, any changes to atlases require reloading the editor page for the changes to take effect. It is important to know that images located in a folder containing a _.json_ or _.xml_ file are ignored by the editor directly, as it is assumed that such images will be loaded as child resources of the _.json_ file.
> <a id="load-mode" class="anchor" href="#load-mode" aria-hidden="true"></a>

## Texture Loading Settings

Textures can be large, and many textures are used only in rarely opened scenes. To speed up loading and game start, textures can be set to a loading mode where they are loaded from the server only before the start of the scene in which these textures are used.

In each group, immediately below the group header, there is a dropdown list that sets the loading mode for all textures in this group and its subgroups. Each texture also has its own dropdown list setting the loading mode for this individual texture. A separate dropdown list for a texture is displayed only if the loading mode is not set for its parent group.

The following modes are available for loading textures:

- **default** - default mode. A texture with this mode will be loaded in the initial game preloader before the game starts. This mode is the simplest to use, but loading large textures before the game starts can significantly slow down the initial loading.
- **On Demand** - textures with this mode are not loaded in the initial preloader. Such a texture will be loaded before opening the scene in which the texture is used in any of the objects. When the scene is closed, unused textures with this loading mode are unloaded from memory.
- **Early Precache** - this mode is identical to the _On Demand_ mode, but in addition, textures with this mode are preloaded in the background during the game, which reduces the scene loading time when it is time to show it.

<a id="wrapping" class="anchor" href="#wrapping" aria-hidden="true"></a>
Texture Filtering and Wrapping Settings

---

Additionally, each texture has three checkboxes responsible for generating _mipmap_ for this texture (by default, _mipmap_ textures are not generated, but generation can be enabled by the corresponding [project setting](ProjectSettings#mipmap--boolean)), texture wrapping, normal and mirrored, which are necessary when using the texture in the [Fill](components.Fill) component. To make wrapping settings available, the texture sizes must be powers of two; otherwise, wrapping will not work correctly on some types of devices.

Under each texture, its size in pixels is displayed; however, textures with a loading mode other than _default_ may be unloaded from memory, in which case the texture is marked as _(unloaded)_. Thus, the Textures Window allows tracking the loading of textures during the game's execution.

> At the top of the _Textures Window_ is a dropdown filter that allows displaying only textures with a certain loading mode. Changing the loading mode for any texture resets the filtering.

> When textures in the folder change, texture images are automatically updated in the _Textures Window_. If automatic updating does not work, use the **Reload Game Assets** button located at the top of the window. This button is a copy of the [Reload Assets](editor.Viewport#---reload-game-assets) button in the [Game Screen Window](editor.Viewport). It reloads all textures in the game.

#### Auto-clean button

The "Auto-clean unused textures" button, located at the top of the window, checks for references to the texture in [prefabs](Development-Basics#prefab) or [scenes](Development-Basics#scene). For each texture for which no references are found, a warning [32043](Error-Messages#32043) will be displayed, clicking on which will show the texture image with a suggestion to delete it. Note that a texture may be used in the project from code, such use of the texture cannot be detected automatically.

[<- Previous page](editor.Text.md)
[Next page ->](editor.TileEditor.md)

## Related topics:

[Game Editor Interface](editor.Overview)

[Assigning an image to a sprite Sprite.image](components.Sprite#image)

```

```
