import {
  Ship,
  Gameboard,
  Player,
  realPlayer,
  computerPlayer,
  Game,
  playerVsPlayer,
} from './game';

describe('Ship', () => {
  describe('hit', () => {
    test('Increases the the hit number of the ship by 1', () => {
      const ship = new Ship(3);
      expect(ship.hitNum).toEqual(0);

      ship.hit();

      expect(ship.hitNum).toEqual(1);
    });

    test('Increases the the hit number of the ship multiple times', () => {
      const ship = new Ship(4);
      expect(ship.hitNum).toEqual(0);

      for (let i = 0; i < 4; i++) {
        ship.hit();
      }

      expect(ship.hitNum).toEqual(4);
    });

    test('Stops when the hits exceed the size of the ship', () => {
      const ship = new Ship(4);
      expect(ship.hitNum).toEqual(0);

      for (let i = 0; i < 10; i++) {
        ship.hit();
      }

      expect(ship.hitNum).toEqual(4);
    });
  });

  describe('isSunk', () => {
    test('Should return true if a ship is sunk based on its length and received hits', () => {
      const ship = new Ship(5);

      for (let i = 0; i < 5; i++) {
        ship.hit();
      }

      expect(ship.isSunk()).toBeTruthy();
    });

    test('Should return false if a ship is not sunk based on its length and received hits', () => {
      const ship = new Ship(5);

      for (let i = 0; i < 3; i++) {
        ship.hit();
      }

      expect(ship.isSunk()).toBeFalsy();
    });
  });
});

describe('Gameboard', () => {
  let gameboard;

  beforeEach(() => {
    gameboard = new Gameboard(10, 10);
  });

  test('should return the point object with its properties', () => {
    expect(gameboard.grid[0][0]).toEqual({
      hit: false,
      missed: false,
      ship: null,
    });
  });

  // DONE: Check if the ship collision error leaves the remaining not collided parts of the ship
  describe('placeShip', () => {
    test('should throw an Error when specifying a wrong orientation', () => {
      const ship = new Ship(3);

      expect(() => gameboard.placeShip(0, 0, ship, 'x')).toThrow(
        new Error('No valid orientation specified')
      );
    });

    test('should place a ship horizontally on the grid', () => {
      const ship = new Ship(3);
      gameboard.placeShip(0, 0, ship, 'h');

      for (let i = 0; i < ship.size; i++) {
        expect(gameboard.grid[0][i].ship).toEqual(ship);
      }
    });

    test('should place a ship vertically on the grid', () => {
      const ship = new Ship(3);
      gameboard.placeShip(0, 0, ship, 'v');

      for (let i = 0; i < ship.size; i++) {
        expect(gameboard.grid[i][0].ship).toEqual(ship);
      }
    });

    test('should leave the rest of the grid points unoccupied', () => {
      const ship = new Ship(3);
      gameboard.placeShip(0, 0, ship, 'h');

      for (let i = 0; i < ship.size; i++) {
        expect(gameboard.grid[0][i + 3].ship).toBeNull();
      }
    });

    test('should push the ship to the class ships attribute array', () => {
      const ship1 = new Ship(3);
      const ship2 = new Ship(4);

      expect(() => gameboard.placeShip(0, 0, ship1, 'h')).not.toThrow();
      expect(() => gameboard.placeShip(0, 1, ship2, 'v')).not.toThrow();

      expect(gameboard.ships[0]).toEqual(ship1);
      expect(gameboard.ships[1]).toEqual(ship2);
    });

    test('should throw an error if ships collide', () => {
      const ship1 = new Ship(3);
      const ship2 = new Ship(4);

      gameboard.placeShip(0, 0, ship1, 'h');
      expect(() => gameboard.placeShip(1, 0, ship2, 'v')).toThrow(
        new Error('Ships cannot collide')
      );
    });

    test('Check if the ship collision error does not leave the remaining not collided parts of the ship', () => {
      const ship1 = new Ship(3);
      const ship2 = new Ship(4);

      gameboard.placeShip(4, 0, ship1, 'h');

      try {
        gameboard.placeShip(2, 0, ship2, 'h');
      } catch {
        // We intentionally catch and ignore the error here so the test can continue!
      }

      expect(gameboard.grid[0][2].ship).toBeNull();
      expect(gameboard.grid[0][3].ship).toBeNull();
    });

    test('should throw an error when no ship is chosen', () => {
      expect(() => gameboard.placeShip(0, 0, null, 'h')).toThrow(
        new Error('Choose a ship first')
      );
    });

    test('should not place the same ship again', () => {
      const ship = new Ship(3);

      gameboard.placeShip(0, 0, ship, 'h');
      expect(() => gameboard.placeShip(3, 4, ship, 'v')).toThrow(
        new Error('Ship already exists')
      );
    });

    test('should throw an error if the ship crosses the grid boundaries by 1 point horizontally', () => {
      const ship = new Ship(4);

      expect(() => gameboard.placeShip(7, 0, ship, 'h')).toThrow(
        new RangeError('The ship exceeded the grid')
      );
    });

    test('should throw an error if the ship crosses the grid boundaries by more than 1 point horizontally', () => {
      const ship = new Ship(4);

      expect(() => gameboard.placeShip(9, 0, ship, 'h')).toThrow(
        new RangeError('The ship exceeded the grid')
      );
    });

    test('should throw an error if the ship crosses the grid boundaries by 1 point vertically', () => {
      const ship = new Ship(4);

      expect(() => gameboard.placeShip(0, 7, ship, 'v')).toThrow(
        new RangeError('The ship exceeded the grid')
      );
    });

    test('should throw an error if the ship crosses the grid boundaries by more than 1 point vertically', () => {
      const ship = new Ship(4);

      expect(() => gameboard.placeShip(0, 9, ship, 'v')).toThrow(
        new RangeError('The ship exceeded the grid')
      );
    });

    test('should throw an error if the ships are more than 5', () => {
      const myShips = [5, 4, 3, 3, 2, 2].map((val) => new Ship(val));

      gameboard.placeShip(0, 0, myShips[0], 'h');
      gameboard.placeShip(1, 3, myShips[1], 'h');
      gameboard.placeShip(2, 2, myShips[2], 'h');
      gameboard.placeShip(5, 4, myShips[3], 'v');
      gameboard.placeShip(3, 4, myShips[4], 'v');
      expect(() => gameboard.placeShip(8, 2, myShips[5], 'v')).toThrow(
        new Error('Maximum number of ships is 5')
      );
    });
  });

  describe('removeShip', () => {
    test('should remove one ship from the array', () => {
      const ship = new Ship(4);
      gameboard.placeShip(0, 0, ship, 'h');
      gameboard.removeShip(ship);

      expect(gameboard.ships.includes(ship)).toBeFalsy();
    });

    test('should remove one ship from the grid', () => {
      const ship = new Ship(4);
      gameboard.placeShip(0, 0, ship, 'h');
      gameboard.removeShip(ship);

      for (let i = 0; i < 4; i++) {
        expect(gameboard.grid[0][i].ship).toBeNull();
      }
    });

    test('should remove one ship and leave the other', () => {
      const ship1 = new Ship(4);
      const ship2 = new Ship(3);
      gameboard.placeShip(0, 0, ship1, 'h');
      gameboard.placeShip(0, 1, ship2, 'h');
      gameboard.removeShip(ship1);

      for (let i = 0; i < 4; i++) {
        expect(gameboard.grid[0][i].ship).toBeNull();
      }

      for (let i = 0; i < 3; i++) {
        expect(gameboard.grid[1][i].ship).toEqual(ship2);
      }

      expect(gameboard.ships.includes(ship1)).toBeFalsy();
      expect(gameboard.ships.includes(ship2)).toBeTruthy();
    });

    test('should return the coordinates of the ship', () => {
      const ship = new Ship(4);
      gameboard.placeShip(0, 0, ship, 'h');

      expect(gameboard.removeShip(ship)).toEqual([
        { x: 0, y: 0 },
        { x: 1, y: 0 },
        { x: 2, y: 0 },
        { x: 3, y: 0 },
      ]);
    });
  });

  describe('receiveAttack', () => {
    test('should mark the point as missed if there was no ship', () => {
      gameboard.receiveAttack(0, 0);
      expect(gameboard.grid[0][0].missed).toBeTruthy();
      expect(gameboard.grid[0][0].hit).toBeFalsy();
      expect(gameboard.grid[0][0].ship).toBeNull();
    });

    test('should do nothing if the point is already hit', () => {
      gameboard.receiveAttack(0, 0);
      gameboard.receiveAttack(0, 0);
      expect(gameboard.grid[0][0].missed).toBeTruthy();
      expect(gameboard.grid[0][0].hit).toBeFalsy();
      expect(gameboard.grid[0][0].ship).toBeNull();
    });

    test('should mark the point as hit if it has a ship', () => {
      const ship = new Ship(3);
      gameboard.placeShip(0, 0, ship, 'h');
      gameboard.receiveAttack(0, 0);

      expect(gameboard.grid[0][0].missed).toBeFalsy();
      expect(gameboard.grid[0][0].hit).toBeTruthy();
      expect(gameboard.grid[0][0].ship).toEqual(ship);
    });

    test('should increase the ship hit number', () => {
      const ship = new Ship(3);
      gameboard.placeShip(0, 0, ship, 'h');

      gameboard.receiveAttack(0, 0);
      expect(ship.hitNum).toEqual(1);

      gameboard.receiveAttack(1, 0);
      expect(ship.hitNum).toEqual(2);
    });

    test('should mark the ship as destroyed if it hit all of it', () => {
      const ship = new Ship(3);
      gameboard.placeShip(0, 0, ship, 'h');

      gameboard.receiveAttack(0, 0);
      gameboard.receiveAttack(1, 0);
      gameboard.receiveAttack(2, 0);

      expect(ship.isSunk()).toBeTruthy();
    });
  });

  describe('reportSunkShips', () => {
    test('should return true if all ships are destroyed', () => {
      const myShips = [5, 4, 3, 3, 2].map((val) => new Ship(val));

      gameboard.placeShip(0, 0, myShips[0], 'h');
      gameboard.placeShip(1, 3, myShips[1], 'h');
      gameboard.placeShip(2, 2, myShips[2], 'h');
      gameboard.placeShip(5, 4, myShips[3], 'v');
      gameboard.placeShip(3, 4, myShips[4], 'v');

      for (const ship of myShips) {
        for (let i = 0; i < ship.size; i++) {
          ship.hit();
        }
      }

      expect(gameboard.reportSunkShips()).toBeTruthy();
    });

    test('should return false if not all ships are destroyed', () => {
      const ship1 = new Ship(5);
      const ship2 = new Ship(4);

      gameboard.placeShip(0, 0, ship1, 'h');
      gameboard.placeShip(1, 3, ship2, 'h');

      for (let i = 0; i < ship1.size; i++) {
        ship1.hit();
      }

      expect(gameboard.reportSunkShips()).toBeFalsy();
    });
  });
});

// DONE: Each player has 5 ships
// DONE: Real Player attack
// DONE: Real Player ship positioning
// DONE: Computer random attack
// DONE: Computer auto ship positioning

describe('Player', () => {
  let player;
  let computer;

  beforeEach(() => {
    player = new Player(realPlayer);
    computer = new Player(computerPlayer);
  });

  test('Each player should have 5 ships', () => {
    expect(player.ships.length).toEqual(5);
    expect(computer.ships.length).toEqual(5);
  });

  describe('Real Player attack', () => {
    test('Should attack the opponent in the specified cell and mark the cell as missed', () => {
      player.attack(5, 5, computer);

      expect(computer.board.grid[5][5].missed).toBeTruthy();
      expect(computer.board.grid[5][5].hit).toBeFalsy();
    });

    test('Should mark the ship as hit if it got a hit and increase its hit number', () => {
      computer.board.placeShip(0, 0, computer.ships[0], 'h');
      player.attack(0, 0, computer);

      expect(computer.board.grid[0][0].hit).toBeTruthy();
      expect(computer.board.grid[5][5].missed).toBeFalsy();
      expect(computer.ships[0].hitNum).toEqual(1);
    });
  });

  describe('Real Player positionShip', () => {
    test('Should put the ship in the specified position', () => {
      player.positionShip(0, 0, player.ships[0], 'v');

      for (let i = 0; i < 5; i++) {
        expect(player.board.grid[i][0].ship).toEqual(player.ships[0]);
      }

      expect(player.board.grid[5][0].ship).toBeNull();
    });
  });

  describe('Computer randomAttack', () => {
    const getAttackedCells = (grid) => {
      let attackedCells = 0;

      grid.forEach((row) =>
        row.forEach((cell) => {
          if (cell.missed || cell.hit) attackedCells++;
        })
      );

      return attackedCells;
    };

    test('Should hit the player once', () => {
      computer.randomAttack(player);

      expect(getAttackedCells(player.board.grid)).toEqual(1);
    });

    test('Should hit the player more than once', () => {
      for (let i = 0; i < 20; i++) {
        computer.randomAttack(player);
      }

      expect(getAttackedCells(player.board.grid)).toEqual(20);
    });

    test('Should not exceed 100 hits', () => {
      for (let i = 0; i < 200; i++) {
        computer.randomAttack(player);
      }

      expect(getAttackedCells(player.board.grid)).toEqual(100);
    });
  });

  describe('Computer autoPositionShips', () => {
    test('Should put all the 5 ships in the grid', () => {
      computer.autoPositionShips();

      expect(computer.board.ships.length).toEqual(5);
    });

    test('autoPositionShips generates unique, randomized ship layouts for different players', () => {
      const computer1 = new Player(computerPlayer);
      const computer2 = new Player(computerPlayer);

      computer1.autoPositionShips();
      computer2.autoPositionShips();

      const layout1 = computer1.board.grid.map((row) =>
        row.map((cell) => (cell.ship ? cell.ship.size : null))
      );
      const layout2 = computer2.board.grid.map((row) =>
        row.map((cell) => (cell.ship ? cell.ship.size : null))
      );

      expect(layout1).not.toEqual(layout2);
    });
  });
});

describe('Game', () => {
  test('should record the game details', () => {
    const game = new Game(playerVsPlayer);

    game.player1.positionShip(0, 0, game.player1.ships[0], 'h');
    game.player2.positionShip(0, 0, game.player2.ships[0], 'h');

    game.player1.attack(0, 0, game.player2);
    game.player2.attack(1, 1, game.player1);

    expect(game.player2.board.grid[0][0].hit).toBeTruthy();
    expect(game.player2.board.grid[0][1].hit).toBeFalsy();
    expect(game.player1.board.grid[1][1].missed).toBeTruthy();
    expect(game.player1.board.grid[1][2].missed).toBeFalsy();
  });

  test('should report the winning player', () => {
    const game = new Game(playerVsPlayer);

    game.player1.positionShip(0, 0, game.player1.ships[0], 'h');
    game.player2.positionShip(0, 0, game.player2.ships[4], 'h');
    game.player1.attack(0, 0, game.player2);
    game.player1.attack(1, 0, game.player2);

    expect(game.getWinner()).toBe(game.player1);
  });
});
