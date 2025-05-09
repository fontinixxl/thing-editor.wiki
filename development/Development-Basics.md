General Information for Javascript Developer
==================

Basic Concepts of Thing-Editor
---------------------------------

Thing-Editor is a visual editor for developing game projects. All game projects available for opening in the editor are located in the *games* folder, created during the installation of Thing-Editor according to the [instructions](https://github.com/Megabyteceer/thing-editor#installation).

In each project's folder, there is a [project settings file thing-project.json](ProjectSettings), the source code of game components, and game resources.

The main modules that make up the game are [scenes](#scene), [prefabs](#prefab), [fader](Development-Basics#fader), and [modal objects](#modals). Each of the listed concepts is ultimately a structure assembled from building blocks - [Components](Components-Overview). One of the components is the root, and the others are nested in it as a tree, as child objects. The main task of *Thing-Editor* is to edit such hierarchical structures and edit the properties of each building block - the component contained in such a structure.

<a id="scene" class="anchor" href="#scene" aria-hidden="true"></a>
#### Game Scene
*Game Scene* - the main block of the game displayed on the screen.
Each game scene can be either a game level where the main game events occur, or a game menu, splash screen, or another separate place of action.
At any given time, only one scene is displayed on the screen, and the player transitions between scenes during the game's execution. Creation/deletion/opening of existing scenes is done in the [Scenes Window](editor.Scenes).
The content of each scene is stored as a file with the extension *.scene.json* in the project's */scenes/* folder.

<a id="prefab" class="anchor" href="#prefab" aria-hidden="true"></a>
#### Prefab
*Prefab* - a game block (piece of a scene, template) saved in the [prefab library](Development-Basics#prefab) under a specific name. A prefab consists of one root component and nested children. It serves as a template for multiple uses in the game code or game engine. Creation/deletion/editing of existing prefabs is done in the [Prefabs Window](Development-Basics#prefab).
In the game, prefabs are used both through special components (such as [Spawner](components.Spawner) or [PrefabReference](components.PrefabReference), which refer to the prefab specified in the editable properties) and from *javascript* code (method [Lib.loadPrefab](Lib#libloadprefabprefabname--string)).

The content of each prefab is stored as a file with the extension *.prefab.json* in the project's */prefabs/* folder.

<a id="fader" class="anchor" href="#fader" aria-hidden="true"></a>
#### Fader
*Fader* - a transition effect between scenes. The fader is a [Prefab](Development-Basics#prefab) that is automatically added to the screen over the scene before transitioning to a new scene and disappears from the screen after the new scene is displayed. To ensure a smooth transition between scenes, the fader should contain an animation of smooth appearance (closing the entire scene with an opaque area) and an animation of smooth disappearance, under which the new scene will smoothly open for the player. The removal of the current scene from the screen and the addition of a new scene occurs when the fader completely covers the screen.

Since some scenes may require loading additional game resources (sounds or textures), the fader is used as a loading screen for scene resources.

[More about creating faders](Development-Basics#fader-flow).

<a id="modals" class="anchor" href="#modals" aria-hidden="true"></a>
#### Modal Object
*Modal Object* - a screen object displayed over the scene and located outside the scene hierarchy. While the modal object is on the screen, the scene's game logic update is stopped, and it becomes unavailable for player clicks.
Multiple modal objects can be displayed, one on top of another, with only the topmost modal object having game logic updates and being available for player clicks.

> Modal objects are used to display game pop-ups, game messages. Since the appearance of a pop-up can be unpredictable for actions occurring on the scene, the scene under the pop-up is frozen. To enable such a complete freeze of the scene, the [Delay.delay](components.Delay#delaydelay-callback--function-delayframes--number-container--displayobject--gamecurrentcontainer) method should be used to create delays instead of the standard *Javascript* method *setTimeout* and [SceneLinkedRequest](components.SceneLinkedRequest) for sending network requests. When the game scene is frozen, these too are frozen.

<a id="flow" class="anchor" href="#flow" aria-hidden="true"></a>
Scene and Modal Object Management
---------------------------------
<a id="scenes-stack" class="anchor" href="#scenes-stack" aria-hidden="true"></a>
#### Scene Stack

The player's transition between [scenes](Development-Basics#scene) in Thing-Engine is based on a *scene stack*. When a new scene is opened, the current scene is not completely removed but is hidden from the game screen and placed in the stack as the top value.
When the current scene is closed, the top (last placed in it) scene is taken from the stack and displayed on the screen. Thus, the player delves into scenes nested within each other when opening each new scene and returns back to the root scene when closing the current scene. The root scene cannot be closed.
For transitions between scenes, the methods [game.showScene](Game#showscene-scenename-string-fadertype--string--faderdefault), [game.closeCurrentScene](Game#closecurrentscene-fadertype--string--faderdefault), [game.replaceScene](Game#replacescene-scenename-string-fadertype--string--faderdefault), [game.closeAllScenes](Game#closeallscenes-fadertype--string--faderdefault) are used, which can be called both from *javascript* and bound to a button press on the game screen (component [Button onClick](components.Button#onclick)).

#### Modal Object Lifecycle

After the [modal object](Development-Basics#modals) is added to the screen by calling the method [game.showModal](Game#showmodal-displayobject--string--displayobject-callback--function), it is immediately placed on the game screen, and the current scene is frozen. The animation of the smooth appearance of the modal object, if necessary, should be implemented in the modal object itself by wrapping it or its visible objects in animated [MovieClip](components.MovieClip) components. When hiding the modal object using the method [game.hideModal](Game#hidemodal-displayobject--displayobject--null), the game scene is immediately unfrozen, and the modal object is smoothly removed from the screen by reducing its transparency [alpha](components.Container#alpha) to zero.

If a scene transition is called while the modal object is displayed, the transition [fader](Development-Basics#fader) is immediately added to the screen over the modal object and hides the scene along with all modal objects. At the moment of transition between scenes, all modal objects are removed from the screen, and the new scene opens free of modal objects.
<a id="fader-flow" class="anchor" href="#fader-flow" aria-hidden="true"></a>
#### Fader Lifecycle

When a scene transition is called, the fader is added to the screen over the scene. The animation of the smooth hiding of the scene should be implemented in the fader itself by wrapping it or its visible objects in animated [MovieClip](components.MovieClip) components. After the scene is hidden, the fader should stop and call the method *game.faderShoot*. At this point, the current scene is removed from the screen, the new scene is added to the screen, and the resources of the new scene are loaded. As soon as the resources are loaded, the method gotoLabelRecursive('hide fader') is called for the fader, which starts all animations available in the fader from the label *'hide fader'*. The label should point to the fader hiding animation, and at the end of the animation, the method *game.faderEnd* should be called, indicating that the fader can be removed from the screen. The fader is then immediately removed.

Examples of fader implementations can be found in the test project [thing-project-example](https://github.com/Megabyteceer/thing-project-example), which is installed along with Thing-Editor in the [installation instructions](/Megabyteceer/thing-editor#installation).

[<- Previous Page](ProjectSettings)
[Next Page ->](Custom-Components)

Related Topics:
----------------------------
[Development of Custom Components](Custom-Components)

[Components](Components-Overview)