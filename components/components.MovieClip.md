# [components](Components-Overview) : ![Component Icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/movie.png) MovieClip

Inherits from [DSprite](components.DSprite), and includes all its properties.

**MovieClip** is the main and most powerful component of Thing-Editor, which allows you to visually set animation for all its properties. Complex animations are created by nesting multiple _MovieClip_ components into each other. _MovieClip_ has "transition labels" on the timeline, allowing you to programmatically switch animations at any moment. Animation switching occurs seamlessly, from any state. Keyframes support method calls (callbacks) that can be used to trigger other animations, play sounds, or send events to JavaScript code. [more about the animation editor (Timeline)](editor.Timeline)

## Editable properties:

#### isPlaying

Type: [Boolean](Fields-Overview#Boolean)

A property that determines whether the animation is currently playing.

---

#### delay

Type: [Number](Fields-Overview#Number)

This field allows you to pause the animation playback for a specified number of frames. As long as the value of this field is greater than zero, it decreases by one each frame, while the animation remains stationary. When the [isPlaying](#isPlaying) field is turned off (false), the _delay_ property does not decrease.

---

#### timeline

This field stores animation data. In JavaScript, accessing this field is meaningless. In the properties editor, it is represented as a button that opens the [Animation Editor](editor.Timeline) with the hotkey (Ctrl + L). You will find all the details about working with animation in the description of the [Animation Editor](editor.Timeline).

---

#### \_\_logLevel

This field enables logging of events occurring in this instance of _MovieClip_ during game execution. Three logging levels are supported: _level 1_ - displays information about transitions to animation labels, _level 2_ - displays information about callback calls from animation keyframes, _break on callbacks_ - stops JavaScript execution before each callback call from animation keyframes, allowing for step-by-step debugging of the call.

---

#### \_\_previewFrame

This field determines the frame of the [timeline](editor.Timeline) that will be taken as the default state for this _MovieClip_ object. For example, if an object's animation starts with full transparency (alpha = 0), then in scene editing mode, such an object will be completely transparent and invisible until it is selected in the scene tree. If you need such an object to be constantly visible in the scene window, you should set its _\_\_previewFrame_ to a frame where its _alpha_ is greater than zero. You can quickly set _\_\_previewFrame_ by clicking on the timeline scale [timeline](editor.Timeline) while holding the Ctrl key.

The _\_\_previewFrame_ field is not included in the game's release build because its name starts with a double underscore. [More about naming editable fields](Fields-Overview#fields-naming)

---

## Methods:

#### gotoLabel (_labelName_ : [String](Fields-Overview#String))

A method that allows transitioning the MovieClip to a specific point on the timeline, set in the [animation editor (Timeline)](editor.Timeline).

---

#### gotoRandomLabel(_labelName1_ : String, _labelName2_ : String, ...)

A method that allows transitioning the MovieClip to a random label. Each label is passed as a separate parameter. This method allows for random animation transitions without writing additional code, by assigning this method to a keyframe as a value for the [action](editor.Timeline#Action) property.
Specifying the same label name more than once increases the chance of transitioning to that label. If one or more labels are specified as empty, the occurrence of such an empty label for transition will be ignored, allowing the animation to continue without transitioning anywhere.

---

#### gotoLabelIf(_labelName_ : String, _variablePath_ : String, invert: Boolean)

Transitions the MovieClip to the specified label if the value of the variable specified by **variablePath** is true. The format for specifying the variable path matches the format of the [Data-Path editor](editor.Properties#data-path). The **invert** parameter allows inverting the transition condition. This method is introduced for conditional transitions in the [animation editor (Timeline)](editor.Timeline) without writing additional code. See [Example](editor.Timeline#gotolabelif-example)

---

#### gotoLabelRecursive (_labelName_ : [String](Fields-Overview#String))

This method triggers the transition of the _MovieClip_ and all nested *MovieClip*s to a label on the timeline. If any of the *MovieClip*s do not have a label with the specified name, the method's action is ignored for them.

> It is important to note that although the description of the _gotoLabelRecursive()_ method is in this section, physically this method is located in the [Container](components.Container#) component from which all other components inherit, so this method can be called for any Thing-Editor component.

Thanks to its recursive action, the gotoLabelRecursive method can be used for flexible control of events occurring on the game screen. For example, if there is a certain _game-over_ event in the game, you can add the line _game.currentScene.gotoLabelRecursive('game-over');_ in JavaScript when the game ends, which will affect every single MovieClip present on the scene. Now, for example, to make a game character start laughing maliciously when the player loses, it is enough to add a label named _game-over_ on the character's timeline that points to the laughter animation.

At the same time, the game-over label may only be contained in the character's head, while the other MovieClips it consists of do not. In this case, the character can start laughing while continuing its previous action with the rest of its body parts.

In the future, you might come up with the idea of another character who can start crying when the 'game-over' event occurs. To make this new idea work, you just need to create a game-over label for this character and the corresponding animation on the timeline.

This approach provides great flexibility and eliminates the need to synchronize JavaScript code with added/removed *MovieClip*s, keeping the JavaScript code very compact, even for characters/objects with very complex hierarchies.

[More about animation in Thing-Editor](editor.Timeline)

---

#### hasLabel (_labelName_ : [String](Fields-Overview#String))

Return value: [String](Fields-Overview#Boolean)

A method that checks if a _MovieClip_ has a label with the specified name.

---

#### play ()

A method that starts the animation. The action of this method is equivalent to setting _isPlaying = true_. This method is added for animation control in the [callbacks editor](editor.Properties#call)

---

#### stop ()

A method that stops the animation. The action of this method is equivalent to setting _isPlaying = false_. This method is added for animation control in the [callbacks editor](editor.Properties#call)

---

#### playRecursive ()

This method sets _this.isPlaying = true_ for both the _MovieClip_ itself and all nested *MovieClip*s.

---

#### stopRecursive ()

This method sets _this.isPlaying = false_ for both the _MovieClip_ itself and all nested *MovieClip*s.

---

#### \_\_EDITOR_getKeyframeIcon (action)

This method allows adding custom icons for keyframes to components inherited from _MovieClip_. The declaration of this method should be wrapped in [conditional compilation tags /// #if EDITOR, /// #endif](Custom-Components#tags)

[<- Previous page](components.DSprite.md)
[Next page ->](components.Text.md)

## Related topics:

[Animation Editor (Timeline)](editor.Timeline)

[Properties inherited from DSprite](components.DSprite#xSpeed)

[Components](Components-Overview)

[Callback Editor](editor.Properties#call)

[Editable Fields](Fields-Overview)

```

```
