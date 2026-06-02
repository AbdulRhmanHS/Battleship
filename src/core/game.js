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
    return this.hitNum >= this.size;
  }
}

// DONE: Make the Gameboard class
export class Gameboard {
  constructor(x, y) {
    this.grid = [...Array(y)].map(() =>
      [...Array(x)].map(() => ({
        hit: false,
        missed: false,
        ship: null,
      }))
    );

    this.ships = [];
  }

  // DONE: Make the function throw an error if the ship length exceeds the grid layout
  // DONE: Prevent ships collision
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
      if (orientation === 'h' && !this.grid[y][x + i].ship) {
        this.grid[y][x + i].ship = ship;
      } else if (orientation === 'v' && !this.grid[y + i][x].ship) {
        this.grid[y + i][x].ship = ship;
      } else {
        throw new Error('Ships cannot collide');
      }
    }

    if (this.ships.length < 5 && !this.ships.includes(ship)) {
      this.ships.push(ship);
    } else if (this.ships.includes(ship)) {
      throw new Error('Ship already exists');
    } else {
      throw new Error('Maximum number of ships is 5');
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

  // DONE: Make reportSunkShips function
  // Reports whether or not all of the gameboard ships have been sunk.
  reportSunkShips() {
    return this.ships.every((ship) => {
      return ship.isSunk();
    });
  }
}

// TODO: Make player class
// There will be two types of players in the game, ‘real’ players and ‘computer’ players.
// Each player object should contain its own gameboard.
export class Player {
  constructor() {}
}
