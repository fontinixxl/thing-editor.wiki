# Animation Window (Timeline)

To open the _Animation Window_ (Timeline), you need to select a [MovieClip](components.MovieClip) object on the scene and press the [Open Timeline](components.MovieClip#timeline) button (Ctrl + L), which will appear in the [Properties Editor](editor.Properties). The Timeline window looks as shown in Figure 1.

![Timeline](img/timeline.jpg)

Figure 1

This window displays the animated properties of the [MovieClip](components.MovieClip) objects selected on the scene.

Time on the scale is measured in frames. 1 second of animation time equals 60 frames on the timeline.

In the upper left corner of the Timeline, there are buttons for vertical and horizontal zoom of the animation scale.

![Zoom buttons](img/zoom-buttons.jpg)

## Time Marker

![Time Marker](img/time-marker.jpg)

The vertical red line present in the Timeline window is the current time marker. Moving this marker along the timeline is done by dragging it with the mouse by its upper extended part or using the hotkeys **<**, **>**. The _MovieClip_ on the game screen is animated according to the current time of the marker. Additionally, you can move the current time marker by clicking the mouse on the upper yellow stripe of the Timeline.

## Creating Object Animation

To animate an object, you need to set the time marker to the time where you want to create a _keyframe_ of the animation:

![Drag Time Marker](img/time-marker-drag.jpg)

After that, change the object's property value in the properties editor or using the [transformation markers](editor.Viewport#transformation) on the [Game Screen](editor.Viewport). For example, drag the MovieClip across the screen:

![Drag MovieClip](img/drag-to-animate.jpg)

At this point, two animation scales will be created on the Timeline for the _x_ and _y_ properties, where keyframes will be recorded:

![Animation recorded](img/animation-recorded.jpg)

Each scale has a _value graph_ of the property in the form of a horizontal curved line, helping to visually control the animation.

> By default, keyframes with the type [SMOOTH](editor.Timeline#smooth) (Smoothed) are created for the _x_, _y_ properties. Animation with keyframes of this type has an inertia effect. More details on keyframe types and their properties will be described below.

By moving the time marker further along the scale and changing the object's properties (x, y, rotation, image, and others) through the properties editor, you can create an infinitely long animation that will subsequently be played in the game in real time.

To preview the animation, you need to move the time marker along the scale.

To view the final version of the animation in real time, you need to run the scene (Ctrl + Space).

When playing the animation in a running scene, playback markers are shown on the timeline as vertical red lines on each animation scale. This allows you to track the animation's operation and get an idea of which section of the animation is being played at the current time for each animated field.

Any manipulations with the animation can be undone or redone at any time by pressing the [Undo/Redo](editor.MainMenu#undo-redo) buttons (Ctrl + Z), (Ctrl + Y).

## Animated Object Properties

Each object property has its own animation scale, which is created for the property at the first attempt to animate it.

> If you edit the value of a MovieClip object's property while the time marker is at frame zero, the animation scale for this property will not be created. It is considered that the initial pose for the object is being set. The animation field is created only when the time marker is at a non-zero time mark.

On the left side of each animation scale, the name of the property to which this animation belongs is displayed, along with the animation scale control buttons:
**×** - Remove field animation... - removes the animation of this field.
**<** - Previous Keyframe - moves the time marker to the previous keyframe of this field's animation (The action of this button is similar to the hotkey **Ctrl + <**).
**●** - Toggle Keyframe - adds or removes a keyframe at the current time mark indicated by the time marker.
**>** - Next Keyframe - moves the time marker to the next keyframe of this field's animation (The action of this button is similar to the hotkey **Ctrl + >**).

## Working with Keyframes

Keyframes located on the animation scale can be moved, copied, or deleted. Each keyframe also has many settings that can be changed for a group of keyframes or for an individual keyframe.

To change the position of a keyframe on the timeline, you need to drag it with the left mouse button.

Dragging a keyframe while holding the _Alt_ key creates a copy of the keyframe, leaving the original frame in place.

Keyframes can be dragged either individually or as a group. To select a group of keyframes, you can click on them while holding the _Ctrl_ key or select a group with a rectangular frame by starting to drag from an empty area of the Timeline.

Right-clicking on a keyframe deletes it, and right-clicking on an empty area of the animation scale creates a new keyframe at the click location.

To delete all keyframes currently selected on the timeline, press the _Del_ key on the keyboard. It is worth noting that pressing the _Del_ key while no keyframe is selected on the Timeline deletes the [MovieClip](components.MovieClip) object from the scene entirely.

The timeline allows copying keyframes between different MovieClip objects. To do this, you need to select a group of keyframes on the timeline and press the Ctrl + C key combination to copy the frames to a special clipboard. Then you need to select the MovieClip to which you want to copy the animation and press Ctrl + V. The copied keyframes will be inserted into the timeline, and any existing keyframes whose time and field match one of the inserted frames will be replaced. The timeline clipboard does not overwrite the system clipboard and the scene tree clipboard.

> It is impossible to drag or delete a keyframe located at the zero time mark (starting keyframe), but it is possible to copy such keyframes by dragging with the _Alt_ key.

> When dragging one keyframe over another keyframe to the same time mark, the original keyframe will be overwritten. It is impossible to place two keyframes at the same time mark.

## Setting Keyframe Properties

When one or more keyframes are selected, a panel of editable keyframe properties is displayed at the bottom of the timeline. These properties will be described in order of their placement on the panel, from left to right:

![Keyframe Properties](img/smooth-keyframe-props.jpg)

##### Action

This field allows you to bind a function (callback) to a keyframe, which will be called when the animation passes through this keyframe. This field is a [Callback Editor](editor.Properties#call), and its operation is similar to the [callback editor](editor.Properties#call) in the properties editor, for example, for the [onClick](#onClick) event of a button component. More details on working with the [callback editor](editor.Properties#call).

Keyframes with an _Action_ bound to them display the letter 'A'.

Let's list the most common actions assigned to keyframes:

```
this.stop
```

stops the animation playback for this [MovieClip](components.MovieClip) object.
Keyframes assigned this action are marked with a square symbol.

```
this.remove
```

removes this [MovieClip](components.MovieClip) object from the scene. This action is useful for automatically removing the object from the scene at the end of the animation.

<a id="gotolabelif-example" class="anchor" href="#gotolabelif-example" aria-hidden="true"></a>

```
this.gotoLabelIf`portrait-animation,isPortrait
```

jumps to the [label](#labels) 'portrait-animation' if the game is in portrait mode.

```
Sound.play`click
```

plays the sound named _click_.

The full list of functions available for binding to a keyframe opens when you press the ellipsis button '...' located to the right of the _Action_ field.
Functions can be bound to a keyframe from the object to which the animation belongs, as well as methods of neighboring objects or global functions built into Thing-Engine or written by the developer in _javascript_.

---

##### Type

Keyframe type. This property is a dropdown list with a choice of one of the five keyframe types existing in Thing-Engine:

###### SMOOTH

![SMOOTH keyframe](img/smooth-keyframe.jpg)

Smoothed type. Keyframes of this type work with physically correct motion calculations. The object's mass, force, and friction, set through the [Power and Damp](editor.Timeline#power-damp-preset) properties, and its inertia are taken into account. The object does not move deterministically to such a keyframe, but only while such a keyframe is the target, a physical force (magnet) is activated, pulling the object to this point. When the animation reaches this keyframe, it is not guaranteed that the object will be at the destination point.

Keyframes of this type allow making the movement of objects more natural with fewer actions from the developer (animator). Despite the physically correct animation calculation, keyframes of this type do not carry a heavy computational load and work faster than similar Spline animation.

###### LINEAR

![LINEAR keyframe](img/linear-keyframe.jpg)

Linear type. Keyframes of this type move the object in a straight line with a uniform linear speed. When the animation reaches this keyframe, it is guaranteed that the object will be exactly at the specified point.

###### DISCRETE

![DISCRETE keyframe](img/discrete-keyframe.jpg)

Discrete type. Keyframes of this type move the object without animation, instantly assigning the object's property a fixed value when the animation passes through this keyframe.

> For non-numeric properties (String, Boolean), only keyframes of this type are allowed, as Bool and String cannot have intermediate values.

###### BOUNCE ⬇, BOUNCE ⬆

![BOUNCE ⬇ keyframe](img/jump-floor-keyframe.jpg)
![BOUNCE ⬆ keyframe](img/jump-roof-keyframe.jpg)

Bounce movement. Keyframes of this type accelerate the object towards the specified point, and at the moment when the object's property reaches the specified value, a bounce occurs in the opposite direction. The bounce strength is set by the keyframe property [Bouncing](editor.Timeline#gravity-bouncing), and the acceleration strength by the property [Gravity](editor.Timeline#gravity-bouncing).

> If the animation occurs discretely when using this type of frame and no bounce occurs, you need to change the bounce type to the opposite one.

---

##### Set speed

This keyframe property is available only for fields with a numeric (Number) type. _Set speed_ sets the starting speed of the animation. In other words, _Set speed_ is similar to giving the object an external impulse (push) at the moment when the animation passes through the keyframe with the _Set speed_ property set.

When changing the value of this property, the value graph on the animation scale will have a bend upwards or downwards, depending on the _Set speed_ magnitude.

For the _Set speed_ property to work, the next animation keyframe must have the type _SMOOTH_ or _BOUNCE_, as only these types have dynamically calculated animation speed.

---

##### Time random

Random time delay or acceleration. This property allows adding variability (randomness factor) to the animation. When the _Time random_ property is set to a value less than zero, the animation will slow down at this keyframe by a random number of frames from 0 to n and will reach the next keyframe later. If the _Time random_ value is greater than zero, the animation will skip a random number of frames from 0 to n and will reach the next keyframe faster. The _Time random_ value is displayed on the timeline as a blue line above the keyframe:

![Time random keyframe](img/random-delay.jpg)

---

##### Loop

Loop or transition point. _Loop_ sets the time to which the animation will jump when reaching this keyframe. If the Loop value matches the keyframe's time, it is considered that the keyframe does not have a transition point.

The transition point is displayed on the animation scale as a green arrow under the keyframe:

![Loop keyframe](img/loop-point.jpg)

The tip of this arrow can be dragged with the left mouse button and selected in a group with keyframes. Right-clicking on the transition arrow deletes the transition.

To quickly set a transition point for all currently selected keyframes, you can click on the animation scale while holding the _Ctrl_ key.

When a transition point is set for a keyframe, next to the field

The transition point affects only the animation of a separate field. This allows setting a different period and looping time for each property. Animation with non-matching property looping periods gets an infinite number of variations during playback, which can be used to give animations interesting unpredictable effects.

> If some keyframes on the animation scale are semi-transparent, it means they are in an unreachable animation area formed by the transition point or the _this.stop_ action bound to the preceding keyframe. Semi-transparent keyframes can be deleted without visible effect on the animation.

> The looping point can have a negative value. Such a point will be invisible on the timeline, but its value can be edited through the keyframe properties.

---

##### Power, Damp, Preset

Force and friction. These properties are available only for keyframes with the _SMOOTH_ type. These properties are responsible for the object's inertia and speed. These properties are global for the [MovieClip](components.MovieClip), and changing them for one keyframe will change these properties for all keyframes of this [MovieClip](components.MovieClip) object.

_Power_ - is an indicator of the force pulling the object to the target point. The larger this value, the faster the object will accelerate.
_Damp_ - is an indicator of the medium's resistance, limiting the object's maximum speed and acceleration. The larger this value, the less resistance, and the more inertia the object has, the longer and stronger it will oscillate around the target point (reach equilibrium).
_Preset_ - selection of preset settings for _Power_ and _Damp_. This dropdown list presents several commonly used combinations that allow quickly setting the desired dynamics for the animated object.

When adjusting the _Power_ and _Damp_ parameters, the value graphs on the animation scales are recalculated with the new settings, allowing tracking of the object's approximate dynamics by the graph shapes.

---

##### Gravity, Bouncing

Gravity and bounce elasticity. These properties are available only for keyframes with the _BOUNCE_ type. These properties are responsible for the object's acceleration when moving to the target point and the bounce coefficient.

_Power_ - is an indicator of the force pulling the object to the target point. The larger this value, the faster the object will accelerate.
_Damp_ - is an indicator of the medium's resistance, limiting the object's maximum speed and acceleration. The larger this value, the less resistance, and the more inertia the object has, the longer and stronger it will oscillate around the target point (reach equilibrium).
_Preset_ - selection of preset settings for _Power_ and _Damp_. This dropdown list presents several commonly used combinations that allow quickly setting the desired dynamics for the animated object.

When adjusting the _Gravity_ and _Bouncing_ parameters, the value graph on the animation scale is recalculated with the new settings, allowing tracking of the object's approximate dynamics and jump times by the graph shape.

<a id="labels" class="anchor" href="#labels" aria-hidden="true"></a>
Transition Labels

---

On one Timeline, you can combine several animations that can be played sequentially by a command from _javascript_ (methods [gotoLabel](components.MovieClip#gotolabel-labelname--string), [gotoLabelRecursive](components.MovieClip#gotolabelrecursive-labelname--string)), or by a command from another object on the scene, for example, from a [Button](components.Button) object with the [onClick](#onClick) event and the parameter _all.myMovieClipName.gotoLabel`run_.

The start of each animation is marked by a text label.
A new label is created by right-clicking on the top yellow line of the Timeline:

![Labels](img/timeline-labels.jpg)

Labels can be dragged with the left mouse button and selected in a group with keyframes.
Right-clicking on a label deletes it, and double-clicking renames it.

When transitioning to a label during the game, there is no instant switch of the animation state. The transition will be smooth. The transition duration is determined by the distance from the transition point to the next keyframe. If the transition point transitions to a keyframe with the SMOOTH or BOUNCE type, the current inertia of the object at the transition moment will be taken into account. When transitioning to a keyframe with the LINEAR type, the transition will be linear.

There is no strict division of the timeline into separate animations. At the end of each animation, the command this.stop should be added to the [Action](#Action) property of one of the keyframes, or the field animations should be looped if a transition from one animation to another is not required. Transition points allow making transitions from one animation to any point of another animation. All transitions will be seamless.

## Composite Animations

To create complex animated objects consisting of multiple parts, you need to nest [MovieClip](components.MovieClip) objects within each other (you can combine them with objects of other types) and animate each [MovieClip](components.MovieClip) individually.
You can select multiple [MovieClip](components.MovieClip) objects at once and edit and preview their animations as a group.
Synchronization of animated objects is achieved by placing labels with the same names in them, allowing all [MovieClip](components.MovieClip) objects with the specified label to start playing the required animation synchronously when the [gotoLabelRecursive](components.MovieClip#gotolabelrecursive-labelname--string) method is called on the root animation object. This approach allows flexibly combining animations by creating specific labels only for part of the nested objects.

[<- Previous page](editor.Prefabs.md)
[Next page ->](editor.Scenes.md)

## Related topics:

[Game Editor Interface](editor.Overview)

[Callback Editor](editor.Properties#call)

```

```
