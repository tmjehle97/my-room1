import Phaser from 'phaser';

class RoomScene extends Phaser.Scene {
  create() {
    // The character: a circle at the middle of the room
    this.player = this.add.circle(400, 300, 20, 0xff8800);

    // When you tap or click anywhere, walk there
    this.input.on('pointerdown', (pointer) => {
      // Stop any walk that is already happening
      this.tweens.killTweensOf(this.player);

      // Work out how far away the tap is
      const distance = Phaser.Math.Distance.Between(
        this.player.x, this.player.y, pointer.x, pointer.y
      );

      const speed = 200; // pixels per second. Bigger = faster.

      // Slide the circle there smoothly
      this.tweens.add({
        targets: this.player,
        x: pointer.x,
        y: pointer.y,
        duration: (distance / speed) * 1000,
        ease: 'Linear',
      });
    });
  }
}

new Phaser.Game({
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  backgroundColor: '#4a90d9', // the flat-color room
  parent: 'game',
  scale: {
    mode: Phaser.Scale.FIT, // shrinks the 800x600 room to fit your screen
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  scene: RoomScene,
});