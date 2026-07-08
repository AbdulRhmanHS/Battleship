/* We have to take the gameType object from the positioningWindow and implement the game mechanics here */

// DONE: Make error checks before starting the game
// DONE: Make a header title and a dialogue
// DONE: Make the grid for the two players
// DONE: Hide the ships of the opponent's grid
// DONE: Make different colors for a hit and a miss
// DONE: Make the computer take turn
// TODO: Make the dialogue update with each hit
// TODO: Output the game condition after the game is over
// TODO: Make the grid not clickable after the game is over
// TODO: Make a button to return to the menu
// TODO: Make the player vs player game mode

export function createGame(gameWindow, gameType, dialogue) {
  if (gameType.player1.board.ships.length < 5) {
    dialogue.textContent = 'Place all the ships first';
    return;
  }

  gameWindow.replaceChildren();

  const battleWindow = document.createElement('div');
  battleWindow.classList.add('battle-window');

  const header = createHeader(gameType);
  const gameText = createGameText();
  const battlefield = createBattlefield(gameType);
  const buttons = createButtons();

  battleWindow.append(header, gameText, battlefield, buttons);
  gameWindow.append(battleWindow);
}

function createHeader(gameType) {
  const header = document.createElement('h1');
  header.textContent = gameType.type;

  return header;
}

function createGameText() {
  const text = document.createElement('p');
  text.textContent = 'Make your first hit';

  return text;
}

function createBattlefield(gameType) {
  const box = document.createElement('div');
  box.classList.add('battlefield');

  const player1Grid = createGrid(gameType, gameType.player1, 'player1-cell');
  const player2Grid = createGrid(
    gameType,
    gameType.player2,
    'player2-cell',
    true
  );

  box.append(player1Grid, player2Grid);
  return box;
}

function createGrid(gameType, player, cellName, hide = false) {
  const gridBox = document.createElement('div');
  gridBox.classList.add('grid-box');

  for (let i = 0; i < 10; i++) {
    for (let j = 0; j < 10; j++) {
      const gridCell = document.createElement('div');
      gridCell.classList.add(cellName);
      gridCell.dataset.row = i;
      gridCell.dataset.col = j;
      gridBox.append(gridCell);

      if (!hide && player.board.grid[i][j].ship)
        gridCell.classList.add('ship-placed');
    }
  }

  if (hide) {
    // Pass the handler to itself to be able to remove the Eventlistener
    const handler = (e) => handleTurnSequence(e, gameType, gridBox, handler);
    gridBox.addEventListener('click', handler);
  }

  return gridBox;
}

function handleTurnSequence(e, gameType, gridBox, handler) {
  // This checks if the element has any class ending with '-cell' or is already hit
  if (!e.target.matches('[class$="-cell"]')) return;
  if (e.target.classList.contains('hit')) return;
  if (e.target.classList.contains('missed')) return;

  // 1. Remove clicking (after the first click)
  gridBox.removeEventListener('click', handler);

  // 2. Execute the attack
  playerAttackLogic(e, gameType);

  // 3. Make the computer take its turn
  setTimeout(() => {
    computerAttackLogic(gameType);

    // 4. Return the clicking again after the time ends
    gridBox.addEventListener('click', handler);
  }, 1500);
}

function playerAttackLogic(e, gameType) {
  const x = Number(e.target.dataset.col);
  const y = Number(e.target.dataset.row);

  gameType.player1.attack(x, y, gameType.player2);
  if (gameType.player2.board.grid[y][x].hit) e.target.classList.add('hit');
  if (gameType.player2.board.grid[y][x].missed)
    e.target.classList.add('missed');
}

function computerAttackLogic(gameType) {
  const coordinates = gameType.player2.randomAttack(gameType.player1);
  const gridBox = document.querySelector('.grid-box:has(.player1-cell)');
  const targetCell = gridBox.querySelector(
    `[data-row="${coordinates[1]}"][data-col="${coordinates[0]}"]`
  );

  if (gameType.player1.board.grid[coordinates[1]][coordinates[0]].hit)
    targetCell.classList.add('hit');
  if (gameType.player1.board.grid[coordinates[1]][coordinates[0]].missed)
    targetCell.classList.add('missed');
}

function createButtons() {}
