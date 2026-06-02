import { Ship, Gameboard } from './game';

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
