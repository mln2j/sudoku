import { ipcRenderer } from 'electron';

function makeGrid(size = 9) {
  const container = document.getElementById('sudoku-grid');
  if (!container) return;
  container.innerHTML = '';
  
  for (let row = 0; row < size; row++) {
    const divRow = document.createElement('div');
    divRow.className = 'row';
    for (let col = 0; col < size; col++) {
      const cell = document.createElement('input');
      cell.type = 'text';
      cell.maxLength = 1;
      cell.className = 'cell';
      divRow.appendChild(cell);
    }
    container.appendChild(divRow);
  }
}

makeGrid();

ipcRenderer.on('nova-igra', () => makeGrid());
ipcRenderer.on('set-size', () => {
  const sizeStr = prompt('Veličina grida: 4, 6, 9', '9');
  const size = parseInt(sizeStr ?? '9');
  if ([4, 6, 9].includes(size)) makeGrid(size);
});
