//vars
const form = document.querySelector('.phone-panel');
const digits = document.querySelectorAll('.digit');
const canvas = document.createElement('canvas');
Object.assign(canvas, {
    width: window.innerWidth,
    height: window.innerHeight,
    position: 'fixed',
    top: 0,
    left: 0,
    zIndex: 2,
});
document.body.appendChild(canvas);

const ctx = canvas.getContext('2d');
const obsize = 100;
const obspeed = 200;
const obcolor = '#A0C1D1';
const shapeList = ['circle', 'square', 'triangle'];
const shapeSelect = shapeList[Math.floor(Math.random() * shapeList.length)];

//shape functions
function drawCircle(x, y, obsize) {
    ctx.beginPath();
    ctx.arc(x, y, obsize / 2, 0, Math.PI * 2);
    ctx.fillStyle = obcolor;
    ctx.fill();
}

function drawSquare(x, y, obsize) {
    ctx.beginPath();
    ctx.rect(x - obsize / 2, y - obsize / 2, obsize, obsize);
    ctx.fillStyle = obcolor;
    ctx.fill();
}

function drawTriangle(x, y, obsize) {
    ctx.beginPath();
    ctx.moveTo(x, y - obsize / 2);
    ctx.lineTo(x - obsize / 2, y + obsize / 2);
    ctx.lineTo(x + obsize / 2, y + obsize / 2);
    ctx.closePath();
    ctx.fillStyle = obcolor;
    ctx.fill();
}

function drawShape() {
    if (shapeSelect === 'circle') {
        drawCircle(Math.random() * canvas.width, Math.random() * canvas.height, obsize/2);
    } else if (shapeSelect === 'square') {
        drawSquare(Math.random() * canvas.width, Math.random() * canvas.height, obsize/2);
    } else if (shapeSelect === 'triangle') {
        drawTriangle(Math.random() * canvas.width, Math.random() * canvas.height, obsize/2);
    }
}

//box digit changer thing
digits.forEach((box) => {
    let startTime = null;

    box.addEventListener('pointerdown', (event) => {
        if (event.button !== 0) return;
        event.preventDefault();
        box.setPointerCapture(event.pointerId);
        startTime = performance.now();
    });

    box.addEventListener('pointerup', (event) => {
        if (startTime === null) return;
        const seconds = (performance.now() - startTime) / 1000;
        startTime = null;
        box.releasePointerCapture(event.pointerId);

        box.value = Math.min(Math.round(seconds), 9);
    });
});

//submit button
form.addEventListener('submit', (event) => {
    event.preventDefault();
    window.location.href = 'index.html';
});