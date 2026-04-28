/**
 * WebOS Enterprise Core Logic
 * Handles Window Management, Process Lifecycle, Virtual File System, and Desktop Events.
 */

// --- UTILITIES & MOCK DATA ---
const SVGs = {
    folder: `<svg viewBox="0 0 24 24" width="100%" height="100%"><path fill="#fbc02d" d="M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z"/></svg>`,
    notepad: `<svg viewBox="0 0 24 24" width="100%" height="100%"><path fill="#2196f3" d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 14H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>`,
    calc: `<svg viewBox="0 0 24 24" width="100%" height="100%"><path fill="#4caf50" d="M19 2H5c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-7 16H7v-2h5v2zm0-4H7v-2h5v2zm5 4h-3v-6h3v6zm0-8H7V8h10v2z"/></svg>`,
    settings: `<svg viewBox="0 0 24 24" width="100%" height="100%"><path fill="#9e9e9e" d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.06-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.73,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.06,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.43-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.49-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" width="100%" height="100%"><path fill="#E1306C" d="M7.8,2H16.2C19.4,2 22,4.6 22,7.8V16.2C22,19.4 19.4,22 16.2,22H7.8C4.6,22 2,19.4 2,16.2V7.8C2,4.6 4.6,2 7.8,2ZM7.6,4C5.6,4 4,5.6 4,7.6V16.4C4,18.4 5.6,20 7.6,20H16.4C18.4,20 20,18.4 20,16.4V7.6C20,5.6 18.4,4 16.4,4H7.6ZM12,6.8C14.87,6.8 17.2,9.13 17.2,12C17.2,14.87 14.87,17.2 12,17.2C9.13,17.2 6.8,14.87 6.8,12C6.8,9.13 9.13,6.8 12,6.8ZM12,8.6C10.12,8.6 8.6,10.12 8.6,12C8.6,13.88 10.12,15.4 12,15.4C13.88,15.4 15.4,13.88 15.4,12C15.4,10.12 13.88,8.6 12,8.6ZM17.27,5.53C17.93,5.53 18.47,6.07 18.47,6.73C18.47,7.39 17.93,7.93 17.27,7.93C16.61,7.93 16.07,7.39 16.07,6.73C16.07,6.07 16.61,5.53 17.27,5.53Z"/></svg>`,
    facebook: `<svg viewBox="0 0 24 24" width="100%" height="100%"><path fill="#1877F2" d="M12 2.04c-5.5 0-10 4.48-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.54-4.5-10.02-10-10.02z"/></svg>`,
    game: `<svg viewBox="0 0 24 24" width="100%" height="100%"><path fill="#ff5722" d="M21 6H3c-1.1 0-2 .9-2 2v8c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-10 7H8v3H6v-3H3v-2h3V8h2v3h3v2zm4.5 2c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm3-3c-.83 0-1.5-.67-1.5-1.5S17.67 9 18.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/></svg>`,
    tiktok: `<svg viewBox="0 0 24 24" width="100%" height="100%"><path fill="#000" d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 15.68l.01.2a6.34 6.34 0 0 0 11.23 4.04 6.32 6.32 0 0 0 1.25-3.82V8.75a8.29 8.29 0 0 0 4.51 1.34V6.62a5.45 5.45 0 0 1-2.41-.6z"/></svg>`
};

const APPS = {
    explorer: { id: 'explorer', title: 'File Explorer', icon: SVGs.folder, init: renderExplorer },
    notepad: { id: 'notepad', title: 'Notepad', icon: SVGs.notepad, init: renderNotepad },
    calc: { id: 'calc', title: 'Calculator', icon: SVGs.calc, init: renderCalc },
    settings: { id: 'settings', title: 'Settings', icon: SVGs.settings, init: renderSettings },
    instagram: { id: 'instagram', title: 'Instagram Clone', icon: SVGs.instagram, init: renderSocialClone('Instagram', '#E1306C', 'https://instagram.com') },
    facebook: { id: 'facebook', title: 'Facebook Clone', icon: SVGs.facebook, init: renderSocialClone('Facebook', '#1877F2', 'https://facebook.com') },
    tiktok: { id: 'tiktok', title: 'TikTok Clone', icon: SVGs.tiktok, init: renderSocialClone('TikTok', '#ff0050', 'https://tiktok.com') },
    game: { id: 'game', title: 'Snake OS', icon: SVGs.game, init: renderGame }
};

// --- SYSTEM ARCHITECTURE ---
class WebOS {
    constructor() {
        this.windows = {};
        this.zIndexCounter = 100;
        this.isDragging = false;
        this.dragOffset = { x: 0, y: 0 };
        this.activeWindow = null;
        
        // DOM Elements
        this.desktop = document.getElementById('desktop-grid');
        this.windowContainer = document.getElementById('window-container');
        this.taskbarApps = document.getElementById('taskbar-apps');
        this.startMenu = document.getElementById('start-menu');
        this.startMenuApps = document.getElementById('start-menu-apps');
        this.contextMenu = document.getElementById('context-menu');
        
        this.init();
    }

    init() {
        this.setupBootSequence();
        this.renderDesktopIcons();
        this.renderStartMenu();
        this.startClock();
        this.setupDesktopEvents();
        this.loadSettings();
    }

    setupBootSequence() {
        setTimeout(() => {
            document.getElementById('boot-screen').style.opacity = '0';
            setTimeout(() => document.getElementById('boot-screen').remove(), 1000);
            this.showToast('System booted successfully');
        }, 2000);
    }

    renderDesktopIcons() {
        this.desktop.innerHTML = '';
        Object.values(APPS).forEach(app => {
            const el = document.createElement('div');
            el.className = 'desktop-icon';
            el.innerHTML = `${app.icon}<span>${app.title}</span>`;
            el.ondblclick = () => this.openApp(app.id);
            el.onclick = (e) => {
                document.querySelectorAll('.desktop-icon').forEach(i => i.classList.remove('selected'));
                el.classList.add('selected');
                e.stopPropagation();
            };
            this.desktop.appendChild(el);
        });
    }

    renderStartMenu() {
        Object.values(APPS).forEach(app => {
            const el = document.createElement('div');
            el.className = 'start-item';
            el.innerHTML = `${app.icon}<span>${app.title}</span>`;
            el.onclick = () => { this.openApp(app.id); this.toggleStartMenu(); };
            this.startMenuApps.appendChild(el);
        });

        document.getElementById('start-btn').onclick = (e) => {
            e.stopPropagation();
            this.toggleStartMenu();
        };
    }

    toggleStartMenu() {
        this.startMenu.classList.toggle('hidden');
    }

    startClock() {
        const el = document.getElementById('clock');
        setInterval(() => {
            const now = new Date();
            el.innerText = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        }, 1000);
    }

    setupDesktopEvents() {
        // Hide Menus on click
        document.body.addEventListener('click', () => {
            this.startMenu.classList.add('hidden');
            this.contextMenu.classList.add('hidden');
            document.querySelectorAll('.desktop-icon').forEach(i => i.classList.remove('selected'));
        });

        // Context Menu
        document.getElementById('os-environment').addEventListener('contextmenu', (e) => {
            e.preventDefault();
            this.contextMenu.style.left = `${e.clientX}px`;
            this.contextMenu.style.top = `${e.clientY}px`;
            this.contextMenu.classList.remove('hidden');
        });

        // Selection Box Logic
        const desktopArea = document.getElementById('desktop');
        const selBox = document.getElementById('selection-box');
        let startX, startY;

        desktopArea.addEventListener('mousedown', (e) => {
            if (e.target !== desktopArea && e.target.id !== 'desktop-grid') return;
            if (e.button !== 0) return; // Left click only
            this.isSelecting = true;
            startX = e.clientX; startY = e.clientY;
            selBox.style.left = `${startX}px`;
            selBox.style.top = `${startY}px`;
            selBox.style.width = '0px';
            selBox.style.height = '0px';
            selBox.classList.remove('hidden');
        });

        document.addEventListener('mousemove', (e) => {
            if (this.isSelecting) {
                const currentX = e.clientX;
                const currentY = e.clientY;
                selBox.style.width = `${Math.abs(currentX - startX)}px`;
                selBox.style.height = `${Math.abs(currentY - startY)}px`;
                selBox.style.left = `${Math.min(currentX, startX)}px`;
                selBox.style.top = `${Math.min(currentY, startY)}px`;
            }
        });

        document.addEventListener('mouseup', () => {
            if (this.isSelecting) {
                this.isSelecting = false;
                selBox.classList.add('hidden');
            }
        });
    }

    // --- WINDOW MANAGER ---
    openApp(id) {
        if (this.windows[id]) {
            if (this.windows[id].el.classList.contains('minimized')) {
                this.toggleMinimize(id);
            }
            this.focusWindow(id);
            return;
        }

        const app = APPS[id];
        const winEl = document.createElement('div');
        winEl.className = 'window';
        winEl.id = `win-${id}`;
        
        // Random slight offset for spawning
        const offset = Object.keys(this.windows).length * 30;
        winEl.style.left = `${100 + offset}px`;
        winEl.style.top = `${100 + offset}px`;

        winEl.innerHTML = `
            <div class="titlebar">
                <div class="titlebar-content">${app.icon.replace('width="100%"', 'width="16"').replace('height="100%"', 'height="16"')} ${app.title}</div>
                <div class="window-controls">
                    <div class="win-btn min" onclick="OS.toggleMinimize('${id}')">_</div>
                    <div class="win-btn max" onclick="OS.toggleMaximize('${id}')">□</div>
                    <div class="win-btn close" onclick="OS.closeApp('${id}')">✕</div>
                </div>
            </div>
            <div class="window-content" id="content-${id}"></div>
            <div class="resize-handle"></div>
        `;

        this.windowContainer.appendChild(winEl);
        
        // Run App Logic
        app.init(document.getElementById(`content-${id}`), id);

        // Bind Dragging
        const titlebar = winEl.querySelector('.titlebar');
        titlebar.onmousedown = (e) => this.startDrag(e, winEl, id);

        // Bind Resizing
        const resizer = winEl.querySelector('.resize-handle');
        resizer.onmousedown = (e) => this.startResize(e, winEl, id);

        winEl.onmousedown = () => this.focusWindow(id);

        this.windows[id] = { el: winEl, minimized: false, maximized: false };
        this.updateTaskbar();
        this.focusWindow(id);
    }

    closeApp(id) {
        if (this.windows[id]) {
            this.windows[id].el.remove();
            delete this.windows[id];
            this.updateTaskbar();
        }
    }

    toggleMinimize(id) {
        const win = this.windows[id];
        if (!win) return;
        win.minimized = !win.minimized;
        if (win.minimized) {
            win.el.classList.add('minimized');
        } else {
            win.el.classList.remove('minimized');
            this.focusWindow(id);
        }
        this.updateTaskbar();
    }

    toggleMaximize(id) {
        const win = this.windows[id];
        if (!win) return;
        win.maximized = !win.maximized;
        if (win.maximized) {
            win.el.classList.add('maximized');
        } else {
            win.el.classList.remove('maximized');
        }
    }

    focusWindow(id) {
        if (this.activeWindow === id) return;
        this.activeWindow = id;
        this.zIndexCounter++;
        if(this.windows[id]) this.windows[id].el.style.zIndex = this.zIndexCounter;
        this.updateTaskbar();
    }

    updateTaskbar() {
        this.taskbarApps.innerHTML = '';
        Object.keys(this.windows).forEach(id => {
            const app = APPS[id];
            const el = document.createElement('div');
            el.className = `taskbar-item ${this.activeWindow === id && !this.windows[id].minimized ? 'active' : ''}`;
            el.innerHTML = app.icon;
            el.onclick = () => this.toggleMinimize(id);
            this.taskbarApps.appendChild(el);
        });
    }

    startDrag(e, winEl, id) {
        if (this.windows[id].maximized) return;
        this.focusWindow(id);
        this.isDragging = true;
        
        const rect = winEl.getBoundingClientRect();
        this.dragOffset.x = e.clientX - rect.left;
        this.dragOffset.y = e.clientY - rect.top;

        const onMove = (moveEvent) => {
            if (!this.isDragging) return;
            winEl.style.left = `${moveEvent.clientX - this.dragOffset.x}px`;
            winEl.style.top = `${moveEvent.clientY - this.dragOffset.y}px`;
        };

        const onUp = () => {
            this.isDragging = false;
            document.removeEventListener('mousemove', onMove);
            document.removeEventListener('mouseup', onUp);
        };

        document.addEventListener('mousemove', onMove);
        document.addEventListener('mouseup', onUp);
    }

    startResize(e, winEl, id) {
        this.focusWindow(id);
        e.stopPropagation();
        let startX = e.clientX, startY = e.clientY;
        let startW = winEl.offsetWidth, startH = winEl.offsetHeight;

        const onMove = (ev) => {
            winEl.style.width = `${startW + ev.clientX - startX}px`;
            winEl.style.height = `${startH + ev.clientY - startY}px`;
        };
        const onUp = () => {
            document.removeEventListener('mousemove', onMove);
            document.removeEventListener('mouseup', onUp);
        };
        document.addEventListener('mousemove', onMove);
        document.addEventListener('mouseup', onUp);
    }

    showToast(msg) {
        const t = document.createElement('div');
        t.className = 'toast';
        t.innerText = msg;
        document.getElementById('toast-container').appendChild(t);
        setTimeout(() => { t.style.opacity = '0'; setTimeout(() => t.remove(), 300); }, 3000);
    }

    refresh() {
        this.renderDesktopIcons();
        this.showToast('Desktop Refreshed');
    }

    loadSettings() {
        const theme = localStorage.getItem('os_theme') || 'theme-dark';
        const bg = localStorage.getItem('os_bg') || 'bg-default';
        const env = document.getElementById('os-environment');
        env.className = `${theme} ${bg}`;
    }
}

// --- SYSTEM APPLICATIONS IMPLEMENTATIONS ---

function renderNotepad(container) {
    const text = localStorage.getItem('os_notepad') || '';
    container.innerHTML = `<textarea class="notepad-textarea" placeholder="Start typing...">${text}</textarea>`;
    const ta = container.querySelector('textarea');
    ta.addEventListener('input', () => localStorage.setItem('os_notepad', ta.value));
}

function renderCalc(container) {
    container.innerHTML = `
        <div class="calc-grid">
            <div class="calc-display" id="calc-disp">0</div>
            ${['7','8','9','/','4','5','6','*','1','2','3','-','C','0','=','+'].map(btn => 
                `<button class="calc-btn ${['/','*','-','+','='].includes(btn)?'accent':''}" data-val="${btn}">${btn}</button>`
            ).join('')}
        </div>
    `;
    let disp = container.querySelector('#calc-disp');
    let expr = '';
    container.querySelectorAll('.calc-btn').forEach(btn => {
        btn.onclick = () => {
            const v = btn.getAttribute('data-val');
            if (v === 'C') { expr = ''; disp.innerText = '0'; }
            else if (v === '=') { 
                try { expr = eval(expr).toString(); disp.innerText = expr; } 
                catch { disp.innerText = 'Error'; expr = ''; }
            }
            else { expr += v; disp.innerText = expr; }
        };
    });
}

function renderExplorer(container) {
    const folders = ['Documents', 'Downloads', 'Pictures', 'Music', 'Videos', 'System32'];
    container.innerHTML = `
        <div class="file-explorer">
            <div class="file-sidebar">
                <div style="margin-bottom: 10px; opacity: 0.7; font-size: 12px;">Quick Access</div>
                ${folders.map(f => `<div style="padding: 5px; cursor:pointer;">📁 ${f}</div>`).join('')}
            </div>
            <div class="file-main">
                ${folders.map(f => `
                    <div class="desktop-icon">
                        ${SVGs.folder}<span>${f}</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function renderSettings(container) {
    container.innerHTML = `
        <div class="settings-app">
            <div class="settings-section">
                <div class="settings-title">Theme (Requires Re-open)</div>
                <div class="settings-grid">
                    <div class="settings-card" onclick="setTheme('theme-dark')">Dark Mode</div>
                    <div class="settings-card" onclick="setTheme('theme-light')" style="background: rgba(255,255,255,0.8); color: black;">Light Mode</div>
                </div>
            </div>
            <div class="settings-section">
                <div class="settings-title">Background</div>
                <div class="settings-grid">
                    <div class="settings-card" onclick="setBg('bg-default')">Default Gradient</div>
                    <div class="settings-card" onclick="setBg('bg-nature')">Nature</div>
                    <div class="settings-card" onclick="setBg('bg-abstract')">Abstract</div>
                </div>
            </div>
        </div>
    `;
    window.setTheme = (t) => { localStorage.setItem('os_theme', t); OS.loadSettings(); OS.showToast('Theme Applied'); };
    window.setBg = (b) => { localStorage.setItem('os_bg', b); OS.loadSettings(); OS.showToast('Background Applied'); };
}

// Higher-order function to generate Social Clones
function renderSocialClone(name, color, url) {
    return function(container) {
        const posts = [
            { user: 'User123', text: 'Loving this new WebOS environment!', likes: 120 },
            { user: 'TechGuru', text: 'Enterprise level JavaScript rendering is amazing.', likes: 450 },
            { user: 'DesignPro', text: 'Glassmorphism is the future of UI.', likes: 890 }
        ];

        container.innerHTML = `
            <div style="display: flex; flex-direction: column; height: 100%;">
                <div class="social-header" style="border-bottom-color: ${color}">
                    <span>${name} Fake Feed</span>
                    <a href="${url}" target="_blank" class="open-real-btn" style="background: ${color}">Open Real App ↗</a>
                </div>
                <div class="social-feed">
                    ${posts.map(p => `
                        <div class="social-post">
                            <div style="font-weight: bold; margin-bottom: 10px; color: ${color};">@${p.user}</div>
                            <div style="margin-bottom: 10px;">${p.text}</div>
                            <div style="font-size: 12px; opacity: 0.7;">❤️ ${p.likes} Likes</div>
                        </div>
                    `).join('')}
                    <div style="opacity: 0.5; font-size: 12px;">End of simulated feed.</div>
                </div>
            </div>
        `;
    };
}

function renderGame(container, id) {
    container.innerHTML = `
        <div style="position: relative; width: 100%; height: 100%; background: #000; display: flex; align-items: center; justify-content: center;">
            <canvas id="game-canvas-${id}" width="400" height="300"></canvas>
            <div id="game-ui-${id}" class="game-ui">
                <h2 style="color: #4caf50; margin-bottom: 10px;">Snake OS</h2>
                <button id="game-start-${id}" style="padding: 10px 20px; font-size: 16px; cursor: pointer; background: #4caf50; border: none; border-radius: 5px; color: white;">Start Game</button>
                <div id="game-score-${id}" style="margin-top: 10px; color: white; display: none;">Score: 0</div>
            </div>
        </div>
    `;

    const canvas = document.getElementById(`game-canvas-${id}`);
    const ctx = canvas.getContext('2d');
    const startBtn = document.getElementById(`game-start-${id}`);
    const ui = document.getElementById(`game-ui-${id}`);
    const scoreEl = document.getElementById(`game-score-${id}`);

    let snake, food, dx, dy, score, gameLoop;

    function initGame() {
        snake = [{x: 200, y: 150}];
        dx = 10; dy = 0; score = 0;
        spawnFood();
        ui.style.display = 'none';
        scoreEl.style.display = 'block';
        scoreEl.innerText = `Score: ${score}`;
        if(gameLoop) clearInterval(gameLoop);
        gameLoop = setInterval(update, 100);
    }

    function spawnFood() {
        food = { x: Math.floor(Math.random() * 39) * 10, y: Math.floor(Math.random() * 29) * 10 };
    }

    function update() {
        const head = {x: snake[0].x + dx, y: snake[0].y + dy};
        
        // Wall Collision
        if(head.x < 0 || head.x >= 400 || head.y < 0 || head.y >= 300 || snake.some(s => s.x === head.x && s.y === head.y)) {
            clearInterval(gameLoop);
            ui.style.display = 'flex';
            startBtn.innerText = 'Restart';
            return;
        }

        snake.unshift(head);
        
        if(head.x === food.x && head.y === food.y) {
            score += 10;
            scoreEl.innerText = `Score: ${score}`;
            spawnFood();
            OS.showToast(`Score: ${score}!`);
        } else {
            snake.pop();
        }

        draw();
    }

    function draw() {
        ctx.fillStyle = '#111';
        ctx.fillRect(0, 0, 400, 300);
        ctx.fillStyle = '#4caf50';
        snake.forEach(part => ctx.fillRect(part.x, part.y, 9, 9));
        ctx.fillStyle = '#ff5722';
        ctx.fillRect(food.x, food.y, 9, 9);
    }

    startBtn.onclick = initGame;

    // Keyboard bindings only active when game window is focused
    document.addEventListener('keydown', (e) => {
        if(OS.activeWindow !== id) return;
        if(e.key === 'ArrowUp' && dy === 0) { dx = 0; dy = -10; }
        if(e.key === 'ArrowDown' && dy === 0) { dx = 0; dy = 10; }
        if(e.key === 'ArrowLeft' && dx === 0) { dx = -10; dy = 0; }
        if(e.key === 'ArrowRight' && dx === 0) { dx = 10; dy = 0; }
    });
}

// --- BOOTSTRAP ---
const OS = new WebOS();