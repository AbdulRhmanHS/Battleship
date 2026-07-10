import { createMenu } from './menuUI';
import { createGame } from './gameUI';

// DONE: Create a condition for only one player to place ships (Player VS Computer)
// DONE: Make the ships appear on the screen
// DONE: Make a way to choose a ship and put it on the grid by clicking
// DONE: Make the orientation appear on the screen
// DONE: Add a way to remove the ship
// DONE: Make the ship appear before placement on hovering
// DONE: Make a start game button and apply its function
// DONE: Create a condition for two players to place their ships (Player VS Player)

export function createPositioningWindow(gameWindow, gameType, player) {
  gameWindow.replaceChildren();

  const placementState = { selectedShip: null, shipIndex: null };

  const positioningWindow = document.createElement('div');
  positioningWindow.classList.add('positioning-window');

  const header = createHeader();
  const errorText = createErrorText();
  const shipsBox = createShipsBox(player, placementState);
  const orientationBox = createOrientationBox();
  const grid = createGrid(
    player,
    placementState,
    errorText,
    shipsBox,
    orientationBox
  );
  const buttons = createButtons(gameWindow, gameType, errorText);

  positioningWindow.append(
    header,
    errorText,
    shipsBox,
    orientationBox,
    grid,
    buttons
  );
  gameWindow.append(positioningWindow);
}

function createHeader() {
  const header = document.createElement('h1');
  header.textContent = 'Place your ships';

  return header;
}

function createErrorText() {
  const text = document.createElement('p');
  text.classList.add('error-text');
  text.textContent = '';
  return text;
}

function createShipsBox(player, placementState) {
  const box = document.createElement('div');
  box.classList.add('ships-box');

  player.ships.forEach((ship, index) => {
    const shipButton = document.createElement('button');
    shipButton.classList.add('ship-button');
    shipButton.dataset.index = index;
    shipButton.textContent = `${ship.name} (${ship.size})`;

    shipButton.addEventListener('click', () => {
      const currentlySelected = box.querySelector('.ship-selected');
      const placedShip = shipButton.classList.contains('placed-ship');

      if (currentlySelected) {
        currentlySelected.classList.remove('ship-selected');
      }
      if (!placedShip) {
        placementState.selectedShip = ship;
        placementState.shipIndex = index;
        shipButton.classList.add('ship-selected');
      } else {
        shipButton.classList.remove('placed-ship');
        removeChosenShip(ship, player);
      }
    });

    box.append(shipButton);
  });

  return box;
}

function createOrientationBox() {
  const box = document.createElement('div');
  box.classList.add('orientation-box');

  const label = document.createElement('label');
  label.htmlFor = 'orientation';
  label.textContent = 'Orientation: ';

  const select = document.createElement('select');
  select.id = 'orientation';
  select.name = 'orientation';

  const option1 = new Option('Horizontal', 'h');
  const option2 = new Option('Vertical', 'v');

  select.append(option1, option2);
  box.append(label, select);

  return box;
}

function createGrid(
  player,
  placementState,
  errorText,
  shipsBox,
  orientationBox
) {
  const gridBox = document.createElement('div');
  gridBox.classList.add('grid-box');

  for (let i = 0; i < 10; i++) {
    for (let j = 0; j < 10; j++) {
      const gridCell = document.createElement('div');
      gridCell.classList.add('grid-cell');
      gridCell.dataset.row = i;
      gridCell.dataset.col = j;
      gridBox.append(gridCell);
    }
  }

  const selectEl = orientationBox.querySelector('#orientation');

  gridBox.addEventListener('click', (e) =>
    placeChosenShip(
      e,
      player,
      placementState,
      errorText,
      shipsBox,
      gridBox,
      selectEl
    )
  );

  gridBox.addEventListener('mouseover', (e) =>
    handleShipHoverEffect(e, placementState, gridBox, selectEl, true)
  );

  gridBox.addEventListener('mouseout', (e) =>
    handleShipHoverEffect(e, placementState, gridBox, selectEl, false)
  );

  return gridBox;
}

function placeChosenShip(
  e,
  player,
  placementState,
  errorText,
  shipsBox,
  gridBox,
  selectEl
) {
  if (!e.target.classList.contains('grid-cell')) return;

  const ship = placementState.selectedShip;
  const index = placementState.shipIndex;
  const shipButton = shipsBox.querySelector(`[data-index="${index}"]`);
  const startRow = Number(e.target.dataset.row);
  const startCol = Number(e.target.dataset.col);

  // DONE: Update the memory data
  try {
    errorText.replaceChildren();
    player.positionShip(startCol, startRow, ship, selectEl.value);

    for (let k = 0; k < ship.size; k++) {
      const row = selectEl.value === 'h' ? startRow : startRow + k;
      const col = selectEl.value === 'h' ? startCol + k : startCol;

      const targetCell = gridBox.querySelector(
        `[data-row="${row}"][data-col="${col}"]`
      );
      if (targetCell) {
        targetCell.classList.add('ship-placed');
        targetCell.classList.remove('ship-hover');
      }
    }

    if (shipButton) {
      shipButton.classList.remove('ship-selected');
      shipButton.classList.add('placed-ship');
    }

    placementState.selectedShip = null;
    placementState.shipIndex = null;
  } catch (error) {
    errorText.textContent = error.message;
  }
}

function removeChosenShip(ship, player) {
  let coordinates = player.board.removeShip(ship);

  const gridBox = document.querySelector('.grid-box');

  coordinates.forEach((c) => {
    const targetCell = gridBox.querySelector(
      `[data-row="${c.y}"][data-col="${c.x}"]`
    );
    if (targetCell) targetCell.classList.remove('ship-placed');
  });
}

function handleShipHoverEffect(
  e,
  placementState,
  gridBox,
  selectEl,
  isHovering
) {
  if (!placementState.selectedShip) return;

  const ship = placementState.selectedShip;
  const startRow = Number(e.target.dataset.row);
  const startCol = Number(e.target.dataset.col);
  const isHorizontal = selectEl.value === 'h';

  for (let i = 0; i < ship.size; i++) {
    const row = isHorizontal ? startRow : startRow + i;
    const col = isHorizontal ? startCol + i : startCol;

    const targetCell = gridBox.querySelector(
      `[data-row="${row}"][data-col="${col}"]`
    );
    if (targetCell) {
      // .toggle() with a forced boolean adds if true, removes if false
      targetCell.classList.toggle('ship-hover', isHovering);
    }
  }
}

function createButtons(gameWindow, gameType, errorText) {
  const buttonsBox = document.createElement('div');
  buttonsBox.classList.add('buttons-box');

  if (
    gameType.type === 'Player VS Player' &&
    gameType.player1.board.ships.length !== 5
  ) {
    const nextPlayerBtn = createNextPlayerBtn(gameWindow, gameType);
    const returnBtn = createReturnBtn(gameWindow);

    buttonsBox.append(returnBtn, nextPlayerBtn);
  } else {
    const startGameBtn = createStartGameBtn(gameWindow, gameType, errorText);
    const returnBtn = createReturnBtn(gameWindow);

    buttonsBox.append(returnBtn, startGameBtn);
  }
  return buttonsBox;
}

function createStartGameBtn(gameWindow, gameType, errorText) {
  const btn = document.createElement('button');
  btn.classList.add('start-game-btn');
  btn.textContent = 'Start Game';

  btn.addEventListener('click', () =>
    createGame(gameWindow, gameType, errorText)
  );

  return btn;
}

function createNextPlayerBtn(gameWindow, gameType) {
  const btn = document.createElement('button');
  btn.classList.add('next-player-btn');
  btn.textContent = 'Next Player';

  const errorText = document.querySelector('.error-text');

  btn.addEventListener('click', () => {
    if (gameType.player1.board.ships.length < 5) {
      errorText.textContent = 'Place all the ships first';
      return;
    }
    createPositioningWindow(gameWindow, gameType, gameType.player2);
  });

  return btn;
}

function createReturnBtn(gameWindow) {
  const btn = document.createElement('button');
  btn.classList.add('return-btn');
  btn.textContent = 'Return';
  btn.addEventListener('click', () => createMenu(gameWindow));

  return btn;
}
