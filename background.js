var canvas = document.createElement('canvas');
canvas.style.position = 'absolute';
canvas.style.top = '0';
canvas.style.left = '0';
canvas.style.zIndex = -1;
document.body.appendChild(canvas);
var ctx = canvas.getContext('2d');
var particles = [];
var color = 'rgba(0, 255, 255, 0.5)'; // Aqua color with 50% transparency

function init() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight * 1; // Extend only up to 85vh
    for (var i = 0; i < 1000; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: Math.random() * 1 - 0.5,
            vy: Math.random() * 1 - 0.5,
            z: Math.random() * 10
        });
    }
    window.addEventListener('resize', function() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight * 0.85; // Extend only up to 85vh
    });
    canvas.addEventListener('mousemove', function(e) {
        for (var i = 0; i < particles.length; i++) {
            var p = particles[i];
            if (p.x > e.clientX - 20 && p.x < e.clientX + 20 && p.y > e.clientY - 20 && p.y < e.clientY + 20) {
                p.x = Math.random() * canvas.width;
                p.y = Math.random() * canvas.height * 0.99;
            }
        }
    });
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.sort(function(a, b) {
        return b.z - a.z;
    });
    for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        ctx.fillStyle = color;
        ctx.globalAlpha = p.z / 10;
        ctx.fillRect(p.x, p.y, 2, 2);
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width || p.y < 0 || p.y > canvas.height * 0.99) {
            p.x = Math.random() * canvas.width;
            p.y = Math.random() * canvas.height * 0.99;
        }
    }
    requestAnimationFrame(draw);
}

init();
draw();

