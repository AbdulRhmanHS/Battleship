export class Ship {
  constructor(length) {
    this.size = length;
    this.hitNum = 0;
    this.destroyed = false;
  }

  // DONE: Make hit function
  // Increases the number of ‘hits’ in your ship
  hit() {
    if (this.isSunk()) return;
    this.hitNum++;
  }

  // DONE: Make isSunk function
  // Calculates whether a ship is considered sunk based on its length and the number of hits it has received
  isSunk() {
    this.destroyed = this.hitNum === this.size;
    return this.destroyed;
  }
}

// TODO: Make the Gameboard class
// Places ships at specific coordinates by calling the ship factory or class
export class Gameboard {
  constructor() {}

  // TODO: Make receiveAttack function
  // Takes a pair of coordinates, determines whether or not the attack hit a ship and then sends the ‘hit’ function
  // to the correct ship, or records the coordinates of the missed shot
  receiveAttack() {}
}

// TODO: Make player class
// There will be two types of players in the game, ‘real’ players and ‘computer’ players.
// Each player object should contain its own gameboard.
export class Player {
  constructor() {}
}
