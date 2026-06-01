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
      occupied: false,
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
        expect(gameboard.grid[0][i].occupied).toBeTruthy();
      }
    });

    test('should place a ship vertically on the grid', () => {
      const ship = new Ship(3);
      gameboard.placeShip(0, 0, ship, 'v');

      for (let i = 0; i < ship.size; i++) {
        expect(gameboard.grid[i][0].occupied).toBeTruthy();
      }
    });

    test('should leave the rest of the grid points unoccupied', () => {
      const ship = new Ship(3);
      gameboard.placeShip(0, 0, ship, 'h');

      for (let i = 0; i < ship.size; i++) {
        expect(gameboard.grid[0][i + 3].occupied).toBeFalsy();
      }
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
  });
});
