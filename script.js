// EPIC RETRO JAVASCRIPT - Y2K VIBES ONLY! 🚀
console.log('🔥 RETRO ZONE 2000 - SYSTEM INITIALIZED 🔥');

// Global variables for epic animations
let currentMode = 'idle';
let animationFrame;
let particles = [];
let matrixChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+-=[]{}|;:,.<>?';

// Epic action function for buttons
function epicAction(action) {
    console.log(`🚀 EPIC ACTION TRIGGERED: ${action}`);
    
    // Stop any current animations
    if (animationFrame) {
        cancelAnimationFrame(animationFrame);
    }
    
    // Clear particles
    particles = [];
    
    switch(action) {
        case 'ENTER THE MATRIX':
            enterMatrix();
            break;
        case 'CYBER MODE ACTIVATED':
            cyberMode();
            break;
        case 'RETRO VIBES ON':
            retroVibes();
            break;
        case 'Y2K EXPERIENCE':
            y2kExperience();
            break;
    }
}

// MATRIX MODE - Digital rain effect
function enterMatrix() {
    currentMode = 'matrix';
    console.log('🌊 ENTERING THE MATRIX...');
    
    // Create matrix overlay
    const matrixOverlay = createOverlay('MATRIX MODE', '#00ff00');
    
    // Create matrix rain
    createMatrixRain();
    
    // Show matrix popup
    showPopup('MATRIX ZONE', `
        <div style="color: #00ff00; font-family: 'Courier New', monospace;">
            <h3 style="text-shadow: 0 0 10px #00ff00;">🔮 MATRIX SYSTEM ONLINE</h3>
            <p>Welcome to the digital realm!</p>
            <div style="margin: 20px 0;">
                <div style="background: linear-gradient(90deg, #00ff00, transparent); height: 20px; animation: pulse 2s infinite;"></div>
            </div>
            <p>Status: CONNECTED</p>
            <p>Reality: QUESTIONABLE</p>
            <p>Glitch Level: MAXIMUM</p>
        </div>
    `, '#00ff00');
    
    // Start matrix animation loop
    animateMatrix();
}

// CYBER MODE - Neon cyberpunk effects
function cyberMode() {
    currentMode = 'cyber';
    console.log('🤖 CYBER MODE ACTIVATED...');
    
    // Create cyber overlay
    const cyberOverlay = createOverlay('CYBER MODE', '#ff0080');
    
    // Create cyber particles
    createCyberParticles();
    
    // Show cyber popup
    showPopup('CYBER ZONE', `
        <div style="color: #ff0080; font-family: 'Orbitron', monospace;">
            <h3 style="text-shadow: 0 0 10px #ff0080;">🤖 CYBER SYSTEM ACTIVE</h3>
            <p>Neural networks: ONLINE</p>
            <div style="margin: 20px 0; display: flex; gap: 10px;">
                <div style="width: 20px; height: 20px; background: #ff0080; animation: cyberPulse 1s infinite;"></div>
                <div style="width: 20px; height: 20px; background: #8000ff; animation: cyberPulse 1s infinite 0.2s;"></div>
                <div style="width: 20px; height: 20px; background: #0080ff; animation: cyberPulse 1s infinite 0.4s;"></div>
            </div>
            <p>CPU Usage: 99.9%</p>
            <p>RAM: OVERLOADED</p>
            <p>Hack Level: LEGENDARY</p>
        </div>
    `, '#ff0080');
    
    // Start cyber animation loop
    animateCyber();
}

// RETRO VIBES - Classic 80s/90s effects
function retroVibes() {
    currentMode = 'retro';
    console.log('🎮 RETRO VIBES ACTIVATED...');
    
    // Create retro overlay
    const retroOverlay = createOverlay('RETRO VIBES', '#ffff00');
    
    // Create retro effects
    createRetroEffects();
    
    // Show retro popup
    showPopup('RETRO ZONE', `
        <div style="color: #ffff00; font-family: 'Press Start 2P', monospace;">
            <h3 style="text-shadow: 2px 2px 0px #ff0080;">🎮 RETRO GAME MODE</h3>
            <p>HIGH SCORE: 999,999</p>
            <div style="margin: 20px 0;">
                <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px;">
                    <div style="width: 30px; height: 30px; background: #ff0080; animation: retroBounce 0.5s infinite;"></div>
                    <div style="width: 30px; height: 30px; background: #8000ff; animation: retroBounce 0.5s infinite 0.1s;"></div>
                    <div style="width: 30px; height: 30px; background: #0080ff; animation: retroBounce 0.5s infinite 0.2s;"></div>
                    <div style="width: 30px; height: 30px; background: #00ff80; animation: retroBounce 0.5s infinite 0.3s;"></div>
                </div>
            </div>
            <p>LEVEL: MAXIMUM</p>
            <p>LIVES: ∞</p>
            <p>NOSTALGIA: OVERLOAD</p>
        </div>
    `, '#ffff00');
    
    // Start retro animation loop
    animateRetro();
}

// Y2K EXPERIENCE - Millennium bug vibes
function y2kExperience() {
    currentMode = 'y2k';
    console.log('💥 Y2K EXPERIENCE LAUNCHED...');
    
    // Create Y2K overlay
    const y2kOverlay = createOverlay('Y2K MODE', '#00ffff');
    
    // Create Y2K effects
    createY2kEffects();
    
    // Show Y2K popup
    showPopup('Y2K ZONE', `
        <div style="color: #00ffff; font-family: 'Orbitron', monospace;">
            <h3 style="text-shadow: 0 0 10px #00ffff;">💥 Y2K BUG ACTIVATED</h3>
            <p>Date: 12/31/1999</p>
            <div style="margin: 20px 0;">
                <div style="background: linear-gradient(45deg, #00ffff, #ff00ff); height: 30px; animation: y2kGlitch 0.5s infinite;"></div>
            </div>
            <p>System: CRITICAL ERROR</p>
            <p>Backup: NONE</p>
            <p>Panic Level: MAXIMUM</p>
        </div>
    `, '#00ffff');
    
    // Start Y2K animation loop
    animateY2k();
}

// Create overlay for each mode
function createOverlay(modeName, color) {
    // Remove existing overlays
    const existingOverlay = document.getElementById('mode-overlay');
    if (existingOverlay) {
        existingOverlay.remove();
    }
    
    const overlay = document.createElement('div');
    overlay.id = 'mode-overlay';
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(45deg, rgba(0,0,0,0.8), rgba(0,0,0,0.6));
        z-index: 50;
        display: flex;
        justify-content: center;
        align-items: center;
        pointer-events: none;
    `;
    
    const modeText = document.createElement('div');
    modeText.textContent = modeName;
    modeText.style.cssText = `
        font-family: 'Orbitron', monospace;
        font-size: 3rem;
        font-weight: 900;
        color: ${color};
        text-shadow: 0 0 20px ${color};
        animation: modePulse 2s ease-in-out infinite;
    `;
    
    overlay.appendChild(modeText);
    document.body.appendChild(overlay);
    
    // Add CSS animation
    if (!document.getElementById('mode-animations')) {
        const style = document.createElement('style');
        style.id = 'mode-animations';
        style.textContent = `
            @keyframes modePulse {
                0%, 100% { transform: scale(1); opacity: 0.8; }
                50% { transform: scale(1.1); opacity: 1; }
            }
            @keyframes pulse {
                0%, 100% { opacity: 0.5; }
                50% { opacity: 1; }
            }
            @keyframes cyberPulse {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.2); }
            }
            @keyframes retroBounce {
                0%, 100% { transform: translateY(0px); }
                50% { transform: translateY(-10px); }
            }
            @keyframes y2kGlitch {
                0% { filter: hue-rotate(0deg); }
                25% { filter: hue-rotate(90deg); }
                50% { filter: hue-rotate(180deg); }
                75% { filter: hue-rotate(270deg); }
                100% { filter: hue-rotate(360deg); }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Remove overlay after 3 seconds
    setTimeout(() => {
        if (overlay.parentNode) {
            overlay.remove();
        }
    }, 3000);
    
    return overlay;
}

// Show popup with mode-specific content
function showPopup(title, content, color) {
    // Remove existing popup
    const existingPopup = document.getElementById('mode-popup');
    if (existingPopup) {
        existingPopup.remove();
    }
    
    const popup = document.createElement('div');
    popup.id = 'mode-popup';
    popup.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(45deg, rgba(0,0,0,0.9), rgba(20,20,20,0.9));
        border: 3px solid ${color};
        border-radius: 20px;
        padding: 30px;
        max-width: 500px;
        z-index: 100;
        box-shadow: 0 0 50px ${color};
        animation: popupAppear 0.5s ease-out;
    `;
    
    popup.innerHTML = `
        <div style="text-align: center;">
            <h2 style="color: ${color}; font-family: 'Orbitron', monospace; margin-bottom: 20px; text-shadow: 0 0 10px ${color};">
                ${title}
            </h2>
            <div style="color: #fff; line-height: 1.6;">
                ${content}
            </div>
            <button onclick="closePopup()" style="
                margin-top: 20px;
                padding: 10px 20px;
                background: ${color};
                color: #000;
                border: none;
                border-radius: 10px;
                font-family: 'Press Start 2P', monospace;
                cursor: pointer;
                animation: buttonPulse 2s infinite;
                transition: all 0.3s ease;
            " onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'">
                CLOSE
            </button>
        </div>
    `;
    
    // Add click outside to close functionality
    popup.addEventListener('click', (e) => {
        if (e.target === popup) {
            closePopup();
        }
    });
    
    // Add popup animation CSS
    if (!document.getElementById('popup-animations')) {
        const style = document.createElement('style');
        style.id = 'popup-animations';
        style.textContent = `
            @keyframes popupAppear {
                0% { transform: translate(-50%, -50%) scale(0) rotate(180deg); opacity: 0; }
                100% { transform: translate(-50%, -50%) scale(1) rotate(0deg); opacity: 1; }
            }
            @keyframes popupClose {
                0% { transform: translate(-50%, -50%) scale(1) rotate(0deg); opacity: 1; }
                100% { transform: translate(-50%, -50%) scale(0) rotate(-180deg); opacity: 0; }
            }
            @keyframes buttonPulse {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.05); }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(popup);
}

// Close popup function
function closePopup() {
    console.log('🔴 CLOSING POPUP...');
    const popup = document.getElementById('mode-popup');
    if (popup) {
        // Add closing animation
        popup.style.animation = 'popupClose 0.3s ease-in forwards';
        
        // Remove popup after animation
        setTimeout(() => {
            if (popup.parentNode) {
                popup.remove();
                console.log('✅ POPUP CLOSED!');
            }
        }, 300);
    }
}

// MATRIX RAIN EFFECT
function createMatrixRain() {
    const canvas = document.createElement('canvas');
    canvas.id = 'matrix-canvas';
    canvas.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 25;
        pointer-events: none;
        opacity: 0.7;
    `;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Remove existing canvas
    const existingCanvas = document.getElementById('matrix-canvas');
    if (existingCanvas) {
        existingCanvas.remove();
    }
    
    document.body.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    const matrixDrops = [];
    
    // Initialize matrix drops
    for (let i = 0; i < 100; i++) {
        matrixDrops.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            speed: Math.random() * 3 + 1,
            char: matrixChars[Math.floor(Math.random() * matrixChars.length)]
        });
    }
    
    function drawMatrix() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#00ff00';
        ctx.font = '15px monospace';
        
        matrixDrops.forEach(drop => {
            ctx.fillText(drop.char, drop.x, drop.y);
            drop.y += drop.speed;
            drop.char = matrixChars[Math.floor(Math.random() * matrixChars.length)];
            
            if (drop.y > canvas.height) {
                drop.y = 0;
                drop.x = Math.random() * canvas.width;
            }
        });
        
        if (currentMode === 'matrix') {
            requestAnimationFrame(drawMatrix);
        }
    }
    
    drawMatrix();
}

// CYBER PARTICLES EFFECT
function createCyberParticles() {
    for (let i = 0; i < 50; i++) {
        particles.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            vx: (Math.random() - 0.5) * 4,
            vy: (Math.random() - 0.5) * 4,
            size: Math.random() * 5 + 2,
            color: ['#ff0080', '#8000ff', '#0080ff'][Math.floor(Math.random() * 3)]
        });
    }
}

// RETRO EFFECTS
function createRetroEffects() {
    for (let i = 0; i < 30; i++) {
        particles.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            vx: (Math.random() - 0.5) * 2,
            vy: (Math.random() - 0.5) * 2,
            size: Math.random() * 10 + 5,
            color: ['#ffff00', '#ff0080', '#8000ff', '#0080ff'][Math.floor(Math.random() * 4)],
            shape: Math.random() > 0.5 ? 'circle' : 'square'
        });
    }
}

// Y2K EFFECTS
function createY2kEffects() {
    for (let i = 0; i < 40; i++) {
        particles.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            vx: (Math.random() - 0.5) * 6,
            vy: (Math.random() - 0.5) * 6,
            size: Math.random() * 8 + 3,
            color: ['#00ffff', '#ff00ff', '#ffff00'][Math.floor(Math.random() * 3)],
            glitch: Math.random() > 0.7
        });
    }
}

// Animation loops for each mode
function animateMatrix() {
    // Matrix animation is handled in createMatrixRain
}

function animateCyber() {
    const canvas = document.createElement('canvas');
    canvas.id = 'cyber-canvas';
    canvas.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 25;
        pointer-events: none;
        opacity: 0.8;
    `;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const existingCanvas = document.getElementById('cyber-canvas');
    if (existingCanvas) {
        existingCanvas.remove();
    }
    
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    
    function drawCyber() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            ctx.fillStyle = particle.color;
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fill();
            
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;
        });
        
        if (currentMode === 'cyber') {
            requestAnimationFrame(drawCyber);
        }
    }
    
    drawCyber();
}

function animateRetro() {
    const canvas = document.createElement('canvas');
    canvas.id = 'retro-canvas';
    canvas.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 25;
        pointer-events: none;
        opacity: 0.7;
    `;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const existingCanvas = document.getElementById('retro-canvas');
    if (existingCanvas) {
        existingCanvas.remove();
    }
    
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    
    function drawRetro() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            ctx.fillStyle = particle.color;
            
            if (particle.shape === 'circle') {
                ctx.beginPath();
                ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
                ctx.fill();
            } else {
                ctx.fillRect(particle.x - particle.size/2, particle.y - particle.size/2, particle.size, particle.size);
            }
            
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;
        });
        
        if (currentMode === 'retro') {
            requestAnimationFrame(drawRetro);
        }
    }
    
    drawRetro();
}

function animateY2k() {
    const canvas = document.createElement('canvas');
    canvas.id = 'y2k-canvas';
    canvas.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 25;
        pointer-events: none;
        opacity: 0.9;
    `;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const existingCanvas = document.getElementById('y2k-canvas');
    if (existingCanvas) {
        existingCanvas.remove();
    }
    
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    
    function drawY2k() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            if (particle.glitch) {
                ctx.filter = 'hue-rotate(' + Math.random() * 360 + 'deg)';
            } else {
                ctx.filter = 'none';
            }
            
            ctx.fillStyle = particle.color;
        ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
            
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;
        });
        
        ctx.filter = 'none';
        
        if (currentMode === 'y2k') {
            requestAnimationFrame(drawY2k);
        }
    }
    
    drawY2k();
}

// Cleanup function to remove all canvases
function cleanup() {
    const canvases = ['matrix-canvas', 'cyber-canvas', 'retro-canvas', 'y2k-canvas'];
    canvases.forEach(id => {
        const canvas = document.getElementById(id);
        if (canvas) {
            canvas.remove();
        }
    });
    
    const overlays = ['mode-overlay', 'mode-popup'];
    overlays.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.remove();
        }
    });
    
    particles = [];
    currentMode = 'idle';
}

// Add keyboard shortcuts for epicness
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // First try to close popup if it exists
        const popup = document.getElementById('mode-popup');
        if (popup) {
            closePopup();
        } else {
            // If no popup, do full cleanup
            cleanup();
        }
    }
});

// Initialize epic background effects
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 RETRO ZONE 2000 - READY FOR EPIC ADVENTURES! 🚀');
    
    // Add some random floating particles in the background
    setInterval(() => {
        if (currentMode === 'idle' && Math.random() > 0.7) {
            createRandomParticle();
        }
    }, 1000);
});

function createRandomParticle() {
    const particle = document.createElement('div');
    particle.style.cssText = `
        position: fixed;
        width: 4px;
        height: 4px;
        background: #fff;
        border-radius: 50%;
        pointer-events: none;
        z-index: 5;
        left: ${Math.random() * window.innerWidth}px;
        top: ${window.innerHeight}px;
        animation: floatUp 3s ease-out forwards;
    `;
    
    document.body.appendChild(particle);
    
    setTimeout(() => {
        if (particle.parentNode) {
            particle.remove();
        }
    }, 3000);
}

// Add float animation CSS
if (!document.getElementById('particle-animations')) {
    const style = document.createElement('style');
    style.id = 'particle-animations';
    style.textContent = `
        @keyframes floatUp {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translateY(-100vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}