controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (steve.tileKindAt(TileDirection.Center, sprites.castle.tileGrass2)) {
        tiles.setTileAt(tiles.getTileLocation(0, 0), sprites.castle.tilePath5)
    }
})
let steve: Sprite = null
steve = sprites.create(sprites.castle.heroWalkFront1, SpriteKind.Player)
controller.moveSprite(steve)
tiles.setCurrentTilemap(tilemap`level1`)
scene.cameraFollowSprite(steve)
tiles.setTileAt(tiles.getTileLocation(0, 0), sprites.castle.tileGrass2)
