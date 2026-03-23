namespace SpriteKind {
    export const victim = SpriteKind.create()
    export const hoop = SpriteKind.create()
}
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    projectile = sprites.createProjectileFromSprite(img`
        . . . . . b b b b b b . . . . . 
        . . . b b 9 9 9 9 9 9 b b . . . 
        . . b b 9 9 9 9 9 9 9 9 b b . . 
        . b b 9 d 9 9 9 9 9 9 9 9 b b . 
        . b 9 d 9 9 9 9 9 1 1 1 9 9 b . 
        b 9 d d 9 9 9 9 9 1 1 1 9 9 9 b 
        b 9 d 9 9 9 9 9 9 1 1 1 9 9 9 b 
        b 9 3 9 9 9 9 9 9 9 9 9 1 9 9 b 
        b 5 3 d 9 9 9 9 9 9 9 9 9 9 9 b 
        b 5 3 3 9 9 9 9 9 9 9 9 9 d 9 b 
        b 5 d 3 3 9 9 9 9 9 9 9 d d 9 b 
        . b 5 3 3 3 d 9 9 9 9 d d 5 b . 
        . b d 5 3 3 3 3 3 3 3 d 5 b b . 
        . . b d 5 d 3 3 3 3 5 5 b b . . 
        . . . b b 5 5 5 5 5 5 b b . . . 
        . . . . . b b b b b b . . . . . 
        `, mySprite, 0, -150)
    netballisstillhere = true
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.hoop, function (sprite, otherSprite) {
    info.changeScoreBy(1)
    sprites.destroy(projectile, effects.rings, 500)
    netballisstillhere = false
})
let projectile: Sprite = null
let netballisstillhere = false
let mySprite: Sprite = null
mySprite = sprites.create(img`
    . . . . . f f 4 4 f f . . . . . 
    . . . . f 5 4 5 5 4 5 f . . . . 
    . . . f e 3 3 3 3 3 3 e f . . . 
    . . f b 3 3 3 3 3 3 3 3 b f . . 
    . . f 3 3 3 3 3 3 3 3 3 3 f . . 
    . f 3 3 3 3 3 3 3 3 3 3 3 3 f . 
    . f b 3 3 3 3 3 3 3 3 3 3 b f . 
    . f b b 3 3 3 3 3 3 3 3 b b f . 
    . f b b b b b b b b b b b b f . 
    f c b b b b b b b b b b b b c f 
    f b b b b b b b b b b b b b b f 
    . f c c b b b b b b b b c c f . 
    . . e 4 c f f f f f f c 4 e . . 
    . . e f b d b d b d b b f e . . 
    . . . f f 1 d 1 d 1 d f f . . . 
    . . . . . f f b b f f . . . . . 
    `, SpriteKind.Player)
mySprite.setPosition(77, 104)
mySprite.setVelocity(100, 0)
mySprite.setFlag(SpriteFlag.BounceOnWall, true)
let Netball_hoop = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . f f f f f f . . . . . . 
    . . . . f . . . . f f f . . . . 
    . . . f f . . . . . . f f . . . 
    . . f f . . . . . . . . f f . . 
    . . f . . . . . . . . . . f . . 
    . . f . . . . . . . . . . f . . 
    . f f . . . . . . . . . . f . . 
    . f . . . . . . . . . . . f . . 
    . f f . . . . . . . . . f f . . 
    . . f . . . . . . . . . f . . . 
    . . f f . . . . . . . f f . . . 
    . . . f f f f f f f f f . . . . 
    . . . . . . f f f . . . . . . . 
    . . . . . . f f f . . . . . . . 
    . . . . . . f f f . . . . . . . 
    `, SpriteKind.hoop)
Netball_hoop.setVelocity(50, 0)
Netball_hoop.setBounceOnWall(true)
info.setLife(4)
netballisstillhere = false
scene.setBackgroundImage(assets.image`background`)
game.onUpdateInterval(500, function () {
    if (netballisstillhere == (true && projectile.y < 2)) {
        info.changeLifeBy(-1)
        netballisstillhere = false
    }
})
