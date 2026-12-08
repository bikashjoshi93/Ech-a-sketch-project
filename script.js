const sketchPad = document.querySelector('.sketchpad');
const sizeBtn = document.querySelector('.size-btn');
const resetBtn = document.querySelector('.reset');
const eraseBtn = document.querySelector('.erase');
const randomColorBtn = document.querySelector('.random-color')
let currentSize = 16;
let currentColor = 'black';

function createGrid (gridSize) {
    sketchPad.innerHTML = '';
    let squareSize = 100 / gridSize;
    for(let i = 0; i < gridSize * gridSize; i++) {
        const sketchGrid = document.createElement('div');
        sketchGrid.classList.add('sketch-grid');
        sketchGrid.style.width = `${squareSize}%`;
        sketchGrid.style.height = `${squareSize}%`;
        sketchPad.appendChild(sketchGrid); 
        
    }
}

    sketchPad.addEventListener('mouseover', (e) => {
        if(e.target.classList.contains('sketch-grid')){
            e.target.style.backgroundColor = currentColor;
        };
});

sizeBtn.addEventListener('click', () => {
    let userInput = prompt('insert size between 16 - 100');
    let newSize = parseInt(userInput);

    if(newSize === isNaN || newSize < 16 || newSize > 100) {
        alert('invalid input, insert number between 16 - 100')
    } else {
        currentSize = newSize
       createGrid(currentSize);

    }
});

resetBtn.addEventListener('click', (e) => {
    sketchPad.textContent = '';
    currentColor = 'black';
    randomColorBtn.textContent = 'Random Color';
    createGrid(currentSize);
})

eraseBtn.addEventListener('click', () => {
    if(currentColor === 'black') {
        currentColor = '';
        eraseBtn.textContent = 'Draw';
    } else {
        currentColor = 'black';
        eraseBtn.textContent = 'Erase';
    }
});

randomColorBtn.addEventListener('click', () => {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    let randomColor = `rgb(${r}, ${g}, ${b})`;
    if(currentColor === 'black') {
        currentColor = randomColor;
        randomColorBtn.textContent = 'Black';

    } else {
        currentColor = 'black';
        randomColorBtn.textContent = 'Random Color';
    }
})




createGrid(16);

