import { Ship } from './game';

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
