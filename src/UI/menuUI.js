import { Game, playerVsComputer, playerVsPlayer } from '../core/game';
import { createPositioningWindow } from './positioningUI';

export function createMenu(gameWindow) {
  gameWindow.replaceChildren(); // Clear everything first

  const menuContainer = document.createElement('div');
  menuContainer.classList.add('menu');

  const header = createHeader();
  const playerVsComputer = addPlayerVsComputerBtn(gameWindow);
  const playerVsPlayer = addPlayerVsPlayerBtn(gameWindow);

  menuContainer.append(header, playerVsComputer, playerVsPlayer);
  gameWindow.append(menuContainer);
}

function createHeader() {
  const header = document.createElement('h1');
  header.textContent = 'Battleship Game';

  return header;
}

function addPlayerVsComputerBtn(gameWindow) {
  const btn = document.createElement('button');
  btn.classList.add('player-vs-computer-button');

  // Auto computer choice
  const gameType = new Game(playerVsComputer);
  gameType.player2.autoPositionShips();

  // Player choice
  btn.addEventListener('click', () =>
    createPositioningWindow(gameWindow, gameType, gameType.player1)
  );

  btn.textContent = 'Player VS Computer';
  return btn;
}

function addPlayerVsPlayerBtn(gameWindow) {
  const btn = document.createElement('button');
  btn.classList.add('player-vs-player-button');

  const gameType = new Game(playerVsPlayer);
  btn.addEventListener('click', () =>
    createPositioningWindow(gameWindow, gameType, gameType.player1)
  );

  btn.textContent = 'Player VS Player';
  return btn;
}
