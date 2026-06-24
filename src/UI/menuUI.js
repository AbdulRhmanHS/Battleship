import { positioningWindowHandler } from './positioningUI';

export function createMenu(gameWindow) {
  const menuContainer = document.createElement('div');
  menuContainer.classList.add('menu');

  const playerVsComputer = addPlayerVsComputerBtn();
  const playerVsPlayer = addPlayerVsPlayerBtn();

  menuContainer.append(playerVsComputer, playerVsPlayer);
  gameWindow.append(menuContainer);
}

function addPlayerVsComputerBtn() {
  const btn = document.createElement('button');
  btn.classList.add('player-vs-computer-button');
  btn.addEventListener('click', positioningWindowHandler);

  btn.textContent = 'Player VS Computer';
  return btn;
}

function addPlayerVsPlayerBtn() {
  const btn = document.createElement('button');
  btn.classList.add('player-vs-player-button');
  btn.addEventListener('click', positioningWindowHandler);

  btn.textContent = 'Player VS Player';
  return btn;
}
