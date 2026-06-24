const gameWindow = document.querySelector('.game-window');

export const positioningWindowHandler = () => {
  gameWindow.replaceChildren();
  createPositioningWindow(gameWindow);
};

function createPositioningWindow(gameWindow) {
  const positioningWindow = document.createElement('div');
  positioningWindow.classList.add('positioning-window');

  const grid = createGrid();
  const startGameBtn = createStartGameBtn();

  positioningWindow.append(grid, startGameBtn);
  gameWindow.append(positioningWindow);
}

function createGrid() {}

function createStartGameBtn() {}
