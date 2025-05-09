# Description of Editable Properties

Each component in Thing-Editor has its own list of editable fields displayed in the [Properties](editor.Properties) window.

![Properties Editor](img/properties.jpg))

To make a component's property visible in the [properties editor](editor.Properties), you need to add a description (metadata) of this property to the component. The simplest property description can be found in the ['Bunny'](https://github.com/Megabyteceer/thing-project-example/blob/master/src/game-objects/bunny.js) component at the very bottom.

```javascript
/// #if EDITOR
__EDITOR_editableProps(Bunny, [
  //list of editable properties
  {
    name: "gravity",
    type: Number,
    default: 1,
    step: 0.01,
  },
]);
/// #endif
```

This block describes a single editable property **gravity**, which has a numerical value (type Number).

Since the need for a description of an editable field exists only at the game development stage in the editor, and there is no point in storing this description in the resulting game build, the description is wrapped in [conditional compilation tags](Custom-Components#tags) **/// #if EDITOR**, **/// #endif**. _Javascript_ code enclosed in such tags will be cut out during the game build. If you forget to add these tags, the game will not work in the final build with the error _Uncaught ReferenceError: \_\_EDITOR_editableProps is not defined is undefined._, because the function _\_\_EDITOR_editableProps_ exists only in the editor.

Depending on the type of editable field, the field description may have additional parameters described in the list of types. For example min, max, step,

The best example of describing editable fields is the source code of [built-in components of Thing-Editor](/Megabyteceer/thing-engine/tree/master/js/components). If you see an editable property in the editor whose behavior you want to replicate in your component, look at the description of this field in the source code.

The description of editable fields is an array of objects, each of which describes one editable field and may contain the following properties (attributes):

#### name : String

_(Mandatory attribute of the editable field description.)_
The name by which the value of the editable field will be assigned and read from the scene object.
<a id="fields-naming" class="anchor" href="#fields-naming" aria-hidden="true"></a>
If the field name starts with two underscores "**", such a field is considered an editor helper field. The value of this field is saved in scene files during development but is cut out of the final game build. An example of such a field is the [**lockSelection](components.Container#\_\_lockselection) field of the [Container](components.Container) component, which disables the ability to select an object by clicking on the scene. Since object selection is an editor function that is absent in the final game, this field is cut out of the final build.

If the field name starts with three underscores "**_", such a field is considered a temporary field. It is not saved in scene files and does not appear in the final game build. The value of this field is lost each time the game is launched. An example of such a field is the [_**id](components.Container#\_\_\_id) field of the [Container](components.Container) component. This field stores a temporary unique identifier of the scene object displayed in the scene tree. The identifier helps the developer match objects in the editor tree with objects displayed by the browser's _javascript_ debugger. Another way to disable saving a field to a file is to set [notSerializable](#notserializable--boolean) to _true_.

> <a id="planar-fields" class="anchor" href="#planar-fields" aria-hidden="true"></a>The properties editor does not support field nesting when saving/loading scenes. Some properties of PIXI.js objects, such as [scale.x](components.Container#scalex) or [style.fontSize](components.Text#stylefontsize), are fields nested in an intermediate object. Such components are given proxy properties - _'scale.x'_, _'style.fontSize'_, whose getter and setter pass the value along the required path. These proxy properties are used when saving/loading (serializing/deserializing) scenes from files and when editing the field in the properties editor window. In _javascript_ code, you should refer to such fields as usual, _container.scale.x_, _text.style.fontSize_, ignoring the alias getter and setter _(~~container['scale.x'];~~_.

---

#### type : String | TypeConstrictor

_(Mandatory attribute of the editable field description.)_
The type of the editable field.
Allowed values:
[Number](Fields-Overview#Number),
[String](Fields-Overview#String),
[Boolean](Fields-Overview#Boolean),
['rect'](Fields-Overview#rect),
['color'](Fields-Overview#color),
['btn'](Fields-Overview#btn),
['splitter'](Fields-Overview#splitter),
['ref'](Fields-Overview#ref),
['call'](Fields-Overview#call),
['data-path'](Fields-Overview#data-path)

These types are described in detail in the section [Types of Editable Fields](Fields-Overview#fields-types)
Also, each of the types has its own user interface description in the [Properties Editor](editor.Properties#fields-types)

---

#### default : any

The default value of the field. This value will be assigned to the fields of a newly added object on the scene. If the field value of an object on the scene equals the default value, such a value is not saved to the file when saving the scene, as fields without values are filled with default values when loading the scene.

---

#### visible : Function\<DisplayObject\> : Boolean

Hides the editable field in the properties editor under certain conditions.
The value of this attribute is a function that takes the scene object as an argument, and its return value determines whether the described editable field will be hidden or not. The value _true_ makes the field visible.

For example, the property [shapeLineColor](components.Shape#shapelinecolor) (line color) of the [Shape](#shape) component is hidden if the line thickness 'shapeLineWidth' is zero:

```javascript
{
	name: 'shapeLineColor',
	basis: 16,
	type: Number,
	default: 0xFFFFFF,
	min:0,
	max:0xFFFFFF,
	visible:(o) => { // hide line color when line is zero sized
		return o.shapeLineWidth > 0;
	}
},
```

_Javascript_ code above is taken from the [source code of the Shape component](https://github.com/Megabyteceer/thing-editor/blob/master/js/engine/components/shape.js).

---

#### disabled : Function\<DisplayObject\> : Boolean

Disables editing of the field under certain conditions.
The value of this attribute is a function that takes the scene object as an argument, and its return value determines whether the described editable field will be blocked for editing by the game developer or not. The value _true_ blocks editing.

For example, the property [name](components.Container#name) of the [Container](components.Container) component is blocked for editing for root scene objects:

```javascript
{
	name: 'name',
	type: String,
	disabled:(node) => {
		return node.parent === game.stage;
	}
}
```

_Javascript_ code above is taken from the [source code of the DisplayObject component](/Megabyteceer/thing-engine/blob/master/js/components/display-object.js).

---

#### notSerializable : Boolean

The value _true_ disables saving the value of the described field to a file when saving the scene.

---

#### notAnimate : Boolean

The value _true_ disables creating an animation for this field when editing it in [MovieClip](components.MovieClip).

---

#### important : Boolean

Highlights important fields in the properties editor for convenience.

---

#### override : Boolean

Flag for overriding the description of the editable field of the parent class.
Thing-Editor checks the names of described editable fields for uniqueness to identify development errors early. In cases where a child class must override properties already described in the base class, such an override must have this _override_ flag, disabling the uniqueness check for this specific field description.

For example, the [Text](components.Text) component hides the inherited **image** field:

```javascript
{
	name: 'image',
	type: String,
	override: true,
	visible:() => {}
},
```

_Javascript_ code above is taken from the [source code of the Text component](https://github.com/Megabyteceer/thing-editor/blob/master/js/engine/components/text.js).

---

#### validate : Function\<any\> : String | null

Allows adding a value check for the editable field and displaying a warning if the value is incorrect.

---

#### parser : Function\<any\> : any

Allows modifying/correcting the value entered in the properties editor for this field.

For example, the property [name](components.Container#name) should not contain certain reserved characters. The **parser** function replaces such characters with underscores when entering them in the properties editor:

```javascript
{
	name: 'name',
	type: String,
	parser:(name) => {
		return name && name.replace('.', '_').replace('#', '_').replace('`', '_').replace(',', '_');
	}...
}
```

_Javascript_ code above is taken from the [source code of the DisplayObject component](/Megabyteceer/thing-engine/blob/master/js/components/display-object.js).

---

#### select : Array

Adding this attribute transforms the editable field into a dropdown list. More about [working with dropdown lists](editor.Properties#select).
The attribute value should be an _Array_ containing a list of objects like:

```javascript
{
 name: 'Readable name to be displayed in the list',
 value: 1 //value to be assigned to the object when this item is selected in the list.
          //the value can be of any type allowed for the described editable field.
}
```

A simple example of using a dropdown list is the field [style.fontWeight](components.Text#stylefontweight) of the [Text](components.Text) component:

```javascript
	{
		name: 'style.fontWeight',
		type: String,
		select: [
			{name: 'normal', value: 'normal'},
			{name: 'bold', value: 'bold'},
			{name: 'bolder', value: 'bolder'},
			{name: 'lighter', value: 'lighter'}
		],
		default: 'normal'
	},
```

_Javascript_ code above is taken from the [source code of the Text component](https://github.com/Megabyteceer/thing-editor/blob/master/js/engine/components/text.js).
In this example, the displayed names match the values assigned to the field when selected.

The list of selectable values can be dynamic. For this, the _select_ attribute should be a function returning an array with list elements in the same format as described above.

In Thing-Editor, there are several factory functions that generate descriptions of editable fields with frequently used dropdown lists, such as lists of images, sounds, and other project resources. These functions are described in the list [Factory Functions for Dropdown Lists](#selection-fabrics).

---

#### filterName : String

An optional field used in conjunction with the [select](#select--array) attribute.
The dropdown list has an input field for searching/filtering values. Each time the list is opened, the previously entered search text is saved. To allow different fields to save a common search text, the field description can have a **filterName** attribute. This name is used as a key for saving the search text and can overlap between different fields.

---

#### tip : String

A textual attribute that adds a tooltip for the editable field in the form of a button with a question mark. It can contain formatting with HTML tags.

---

#### beforeEdited : Function

A function called before each editing of the field value.
It can be used for checks or manipulations with currently selected objects, the list of which is available through the global variable _editor.selection_.

---

#### afterEdited : Function

A function called after each editing of the field value.
It can be used for checks or manipulations with currently selected objects, the list of which is available through the global variable _editor.selection_.

---

The description of an editable field may have additional attributes depending on the field type. These attributes are described in the field type descriptions below.

<a id="fields-types" class="anchor" href="#fields-types" aria-hidden="true"></a>
Types of Editable Fields

---

### Number

A numerical property. More: [Numerical Editable Property](editor.Properties#number)
Additional attributes:

##### min : Number

The minimum value of the editable field.

##### max : Number

The maximum value of the editable field.

##### step : Number

The step of changing the value of the editable field. By default, it is 1.

##### basis : Number

Determines the numeral system in which the numerical value of the field will be displayed in the properties editor. By default, it is 10.

##### noNullCheck : Boolean

Disables NaN checking for the described editable property. More: [Automatic NaN Checking](Error-Messages#nan-checking)

---

### String

A textual property. More: [String Editable Property](editor.Properties#string)
Does not have additional attributes.

---

### Boolean

A boolean property. More: [Boolean Editable Property](editor.Properties#boolean)
Does not have additional attributes.

---

### 'rect'

A property of this type is a simple object with properties {x, y, w, h}. It is used to define a rectangular area. For convenience, this property is displayed as a rectangle in the Viewport when selecting the object to which this property belongs.
Additional attributes:

##### nullable : Boolean

Enables the ability to assign a null value to the property.

##### minX, maxX, minY, maxY, minW, maxW, minH, maxH : Number

Set the minimum and maximum for _x_, _y_, _w_, _h_ parameters of the rectangular area.

##### rotable : Boolean

Enables/disables rotation of the rectangular area displayed on the screen when the object itself is rotated.

##### notScalable : Boolean

Enables/disables scaling of the rectangular area displayed on the screen when the object itself is scaled.

---

### 'color'

A property of this type has a numerical value, but in the properties editor, it is displayed as a color picker element. The value represents a number with encoded 3-byte RGB color information.

---

### 'btn'

An editable property of this type does not assign values to the object and is represented as a button located in the properties editor.
Additional attributes:

##### title : String

A tooltip displayed when hovering over the button.

##### hotkey : Number

The code of the hotkey for this button. If the hotkey requires holding Ctrl, add 1000 to this code.

##### onClick : Function<DisplayObject>

A function called when the button is clicked. The function will be called for each currently selected scene object, with the selected object passed to it as an argument.

---

### 'splitter'

A separator of a group of editable fields.
It is customary for each component to start the description of editable fields with a separator. However, there can be more separators, or it may be absent altogether, at the developer's discretion.
Additional attributes:

##### title : String

The title that will be displayed in the group header.

---

### 'ref'

A non-editable field - a reference to an object. Fields of this type are introduced to automatically clean up references when reusing objects. More: [Object Pooling](Custom-Components#pool).
When an object is deleted, Thing-Editor checks the object for references to other scene objects. All references must be cleared in the [onRemove](Custom-Components#onremove) method, or a 'ref' field must be described for the reference for automatic cleanup. This helps avoid errors during development.

##### onClick : Function<refFieldValue>

A function called when clicking on this field in the properties editor.

---

### 'call'

Editable fields of this type have a string value representing a text path to a function or method to call them when a certain event occurs. More: [Callback Editor](editor.Properties#call).
Methods and functions whose names start with an underscore are considered private and are invisible to the visual path editor, but such names can be manually entered into the field if necessary.
Functions and methods whose names start with a capital letter are considered constructors and are not available for use as targets in the path editor, but such names can also be manually entered into the field if necessary.
When creating custom components, the developer can manage the visibility of methods and objects in the path editor using [visibility and priority markers in the path editor](#markers).

---

### 'data-path'

Editable fields of this type have a string value representing a text path to a _javascript_ variable for reading or writing the value of the specified variable from the component. More: [Data-Path Editor](editor.Properties#data-path)
Additional attributes:

##### isValueValid : Function<any> : Boolean

This attribute allows checking the value located at the specified path for validity. Most often, this check is applied when the component needs to specify a path to an object of a certain type.
An example of using such a check can be the description of the [container](components.Container) field of the [Spawner](components.Spawner) component:

```javascript
{
	name:'container',
	type: 'data-path',
	isValueValid: (o) => {
		return (o instanceof Container);
	}
},
```

_Javascript_ code above is taken from the [source code of the Spawner component](https://github.com/Megabyteceer/thing-editor/blob/master/js/engine/components/spawner.js).
This field should point to an object of type Container, otherwise, the value will not be accepted as a target in the path editor.

When creating custom components, the developer can manage the visibility of methods and objects in the path editor using [visibility and priority markers in the path editor](#markers).

<a id="selection-fabrics" class="anchor" href="#selection-fabrics" aria-hidden="true"></a>
Factory Functions for Generating Descriptors of Editable Fields

---

#### window.makeSoundSelector(startsWith : String = null, canBeEmpty : Boolean = true)

Generates a list of values for a dropdown list containing all sounds available in the project.

**startsWith** - allows filtering list items by specifying the starting part of the sound names (subfolder) that will be available in the list.
**canBeEmpty** - makes it possible to clear the value of the editable field (adds an empty item to the beginning of the list).

As an example, this function is used for describing the editable field [sndClick](components.Button#sndclick) in the [Button](components.Button) component:

```javascript
{
	type: String,
	select:window.makeSoundSelector(),
	name: 'sndClick'
},
```

_Javascript_ code above is taken from the [source code of the Button component](https://github.com/Megabyteceer/thing-editor/blob/master/js/engine/components/button.js).

---

#### window.makePrefabSelector ( startsWith : String = null, canBeEmpty : Boolean = true, filter : Function<>:Boolean = null )

Generates a list of values for a dropdown list containing prefabs available in the project.

**startsWith** - allows filtering list items by specifying the starting part of the prefab names (subfolder) that will be available in the list.
**canBeEmpty** - makes it possible to clear the value of the editable field (adds an empty item to the beginning of the list).
**filter** - an additional, more flexible filter. A function that receives serialized prefab data. The returned boolean value determines whether the prefab will be available in the dropdown list.

As an example, this function is used for describing the editable field [prefabToSpawn](components.Spawner#prefabtospawn) in the [Spawner](components.Spawner) component:

```javascript
{
	name: 'prefabToSpawn',
	type: String,
	select:window.makePrefabSelector(undefined, false),
	important:true
},
```

_Javascript_ code above is taken from the [source code of the Spawner component](https://github.com/Megabyteceer/thing-editor/blob/master/js/engine/components/spawner.js).

---

#### window.makeImageSelectEditablePropertyDescriptor ( name : String, canBeEmpty : Boolean, important : Boolean, filterName : String )

Generates a full descriptor of an editable field, which ultimately appears as a dropdown list with all images available in the project.
**name** - the name of the editable field.
**canBeEmpty** - makes it possible to clear the value (adds an empty item to the beginning of the list).
**important** - the value assigned to the [important](Fields-Overview#important--boolean) attribute.
**filterName** - the value assigned to the [filterName](Fields-Overview#filtername--string) attribute.

As an example, this function is used for describing the editable field [image](components.Sprite#image) in the [Sprite](components.Sprite) component:

```javascript
	...
	window.makeImageSelectEditablePropertyDescriptor('image', false, true),
	...
```

_Javascript_ code above is taken from the [source code of the Sprite component](https://github.com/Megabyteceer/thing-editor/blob/master/js/engine/components/sprite.js).
The function call is inserted directly into the list of editable field descriptions, as the function generates a full descriptor of the editable field, not an array with a list of selectable items.

---

#### makePreviewModeButton ( title : String, helpUrl : String)

Generates a descriptor of a button for switching the component to preview mode. When this button is pressed in the properties editor, the component's [\_\_goToPreviewMode](Custom-Components#__gotopreviewmode) method will be called, and when pressed again or deselecting the component, the [\_\_exitPreviewMode](Custom-Components#__exitpreviewmode) method will be called.

**title** - the text that will be displayed on the button.
**helpUrl** - the link to the documentation page that will open when the F1 key is pressed.

As an example, this function is used in the [Trigger](components.Trigger) component for previewing the trigger in an inactive state:

```javascript
	...
	window.makePreviewModeButton('Preview switched', 'components.Trigger#preview-switched'),

	...
```

_Javascript_ code above is taken from the [source code of the Trigger component](https://github.com/Megabyteceer/thing-editor/blob/master/js/engine/components/trigger.js).
The function call is inserted directly into the list of editable field descriptions, as the function generates a full descriptor of the editable field (button).

<a id="markers" class="anchor" href="#markers" aria-hidden="true"></a>
Visibility and Priority Markers in the Path Editor

---

To hide or highlight an object in the [path editor](editor.Properties#call), you can assign a special property - a marker, with one of the reserved Thing-Editor names:

_\_\_\_EDITOR_isHiddenForChooser_ : Boolean
Hides the object from the selection list for both the [method path editor](editor.Properties#call) and the [data path editor](editor.Properties#data-path).

_\_\_\_EDITOR_isHiddenForCallbackChooser_ : Boolean
Hides the object from the selection list for the [method path editor](editor.Properties#call). In the [data path editor](editor.Properties#data-path), the object remains available.

_\_\_\_EDITOR_isHiddenForDataChooser_ : Boolean
Hides the object from the selection list for the [data path editor](editor.Properties#data-path). In the [method path editor](editor.Properties#call), the object remains available.

_\_\_\_EDITOR_isGoodForChooser_ : Boolean
Highlights the object in the list of both the [data path editor](editor.Properties#data-path) and the [method path editor](editor.Properties#call).

*\_\_\_EDITOR_isGoodForCallbackChooser*chooser : Boolean
Highlights the object only in the list of the [method path editor](editor.Properties#call).

\*\_\_\_EDITOR_ChooserOrder : Number
Changes the priority of the object in the selection list. The larger the number, the higher the object will be in the selection list. Scene objects have a default priority of 100000, editable fields of components - 10000, and objects marked with visibility markers - 100, all other objects and properties - 0. The return button from the list has a priority of 10000000.

[<- Previous Page](Custom-Components)
[Next Page ->](VSCode.settings)

## Related Topics:

[Properties Editor](Properties)

[Custom Component Development](Custom-Components)

[Components](Components-Overview)

```

```
