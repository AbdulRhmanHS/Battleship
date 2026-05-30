class Ship {
  constructor(length) {
    this.size = length;
    this.hitNum = 0;
    this.destroyed = false;
  }

  hit() {
    // TODO: Make hit function that increases the number of ‘hits’ in your ship
  }

  isSunk() {
    // TODO: Make isSunk function that calculates whether a ship is considered sunk based on its length and the number of
    // hits it has received
  }
}

class Gameboard {
  constructor() {
    // TODO: Make the Gameboard class place ships at specific coordinates by calling the ship factory or class
  }

  receiveAttack() {
    // TODO: receiveAttack function that takes a pair of coordinates, determines whether or not the attack hit a ship and
    // then sends the ‘hit’ function to the correct ship, or records the coordinates of the missed shot
  }
}

class Player {
  constructor() {
    // TODO: Make player class
    // There will be two types of players in the game, ‘real’ players and ‘computer’ players.
    // Each player object should contain its own gameboard.
  }
}
