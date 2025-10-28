const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

canvas.width = 800;
canvas.height = 400;

const n = 10;
let array = [];

const squares = [];
const margin = 20; // Reduced margin for more central positioning
const availableWidth = canvas.width - margin * 2;

const colors = ['#D35400', '#2471A3', '#F39C12',
                '#B2BABB', '#138D75', '#52BE80',
                '#BB8FCE', '#555555', '#bcf60c',
                '#fabebe'];

const squareColors = [];

// Initialize array and colors
for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    squareColors.push(colors[i % colors.length]);
    array.push(Math.floor(Math.random() * 101)); // Random numbers between 0 and 100
}

// Shuffle array and colors
for (let i = 0; i < array.length; i++) {
    const j = Math.floor(Math.random() * array.length);
    [array[i], array[j]] = [array[j], array[i]];
    [squareColors[i], squareColors[j]] = [squareColors[j], squareColors[i]];
}

const squareSize = Math.min(availableWidth / (n * 1.8), canvas.height * 0.7); // Increased square size and reduced spacing
const spacing = (availableWidth - squareSize * n) / (n - 1); // Adjusted spacing for closer squares

// Calculate the y-position to center the squares
const yPosition = canvas.height / 2 + squareSize / 4;

for (let i = 0; i < array.length; i++) {
    const x = margin + (squareSize + spacing) * i + squareSize / 2;
    squares[i] = new Square(x, yPosition, squareSize, squareColors[i], array[i]);
}

const bird = new Bird(
    { x: squares[0].loc.x, y: squares[0].loc.y - squareSize / 2 - 20 },
    { x: squares[1].loc.x, y: squares[1].loc.y - squareSize / 2 - 20 },
    canvas.height * 0.20
);

const moves = bubbleSort(array);
moves.shift();

let tweenLength = 100; // Default value

document.getElementById('speed').addEventListener('change', (event) => {
    tweenLength = parseInt(event.target.value, 10);
});

const startTime = new Date().getTime();

animate();

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let changed = false;
    for (let i = 0; i < squares.length; i++) {
        changed = squares[i].draw(ctx) || changed;
    }

    changed = bird.draw(ctx) || changed;

    if (new Date().getTime() - startTime > 1000 && !changed && moves.length > 0) {
        const nextMove = moves.shift();
        const [i, j] = nextMove.indices;
        if (nextMove.type == "swap") {
            squares[i].moveTo(squares[j].loc, tweenLength);
            squares[j].moveTo(squares[i].loc, tweenLength);
            bird.moveTo(
                { x: squares[j].loc.x, y: squares[j].loc.y - squareSize / 2 - 10 },
                { x: squares[i].loc.x, y: squares[i].loc.y - squareSize / 2 - 10 },
                false, tweenLength, true // Set highlight to true
            );
            [squares[i], squares[j]] = [squares[j], squares[i]];
        } else { // bird is moving
            bird.moveTo(
                { x: squares[i].loc.x, y: squares[i].loc.y - squareSize / 2 - 10 },
                { x: squares[j].loc.x, y: squares[j].loc.y - squareSize / 2 - 10 },
                true, tweenLength
            );
        }
    }

    requestAnimationFrame(animate);
}

function bubbleSort(array) {
    const moves = [];
    let n = array.length;
    let swapped;
    
    for (let i = 0; i < n - 1; i++) {
        swapped = false;
        
        for (let j = 0; j < n - i - 1; j++) {
            moves.push({
                indices: [j, j + 1],
                type: "comparison"
            });
            
            if (array[j] > array[j + 1]) {
                swapped = true;
                
                // Swap elements
                [array[j], array[j + 1]] = [array[j + 1], array[j]];
                
                moves.push({
                    indices: [j, j + 1],
                    type: "swap"
                });
            }
        }
        
        // If no two elements were swapped, the array is sorted
        if (!swapped) break;
    }
    
    return moves;
}