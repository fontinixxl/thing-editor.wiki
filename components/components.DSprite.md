# [components](Components-Overview) : ![Component Icon](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/dsprite.png) DSprite

Inherits from [Sprite](components.Sprite), and includes all its properties.

**DSprite** - dynamic sprite. In addition to the properties of a regular sprite, DSprite has speed properties [xSpeed](#xSpeed), [ySpeed](#ySpeed), [rSpeed](#rSpeed), which are often useful in game development. These properties are responsible for the linear movement of the sprite on the screen and its continuous rotation. Essentially, game development comes down to managing the position (x, y) of sprites on the screen according to a specific algorithm, and managing speed (xSpeed, ySpeed) opens up more possibilities. Having information about the current speed of an object allows you to influence its position while maintaining current inertia, which is very important for smooth animation.

An additional difference of _DSprite_ from [Sprite](components.Sprite) is the position of its pivot point. In _DSprite_ it is located in the center, while in _Sprite_ it is in the top left corner.

## Editable properties:

#### xSpeed

Type: [Number](Fields-Overview#Number)

The value of this property is added to the [x](components.Container#x) property of the sprite every frame. Thus, if you set the value _xSpeed_ = 1 and start the game, the sprite will move to the right at a speed of 1 pixel per frame (60 pixels per second). By changing the value of _xSpeed_ we control the speed and direction of its movement. 0 will stop the sprite.

---

#### ySpeed

Type: [Number](Fields-Overview#Number)

The value of this property is added to the [y](components.Container#y) property of the sprite every frame. Thus, if you set the value _ySpeed_ = 1 and start the game, the sprite will move upward at a speed of 1 pixel per frame (60 pixels per second). By changing the value of _ySpeed_ we control the speed and direction of its movement. 0 will stop the sprite.

Very often _ySpeed_ is used for the gravity effect. If you increase ySpeed by one every frame (ySpeed += 1), the sprite will start moving downward with acceleration. An example of such an effect can be seen in the component ['Bunny'](https://github.com/Megabyteceer/thing-project-example/blob/master/src/game-objects/bunny.js), which inherits from DSprite and extends its [update](Custom-Components#update) method. The JavaScript line

```javascript
this.ySpeed += this.gravity;
```

is responsible for gravity. The editable property _gravity_ available in _Bunny_ allows you to set the gravitational force that will accelerate it downward. The rest of the code in the _update_ method is responsible for bouncing off the floor (the speed on the y-axis at the moment of bounce changes to the opposite _ySpeed _= -1;\*), the ceiling, and moving left/right.

---

#### rSpeed

Type: [Number](Fields-Overview#Number)

The value of this property is added to the [rotation](components.Container#rotation) property of the sprite every frame. Thus, if you set the value _rSpeed_ = 0.01 and start the game, the sprite will rotate clockwise at a speed of 0.01 radians per frame (0.6 radians per second). By changing the value of _rSpeed_ we control the speed and direction of the sprite's rotation. 0 will stop the rotation.

[<- Previous page](components.Sprite.md)
[Next page ->](components.MovieClip.md)

## Related topics:

[Properties inherited from Sprite](components.Sprite#image)

[Components](Components-Overview)

[Editable fields](Fields-Overview)

```

```
