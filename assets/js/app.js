// ==================== CONFIG ====================
let currentUser = null;
let assets = [];

// ==================== DEMO DATA ====================
function getDemoAssets() {
    return [
        { id: 1, code: "AST-1001", name: "Classroom Projector 01", category: "Electronics", location: "Lecture Hall A", status: "Operational", lastService: "2026-06-12", nextService: "2026-08-15" },
        { id: 2, code: "AST-1002", name: "Air Conditioner Unit B3", category: "HVAC", location: "Computer Lab", status: "Issue Reported", lastService: "2026-05-20", nextService: "2026-07-10" },
        { id: 3, code: "AST-1003", name: "Lab Microscope M4", category: "Lab Equipment", location: "Science Block", status: "Operational", lastService: "2026-06-01", nextService: "2026-09-01" },
        { id: 4, code: "AST-1004", name: "Office Desk Cluster 7", category: "Furniture", location: "Admin Wing", status: "Operational", lastService: "2026-04-15", nextService: "2026-10-01" },
    ];
}

// ==================== INIT ====================
function initApp() {
    const savedUser = localStorage.getItem('maintainiq_user');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        document.getElementById('auth-screen').classList.add('hidden');
        document.getElementById('main-app').classList.remove('hidden');
        loadMainApp();
    } else {
        renderAuthScreen();
    }
}

function renderAuthScreen() {
    const html = `
    <div class="min-h-screen bg-zinc-950 flex items-center justify-center p-4">
        <div class="max-w-md w-full bg-zinc-900 rounded-3xl p-10">
            <div class="flex justify-center mb-8">
                <div class="flex items-center gap-3">
                    <div class="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white text-3xl">
                        <i class="fa-solid fa-qrcode"></i>
                    </div>
                    <span class="logo-font text-4xl font-semibold">MaintainIQ</span>
                </div>
            </div>
            <h2 class="text-3xl font-semibold text-center mb-2">Welcome Back</h2>
            <p class="text-zinc-400 text-center mb-8">Sign in to manage assets</p>
            
            <input id="email" type="email" placeholder="Enter email" class="w-full bg-zinc-800 border border-zinc-700 rounded-2xl px-6 py-4 mb-6">
            
            <button onclick="handleLogin()" 
                    class="w-full bg-blue-600 hover:bg-blue-700 py-4 rounded-2xl font-medium text-lg">
                Enter Demo Mode
            </button>
        </div>
    </div>`;
    document.getElementById('auth-screen').innerHTML = html;
}

window.handleLogin = function() {
    const email = document.getElementById('email').value.trim() || "demo@student.com";
    currentUser = { id: 1, email: email, name: "Demo User", role: "admin" };
    localStorage.setItem('maintainiq_user', JSON.stringify(currentUser));
    
    document.getElementById('auth-screen').classList.add('hidden');
    document.getElementById('main-app').classList.remove('hidden');
    loadMainApp();
};

// ==================== MAIN APP ====================
function loadMainApp() {
    assets = getDemoAssets();
    renderLayout();
    navigateTo('dashboard');
}

function renderLayout() {
    const html = `
    <div class="flex h-full">
        <!-- Sidebar -->
        <div class="w-72 bg-zinc-900 border-r border-zinc-800 flex flex-col">
            <div class="p-6 border-b border-zinc-800">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center text-white text-2xl">
                        <i class="fa-solid fa-qrcode"></i>
                    </div>
                    <span class="logo-font text-3xl font-semibold text-white">MaintainIQ</span>
                </div>
            </div>
            
            <div class="flex-1 p-4 space-y-1">
                <div onclick="navigateTo('dashboard')" class="nav-link flex items-center gap-3 px-5 py-4 rounded-2xl cursor-pointer" id="nav-dashboard">
                    <i class="fa-solid fa-gauge w-5"></i> Dashboard
                </div>
                <div onclick="navigateTo('assets')" class="nav-link flex items-center gap-3 px-5 py-4 rounded-2xl cursor-pointer" id="nav-assets">
                    <i class="fa-solid fa-boxes-stacked w-5"></i> Assets
                </div>
                <div onclick="navigateTo('issues')" class="nav-link flex items-center gap-3 px-5 py-4 rounded-2xl cursor-pointer" id="nav-issues">
                    <i class="fa-solid fa-clipboard-list w-5"></i> Issues
                </div>
            </div>
        </div>

        <!-- Main Content -->
        <div class="flex-1 flex flex-col">
            <header class="h-16 bg-zinc-900 border-b border-zinc-800 px-8 flex items-center justify-between">
                <h1 id="page-title" class="text-2xl font-semibold text-white">Dashboard</h1>
                <button onclick="showNewAssetModal()" 
                        class="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-6 py-2.5 rounded-2xl">
                    <i class="fa-solid fa-plus"></i> New Asset
                </button>
            </header>
            <div class="flex-1 overflow-auto p-8" id="main-content"></div>
        </div>
    </div>`;

    document.getElementById('main-app').innerHTML = html;
}

// Navigation
window.navigateTo = function(page) {
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('bg-blue-600', 'text-white'));
    document.getElementById(`nav-${page}`).classList.add('bg-blue-600', 'text-white');
    
    const contentArea = document.getElementById('main-content');
    document.getElementById('page-title').textContent = page.charAt(0).toUpperCase() + page.slice(1);

    if (page === 'dashboard') {
        contentArea.innerHTML = `
            <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div class="bg-zinc-900 p-6 rounded-3xl">
                    <p class="text-zinc-400">Total Assets</p>
                    <p class="text-5xl font-bold mt-2">${assets.length}</p>
                </div>
                <div class="bg-zinc-900 p-6 rounded-3xl">
                    <p class="text-zinc-400">Open Issues</p>
                    <p class="text-5xl font-bold mt-2 text-amber-400">3</p>
                </div>
            </div>
            <h2 class="text-xl font-semibold mt-10 mb-6">Recent Assets</h2>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6" id="recent-assets"></div>
        `;
        renderRecentAssets();
    } 
    else if (page === 'assets') {
        contentArea.innerHTML = `
            <h2 class="text-xl font-semibold mb-6">All Assets</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="assets-grid"></div>
        `;
        renderAssetsGrid();
    } 
    else if (page === 'issues') {
        contentArea.innerHTML = `<div class="p-10 text-center text-xl">Issues Page Coming Soon...</div>`;
    }
};

function renderRecentAssets() {
    const container = document.getElementById('recent-assets');
    container.innerHTML = '';
    assets.slice(0, 3).forEach(asset => {
        const div = document.createElement('div');
        div.className = "bg-zinc-900 rounded-3xl p-6 cursor-pointer hover:scale-105 transition";
        div.innerHTML = `
            <h3 class="font-semibold">${asset.name}</h3>
            <p class="text-sm text-zinc-400">${asset.code} • ${asset.location}</p>
            <span class="inline-block mt-4 px-4 py-1 bg-emerald-900 text-emerald-300 text-xs rounded-full">${asset.status}</span>
        `;
        div.onclick = () => alert(`Opened ${asset.name}`);
        container.appendChild(div);
    });
}

function renderAssetsGrid() {
    const container = document.getElementById('assets-grid');
    container.innerHTML = '';
    assets.forEach(asset => {
        const card = document.createElement('div');
        card.className = "bg-zinc-900 rounded-3xl p-6 cursor-pointer card-hover";
        card.innerHTML = `
            <div class="flex justify-between">
                <div>
                    <span class="text-xs font-mono bg-zinc-800 px-3 py-1 rounded-full">${asset.code}</span>
                    <h3 class="font-semibold mt-4">${asset.name}</h3>
                    <p class="text-sm text-zinc-400">${asset.location}</p>
                </div>
            </div>
        `;
        card.onclick = () => alert(`Asset Detail: ${asset.name}`);
        container.appendChild(card);
    });
}

function showNewAssetModal() {
    alert("New Asset Modal - Will be implemented soon");
}

// Start App
window.onload = initApp;