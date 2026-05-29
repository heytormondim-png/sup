let p5Instance;
let isP5Loaded = false;

function initSketch() {
    p5Instance = new p5((p) => {
        p.setup = function() {
            const container = document.getElementById('p5-container');
            if (container) {
                const width = container.clientWidth;
                const height = container.clientHeight;
                const canvas = p.createCanvas(width, height);
                canvas.parent('p5-container');
            }
            p.background(135, 106, 78);
            isP5Loaded = true;
        };

        p.draw = function() {
            // Fundo do deserto
            p.background(135, 106, 78);

            // Céu
            p.fill(255, 200, 100);
            p.rect(0, 0, p.width, p.height * 0.6);

            // Sol
            p.fill(255, 200, 0);
            p.noStroke();
            p.ellipse(p.width * 0.85, p.height * 0.2, 80, 80);
            p.fill(255, 220, 100, 100);
            p.ellipse(p.width * 0.85, p.height * 0.2, 120, 120);

            // Montes de areia (colinas do deserto)
            drawDesertHills(p);

            // Cactos
            drawCactus(p, p.width * 0.2, p.height * 0.6, 1);
            drawCactus(p, p.width * 0.75, p.height * 0.65, 0.8);
            drawCactus(p, p.width * 0.5, p.height * 0.68, 1.2);

            // Tumbleweed (bola de espinhos rolando)
            drawTumbleweed(p);

            // Cerca de madeira (rail fence)
            drawFence(p);
        };

        p.windowResized = function() {
            const container = document.getElementById('p5-container');
            if (container && p.width !== container.clientWidth) {
                p.resizeCanvas(container.clientWidth, container.clientHeight);
            }
        };
    });
}

function drawDesertHills(p) {
    p.fill(194, 178, 128);
    p.noStroke();
    
    // Primeira montanha
    p.beginShape();
    p.vertex(0, p.height * 0.6);
    p.vertex(p.width * 0.3, p.height * 0.35);
    p.vertex(p.width * 0.6, p.height * 0.6);
    p.endShape(p.CLOSE);
    
    // Segunda montanha
    p.fill(178, 162, 112);
    p.beginShape();
    p.vertex(p.width * 0.5, p.height * 0.6);
    p.vertex(p.width * 0.75, p.height * 0.4);
    p.vertex(p.width, p.height * 0.6);
    p.endShape(p.CLOSE);
}

function drawCactus(p, x, y, scale) {
    p.push();
    p.translate(x, y);
    p.scale(scale);
    
    // Tronco principal
    p.fill(34, 139, 34);
    p.rect(-15, -60, 30, 60);
    
    // Braços
    p.rect(-50, -20, 35, 15);
    p.rect(15, -20, 35, 15);
    
    // Espinhos
    p.stroke(184, 134, 11);
    p.strokeWeight(2);
    for (let i = -60; i < 0; i += 10) {
        p.line(-20, i, -25, i - 3);
        p.line(20, i, 25, i - 3);
    }
    
    p.pop();
}

function drawTumbleweed(p) {
    const time = p.millis() * 0.0005;
    const x = (p.width * 0.5 + Math.sin(time) * p.width * 0.3) % p.width;
    const y = p.height * 0.45 + Math.cos(time * 0.7) * 20;
    const rotation = time * 5;
    
    p.push();
    p.translate(x, y);
    p.rotate(rotation);
    
    // Bola de espinhos
    p.stroke(139, 69, 19);
    p.strokeWeight(2);
    p.noFill();
    p.ellipse(0, 0, 40, 40);
    p.ellipse(0, 0, 50, 50);
    
    // Espinhos
    for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * p.TWO_PI + rotation;
        const startX = Math.cos(angle) * 25;
        const startY = Math.sin(angle) * 25;
        const endX = Math.cos(angle) * 35;
        const endY = Math.sin(angle) * 35;
        p.line(startX, startY, endX, endY);
    }
    
    p.pop();
}

function drawFence(p) {
    p.stroke(139, 69, 19);
    p.strokeWeight(3);
    
    // Postes
    for (let i = 0; i < p.width; i += 100) {
        p.fill(101, 50, 25);
        p.rect(i, p.height * 0.62, 8, 40);
    }
    
    // Horizontais da cerca
    p.noFill();
    p.line(0, p.height * 0.68, p.width, p.height * 0.68);
    p.line(0, p.height * 0.78, p.width, p.height * 0.78);
}

// Inicializar quando o DOM está pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSketch);
} else {
    initSketch();
}