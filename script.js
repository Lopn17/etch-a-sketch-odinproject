
// Load Board
const container = document.getElementById('container');
let grid = 16;

function loadBoard(num) {
    container.innerHTML = '';
    for (let index = 0; index < num * num; index++) {
        const div = document.createElement('div');
        div.id = 'divId';
        let gridHeight = 400 / num;
        let gridWidth = 600 / num;
        div.setAttribute('style', `border:1px solid grey;box-sizing:border-box;height:${gridHeight}px;width:${gridWidth}px;`);
        container.appendChild(div);
        div.addEventListener('mouseenter', () => {
            div.style.backgroundColor = 'black';
        });

        // Erase button
        const btnErase = document.getElementById('erase-btn');
        btnErase.addEventListener('click', () => {
            div.addEventListener('mouseenter', () => {
                div.style.backgroundColor = 'white';
            });
        });

        // Black button
        const btnBlack = document.getElementById('black-btn');
        btnBlack.addEventListener('click', () => {
            div.addEventListener('mouseenter', () => {
                div.style.backgroundColor = 'black';
            });
        });

        // Gradient button
        const btnGrad = document.getElementById('gradient-btn');
        div.dataset.count = 0;
        btnGrad.addEventListener('click', () => {
            
            div.addEventListener('mouseenter', () => {
                if (div.dataset.count == 0) {
                    div.style.backgroundColor = '#dbdbdb';
                } else if (div.dataset.count == 1) {
                    div.style.backgroundColor = '#b8b8b8';
                } else if (div.dataset.count == 2) {
                    div.style.backgroundColor = '#898989';
                } else if (div.dataset.count == 3) {
                    div.style.backgroundColor = '#444444';
                } else if (div.dataset.count == 4) {
                    div.style.backgroundColor = '#0A0A0A';
                } else{
                    div.style.backgroundColor = 'black';
                }
                if (div.dataset.count < 6) {
                    div.dataset.count++;
                }
                console.log(div.dataset.count)
            });
        });

        // Rainbow button
        const btnRainbow = document.getElementById('rainbow-btn');
        const colors = [
            "rgb(255, 51, 102)",   // Neon Red / Hot Pink
            "rgb(0, 191, 255)",    // Deep Sky Blue
            "rgb(255, 235, 59)",   // Electric Yellow
            "rgb(0, 255, 204)",    // Vibrant Cyan / Teal
            "rgb(186, 104, 255)",  // Bright Orchid Purple
            "rgb(255, 127, 36)",   // Bright Sunset Orange
            "rgb(57, 255, 20)",    // Neon Lime Green
            "rgb(255, 110, 0)",    // Intense Pumpkin Orange
            "rgb(52, 190, 255)",   // Vibrant Sky Blue
            "rgb(224, 224, 224)"   // Light Silver Gray (Brighter than Asbestos Gray)
        ];
        btnRainbow.addEventListener('click', () => {
            div.addEventListener('mouseenter', () => {
                div.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

            });
        });

        // Custom button
        const btnCustom = document.getElementById('custom-btn');
        const inputCustomCol = document.getElementById('custom-input');
        btnCustom.addEventListener('click', () => {
            div.addEventListener('mouseenter', () => {
                div.style.backgroundColor = inputCustomCol.value;
            });
        });
    }
}

loadBoard(grid);

// Reset Button
const btnReset = document.getElementById('reset-btn');
btnReset.addEventListener('click', () => {
    loadBoard(grid);
});

// Resize Button
const resInp = document.getElementById('resize-inp');
const resBtn = document.getElementById('resize-btn');

resBtn.addEventListener('click', () => {
    if (resInp.value > 0 && resInp.value < 101) {
        let grid = resInp.value;
        loadBoard(grid);
    }
});



