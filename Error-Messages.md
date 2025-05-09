# Error Messages and Warnings in Thing-Editor

Thing-Editor has many checks that help identify errors both in the game being developed and in the editor itself. If one of the checks fails, the editor will display a window with an error message containing an error code, or an error message or warning in the [status window](editor.Notifications).

Clicking on an error in the [status window](editor.Notifications) will automatically navigate to the scene object and the editable field where the problem was detected. When the problem is fixed, the error does not automatically disappear from the status window. Fixed errors must be closed manually.

The display of non-critical warnings can be disabled in the project setting [\_\_suspendWarnings](ProjectSettings#__suspendwarnings--arraynumber) in the settings file [thing-project.json](ProjectSettings).

Errors without their own error codes are internal errors of the game editor and indicate a mistake made by the Thing-Engine developers or that the developer is using undocumented methods when developing the game. You can report such errors in the [Issues](https://github.com/Megabyteceer/thing-editor/issues) section. Attach the full text of the error message and error information from the browser console, including the call stack, otherwise fixing the error will be difficult.

All errors output detailed information to the browser's DeveloperTools console (F12). Check the output console when encountering any unclear error.

Usually, when any of the errors occur, an exception is thrown directly at the location of the error. It is recommended to work in Thing-Editor with the debugger enabled and JavaScript exception breakpoints turned on when developing Custom components. Alternatively, run Thing-Editor from [VSCode](https://code.visualstudio.com) with JavaScript exception breakpoints enabled.

This section describes all the errors that can occur during game development and provides advice on how to fix them.

## Development Errors

###### 10001

#### invalid value for .... Valid number value expected

An attempt to assign a non-numeric value or _NaN_ to a numeric property of an object. The property name will be displayed in the error message.

---

###### 10002

#### Attempt to remove system node ...

An attempt to delete a Thing-Engine system container protected from deletion.
Perhaps too many _.parent_ nodes are specified in the [event handler path](editor.Properties#call).

---

###### 10003

#### Attempt to destroy system node ...

An attempt to call the PIXI _destroy_ method for a Thing-Engine system container protected from destruction.
Perhaps too many _.parent_ nodes are specified in the [event handler path](editor.Properties#call).
It should be noted that the 'destroy' method is not needed for any screen object created in Thing-Engine. Instead, use the [remove](components.Container#remove) method.

---

###### 10004

#### Attempt to detachFromParent system node ...

An attempt to detach a Thing-Engine system container protected from deletion from its parent.
Perhaps too many _.parent_ nodes are specified in the [event handler path](editor.Properties#call).

---

###### 10005

#### Empty name received

An empty name was specified when searching for child objects.

---

###### 10006

#### More than one element with name "..." exists

When searching for an object by name, more than one object with the given name was found. Most likely, two objects with the same name were accidentally created when editing the scene. Rename one of them.

---

###### 10007

#### Attempt to create Delay.delay() in editing mode

Calling the [Delay.delay](components.Delay#delaydelay-callback--function-delayframes--number-container--displayobject--gamecurrentcontainer) method while the game was not running. The _Delay.delay_ method can only be called from [game methods](Custom-Components#custom-component-methods) that run during game execution or from component event handlers.

---

###### 10008

#### Delay.delay(). Function expected as first parameter, but ... received.

When calling the [Delay.delay](components.Delay#delaydelay-callback--function-delayframes--number-container--displayobject--gamecurrentcontainer) method, a function was expected as the first argument, but a value of a different type was received.

---

###### 10009

#### Delay.delay(). Number expected as second parameter, but ... received.

When calling the [Delay.delay](components.Delay#delaydelay-callback--function-delayframes--number-container--displayobject--gamecurrentcontainer) method, a number was expected as the second parameter, but a value of a different type was received.

---

###### 10011

#### Attempt to call FlyText.flyText() in editing mode

Calling the [FlyText.flyText](components.FlyText#flytextflytext) method while the game was not running. The _Delay.delay_ method can only be called from [game methods](Custom-Components#custom-component-methods) that run during game execution.

---

###### 10010

#### FlyText.flyText() can be invoked only after first scene has been shown

The [Delay.delay](components.Delay#delaydelay-callback--function-delayframes--number-container--displayobject--gamecurrentcontainer) method was called before the first scene was displayed.

---

###### 10011

#### FlyText instance expected

A prefab was used to create a flying text, whose root object is not of the [FlyText](components.FlyText) type.

---

###### 10012

#### Numeric value expected, but got '...'

A [Label](components.Label) with the [isNumeric](components.Label#isnumeric) property enabled is bound to a non-numeric value, or a non-numeric value was passed to the [Label.formatMoney](components.Label#labelformatmoney-val--number-decimaldigitscount--number--0) method.

---

###### 10013

#### textView points to prefab which is not 'Text' and contains no 'Text'. Prefab name: ...

The [textView](components.NumberInput#textview) field of the [NumberInput](components.NumberInput) component points to a prefab that is not a [Text](components.Text) object and does not contain a [Text](components.Text) object necessary to display the numeric value on the screen.

Either the wrong prefab is specified in _textView_, or the _Text_ object was deleted or not added to the prefab.

---

###### 10017

#### Scene`s "all" object was not initialized yet. You can not use "all" before call super.init().

An attempt to access the "scene object map" [all](components.Scene#all) before it was initialized (filled with object references).
Initialization of [all](components.Scene#all) occurs in the scene's _init_ method, so accessing [all](components.Scene#all) from an overridden scene _init_ method is possible only after calling the base _super.init()_ method.

---

###### 10018

#### Attempt to access to scene object 'all.xxxxx' Reference is empty: ...

An attempt to access a scene object through the "scene object map" [all](components.Scene#all) while an object with that name is not registered. The name that was accessed will be indicated in the error message.

The creation of the [scene object map all](components.Scene#all) occurs during scene initialization; objects added to the scene later during the game do not appear in [all](components.Scene#all).

---

###### 10019

#### Attempt to access to object 'all.xxxxx'. But " + refsWithThanNameCount + " object with that name present on scene

An attempt to access a scene object through the "scene object map" [all](components.Scene#all) while more than one object with that name is registered. The name that was accessed will be indicated in the error message.

Most likely, two objects with the same name were created on the scene, one of which should be accessible by name globally. Find and rename one of the objects. You can use the [scene tree search](#search-in-tree) to find it.

---

###### 10020

#### Attempt to access to scene object 'all.xxxxx'. Reference to object is present, but this object was removed from scene already. Use 'all' path only for objects which never deleted from scene.

An attempt to access a scene object through the "scene object map" [all](components.Scene#all) that was removed from the scene. The name that was accessed will be indicated in the error message. Use the [all](components.Scene#all) path only for objects that are never deleted from the scene.

The creation of the [scene object map all](components.Scene#all) occurs during scene initialization; objects removed from the scene later during the game are not removed from [all](components.Scene#all).

---

###### 10021

#### Attempt to access to scene object 'all.xxxxx'. Reference to object is present, but this object was removed from scene already. Use 'all' path only for objects which never deleted from scene.

An attempt to access a scene object through the "scene object map" [all](components.Scene#all) that was removed from the scene. The name that was accessed will be indicated in the error message. Use the [all](components.Scene#all) path only for objects that are never deleted from the scene.

The creation of the [scene object map all](components.Scene#all) occurs during scene initialization; objects removed from the scene later during the game are not removed from [all](components.Scene#all).

---

###### 10022

#### texture's String ID expected

An attempt to assign an incorrect value to the [image](components.Sprite#image) property. [image](components.Sprite#image) accepts a string with the name of one of the images in the project.

---

###### 10023

#### Tilemap can not have children. For on map objects please create additional container.

An attempt to add a child object directly to the [Tilemap](components.Tilemap). It is prohibited to add child objects directly to the tilemap. Create a container next to the tilemap and add child objects to it.

---

###### 10024

#### applyInstantly() could not be called in editor mode.

Calling the [applyInstantly](components.Trigger#applyinstantly) method of the [Trigger](components.Trigger) object while the game was not running. The _applyInstantly()_ method can only be called from [game methods](Custom-Components#custom-component-methods) that run during game execution.

---

###### 10025

#### Can't find ... in callback ...

The path to the event handler function is incorrect (see [Callback editor](editor.Properties#call) for details).
Unlike the data path ([Data-Path editor](editor.Properties#data-path)), the path to the function must point to an existing value. The error message will indicate the property name where the function search was interrupted and the full path.

---

###### 10026

#### 'this' argument is not provided in to 'callByPath'.

The second parameter was not specified when calling the [callByPath](utils#callbypathpath--string-_this--object) method.
This parameter must be a screen object relative to which the function will be searched for and called.

---

###### 10027

#### Empty callByPath string

An empty path to the function was specified when calling the [callByPath](utils#callbypathpath--string-_this--object) method.

---

###### 10028

#### 'this' argument is not provided in to 'getValueByPath'

The second parameter was not specified when calling the [getValueByPath](utils#getvaluebypathpath--string-_this--object) method.
This parameter must be a screen object relative to which the variable will be searched for.

---

###### 10029

#### Empty data source path string

An empty path to the variable was specified when calling the [getValueByPath](utils#getvaluebypathpath--string-_this--object) method.

---

###### 10030

#### 'this' argument is not provided in to 'setValueByPath'

The third parameter was not specified when calling the [setValueByPath](utils#setvaluebypathpath--string-value--_this--object) method.
This parameter must be a screen object relative to which the variable to be set will be searched for.

---

###### 10031

#### Empty setValueByPath string

An empty path to the variable was specified when calling the [setValueByPath](utils#setvaluebypathpath--string-value--_this--object) method.

---

###### 10032

#### Can't find ... in setValueByPath ...

The path to the variable to be set is incorrect when calling the [setValueByPath](utils#setvaluebypathpath--string-value--_this--object) method.
Unlike the path to a readable variable ([Data-Path editor](editor.Properties#data-path)), the path to the variable to be set must point to an existing object whose property the variable is. The error message will indicate the property name where the variable search was interrupted and the full path.

---

###### 10033

#### game.faderShoot() called not by fader.

The [game.faderShoot](Game#fadershoot-) method must be called from the current active fader as a signal of the fader's readiness to change the scene.
This error occurs if _faderShoot_ is called not from the fader.

---

###### 10034

#### game.faderShoot() already called for this fader

Repeated call of [game.faderShoot](Game#fadershoot-) for this fader.

Most likely, the keyframe containing this method call was accidentally duplicated on the animation timeline present in the fader.

---

###### 10035

#### Can't close latest scene

The [game.closeCurrentScene](Game#closecurrentscene-fadertype--string--faderdefault) method was called while the player was in the root scene of the game. The root scene cannot be closed.

---

###### 10036

#### Attempt to show not DisplayObject as modal

An object that is not a screen object or the name of a [prefab](Development-Basics#prefab) was passed to the [game.showModal](Game#showmodal-displayobject--string--displayobject-callback--function) method.

---

###### 10037

#### Scene can not be used as modal

A scene was passed to the [game.showModal](Game#showmodal-displayobject--string--displayobject-callback--function) method. Scenes cannot be used as [modal objects](Development-Basics#modals).

---

###### 10038

#### Attempt to hide modal when modal list is empty

The [game.hideModal](Game#hidemodal-displayobject--displayobject--null) method was called when there were no [modal objects](Development-Basics#modals) on the game screen.

---

###### 10039

#### Attempt to hide modal object which is not in modal list

The [game.hideModal](Game#hidemodal-displayobject--displayobject--null) method was called with a specific object, but the passed object is not a modal object currently on the game screen.

---

###### 10041

#### Access to outdated reference "..." in class "..." detected. Please clear reference in onRemove method

An attempt to access a screen object whose reference was assigned in the object's "previous life" was detected. The property name where the outdated reference was stored and the class name will be indicated in the error message. Add clearing of such a property in the onRemove method:

```
export default class MyClass extends Container {

	init() {
		super.init();
		this.myObjectReference = game.all['some-object'];
	}

	onRemove() {
		this.myObjectReference = null; // clear reference here
		super.onRemove();
	}
}
```

More details: [Pooling screen objects](Custom-Components#pool).

> Perhaps the property pointing to the screen object was accessed after the [remove()](components.Container#remove) method was called.

---

###### 10042

#### Class ... overrides init method without super.init() called

The _init_ method is declared without calling the base _super.init()_ method. The class name in which the error was found will be shown in the error message.

The file in which the problem was found will be automatically opened for editing in the default editor configured for '.js' files.

---

###### 10043

#### No sound with id '...' found

The [Lib.preloadSound](Lib#libpreloadsoundsoundid--string) method was passed the id of a non-existent sound.

---

###### 10044

#### No prefab with name '...' registered in Lib

The [Lib.loadPrefab](Lib#libloadprefabprefabname--string) method was passed the name of a non-existent prefab. The passed name will be displayed in the error message.

The correct name of the prefab can be copied from the [prefab window](Development-Basics#prefab) by clicking on the name of the desired prefab while holding down the Ctrl key.

---

###### 10045

#### onRemove method without super.onRemove() detected in class '...'

The _onRemove_ method is declared without calling the base _super.onRemove()_ method. The class name in which the error was found will be shown in the error message.

The file in which the problem was found will be automatically opened for editing in the default editor configured for '.js' files.

---

###### 10046

#### No scene with name '...'

The [showScene](Game#showscene-scenename-string-fadertype--string--faderdefault) method was passed the name of a scene that does not exist in the project. The scene name will be shown in the error message.

---

###### 10047

#### Attempt to show modal in editor mode: ...

The [showModal](Game#showmodal-displayobject--string--displayobject-callback--function) method was called while the game was not running.

---

###### 10048

#### ... did not clean reference to display object in field "...". Please null this field in onRemove method, or add "ref" descriptor for this field (click to copy fix-js and open class source code.).

When deleting a Custom object, a reference to another screen object was found in one of its properties. The object type and the field name where the reference was found will be indicated in the message.
Add clearing of this field in the [onRemove](Custom-Components#onremove) method of this object, or add an editable field with the ['ref'](Fields-Overview#ref) type, which will clear the reference when the object is reused (see [Pooling screen objects](Custom-Components#pool)).

Clicking on this notification will open the source file of the Component for editing, and a descriptor of the editable field will be copied to the clipboard, which can be pasted into the component's editable fields block.

---

###### 10049

#### Property "..." was assigned to .. and not cleared. Please clear reference in onRemove method if you assigned it.

When deleting an object, a reference to another screen object was found in one of its properties. The object type and the field name where the reference was found will be indicated in the message.

This warning occurs when a reference to another object is assigned to one of the properties of a scene object, which is a built-in Thing-Engine component, in JavaScript code, and this reference is not cleared when the object is deleted.

Find where this reference is assigned in your JavaScript code and add its clearing in the onRemove method.

> It is recommended not to assign references to built-in components, as this complicates game debugging. The simplest solution may be to [create a Custom component](Custom-Components) inherited from the built-in component, in which the reference should be stored and cleared in the onRemove method of the created Custom component.

---

###### 10050

#### Class validation error. ... throws error if field ... assigned first

When loading custom components, Thing-Editor automatically performs several checks on the components for possible errors. This message indicates that an error occurs in the setter of one of the editable properties of the loaded component if a value is assigned to this property before the other properties. Add a check to the setter of such a property, as the order of assigning values to properties is not guaranteed.

---

###### 10051

#### Class validation error. ... throws error in constructor

When loading custom components, Thing-Editor automatically performs several checks on the components for possible errors. This message indicates that an exception occurs when trying to create an object in the constructor method.

---

###### 10052

#### getChildByName called, but more than one object with name '...' present in container ...

The [getChildByName](https://pixijs.download/dev/docs/PIXI.Container.html#getChildByName) method is designed to return one child object with the specified name. To prevent possible errors during game development, Thing-Editor checks for the existence of other objects with the same name in the container, which were most likely added by mistake.

---

###### 10053

#### DisplayObject inherited class expected

The [findChildrenByType](components.Container#findchildrenbytypec-displayobjectconstructor) method expects a class inherited from DisplayObject as an argument. This message indicates that the passed class does not meet this condition.

---

###### 10054

#### Name expected

An empty name was passed as an argument.

---

###### 10055

#### Label '...' not found

The [gotoLabel](components.MovieClip#gotolabel-labelname--string) method was passed a label name that is not present in this [MovieClip](components.MovieClip).

---

###### 10056

#### Two or more arguments expected for method gotoRandomLabel

The [gotoRandomLabel](components.MovieClip#gotorandomlabellabelname1--string-labelname2--string-) method requires at least two arguments - label names for a random transition. Calling the method with fewer labels does not make sense.

---

###### 10057

#### Attempt to create SceneLinkedPromise.promise() in editing mode

The [SceneLinkedPromise.promise](components.SceneLinkedPromise#scenelinkedpromisepromiseexecutor--function-owner--displayobject--gamecurrentcontainer) method was called while the game was not running.

---

###### 10058

#### SceneLinkedPromise is resolved already

When using [SceneLinkedPromise](components.SceneLinkedPromise), the _resolve_ or _reject_ method was called for a _SceneLinkedPromise_ that had already been resolved earlier.

---

###### 10059

#### SceneLinkedPromise is resolved already

When using [SceneLinkedPromise](components.SceneLinkedPromise), the _resolve_ or _reject_ method was called for a _SceneLinkedPromise_ that had already been rejected earlier.

---

###### 10060

#### SceneLinkedPromise expected

The [SceneLinkedPromise.all](components.SceneLinkedPromise#scenelinkedpromiseallarray--array) method was passed an array, one of the elements of which is not a _SceneLinkedPromise_.

---

###### 10061

#### SceneLinkedPromise was removed before its resolved or rejected

This warning indicates that a _SceneLinkedPromise_ was removed from the scene before it was resolved. The warning is informational.

---

###### 10062

#### Request's owner display object should be provided

The [SceneLinkedRequest.fetch] method was not passed the required **owner** parameter.

---

###### 10063

#### Request's URL should be provided

The [SceneLinkedRequest.fetch] method was not passed the required **url** parameter.

---

###### 10064

#### format expected to be one of: "json", "text", "blob", "arrayBuffer"

The [SceneLinkedRequest.fetch] method was passed an **resultFormat** parameter with an invalid value. Specify one of the text values: "json", "text", "blob", or "arrayBuffer".

---

###### 10065

#### width property was assigned but not cleared to zero on object disposing

Scene objects in Thing-Editor do not have an editable **width** field, but assigning it a non-zero value from JavaScript code can lead to artifacts and unpredictable behavior due to [object pooling](Custom-Components#pool). Assign a zero value to the **width** field in the [onRemove](Custom-Components#onremove) method if your component assigns it values during its lifetime.

---

###### 10066

#### width property was assigned but not cleared to zero on object disposing

Scene objects in Thing-Editor do not have an editable **height** field, but assigning it a non-zero value from JavaScript code can lead to artifacts and unpredictable behavior due to [object pooling](Custom-Components#pool). Assign a zero value to the **height** field in the [onRemove](Custom-Components#onremove) method if your component assigns it values during its lifetime.

---

###### 10067

#### dynamicPrefabName "..." refers to empty value

The [dynamicPrefabName](components.PrefabReference#dynamicprefabname) field points to an empty value. The value should return the name of the prefab.

---

###### 10068

#### Error during scene "..." loading

An error occurred in the scene code or in the code of one of its child objects while loading the scene.

---

###### 10069

#### Attempt to override function in setValueByPath

The [setValueByPath](utils#setvaluebypathpath--string-value--_this--object) method was passed a path pointing to a function, which is most likely an error. Thing-Editor does not allow overwriting functions.

---

###### 10070

#### Wrong "additionalContainers" entry: '...'

The [additionalContainers](components.ClickOutsideTrigger#additionalcontainers) property of the [ClickOutsideTrigger](components.ClickOutsideTrigger) object contains a path pointing to a value that is not a screen object. Correct or delete the incorrect path. The value may contain an extra comma.

---

###### 10071

#### OrientationTrigger`s "handlerName" handler has value "this.update", but only "this.parent.update" is possible, and if OrientationTrigger is last children only.

Sometimes, when recalculating the position of an element when changing the size of the game screen, it is necessary to immediately call the [update](Custom-Components#update) method, for example, to apply the values of [Label](components.Label) labels without a possible visible delay of one frame. It is convenient to implement such behavior by adding an empty [OrientationTrigger](components.OrientationTrigger) that calls the [update](Custom-Components#update) method in its [onPortrait](components.OrientationTrigger#onportrait) and [onLandscape](components.OrientationTrigger#onlandscape) event handlers. However, calling [update](Custom-Components#update) can have unpredictable results if the [\_onRenderResize](Custom-Components#_onrenderresize) method has not yet been executed for all child objects of the container. To avoid possible problems, Thing-Editor has a rule that _update_ can only be called from [OrientationTrigger](components.OrientationTrigger) for the parent, and only if [OrientationTrigger](components.OrientationTrigger) is the last child object in the list. This rule does not limit the use of the trigger in any way and only saves the developer from unexpected object behavior.

---

###### 10072

#### OrientationTrigger`s "' + handlerName + '" handler has value "this.parent.update", but it is not last children of parent. Please move this OrientationTrigger to the end of the list.

The reasons for this error are described in detail in the related error [10071](#10071). In this case, move the [OrientationTrigger](components.OrientationTrigger) object to the end of the list of child objects. Use the [Bring selected down](editor.SceneTree#---bring-selected-down) button in the [scene tree window](editor.SceneTree) to do this.

---

###### 10073

#### Promise is already finished.

This error indicates an attempt to call the _then_, _catch_, or _finally_ method for an already completed [SceneLinkedPromise](components.SceneLinkedPromise) object. To avoid such errors, add handlers at the moment of creating the [SceneLinkedPromise](components.SceneLinkedPromise).

---

###### 10074

#### Scenes remove() method should not be called. Use game.closeCurrentScene() method instead.

_Thing-Editor_ has a special [scene transition management mechanism](Development-Basics#scenes-stack); direct addition and removal of scenes as regular screen objects is not required. Use the [game.closeCurrentScene](Game#closecurrentscene-fadertype--string--faderdefault), [game.closeAllScenes](Game#closeallscenes-fadertype--string--faderdefault), [game.replaceScene](Game#replacescene-scenename-string-fadertype--string--faderdefault) methods to exit the current scene instead of calling the _scene.remove()_ method.

---

###### 10075

#### textTransform is set for label which shows numeric value. Please set it to "none" to avoid senseless processing.

Numbers do not have uppercase and lowercase forms, so for labels displaying pure numeric values, using the [textTransform](components.Text#texttransform) property, which works with text case, is pointless. Set this property's value to _none_. Clicking on the error will focus the input on the required field.

## Critical Errors

> Errors that occur during game execution that can disrupt the editor's operation and damage the data of the currently edited scene require a page reload. After reloading the scene, the developer will be prompted to restore the scene from a backup created before the last scene execution or delete this backup and load the last saved version of the scene.

###### 20001

#### Exception on game stopping

Stopping the game in the editor ended with an error.
This could be an exception in the _onRemove_ method of one of your Custom components that were on the screen, or an error in the game editor code. Check the browser console for details.

---

###### 20002

#### Exception on game starting

Starting the game in the editor ended with an error.
This could be an exception in the _init_ method of one of your Custom components that were on the screen, or an error in the game editor code. Check the browser console for details.

---

###### 20003

#### Exception on frame update

Updating the game logic ended with an error.
This could be an exception in the _update_ method of one of your Custom components that were on the screen, or an error in the game editor code. Check the browser console for details.

---

###### 20004

#### Thing-editor already launched

Another window with Thing-Editor is already running. This tab can be closed.

---

###### 20005

#### Page can be closed now

The server part of the editor is closed or stopped with an error. Check the output in the Thing-Editor server console if you did not stop it.
The Thing-Editor tab can be closed.

## Editor Errors

###### 30001

#### Wrong component name provided

An incorrect name was entered for the component being created. Most likely, the folder separator '/' was specified at the end of the name.

---

###### 30002

#### Class name can not start with digit or "\_"

A name was entered for the component being created that starts with a digit or underscore.

---

###### 30003

#### Component with name '...' already exists

A component with the specified name already exists. The component name must be unique, regardless of the subfolder in which it is created.

---

###### 30004

#### soundFormats has unsupported format entry: ...

An unsupported file type was found in the project setting [soundFormats](ProjectSettings#soundformats--arraystring). Supported formats: 'webm', 'ogg', 'mp3', 'weba', 'aac'.

---

###### 30005

#### To unwrap prefab it should have exactly one child.

The error occurs when trying to delete the root object of a prefab (see the [Unwrap](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/unwrap.png) operation) while the root object of the prefab has more than one child object.

Since a prefab can only have one root element, the root element cannot be deleted if more than one object remains in its place.

---

###### 30006

#### Build errors: ...

This error indicates the presence of errors when building the game build with the [webpack](https://webpack.js.org/) builder. The errors will be displayed in the message.

Build errors can occur due to incorrect build settings or errors in the game's JavaScript code.

---

###### 30007

#### Sounds processing ffmpeg lib error. ...

Sound conversion error. The error details will be displayed in the message.

This error can occur if the [ffmpeg](https://www.ffmpeg.org/download.html) library is not installed on the system, or it is not globally available from the command line, or one or more 'wav' files in the _/snd_ folder have an incorrect format.

---

###### 30008

#### class ... overrides existing class [System class] ... . Please change your class name.

One of the Custom components has a name that matches a built-in component or another Custom component. The component name will be indicated in the message. Rename the mistakenly named Custom component.

---

###### 30009

#### Attempt to load: ... : ... Please fix error in source code and press button to try again

An error was found in the _.js_ file of the loaded Custom component, fix the error and reload. The error details will be indicated in the message or in the browser's DevTools console (F12).

The file in which the problem was found will be automatically opened for editing in the default editor configured for '.js' files.

---

###### 30010

#### Wrong value for "screenOrientation". "auto", "landscape" or "portrait" expected

An unsupported value was found in the project setting [screenOrientation](ProjectSettings#screenorientation--string). Supported values: "auto", "landscape", or "portrait".

---

###### 30011

#### Check browser's status bar to allow automatic opening after build

By default, the browser blocks pop-up windows. To automatically open the game when the build is complete, allow pop-ups in the browser's status bar.

---

###### 30012

#### Selected object should have same parent to be wrapped

The [Wrap](editor.Classes#wrap) operation only works if the selected objects are in the same container. Objects in different containers must be selected and wrapped sequentially.

---

###### 30013

#### Scene can not be wrapped, you can change scene's type instead.

The [Wrap](editor.Classes#wrap) operation cannot be performed on a scene, as the scene must remain the root object. You may need to [change the type](editor.Properties#change-type) of the current scene instead of wrapping.

---

###### 30014

#### Looks like you stopped on caught exception, probably you need to disable 'stop on caught exception' option in your debugger.

This warning occurs when the debugger stops JavaScript execution at the moment of an error that occurred inside a _try-catch_ block. You may need to disable stopping on caught exceptions in the debugger settings [more details](VSCode.settings#debugging-setup).

---

###### 30015

#### Can not select object, because it is hidden by parent ...

This warning occurs when trying to select an object on the scene that is not displayed in the scene tree. For example, PrefabReference does not display the content of the prefab in the scene tree, but it is visible on the screen. In such a situation, if one of the objects inside the prefab displays a warning in the status bar, clicking on such a warning will attempt to select the object in the scene tree, which will not be possible.

---

###### 30016

#### Could not change '...' field`s value, because '...' field is animated and it`s type is not numeric

This warning occurs when trying to change the value of a non-numeric editable field of a [MovieClip](components.MovieClip) object while the field has animation and the animation editor is hidden. For numeric fields, in such a situation, the animation is completely shifted by the amount by which the field value was changed, but for fields of non-numeric type, such an operation is impossible.
In this situation, enable the [Animation Editor (Timeline)](editor.Timeline) (Ctrl + L) and repeat the field editing, then this editing will be recorded in the animation. Or set the value of the [\_\_previewFrame](components.MovieClip#__previewFrame) field so that the _MovieClip_ object gets the desired preview state.

---

###### 30017

#### Can not clone root object

The message occurs when trying to clone the root object (directly the scene or the root node of the prefab) by dragging the object while holding down the Alt key. Cloning is only available for child objects of the scene or prefab.

---

###### 30018

#### Value of PrefabReference property "..." was changed to ... because its refers to MovieClip where animation starts with that value

Notification of the automatic change of one of the properties of the [PrefabReference](components.PrefabReference) object, which was made to align the field value with the starting value of the animation in the [prefab](Development-Basics#prefab).
No further action is required.

---

###### 30019

#### action call: ...; timeline time: ...

This message is for debugging and occurs when a callback in one of the animation keyframes is triggered in a [MovieClip](components.MovieClip) object with logging enabled [\_\_logLevel](components.MovieClip#__loglevel).

---

###### 30020

#### gotoLabel: ...; time: ...

This message is for debugging and occurs when a transition to a label occurs in a [MovieClip](components.MovieClip) object with logging enabled [\_\_logLevel](components.MovieClip#__loglevel).

---

###### 30021

#### CANCELED label: ...; time: ...

This message is for debugging and occurs when a transition to a label is canceled due to a transition to another label (the transition to the label is overwritten) in a [MovieClip](components.MovieClip) object with logging enabled [\_\_logLevel](components.MovieClip#__loglevel).

---

###### 30022

#### vscode integration extension error.

The error occurs when [VScode](https://code.visualstudio.com/download) does not respond to requests. Perhaps the [Thing-Editor integration](https://marketplace.visualstudio.com/items?itemName=VasiliyKostin.thing-editor-integration) extension is not installed, or _vscode_ needs to be restarted. If you do not use _vscode_, add the **no-vscode-integration** argument to the editor's launch line:

```
node index.js no-vscode-integration
```

and if the client part is launched separately, add this parameter to the url:

```
http://127.0.0.1:32023/thing-editor/#no-vscode-integration
```

---

###### 30023

#### Object has zero scale and can not be moved without affecting children`s positions.

The message indicates an attempt to move a container while holding down the **Ctrl** key ([more details](editor.Viewport#move-without-children). At the same time, the container itself or one of its parents has [scale.x](components.Container#scalex) or [scale.y](components.Container#scaley) equal to _0_, which makes it impossible to calculate the correct global position for its child objects. Temporarily set a non-zero scale for the container or set the correct value for the [\_\_previewFrame](components.MovieClip#__previewframe) property if the container is of the [MovieClip](components.MovieClip) type.

---

###### 30024

#### Sound file '...' has no .wav version. Click to delete.

The message indicates the detection of a sound file in the _snd_ folder with a type other than _wav_. This may lead to the inability to play such a sound in the final game build. Add sounds in _wav_ format; all other necessary formats will be generated automatically. [More details](editor.Sounds#add-sounds)

---

###### 31001

#### Can not load script; Please check Browser's console for error details, and fix problem to continue

An error occurred while loading Custom components.

Most likely, this error is related to an incorrectly specified module import path in the file of one of the Custom components.
The error details can be found in the browser console (F12).
Fix the error in the component's JavaScript code or delete the Custom component file.

## Warnings and Notifications

###### 32001

#### ...

Field value validation error. Correct the field value. The expected value will be described in the message text.

---

###### 32002

#### Invalid enum value: ...

The editable field has a value that is not in the dropdown list of this field. This situation occurs if a value was removed from the dropdown list, and this value was selected and saved in the screen object earlier. Select a new existing value for this field.

---

###### 32003

#### Movie clip has no timeline

A [MovieClip](components.MovieClip) object with no animation was found. A _MovieClip_ without animation does not make sense, so either add animation to it or [change the object type](editor.Properties#change-type) to [DSprite](components.DSprite), which has all the properties of a _MovieClip_ except animation.

---

###### 32004

#### Number input refers to not numeric value ...

The [NumberInput](components.NumberInput) object has a path to a variable in the [datapath](components.NumberInput#datapath) field whose value is not numeric. Specify a path to another variable that is numeric or change the value of the variable by correcting the JavaScript code that initializes this variable.

---

###### 32005

#### Prefab to spawn is not selected

The [Spawner](components.Spawner) object does not have a [Prefab](Development-Basics#prefab) set to spawn. Select a _prefab_ from the dropdown list.

---

###### 32006

#### Prefab with name "..." is not exists

The [Spawner](components.Spawner) object has a non-existent [Prefab](Development-Basics#prefab) set. Specify the correct _prefab_ from the dropdown list.

---

###### 32007

#### Spawner targeted to not existing container: ...

The [Spawner](components.Spawner) object has a path to a non-existent container in the [container](components.Container) editable field. Specify another container.

---

###### 32008

#### Sound "..." is not preloaded. Please check-on preloading mode for this sound, or use Lib.preloadSound("..") in scene`s onShow() method before using this sound

An attempt was made to play a sound that was not loaded. Either set this sound to load by default (see [sound loading mode](editor.Sounds#loading)) or preload the sound by calling the JavaScript method [Lib.preloadSound](Lib#libpreloadsoundsoundid--string) in the scene's [onShow](Custom-Components#onshow) method where this sound is planned to be used.

---

###### 32009

#### Sound "..." preloading is not finished. Please preload sounds inside onShow method of scene, to automatic insurance of complete sounds preloading

An attempt was made to play a sound whose loading was not completed. Most likely, the JavaScript method [Lib.preloadSound](Lib#libpreloadsoundsoundid--string) was called outside the scene's [onShow](Custom-Components#onshow) method. Or the sound was played before the scene's game logic update began after loading the scene's resources.

---

###### 32010

#### No texture with name '" + name + "' registered in Lib

An object was assigned a non-existent image. This error occurs when an image used in an object on the scene is deleted from the project. Assign a new image to the object or return the deleted image to its place.

---

###### 32011

#### Class ... was not loaded. Latest valid version used.

The error occurs if the Custom component file is deleted from the project and [Custom components are reloaded](editor.Viewport#---reload-custom-components). The component name will be displayed in the message. At the same time, objects of this type will remain on the screen, retaining their properties, using the last loaded version of the component. However, when the editor is restarted, these objects will be replaced with [Container](components.Container) stubs and lose their properties if the component file is not returned to the project. Either delete objects of this type, [change their type](editor.Properties#change-type), or return the original component file to the project.

---

###### 32012

#### Unknown class ... was replaced with class Container.

The error occurs if the Custom component file is deleted from the project. The component name will be displayed in the error message. All objects of this type will be replaced with containers. Either change the type of these components or return the original component file to the project and restart the game editor without saving the scene.

---

###### 32013

#### PrefabReference refer to unknown prefab "..."

The error occurs when a [PrefabReference](components.PrefabReference) refers to a [Prefab](Development-Basics#prefab) that was deleted from the project library. Either return the prefab to the project library by restoring its file, delete the references to this prefab, or specify another prefab in the [prefabName](components.PrefabReference#prefabname) field.

---

###### 32014

#### No data path provided for setValueByPath callback

In the component's event handler, a value assignment to a variable by text path [setValueByPath](utils#setvaluebypathpath--string-value--_this--object) is specified, but the path and value are not specified. Specify them separated by an apostrophe **\`**. For example, an event handler with the value **setValueByPath`game.data.myVariable,20** will assign the numeric value 20 to the game.data.myVariable variable. More about the syntax of event handlers see [Callback editor](editor.Properties#call)

---

###### 32015

#### Unknown root element name '...' in '...'

In the event handler or data path, a path is specified whose starting element cannot be recognized. More about the syntax of event handlers and data paths see [Callback editor](editor.Properties#call), [Data-Path editor](editor.Properties#data-path).
Most likely, the path was not found. Find the value specified in the error message and correct it.

---

###### 32016

#### Path reference (...) is affected: Was: ... Become: ...

Deleting or adding an object to the scene or renaming an object affected a path in one of the references. The past and new values returned by the reference will be indicated in the message.
In Thing-Editor, when editing a scene, all reference paths specified in the properties of objects are checked. If the scene modification affected one of the paths, the path to the target object is automatically restored if possible. However, if the target object was deleted and the path cannot be restored, this warning is displayed for each affected path. Either undo the changes (Ctrl + Z), specify a new path in the referencing field, or delete the object containing this reference.

---

###### 32017

#### Untranslated text entry ... / ...

In the [text resource editor](editor.Text), an untranslated value was found in one of the languages. The language and key value will be shown in the warning.

---

###### 32018

#### Prefab "' + prefabName + '" has unknown type: ' + item.c

One of the [prefabs](Development-Basics#prefab) has a type whose original file was deleted from the project. Change the type of this prefab or return the deleted component file to the project and restart the game editor.

---

###### 32019

#### File with upper cased characters ignored: ...

A file with uppercase characters in its name was found in the project folder. All resource files in the game must have names in lowercase to avoid cross-platform issues. Rename the file to lowercase, otherwise, the resource will not be visible in the game editor.

---

###### 32020

#### onClickOutside event handler is empty

The event handler for the [onClickOutside](components.ClickOutsideTrigger#onclickoutside) event of the [ClickOutsideTrigger](components.ClickOutsideTrigger) component is not specified. Specify the event handler. More details see [Callback editor](editor.Properties#call).

---

###### 32021

#### Delay was removed before its triggered

A warning that the [Delay](components.Delay) timer bound to a screen object was removed before it triggered. The warning is informational and does not necessarily require changes to the game logic.

---

###### 32022

#### Mask component did not found child named "mask"

A warning that the [Mask](components.Mask) object does not contain a child component named "mask" necessary for the mask to work. Add a child [Sprite](components.Sprite) or [Shape](#shape) object and name it "mask". More details on using masks: [Mask](components.Mask).

---

###### 32023

#### Orientation trigger is not useful if projects screenOrientation is not set to 'auto'

A warning that an [OrientationTrigger](components.OrientationTrigger) object was found on the scene, which only makes sense in a project with [automatic screen orientation](ProjectSettings#screenorientation--string) enabled. Either delete this object or enable [automatic screen orientation](ProjectSettings#screenorientation--string) for the project.

---

###### 32024

#### Prefab with name ... is not exists

A warning that a reference to a prefab ([PrefabReference](components.PrefabReference)) referring to a non-existent prefab was encountered when loading the scene. Specify another prefab or delete the [PrefabReference](components.PrefabReference) object.

---

###### 32025

#### Resizer is not useful if projects dynamicStageSize is not set to true

A warning that a [Resizer](components.Resizer) object was found on the scene, which only makes sense in a project with the [dynamic stage size](ProjectSettings#dynamicstagesize--boolean) option enabled. Either delete the _Resizer_ object or enable [dynamic stage size](ProjectSettings#dynamicstagesize--boolean) for the project.

---

###### 32027

#### ScrollLayer uses it`s x,y to handle scrolling. If you want move ScrollLayer to non zero position, wrap it in to container and move container instead.

A warning about an attempt to set the _x_, _y_ position for a [ScrollLayer](components.ScrollLayer) object to non-zero values. Since _x_, _y_ in the _ScrollLayer_ component are used to implement the scrolling effect, to set the position of the _ScrollLayer_ object on the scene, wrap it in a container and move this outer container instead of the _ScrollLayer_ object itself.

---

###### 32028

#### Texture "..." has non even sized bounds (...). It is can cause unwanted blurring for objects with centralized pivot point.

A warning that the image assigned to the object has odd dimensions in pixels. Textures with odd dimensions blur in objects with a centrally located pivot point. To avoid such blurring, it is strongly recommended to set even dimensions for all images used in the game.
To fix the problem, increase the height or width of the image by one pixel so that both dimensions in pixels become even.

---

###### 32029

#### Attempt to set imageId: ... for tile (...). But texture contain only 0-...

A warning that when editing a [Tilemap](components.Tilemap), an attempt was made to assign a tile an image number that exceeds the size of the used texture.
This may indicate that the tilemap was assigned a texture of an inappropriate size, or the tilemap properties specify incorrect tile sizes, or the [Tilemap.tileMapProcessor](tileMapProcessor) project code responsible for processing tiles during editing needs to be corrected.

---

###### 32030

#### Trigger disables interaction without alpha or scale effect. If you want to keep object clickable uncheck 'isApplyInteractivity' property of trigger

A warning that a [Trigger](components.Trigger) that does not change its transparency or size when transitioning to an inactive state disables the interactivity of child objects. Either set the trigger to decrease transparency (the [alphaShift](#alphaShift) field) or disable the [isApplyInteractivity](components.Trigger#isApplyInteractivity) flag. More details: [isApplyInteractivity](components.Trigger#isApplyInteractivity).

---

###### 32031

#### Translatable text key '...' is not exists

A warning about an attempt to get a localization string by calling the [L](utils.L) method with a non-existent translation key. Either add the key in the [text resource editor](editor.Text) or correct the key in the JavaScript code.

---

###### 32032

#### translatableText refers to not existing key.

A warning that a [Text](components.Text) object on the scene has a [translatableText](#translatableText) that refers to a non-existent text resource. Either add the key in the [text resource editor](editor.Text), specify another value for the _translatableText_ field, or delete the [Text](components.Text) object from the scene.

---

###### 32035

#### Nothing is selected in scene.

To save a new prefab, select an object on the scene that will be saved as a prefab in the [prefab library](Development-Basics#prefab).

---

###### 32036

#### More than one object selected.

To save a new prefab, select only one object on the scene.

---

###### 32037

#### You can not save Scene as prefab. Please select some object from scene first.

The scene cannot be saved as a prefab.

---

###### 32038

#### PrefabReference to prefab "..." was cleared because of loop referencing

Prefabs can contain references to other prefabs, but it is not allowed for such references to be circular, as this will make loading the prefab impossible. To prevent errors related to circular references, such references are automatically cleared.

---

###### 32039

#### Object has circular structures and can not be represented as text. Please check browser's console to see reference's value

The value of the reference field could not be displayed as text because the object has circular references. You can see the value in the developer tools console, where it was output when clicking on the reference field.

---

###### 32040

#### Property '...' is not exists anymore, but movieClip have animation for it.

A warning that a MovieClip object has animation for a non-existent field. This situation occurs when a component inheriting from MovieClip removes the declaration of an editable field.

---

###### 32041

#### Bitrate changes will be applied on next assets loading.

Changes to the default bitrate take effect only when the editor is restarted.

---

###### 32042

#### Object already removed from stage, or problem was solved.

When clicking on an error or notification in the [status window](editor.Notifications), usually, if possible, it navigates to the object on the scene and the property of the object where the problem was detected. However, in some cases, such navigation is not possible because the object was removed from the scene after the error occurred, or there was a transition to another scene, or the notification is outdated for another reason. When this notification appears, the developer needs to determine the source of the problem independently by examining the information available in the [status window](editor.Notifications).

---

###### 32043

#### No refs to: ...

Notifications of this type are generated when the [auto-clean button](editor.Textures#auto-clean-button) is pressed in the [Textures Window](editor.Textures). Clicking on this notification will display a request to delete an unused texture from the project. Be careful when deleting textures, as the automatic check only verifies the use of textures in the project's prefabs and scenes, while they may be used in JavaScript code, where automatic detection is not performed as it is a non-trivial task.

---

###### 32044

#### File ... ignored because of wrong symbol '.' in its name

The need to place game resources on web servers imposes restrictions on allowable characters in file names. Remove or replace any characters other than Latin letters and numbers, periods, underscores, and hyphens.

---

###### 32045

#### File changed externally: ...

Thing-Editor automatically reloads changes to image and sound files on the fly. However, changes to json files of scenes, prefabs, and others are not loaded when changed externally, as this may overwrite existing unsaved changes to the scene or prefab made by the developer.

---

###### 32046

#### It is no any bitmap fonts (xml) files in '/img' subfolders

This message is displayed when adding a [BitmapText](components.BitmapText) object to the scene while there are no Bitmap fonts in the project's resources. [More details on adding Bitmap fonts to the project](components.BitmapText#components.BitmapText)

---

###### 32047

#### ScrollLayer's mouseHandler refers to container which has no interactive children

The [mouseHandler](components.ScrollLayer#mouseHandler) property of the [ScrollLayer](components.ScrollLayer) object points to an object with the [interactive](components.Container#interactive) property disabled and no interactive child objects. Specify an interactive object, otherwise scrolling the [ScrollLayer](components.ScrollLayer) will be impossible.

---

###### 32048

#### More than one scroll layer want to be dragged by one mouse handler

The [mouseHandler](components.ScrollLayer#mouseHandler) property of more than one [ScrollLayer](components.ScrollLayer) points to the same object. In this situation, two _ScrollLayers_ will scroll when the player interacts with the interface. Specify a separate mouse handler for each _ScrollLayer_.

---

###### 32049

#### StaticTrigger can not be root element or child of root element, because its removes parent

The [StaticTrigger](components.StaticTrigger) component was added to the root object of the scene or prefab, which is not allowed, as the root object cannot be deleted. Either delete such a _StaticTrigger_ or move it deeper in the hierarchy.

---

###### 32050

#### StaticTrigger`s dataPath can refer to global variables only. Like isMobile.any

The [StaticTrigger](components.StaticTrigger) component must refer to conditions only to variables that exist globally before the game starts, as the processing of such triggers is done at the game loading stage, and deletion occurs at the level of serialized data. Using conditions starting with 'this' or 'all' is an error.

---

###### 32051

#### Texture with name '...' is not loaded. Need add to scene static invisible sprite with that texture to automatically load it at scene beginning

The message occurs when an object is added to the scene whose texture was not loaded due to [delayed loading](editor.Textures#load-mode) configured for this texture. Add a _holder_ - an invisible sprite referring to this texture to the scene to trigger the loading of this texture at the scene start.

---

###### 32052

#### Localization data with id "..." has no matched %d %s templates set

A different set of %d %s inserts was found in the localization text for two different languages. Usually, the template for displaying data should not depend on the language.

---

###### 32053

#### BitmapFont is not exists: fontName

A non-existent or deleted [Bitmap font](components.BitmapText#adding-fonts) was assigned to the [BitmapText](components.BitmapText) object. Specify the correct font in the dropdown list (components.BitmapText#font.name).

---

###### 32054

#### Wrong onClick handler: ...

This error occurs when the [onClick](components.Button#onclick) handler of a button points to a value that is not a function, but the button is clickable by the player. This situation can occur briefly during game execution. Ensure that the button is set to the disabled state before the function handler called when the button is clicked becomes unavailable.

---

###### 32054

#### Wrong afterClick handler: ...

This error occurs when the [afterClick](components.Button#afterclick) handler of a button points to a value that is not a function, but the button is clickable by the player. This situation can occur briefly during game execution. Ensure that the button is set to the disabled state before the function handler called when the button is clicked becomes unavailable.

---

###### 32055

#### SpawnerRing's target container has been removed. Please disable spawner before removing target container or use not removable target container

This error occurs when the _SpawnerRing_ attempts to spawn particles in a container that has been removed from the scene.

---

###### 32056

#### Spawner's target container has been removed. Please disable spawner before removing target container or use not removable target container

This error occurs when the _Spawner_ attempts to spawn particles in a container that has been removed from the scene.

---

###### 32057

#### Wrong color gradient entry: ...

This error occurs when an incorrect value for the color gradient is found in the [style.fill](components.Text#stylefill) property of the text.

## Errors in Describing Editable Fields

###### 40000

#### Unknown editable property type: .. for property ... in class ...

An unknown type [type](Fields-Overview#type--string--typeconstrictor) is specified in the descriptor of the editable field. The component name in whose source code the problem was found and the name of the editable field will be indicated in the error message.
[List of supported types for editable fields.](Fields-Overview#type--string--typeconstrictor)

---

###### 40001

#### Class ... has property with no name defined

The name [name](Fields-Overview#name--string) is not specified in the descriptor of the editable field. The component name in whose source code the problem was found will be indicated in the error message.

---

###### 40002

#### Class ... has property ... with no type defined

The type [type](Fields-Overview#type--string--typeconstrictor) is not specified in the descriptor of the editable field. The component name in whose source code the problem was found and the name of the editable field will be indicated in the error message.
[List of supported types for editable fields.](Fields-Overview#type--string--typeconstrictor)

---

###### 40003

#### Editable properties for class ... already defined

The **\_\_EDITOR_editableProps** method was called twice for the same component. All editable fields of the class must be described in one block. Most likely, the class name was incorrectly specified, remaining when copying the component's source code from another file.

---

###### 40004

#### Redefinition of property "..." at class .... Already defined at: ...

A declaration of an editable property with a name already used in another editable property was found. The property name and class in which the problem was found will be shown in the message, and the component's source file will be automatically opened for editing in the default editor configured for '.js' files.

---

###### 40901

#### \_\_getNodeExtendData expected DisplayObject

The global method [\_\_getNodeExtendData](Custom-Components#__getnodeextenddata--displayobject---object) was passed a non-screen object as an argument.

---

###### 40902

#### scene object without \_\_\_id detected

A scene object created from JavaScript in an undocumented way was found on the scene. For example, by directly calling the new Container() constructor.
Use the [Lib.loadPrefab](Lib#libloadprefabprefabname--string) and [Lib.\_loadClassInstanceById](Lib#lib_loadclassinstancebyidclassname--string) methods to create screen objects to meet the requirements of the game editor and avoid conflicts with [pooling](Custom-Components#pool).

---

###### 40903

#### Can not add NaN checking for property '...'. Please make this property configurable or add noNullCheck flag in its descriptor

<a id="nan-checking" class="anchor" href="#nan-checking" aria-hidden="true"></a>
All editable properties of type Number automatically have a check for assigning a non-numeric value. Error 40903 occurs when an unsuccessful attempt is made to add such a check. To fix the error, make the editable field configurable ([more details see Object.defineProperty(), configurable](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperty)), or disable the check by adding the [noNullCheck](Fields-Overview#nonullcheck--boolean) flag if making the property configurable is not possible.

## User Error

###### 90000

#### User error.

This error was generated by the game developer by calling the [game.\_\_showDebugError](Game#__showdebugerror-text--string-errorcode--90000) method.

## Undocumented Error

###### 90001

#### Undocumented error.

Most likely, the occurrence of this error means that you have identified a bug in Thing-Editor that requires fixing by the editor developers, or you called an undocumented editor method in JavaScript.
If you believe the error requires fixing, check the [Issues](https://github.com/Megabyteceer/thing-editor/issues) section to see if there is an open report of such an error, and if not, report it for prompt resolution.
Copy the error text and error information from the browser console, including the call stack, and describe the steps leading to this error.

###### 99999

#### Error description not yet added.

This error code is assigned to new errors whose description has not yet been added to this documentation.

[<- Previous page](utils/utils.md)

## Related topics:

[Game Editor Interface](editor.Overview)

[General Information about Thing-Editor](Home)
