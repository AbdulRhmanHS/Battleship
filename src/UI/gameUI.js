/* We have to take the gameType object from the positioningWindow and implement the game mechanics here */

// DONE: Make error checks before starting the game
// DONE: Make a header title and a dialogue
// TODO: Make the grid for the two players
// TODO: Hide the ships of the opponent's grid
// TODO: Make different colors for a hit and a miss
// TODO: Make the dialogue update with each hit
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
  const twoGrids = createTwoGrids();
  const buttons = createButtons();

  battleWindow.append(header, gameText, twoGrids, buttons);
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

function createTwoGrids() {}

function createButtons() {}
