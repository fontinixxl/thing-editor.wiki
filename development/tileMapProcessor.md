# Tile Map Editor Automation

Editing tile maps can be a very labor-intensive process, requiring meticulous selection for each tile image to match with neighboring tiles. Automating this process in a universal way is very difficult, as the composition and number of tiles may vary from project to project.

To automate the editing of tile maps in a specific project, you need to write a _javascript_ module _tileMapProcessor_ and connect it to the editor by assigning it to the global variable _Tilemap.tileMapProcessor_.

```javascript
Tilemap.tileMapProcessor = {
  onTileEditCallback,
  imageToType,
  types,
  getCellType,
};
```

An example of a simple _tileMapProcessor_ is available in the [test project](https://github.com/Megabyteceer/thing-project-example/blob/master/src/utils/tilemap-processor.js). In this example, the _tileMapProcessor_ selects the correct floor tile, with or without a shadow, depending on whether the tile above is a wall casting a shadow.

_tileMapProcessor_ is an object that needs to be assigned to the static variable _Tilemap.tileMapProcessor_. This object must contain the following properties:

**types** - an array describing the types of tiles available in the project. For example, wall, floor, water, forest. This array is used for the dropdown list in the [tile map editor](editor.TileEditor).

---

**onTileEditCallback** - a function, the tile map handler. This function is called when the developer edits the tile map in the [tile editor](editor.TileEditor). The function receives a reference to the tile map, the coordinates of the tile that was clicked, and the type that needs to be assigned to this tile. Inside this function, you need to set the image ID (by calling the method [setTile](components.Tilemap#settile-x--number-y--number-tileimageid--number)) for the clicked tile of the tile map and all adjacent tiles whose appearance may be affected by the change in type of the clicked tile.

---

**imageToType** - a function that converts the image ID to a tile type. This function is used both in the [tile editor](editor.TileEditor) to determine the tile type and check the change in tile type when clicked, and during the game in the method [createTypedMap](components.Tilemap#createtypedmap).

> The [Tilemap](components.Tilemap) object does not store information about the type of tiles; the tile type is calculated by its image ID, therefore, the presence of the _imageToType_ method is necessary in Thing-Editor projects using tile maps.

[<- Previous page](development/development/VSCode.settings.md)
[Next page ->](development/Game.md)

## Related topics:

[tile map editor](editor.TileEditor)

[Tilemap component](components.Tilemap)

```

```
