# Battleship Game

A battleship game inspired by The Odin Project course.

## ABSTRACT

A battleship is a turn-based game 1v1 or 1 vs computer. Each player should have 5 ships and distribute them over a 10x10
grid representing the sea, with only one shot per turn

## GAME RULES

1. Each player have 5 ships.
   1. Carrier which occupies 5 grid points
   2. Battleship with 4 grid points
   3. Cruiser with 3 grid points
   4. Submarine with 3 grid points
   5. Destroyer with 2 grid points
2. Players can distribute their ships randomly across a 10x10 grid.
3. Each player have one shot for one grid point per turn.
4. No player can see the location of the ships of the other player.
5. The goal is to destroy all the opponent ships by targeting their locations blindly.

## GAME MECHANICS

- The grid size is no bigger than 10x0.
- No ship can overlap another ship in its grid location.
- Any ship can be put vertically or horizontally.
- Each shot is marked with a certain color.
- No marked gird point can be shot again.
- If the shot has hit a ship it should be marked with a red color.
- If the game is 1v1 each player can pass their turn by a pause screen so that he don't see the other player's ships.
- If the shot was missed a screen message should output "Missed!" with a certain color.
- If the shot hit the ship a screen message should output "Hit!!!" with a different color.

## STAGES

1. The game should have a start menu.
   - Menu options should be: play 1v1, play vs computer.
2. Show the grid to distribute the ships.
3. The gameplay stage.
4. End menu showing two options: play again, or return to main menu.

## CODING PROCEDURE

- [ ] Start making the game implicitly by making each function and testing it.
- [ ] Make a console version of it to see if it's working (If it will add additional difficulty ignore this step).
- [ ] Make some simple Tertis-game UI of it.
- [ ] Apply the mechanics till the game reaches near final development.
- [ ] Make better UI for the menu and the ships and the HUD.
