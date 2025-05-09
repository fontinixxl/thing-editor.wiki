# Properties window

By default, the Properties window is located in the upper left corner of the editor window, next to the scene tree, and appears as shown in Fig. 1.

![Scene tree window](img/properties.jpg)

Fig. 1

The _properties editor_ displays the properties of the currently selected object in the scene. The properties editor allows you to configure scene objects by changing their properties at the discretion of the game developer.

All properties in the editor are grouped. Each group can be collapsed or expanded by clicking on the group header.

Clicking on a property name while holding the _Ctrl_ key copies the field name to the clipboard.

Thing-Editor supports selecting multiple objects simultaneously. In this case, the properties editor displays the property values of only the first selected object. Editing a property when multiple objects are selected assigns the newly entered value to all selected objects, except for [numeric properties](editor.Properties#number), which can be edited relative to the original value contained in each of the selected objects.

Each editable property has its type, which determines how the user interface elements for editing that particular property will look. Each type of editable field has its features.

<a id="fields-types" class="anchor" href="#fields-types" aria-hidden="true"></a>
Types of Editable Fields

---

##### String

_Text field_

![Text property editor field](img/field-text.jpg)

A standard single-line text field intended for editing the text properties of an object. An example of a field of this type is the [name](components.Container#name) field, which is the first in the list of properties.

In fields of this type, navigation through the text string is supported using keyboard arrows and the mouse, as well as copying and pasting from the clipboard using system hotkeys or right-clicking the mouse.

---

##### Number

_Numeric field_

![Numeric property editor field](img/field-number.jpg)

A numeric field intended for editing the numeric properties of an object. An example of a field of this type is the [x](components.Container#x) field, which is the second in the list of properties.

Fields of this type have buttons to increase ▲ and decrease ▼ the value. The increment and decrement step depends on the specific field. Some fields have an integer step, while others have a fractional step. If you drag one of these arrows up or down with the mouse, the field value will scroll quickly. Holding the Ctrl key while dragging the mouse increases the rate of change tenfold. In addition to the arrows in the field itself, the value can be changed by pressing the _Up Arrow_ and _Down Arrow_ keys on the keyboard, and holding the Ctrl key also increases the step change by ten times.

Manipulations with arrows and dragging, while more than one object is selected in the scene, increase and decrease the property values of each selected object independently. If the numeric field value is edited by entering a number from the keyboard, the same entered value will be assigned to all selected objects.

> When dragging the value with arrows in the numeric property editor, the mouse cursor is captured, making it invisible. If the focus switches to another window at this moment, such as the debugger window, the cursor may remain invisible forever. To return the cursor to the screen, press the Esc key.

Numeric fields support the input of mathematical expressions.

---

##### Boolean

_Switch_

![Boolean property editor field](img/field-bool.jpg)

Fields of this type are intended for editing _Boolean_ properties of objects. This field is a standard checkbox, clicking on which toggles the field value to the enabled state and back. (_true_ and _false_ respectively). An example of a field of this type is the [visible](components.Container#visible) field.

---

##### 'rect'

_Rectangular area_

![Rectangular area property editor field](img/field-rect.jpg)

Fields of this type are a group of numeric fields editing **x**, **y**, **w** _(width)_, **h** _(height)_, of a rectangular area attached as a property to a scene object. The behavior and order of working with each of the numeric fields in this group match the behavior of the [Numeric property editor field](editor.Properties#number). In some cases, a disable checkbox is available at the top of the group, allowing you to disable the rectangular area (assign the property an empty value _null_) or enable it. An example of a field of this type is the [rect](Fields-Overview#rect) field of the [Scissor](components.Scissors) object.

When an object with fields of this type is selected, an auxiliary visualization of the rectangular area is displayed on the game screen for convenience.

---

##### 'color'

_Color_

![Color property editor field](img/field-color.jpg)

Fields of this type are a color selection button. Pressing it opens the system color selection dialog. An example of a field of this type is the [backgroundColor](components.Scene#backgroundcolor) field of the root scene object ([Scene](components.Scene)).

---

##### 'btn'

_Button_

![Button property editor field](img/field-btn.jpg)

A field of this type is a button that, when pressed, performs a quick operation with the selected scene object or opens an additional window. An example of such a button is the [timeline](components.MovieClip#timeline) field of the [MovieClip](components.MovieClip) object, which opens the [Timeline](editor.Timeline) window.

---

##### 'select'

_Dropdown list_

![Dropdown list property editor field](img/field-select.jpg)

A field of this type is a button that opens a dropdown list of allowable values:

![Expanded dropdown list property editor field](img/field-select-open.jpg)

The number of values displayed in the list is limited to twenty. If the value you need is not in the list, use the search field at the top of the list.

In most cases, the top position of the list is empty and serves to clear the value. Sometimes this field has a name (none, empty, - - -), and sometimes it contains no text but is still selectable. The appearance of the empty field depends on the specific editable property.

An example of a "dropdown list" field is the [image](components.Sprite#image) field of the [Sprite](components.Sprite) object.

---

##### 'splitter'

_Splitter_

![Splitter property editor field](img/field-splitter.jpg)

A field of this type is a group header that combines several fields. Clicking on such a header collapses or expands the group. This field is for convenience and does not account for the value of any field.

---

##### 'call'

_Callback Editor_

![Callback property editor field](img/field-call.jpg)

A field of this type has a text value and stores the path to a _javascript_ function that will be called when a certain event occurs in the component.

The field has an ellipsis button '...', which opens the "path editor" window:

![Path editor"](img/path-editor.jpg)

This window displays a list of available functions and objects that may contain functions. The path editor works similarly to a disk folder navigation window, with the starting "folder" being the [game](Game) object, whose functions and properties are described in the [game module description](Game). Navigating through the folders, we need to select a "file" - the function that should be called when an event occurs in the component.

The top item in the list, in the form of an arrow '↰', is a button to return to the previous level (return to the "parent folder" of the current path).

The window has a "Search" field for quickly finding the desired value in the list. The search is performed only at the current level and does not find functions nested in objects ("subfolders").

The window header displays the current path. Below the header is a green "apply" button ✔. Pressing this button closes the editor window and assigns the current selected path to the property. Clicking outside the dialog closes the dialog and cancels the editing.

If the selected function requires specifying parameters, either an additional dialog may be displayed to select an allowable parameter, or a parameter separator symbol **`** will be added to the end of the path, after which you can manually enter the parameter value in the text field. If more than one parameter is specified, they should be separated by commas. Parameters consisting of numbers, minus signs, and dots are converted to _Number_ when the function is called. For Boolean values, it is better to specify 1 and 0 or 1 and an empty value, as entering 'false' will pass this parameter as a text string and will be considered true.

When the scene is running, fields of the described type have a "breakpoint" button with a red square icon "■". Clicking this button activates a breakpoint that will trigger when this event is called on this object. _javascript_ execution will be paused before parsing the path, allowing step-by-step tracking of the function selection path and its call through the _javascript_ step debugger. Such breakpoints are only active within the current scene run.

---

##### 'data-path'

_Data-path Editor_

A field of this type has a text value and stores the path to a _javascript_ variable, the value of which will be used in the component as a data source.

The field has an ellipsis button '...', which opens the "path editor" window, described in detail above, in the [Callback Editor](editor.Properties#call) field. These two fields have similar functionality, with the difference that the _Callback Editor_ specifies the path to a function - a callback, and the _Data-path Editor_ to an object or variable.

If the path specified in the _Data-path Editor_ points to a function, the component will use the value returned when this function is called. In this case, parameters can be passed to such a function, specified at the end of the path after the **`** sign. The parameter syntax matches the parameter syntax of the [Callback Editor](editor.Properties#call).

---

##### 'ref'

_Reference_

![Reference property editor field](img/field-ref.jpg)

A field of this type is non-editable. It serves to display the field value and to automatically clear this field when the object is reused (see [Pooling screen objects](Custom-Components#pool).

During the game, fields of this type can have values of different types, but mostly they are references to screen objects. Clicking on the value of such a field selects the object to which this field refers, or the field value is displayed as a text message if the value is not a screen object.

An example of a "Reference" field is the **\_container** field of the [Spawner](components.Spawner) object. While the path to the container is specified in the editable [container](components.Spawner#container) field, the reference to the container itself is cached at game startup in the reference field **\_container** for quick access to it when spawning objects.

<a id="change-type" class="anchor" href="#change-type" aria-hidden="true"></a>
Assigning a Type to the Selected Object

---

At the very top of the properties editor, the type of the currently selected component is indicated, next to which is the type change button '...'. Pressing this button opens a list of all available types, and scene types will be displayed for the scene.
When changing the type of an object, the values of fields present in the old type but absent in the newly selected type will be lost, and fields absent in the original type but present in the newly selected type will take default values. The new type will be assigned to all selected objects in the scene. The type change can be undone by pressing (Ctrl + Z), like any operation performed with the scene.

[<- Previous page](editor.SceneTree.md)
[Next page ->](editor.Classes.md)

## Related topics:

[Adding your own editable fields](Fields-Overview)

[Game editor interface](editor.Overview)

```

```
