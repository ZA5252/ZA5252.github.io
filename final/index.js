//vars
const form = document.querySelector('.phone-panel');
const digits = Array.from(document.querySelectorAll('.digit'));
const canvas = document.createElement('canvas');
let canvaswidth = window.innerWidth;
let canvasheight = window.innerHeight;
canvas.width = canvaswidth;
canvas.height = canvasheight;
Object.assign(canvas.style, {
    position: 'fixed',
    top: 0,
    left: 0,
    zIndex: 2,
    pointerEvents: 'none',
});
document.body.appendChild(canvas);

const ctx = canvas.getContext('2d');
const obsize = 100;
const obspeed = 200;
const shapeList = ['circle', 'square', 'triangle'];
let shapeSelect = shapeList[Math.floor(Math.random() * shapeList.length)];

let obcolor = '#A0C1D1';
const startcolor = [160, 193, 209];
const endcolor = [165, 102, 139];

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
    ctx.moveTo(x, y - obsize / 1.5);
    ctx.lineTo(x - obsize / 1.5, y + obsize / 1.5);
    ctx.lineTo(x + obsize / 1.5, y + obsize / 1.5);
    ctx.closePath();
    ctx.fillStyle = obcolor;
    ctx.fill();
}

function drawShape() {
    if (shapeSelect === 'circle') {
        drawCircle(x, y, obsize);
    } else if (shapeSelect === 'square') {
        drawSquare(x, y, obsize);
    } else if (shapeSelect === 'triangle') {
        drawTriangle(x, y, obsize);
    }
}

function shapeChange() {
    shapeSelect = shapeList[Math.floor(Math.random() * shapeList.length)];
}

function colorFade(heldTime) {
    let time = Math.min(heldTime / 9, 1);
    let r = Math.round(startcolor[0] + (endcolor[0] - startcolor[0]) * time);
    let g = Math.round(startcolor[1] + (endcolor[1] - startcolor[1]) * time);
    let b = Math.round(startcolor[2] + (endcolor[2] - startcolor[2]) * time);
    obcolor = `rgb(${r}, ${g}, ${b})`;
}
let fadeProgress = 0;

//movement
let x = obsize / 2 + Math.random() * (canvaswidth - obsize);
let y = obsize / 2 + Math.random() * (canvasheight - obsize);
let angle = Math.random() * 2 * Math.PI;
let xspeed = Math.cos(angle) * obspeed;
let yspeed = Math.sin(angle) * obspeed;

function mouseinShape(pointerX, pointerY) {
    if (shapeSelect === 'circle') {
        if (Math.hypot(pointerX - x, pointerY - y) < obsize / 2) {
            return true;
        }
    } else if (shapeSelect === 'square') {
        if (pointerX < x + obsize / 2 && pointerX > x - obsize / 2 && pointerY < y + obsize / 2 && pointerY > y - obsize / 2) {
            return true;
        }
    } else if (shapeSelect === 'triangle') {
        if (pointerY < y - obsize / 1.5 || pointerY > y + obsize / 1.5) {
            return false;
        }
        return Math.abs(pointerX - x) <= ((pointerY - (y - obsize / 1.5)) / (obsize / 1.5 * 2)) * obsize / 1.5;
    }
    return false;
}

//digit changer thing
let startTime = null;
let pointerX = null;
let pointerY = null;

function boxSelector() {
    digits.forEach((box) => box.classList.remove('next'));
    const nextBox = digits.find((box) => box.value === '');
    if (nextBox) nextBox.classList.add('next');
}
digits.forEach((box) => {
    box.addEventListener('mousedown', (event) => event.preventDefault());
});

window.addEventListener('pointermove', (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
});

window.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    if (!mouseinShape(pointerX, pointerY)) return;
    event.preventDefault();
    startTime = performance.now();
});

boxSelector();
window.addEventListener('pointerup', (event) => {
    if (startTime === null) return;
    const seconds = (performance.now() - startTime) / 1000;
    startTime = null;
    if (!mouseinShape(pointerX, pointerY)) return;

    const nextBox = digits.find((box) => box.value === '');
    if (!nextBox) return;
    nextBox.value = Math.min(Math.round(seconds), 9);
    shapeChange();
    boxSelector();
});

//shape move
let lastframe = performance.now();
function shapeMove(now) {
    let timechange = (now - lastframe) / 1000;
    lastframe = now;
    x += xspeed * timechange;
    y += yspeed * timechange;
    if (x < obsize / 2) {
        x = obsize / 2;
        xspeed = -xspeed;
    }
    if (x > canvaswidth - obsize / 2) {
        x = canvaswidth - obsize / 2;
        xspeed = -xspeed;
    }
    if (y < obsize / 2) {
        y = obsize / 2;
        yspeed = -yspeed;
    }
    if (y > canvasheight - obsize / 2) {
        y = canvasheight - obsize / 2;
        yspeed = -yspeed;
    }

    if (startTime !== null) {
        if (!mouseinShape(pointerX, pointerY)) {
            startTime = null;
        }
    }

    ctx.clearRect(0, 0, canvaswidth, canvasheight);
    
    let heldSeconds = 0;
    if (startTime !== null) {
        heldSeconds = (now - startTime) / 1000;
    }
    colorFade(heldSeconds);
    drawShape();
    requestAnimationFrame(shapeMove);
}
requestAnimationFrame(shapeMove);

//submit button
form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (digits.some((box) => box.value === '')) {
        alert('All boxes must be filled to submit.');
        return;
    }
    alert('Phone number submitted!');
    window.location.href = 'index.html';
});