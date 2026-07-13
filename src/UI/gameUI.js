import { createMenu } from './menuUI';

// DONE: Make error checks before starting the game
// DONE: Make a header title and a errorText
// DONE: Make the grid for the two players
// DONE: Hide the ships of the opponent's grid
// DONE: Make different colors for a hit and a miss
// DONE: Make the computer take turn
// DONE: Make the errorText update with each hit
// DONE: Output the game condition after the game is over
// DONE: Make the grid not clickable after the game is over
// DONE: Make a button to return to the menu
// DONE: Make the player vs player game mode

export function createGame(gameWindow, gameType) {
  if (
    gameType.player1.board.ships.length < 5 ||
    (gameType.type === 'Player VS Player' &&
      gameType.player2.board.ships.length < 5)
  ) {
    const errorText = gameWindow.querySelector('.error-text');
    errorText.textContent = 'Place all the ships first';
    return;
  }

  if (gameType.type === 'Player VS Player') {
    createTransitionWindow('Start Game');
  }

  gameWindow.replaceChildren();

  const battleWindow = document.createElement('div');
  battleWindow.classList.add('battle-window');

  const header = createHeader(gameType);
  const playerTurn = createPlayerTurnText();
  const gameText = createGameText();
  const battlefield = createBattlefield(gameType);
  const returnButton = createReturnBtn();

  battleWindow.append(header, playerTurn, gameText, battlefield, returnButton);
  gameWindow.append(battleWindow);
}

function createHeader(gameType) {
  const header = document.createElement('h1');
  header.classList.add('game-header');
  header.textContent = gameType.type;

  return header;
}

function createPlayerTurnText() {
  const text = document.createElement('p');
  text.classList.add('player-turn');
  text.textContent = 'Player 1 Turn';

  return text;
}

function createGameText() {
  const text = document.createElement('p');
  text.classList.add('game-text');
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
    'true'
  );

  box.append(player1Grid, player2Grid);
  return box;
}

function createGrid(gameType, player, cellName, hide = 'false') {
  const gridBox = document.createElement('div');
  gridBox.classList.add('grid-box');
  gridBox.dataset.hide = hide;
  const isHidden = gridBox.dataset.hide === 'true';

  for (let i = 0; i < 10; i++) {
    for (let j = 0; j < 10; j++) {
      const gridCell = document.createElement('div');
      gridCell.classList.add(cellName);
      gridCell.dataset.row = i;
      gridCell.dataset.col = j;
      gridBox.append(gridCell);

      if (!isHidden && player.board.grid[i][j].ship)
        gridCell.classList.add('ship-placed');
    }
  }

  // Pass the handler to itself to be able to remove the Eventlistener
  const handler = (e) => handleTurnSequence(e, gameType, gridBox, handler);
  gridBox.addEventListener('click', handler);

  return gridBox;
}

function handleTurnSequence(e, gameType, gridBox, handler) {
  if (gameType.getWinner()) return;
  if (gridBox.dataset.hide === 'false') return;
  if (!e.target.matches('[class$="-cell"]')) return;
  if (e.target.classList.contains('hit')) return;
  if (e.target.classList.contains('missed')) return;

  if (gameType.type === 'Player VS Computer') {
    // 1. Remove clicking (after the first click)
    gridBox.removeEventListener('click', handler);

    // 2. Execute the attack
    playerAttackLogic(e, gameType, gameType.player1, gameType.player2);

    // 3. Make the computer take its turn
    setTimeout(() => {
      computerAttackLogic(gameType);

      // 4. Return the clicking again after the time ends
      gridBox.addEventListener('click', handler);
    }, 2000);
  } else {
    if (gridBox.matches(':has(.player2-cell)')) {
      playerAttackLogic(e, gameType, gameType.player1, gameType.player2);
    }
    if (gridBox.matches(':has(.player1-cell)')) {
      playerAttackLogic(e, gameType, gameType.player2, gameType.player1);
    }

    setTimeout(() => {
      createTransitionWindow();
      updateGrid(gameType);
    }, 2000);
  }
}

function playerAttackLogic(e, gameType, attacker, attacked) {
  const x = Number(e.target.dataset.col);
  const y = Number(e.target.dataset.row);
  const gameText = document.querySelector('.game-text');
  const hitLines = [
    'Direct hit! The enemy hull is breached!',
    "Boom! That's a confirmed strike on the target.",
    'Smoke on the horizon! You knocked out a section.',
    'Target acquired and compromised! Keep the pressure on.',
  ];
  const missLines = [
    'Splash! Just an expensive way to wake up the fish.',
    'Nothing but open ocean. Adjust your coordinates.',
    'A swing and a miss! The enemy remains unscathed.',
    "Shell tracked... but it's a wide miss.",
  ];
  const randomIndex = Math.floor(Math.random() * 4);

  if (gameType.getWinner()) return;

  attacker.attack(x, y, attacked);
  if (attacked.board.grid[y][x].hit) {
    e.target.classList.add('hit');
    gameText.textContent = hitLines[randomIndex];
  }
  if (attacked.board.grid[y][x].missed) {
    e.target.classList.add('missed');
    gameText.textContent = missLines[randomIndex];
  }
  if (gameType.getWinner()) {
    gameText.textContent = `${gameType.getWinner().name} Wins!`;
  }
}

function computerAttackLogic(gameType) {
  const gridBox = document.querySelector('.grid-box:has(.player1-cell)');
  const gameText = document.querySelector('.game-text');
  const hitLines = [
    "Warning: We've been hit! Assess the damage!",
    'Alert! The computer managed to find our hull!',
    'Direct impact sustained! Engineering, report!',
    "Ouch! The enemy's radar is locking onto us.",
  ];
  const missLines = [
    "Close one! The enemy's shells splashed harmlessly nearby.",
    "They're firing blind! No damage sustained.",
    "A swing and a miss from the AI. We're safe... for now.",
    'Radar reports a clean miss! Keep moving!',
  ];
  const randomIndex = Math.floor(Math.random() * 4);

  if (gameType.getWinner()) return;

  const coordinates = gameType.player2.randomAttack(gameType.player1);
  const targetCell = gridBox.querySelector(
    `[data-row="${coordinates[1]}"][data-col="${coordinates[0]}"]`
  );

  if (gameType.player1.board.grid[coordinates[1]][coordinates[0]].hit) {
    targetCell.classList.add('hit');
    gameText.textContent = hitLines[randomIndex];
  }
  if (gameType.player1.board.grid[coordinates[1]][coordinates[0]].missed) {
    targetCell.classList.add('missed');
    gameText.textContent = missLines[randomIndex];
  }
  if (gameType.getWinner()) {
    gameText.textContent = `${gameType.getWinner().name} Wins!`;
  }
}

function updateGrid(gameType) {
  const player1Grid = document.querySelector('.grid-box:has(.player1-cell)');
  const player2Grid = document.querySelector('.grid-box:has(.player2-cell)');
  const playerTurn = document.querySelector('.player-turn');

  for (let i = 0; i < 10; i++) {
    for (let j = 0; j < 10; j++) {
      const player1Cell = player1Grid.querySelector(
        `[data-row="${i}"][data-col="${j}"]`
      );
      const player2Cell = player2Grid.querySelector(
        `[data-row="${i}"][data-col="${j}"]`
      );

      const hasShipP1 = !!gameType.player1.board.grid[i][j].ship;
      const hasShipP2 = !!gameType.player2.board.grid[i][j].ship;

      if (hasShipP1) player1Cell.classList.toggle('ship-placed');
      if (hasShipP2) player2Cell.classList.toggle('ship-placed');
    }
  }

  const isP1Hidden = player1Grid.dataset.hide === 'true';

  player1Grid.dataset.hide = isP1Hidden ? 'false' : 'true';
  player2Grid.dataset.hide = isP1Hidden ? 'true' : 'false';

  if (isP1Hidden) {
    playerTurn.textContent = `${gameType.player1.name} Turn`;
  } else {
    playerTurn.textContent = `${gameType.player2.name} Turn`;
  }
}

function createReturnBtn() {
  const btn = document.createElement('button');
  btn.classList.add('return-btn');
  btn.textContent = 'Return';
  btn.addEventListener('click', () => showExitDialog());

  return btn;
}

function showExitDialog() {
  const dialog = document.createElement('dialog');
  dialog.classList.add('exit-dialog');

  const dialogText = document.createElement('p');
  dialogText.textContent = 'Are you sure you want to exit?';

  const buttons = createDialogBtns(dialog);

  dialog.append(dialogText, buttons);
  document.body.appendChild(dialog);
  dialog.showModal();
}

function createDialogBtns(dialog) {
  const buttons = document.createElement('div');
  buttons.classList.add('dialog-buttons');

  const no = createNoBtn(dialog);
  const yes = createYesBtn(dialog);

  buttons.append(no, yes);
  return buttons;
}

function createYesBtn(dialog) {
  const btn = document.createElement('button');
  const gameWindow = document.querySelector('.game-window');
  btn.textContent = 'Yes';
  btn.addEventListener('click', () => {
    dialog.close();
    dialog.remove();
    createMenu(gameWindow);
  });

  return btn;
}

function createNoBtn(dialog) {
  const btn = document.createElement('button');
  btn.textContent = 'No';
  btn.addEventListener('click', () => {
    dialog.close();
    dialog.remove();
  });

  return btn;
}

function createTransitionWindow(text = 'Handle the screen to the next player') {
  const box = document.createElement('div');
  box.classList.add('transition-window');
  box.textContent = text;

  box.addEventListener('click', () => {
    document.body.removeChild(box);
  });

  document.body.appendChild(box);
}
