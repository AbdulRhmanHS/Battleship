export class Ship {
  constructor(length, name = '') {
    this.size = length;
    this.name = name;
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
    // Error handling
    if (orientation !== 'h' && orientation !== 'v') {
      throw new Error('No valid orientation specified');
    }
    if (!ship) {
      throw new Error('Choose a ship first');
    }
    if (this.ships.includes(ship)) {
      throw new Error('Ship already exists');
    }
    if (
      (x + ship.size > this.grid[0].length && orientation === 'h') ||
      (y + ship.size > this.grid.length && orientation === 'v')
    ) {
      throw new RangeError('The ship exceeded the grid');
    }
    if (this.ships.length >= 5) {
      throw new Error('Maximum number of ships is 5');
    }

    // Scan the path for collision
    for (let i = 0; i < ship.size; i++) {
      if (orientation === 'h' && this.grid[y][x + i].ship) {
        throw new Error('Ships cannot collide');
      } else if (orientation === 'v' && this.grid[y + i][x].ship) {
        throw new Error('Ships cannot collide');
      }
    }

    // Final placement and tracking
    for (let i = 0; i < ship.size; i++) {
      if (orientation === 'h') {
        this.grid[y][x + i].ship = ship;
      } else {
        this.grid[y + i][x].ship = ship;
      }
    }

    this.ships.push(ship);
  }

  removeShip(ship) {
    let shipCoordinates = [];
    // Remove it from the array
    const index = this.ships.indexOf(ship);
    if (index !== -1) this.ships.splice(index, 1);

    // Remove it from the grid
    for (let i = 0; i < 10; i++) {
      for (let j = 0; j < 10; j++) {
        if (this.grid[i][j].ship === ship) {
          this.grid[i][j].ship = null;
          shipCoordinates.push({ x: j, y: i });
        }
      }
    }

    return shipCoordinates;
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

// DONE: Make player class
// There will be two types of players in the game, ‘real’ players and ‘computer’ players.
// Each player object should contain its own gameboard.
export class Player {
  constructor(type, name = '') {
    Object.assign(this, type);
    this.name = name;
    this.board = new Gameboard(10, 10);

    // Ships
    this.ships = [
      new Ship(5, 'Carrier'),
      new Ship(4, 'Battleship'),
      new Ship(3, 'Cruiser'),
      new Ship(3, 'Submarine'),
      new Ship(2, 'Destroyer'),
    ];

    // Track already hit cells for computer
    this.alreadyHit = new Set();
  }
}

// Player types
export const realPlayer = {
  attack(x, y, opponent) {
    opponent.board.receiveAttack(x, y);
  },

  positionShip(x, y, ship, shipOrientation) {
    this.board.placeShip(x, y, ship, shipOrientation);
  },
};

export const computerPlayer = {
  // DONE: Make randomAttack function for the computer player
  randomAttack(player) {
    let x = Math.floor(Math.random() * 10);
    let y = Math.floor(Math.random() * 10);

    while (this.alreadyHit.has(`${x},${y}`) && this.alreadyHit.size < 100) {
      x = Math.floor(Math.random() * 10);
      y = Math.floor(Math.random() * 10);
    }

    player.board.receiveAttack(x, y);
    this.alreadyHit.add(`${x},${y}`);

    return [x, y];
  },

  // DONE: Make autoPlaceShip function for the computer player
  autoPositionShips() {
    const orientations = ['h', 'v'];

    for (const ship of this.ships) {
      let isPlaced = false;

      while (!isPlaced) {
        const x = Math.floor(Math.random() * 10);
        const y = Math.floor(Math.random() * 10);

        const randomIndex = Math.floor(Math.random() * orientations.length);
        const randomOrientation = orientations[randomIndex];

        try {
          this.board.placeShip(x, y, ship, randomOrientation);
          isPlaced = true;
        } catch {
          // Intentionally ignore placement errors to force the while-loop to retry
        }
      }
    }
  },
};

// DONE: Make a game class
// It should be able to specify game type (e.g. Player vs Computer or Player vs Player)
// It should record the current battle details until anyone wins
// When it detects that all ships of any player are sunk, it should report the winning player
export class Game {
  constructor(type) {
    Object.assign(this, type());
    this.winner = null;
  }

  getWinner() {
    if (this.player1.board.reportSunkShips()) {
      this.winner = this.player2;
    } else if (this.player2.board.reportSunkShips()) {
      this.winner = this.player1;
    }

    return this.winner;
  }
}

// Game modes
export const playerVsComputer = () => ({
  type: 'Player VS Computer',
  player1: new Player(realPlayer, 'Player 1'),
  player2: new Player(computerPlayer, 'Computer'),
});

export const playerVsPlayer = () => ({
  type: 'Player VS Player',
  player1: new Player(realPlayer, 'Player 1'),
  player2: new Player(realPlayer, 'Player 2'),
});
