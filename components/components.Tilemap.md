# [components](Components-Overview) : ![Component Icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/tileGrid.png) Tilemap

Inherits from [Container](components.Container), and includes all its properties.

**Tilemap** - a component for editing and efficiently rendering tile maps.

## Editable properties:

#### image

Type: [String](Fields-Overview#String)

The name of the image to be used as the texture for the tile map. In the properties editor, this field appears as a [dropdown list](editor.Properties#select) containing all images from the `img` folder. In code, this property takes a string value, which is the path to the image file starting from the project's '/img/' folder.

The specified texture will be divided into tiles, starting from the top-left corner, in horizontal rows. The width of each tile is determined by the sum of the fields [tileW](#tileW) + [wField](#wField). The height is the sum of [tileH](#tileH) + [hField](#hField). Each tile is assigned an image code, starting from zero.

---

#### tilemap

This field stores data about each tile's image. In JavaScript, accessing this field is meaningless, as information about tiles is requested and set through the corresponding methods described below. In the properties editor, the field is a button that opens the [Tile Map Editor](editor.TileEditor) with a hotkey (Ctrl + L).

---

#### rows

Type: [Number](Fields-Overview#Number)

The height of the map in tiles.

---

#### columns

Type: [Number](Fields-Overview#Number)

The width of the map in tiles.

---

#### tileW

Type: [Number](Fields-Overview#Number)

The width of a tile in pixels.

---

#### tileH

Type: [Number](Fields-Overview#Number)

The height of a tile in pixels.

---

#### wField

Type: [Number](Fields-Overview#Number)

The width of the tile overlap field in pixels along the _x_ axis.

To avoid the "grid" effect caused by texture filtering, _Tilemap_ provides for one tile to overlap another. Increasing the value of this field will increase the width of the overlap. At the same time, the area of each tile on the original texture will increase (fields will be added to the left and right). Overlapping allows the use of tiles with uneven edges, which can be used for the effect of transitioning between different tiles.

---

#### hField

Type: [Number](Fields-Overview#Number)

The height of the tile overlap field in pixels along the _y_ axis.

To avoid the "grid" effect caused by texture filtering, _Tilemap_ provides for one tile to overlap another. Increasing the value of this field will increase the height of the overlap. At the same time, the area of each tile on the original texture will increase (fields will be added to the top and bottom). Overlapping allows the use of tiles with uneven edges, which can be used for the effect of transitioning between different tiles.

---

## Methods:

##### getTile (x : Number, y : Number)

**Return type:** Number

Returns the image code of the tile at the specified coordinates. -1 means an empty tile.

---

##### setTile (x : Number, y : Number, tileImageId : Number)

Sets the image code for the tile at the specified coordinates. -1 will clear the specified tile.

---

##### clear ()

Clears all tiles on the map. Each tile will be assigned an image code of -1;

---

#### createTypedMap()

**Return type:** Array\<Number\>

Returns an array containing information about the type of each tile. The tile type is derived from the image code. The formula for converting the image code to the tile type is set by the developer through the definition of the global object [Tilemap.tileMapProcessor](tileMapProcessor).

[<- Previous page](components.ProgressBar.md)
[Next page ->](components.FlyText.md)

## Related topics:

[tile map editor](editor.TileEditor)

[Tilemap.tileMapProcessor](tileMapProcessor)

[Components](Components-Overview)

[Editable fields](Fields-Overview)

```

```
