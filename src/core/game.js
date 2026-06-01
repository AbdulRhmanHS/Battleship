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
export class Gameboard {
  constructor(x, y) {
    this.grid = [...Array(y)].map(() =>
      [...Array(x)].map(() => ({
        hit: false,
        missed: false,
        ship: null,
      }))
    );
  }

  // DONE: Make the function throw an error if the ship length exceeds the grid layout
  // Places ships at specific coordinates by calling the ship factory or class
  placeShip(x, y, ship, orientation = 'h') {
    if (orientation !== 'h' && orientation !== 'v') {
      throw new Error('No valid orientation specified');
    }

    if (
      x + ship.size > this.grid[0].length ||
      y + ship.size > this.grid.length
    ) {
      throw new RangeError('The ship exceeded the grid');
    }

    for (let i = 0; i < ship.size; i++) {
      if (orientation === 'h') {
        this.grid[y][x + i].ship = ship;
      } else {
        this.grid[y + i][x].ship = ship;
      }
    }
  }

  // DONE: Make receiveAttack function
  // Takes a pair of coordinates, determines whether or not the attack hit a ship and then sends the ‘hit’ function
  // to the correct ship, or records the coordinates of the missed shot
  receiveAttack(x, y) {
    const cell = this.grid[y][x];
    if (cell.hit || cell.missed) return;

    if (!cell.ship) {
      cell.missed = true;
    } else {
      cell.hit = true;
      cell.ship.hit();
    }
  }

  // TODO: Make reportSunkShips function
  // Reports whether or not all of the gameboard ships have been sunk.
  reportSunkShips() {}
}

// TODO: Make player class
// There will be two types of players in the game, ‘real’ players and ‘computer’ players.
// Each player object should contain its own gameboard.
export class Player {
  constructor() {}
}
