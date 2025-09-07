const controls = document.getElementById('controls');
const grid = document.getElementById('grid');

// Create button
const gridSizeBtn = document.createElement('button');
gridSizeBtn.textContent = 'Set Grid Size';
gridSizeBtn.style.fontSize = '16px';
gridSizeBtn.style.margin = '8px';
controls.prepend(gridSizeBtn);

// Click handler
gridSizeBtn.addEventListener('click', function() {
  const input = prompt('Enter grid size (1-256):');
  const size = parseInt(input, 10);

  if (isNaN(size) || size < 1 || size > 256) {
    alert('Please enter a number between 1 and 64');
    return;
  }

  createGrid(size);
});

// Create grid function
function createGrid(size) {
  grid.innerHTML = '';
  grid.style.display = 'grid';
  grid.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
  grid.style.gap = '1px';
  grid.style.backgroundColor = '#333';
  grid.style.padding = '10px';

  for (let i = 0; i < size * size; i++) {
    const square = document.createElement('div');
    square.style.backgroundColor = 'white';
    square.style.paddingBottom = '100%'; // aspect-ratio hack
    square.style.backgroundColor = 'white';
    square.style.transition = 'background-color 0.1s';

    square.addEventListener('mouseover', () => {
      square.style.backgroundColor = 'hotpink';
    });

    grid.appendChild(square);
  }
}

// Initial grid
createGrid(16);