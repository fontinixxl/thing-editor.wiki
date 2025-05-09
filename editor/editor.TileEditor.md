# Tilemap Editor

To open the _Tilemap Editor_ window, you need to select the [Tilemap](components.Tilemap) object in the scene and click the [Open TileEditor](components.Tilemap#tilemap) button (Ctrl + L), which will appear in the [Properties Editor](editor.Properties). The Tilemap Editor looks as shown in Figure 1.

![Tilemap Editor](img/tileeditor.jpg)

Figure 1

Tile editing is done by clicking a tile on the screen with the left mouse button. Right-clicking clears the tile.

The tile type is selected in the window, in the **TileType** dropdown list. To quickly switch between tile types, you can use hotkeys - numbers from 0 to 9. Left-clicking on the tilemap while holding the Ctrl key selects the type of the clicked tile as the current type.

> The list of available tile types is determined by the [TileProcessor](tileMapProcessor) module of your project. This module also defines the correspondence between tile images and tile types.

The **Brush size** parameter sets the brush size in tiles.

The **Clear map** button clears the entire tilemap.

[<- Previous page](editor.Textures.md)
[Next page ->](editor.Notifications.md)

## Related topics:

[Game Editor Interface](editor.Overview)

[TileProcessor](tileMapProcessor)

```

```
