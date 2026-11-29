

- kinematicPosition: This type of body isn't pushed by gravity or other objects. You directly tell it "move here," and it moves. This gives you complete control, with no interference from physics engine "inertia."

- computeColliderMovement: You tell Rapier "I want to move in this direction," and it tells you "okay, but you can only move this far because a wall is blocking you."

- scrollInput damping: After you stop scrolling, the character doesn't immediately freeze, but slowly stops. This simulates a "slowing down after running" feel.

# camera flow 
-  The camera position is "character position + offset." lerp is linear interpolation, making the camera chase smoothly rather than instantly teleporting. delta * 5 controls the follow speed; the larger the value, the tighter the follow.