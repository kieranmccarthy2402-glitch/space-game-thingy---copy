// --- Refactored MakeCode Arcade Game: Space Defender ---

let projectile: Sprite = null
let ship: Sprite = null

// 1. Setup Space Scene and Environment
scene.setBackgroundColor(15) // Pitch black space
effects.starField.startScreenEffect() // Moving stars background
info.setLife(3)
info.setScore(0)

// 2. Create Player Spaceship
ship = sprites.create(img`
    . . . . . . . a . . . . . . . . 
    . . . . . . a a a . . . . . . . 
    . . . . . . a 9 a . . . . . . . 
    . . . . . a a 9 a a . . . . . . 
    . . . . . a 9 9 9 a . . . . . . 
    . . . . a a 9 8 9 a a . . . . . 
    . . . . a 9 8 8 8 9 a . . . . . 
    . . . a a 9 8 8 8 9 a a . . . . 
    . . a a 9 9 8 8 8 9 9 a a . . . 
    . a a 9 9 9 9 9 9 9 9 9 a a . . 
    a a a a a a 2 2 2 a a a a a a . 
    a 4 4 a a 2 5 5 5 2 a a 4 4 a . 
    . 4 4 . a 2 5 2 5 2 a . 4 4 . . 
    . . . . . 2 2 . 2 2 . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
`, SpriteKind.Player)

// Set full 8-way movement controls
ship.setPosition(80, 110)
controller.moveSprite(ship, 90, 90)
ship.setStayInScreen(true)

// 3. Weapon System: Shoot Lasers with the 'A' Button (Spacebar on PC)
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    // Spawn projectile just above the ship
    projectile = sprites.createProjectileFromSprite(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . 4 . . . . . . . . 
        . . . . . . 4 5 4 . . . . . . . 
        . . . . . . 4 5 4 . . . . . . . 
        . . . . . . 4 5 4 . . . . . . . 
        . . . . . . 4 5 4 . . . . . . . 
        . . . . . . 4 5 4 . . . . . . . 
        . . . . . . 4 5 4 . . . . . . . 
        . . . . . . 4 5 4 . . . . . . . 
        . . . . . . 4 5 4 . . . . . . . 
        . . . . . . 4 5 4 . . . . . . . 
        . . . . . . 4 5 4 . . . . . . . 
        . . . . . . 4 5 4 . . . . . . . 
        . . . . . . 4 5 4 . . . . . . . 
        . . . . . . . 4 . . . . . . . . 
        . . . . . . . . . . . . . . . . 
    `, ship, 0, -150) // Shoots straight up quickly
    music.pewPew.play()
})

// 4. Game Loop: Spawn Asteroids and Fuel Cells
game.onUpdateInterval(700, function () {
    let obstacle: Sprite = null

    // Standard random range (1 to 100) instead of percentChance
    if (Math.randomRange(1, 100) <= 75) {
        // 75% Chance: Spawn an Asteroid
        obstacle = sprites.create(img`
            . . . . . . e e e e . . . . . . 
            . . . . e e 4 4 4 4 e e . . . . 
            . . . e 4 4 4 4 d d 4 4 e . . . 
            . . e 4 4 d d d d d d 4 4 e . . 
            . e 4 4 d d d d d d d d 4 4 e . 
            . e 4 d d d d d d d d d d 4 e . 
            e 4 4 d d d d d d d d d d 4 4 e 
            e 4 d d d d d d d d d d d d 4 e 
            e 4 d d d d d d d d d d d d 4 e 
            e 4 4 d d d d d d d d d d 4 4 e 
            . e 4 d d d d d d d d d d 4 e . 
            . e 4 4 d d d d d d d d 4 4 e . 
            . . e 4 4 d d d d d d 4 4 e . . 
            . . . e 4 4 4 4 4 4 4 4 e . . . 
            . . . . e e 4 4 4 4 e e . . . . 
            . . . . . . e e e e . . . . . . 
        `, SpriteKind.Enemy)
        obstacle.vy = Math.randomRange(70, 130)
    } else {
        // 25% Chance: Spawn a Green Fuel Cell
        obstacle = sprites.create(img`
            . . . . . . . . . . . . . . . . 
            . . . . . 7 7 7 7 7 7 . . . . . 
            . . . . 7 7 7 7 7 7 7 7 . . . . 
            . . . 7 7 1 1 1 1 1 1 7 7 . . . 
            . . 7 7 1 1 7 7 7 7 1 1 7 7 . . 
            . . 7 7 1 7 7 7 7 7 7 1 7 7 . . 
            . . 7 7 1 7 7 7 7 7 7 1 7 7 . . 
            . . 7 7 1 7 7 7 7 7 7 1 7 7 . . 
            . . 7 7 1 7 7 7 7 7 7 1 7 7 . . 
            . . 7 7 1 7 7 7 7 7 7 1 7 7 . . 
            . . 7 7 1 7 7 7 7 7 7 1 7 7 . . 
            . . 7 7 1 1 7 7 7 7 1 1 7 7 . . 
            . . . 7 7 1 1 1 1 1 1 7 7 . . . 
            . . . . 7 7 7 7 7 7 7 7 . . . . 
            . . . . . 7 7 7 7 7 7 . . . . . 
            . . . . . . . . . . . . . . . . 
        `, SpriteKind.Food)
        obstacle.vy = 60
    }

    // Position hazards randomly at the top line of the screen
    obstacle.setPosition(Math.randomRange(8, 152), 0)
    obstacle.setFlag(SpriteFlag.AutoDestroy, true)
})

// 5. Overlap Handling & Collision Rules

// Laser hits Asteroid
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprite.destroy()
    otherSprite.destroy(effects.disintegrate, 200)
    info.changeScoreBy(5)
    music.smallCrash.play()
})

// Player crashes into Asteroid
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    otherSprite.destroy(effects.blizzard, 200)
    info.changeLifeBy(-1)
    music.bigCrash.play()
    scene.cameraShake(5, 250)
})

// Player collects Fuel Cell
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    otherSprite.destroy()
    info.changeScoreBy(15)
    music.powerUp.play()
})

