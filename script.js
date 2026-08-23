/* 
 * Delta Executor - Official Website & CPA Content Locker Controller
 * Active CPA Offer URL: https://getafilenow.com/1910293
 */

// Active CPA Offer Link
const CPA_OFFER_URL = "https://getafilenow.com/1910293";

// State
let cpaClicked = false;
let currentTargetAction = "Delta APK v2.648";

// -------------------------------------------------------------
// 1. Particle Canvas System
// -------------------------------------------------------------
function initParticleCanvas() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const particleCount = Math.min(Math.floor(width / 20), 60);

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4,
            size: Math.random() * 2 + 1,
            color: Math.random() > 0.5 ? 'rgba(139, 92, 246, ' : 'rgba(6, 182, 212, ',
            alpha: Math.random() * 0.5 + 0.2
        });
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        // Draw links
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 120) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(139, 92, 246, ${0.15 * (1 - dist / 120)})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }

        // Draw particles
        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0 || p.x > width) p.vx *= -1;
            if (p.y < 0 || p.y > height) p.vy *= -1;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = p.color + p.alpha + ')';
            ctx.fill();
        });

        requestAnimationFrame(animate);
    }

    animate();
}

// -------------------------------------------------------------
// 2. CPA Content Locker Modal Controller
// -------------------------------------------------------------
function openCPALocker(actionName = "Delta APK v2.648") {
    currentTargetAction = actionName;
    const modal = document.getElementById('cpaModal');
    const targetSpan = document.getElementById('cpaTargetAction');
    const offerLink = document.getElementById('cpaOfferLink');
    const statusText = document.getElementById('cpaStatusText');

    if (targetSpan) targetSpan.innerText = actionName;
    if (offerLink) offerLink.href = CPA_OFFER_URL;
    if (statusText && !cpaClicked) statusText.innerText = "Waiting for offer completion...";

    if (modal) {
        modal.classList.remove('hidden');
        setTimeout(() => {
            modal.classList.remove('opacity-0');
            modal.querySelector('.glass-card').classList.remove('scale-95');
            modal.querySelector('.glass-card').classList.add('scale-100');
        }, 10);
    }
}

function closeCPALocker() {
    const modal = document.getElementById('cpaModal');
    if (modal) {
        modal.classList.add('opacity-0');
        modal.querySelector('.glass-card').classList.remove('scale-100');
        modal.querySelector('.glass-card').classList.add('scale-95');
        setTimeout(() => {
            modal.classList.add('hidden');
        }, 300);
    }
}

function onCPAOfferClick() {
    cpaClicked = true;
    const statusText = document.getElementById('cpaStatusText');
    showToast("Opening verification sponsor page...", "info");

    if (statusText) {
        statusText.innerText = "Verifying offer completion with CPA server...";
        statusText.classList.remove('text-amber-400');
        statusText.classList.add('text-cyan-400');
    }

    // Simulate verification status polling
    let secondsLeft = 12;
    const interval = setInterval(() => {
        secondsLeft--;
        if (statusText) {
            statusText.innerText = `Checking offer status... (${secondsLeft}s)`;
        }

        if (secondsLeft <= 0) {
            clearInterval(interval);
            if (statusText) {
                statusText.innerText = "Verification in progress. Complete offer in new window!";
                statusText.classList.remove('text-cyan-400');
                statusText.classList.add('text-emerald-400');
            }
            showToast("Complete the offer in your browser to finalize unlock!", "success");
        }
    }, 1000);
}

// -------------------------------------------------------------
// 3. Key Generator Simulation Tool
// -------------------------------------------------------------
function startKeygenProcess() {
    const input = document.getElementById('keygenInput');
    const platform = document.getElementById('keygenPlatform');
    const btn = document.getElementById('keygenBtn');
    const btnText = document.getElementById('keygenBtnText');
    const progressBox = document.getElementById('keygenProgressBox');
    const progressBar = document.getElementById('keygenProgressBar');
    const statusText = document.getElementById('keygenStatusText');
    const percentText = document.getElementById('keygenPercentText');
    const terminalLogs = document.getElementById('keygenTerminalLogs');

    const username = (input && input.value.trim()) ? input.value.trim() : "RobloxUser_" + Math.floor(Math.random() * 8999 + 1000);
    const targetPlatform = platform ? platform.value : "Android";

    if (input && !input.value.trim()) {
        input.value = username;
    }

    btn.disabled = true;
    btn.classList.add('opacity-75', 'cursor-not-allowed');
    btnText.innerText = "Generating License Key...";

    progressBox.classList.remove('hidden');
    terminalLogs.innerHTML = '';

    function log(msg, colorClass = "text-slate-400") {
        const line = document.createElement('div');
        line.className = colorClass;
        line.innerText = `[${new Date().toLocaleTimeString()}] ${msg}`;
        terminalLogs.appendChild(line);
        terminalLogs.scrollTop = terminalLogs.scrollHeight;
    }

    const steps = [
        { percent: 15, status: "Connecting to Delta Master Authentication Server...", log: `Initializing key generation for ${username} (${targetPlatform})...` },
        { percent: 35, status: "Bypassing Linkvertise & Key Checkpoints...", log: "Bypassing anti-bot checks and Linkvertise token system..." },
        { percent: 60, status: "Encrypting 24-Hour HWID License Token...", log: "Generating cryptographic 24-Hour token payload..." },
        { percent: 85, status: "Finalizing Verification Gate...", log: "License token generated successfully: DELTA-KEY-9X82-37FA" },
        { percent: 100, status: "Human Verification Required!", log: "REDIRECTING TO CPA HUMAN VERIFICATION LOCKER..." }
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
        if (currentStep < steps.length) {
            const step = steps[currentStep];
            progressBar.style.width = step.percent + '%';
            statusText.innerText = step.status;
            percentText.innerText = step.percent + '%';
            log(step.log, step.percent === 100 ? "text-amber-400 font-bold" : "text-cyan-300");
            currentStep++;
        } else {
            clearInterval(interval);
            btn.disabled = false;
            btn.classList.remove('opacity-75', 'cursor-not-allowed');
            btnText.innerText = "Generate Free Keyless License";

            // Open CPA Content Locker Modal automatically
            setTimeout(() => {
                openCPALocker(`Keyless License: ${username} (${targetPlatform})`);
            }, 600);
        }
    }, 800);
}

function scrollToKeyGen() {
    const el = document.getElementById('key-generator');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
}

// -------------------------------------------------------------
// 4. Script Hub Filters & Search
// -------------------------------------------------------------
function filterScripts(category) {
    const tabs = document.querySelectorAll('.script-tab');
    const cards = document.querySelectorAll('.script-card');

    tabs.forEach(t => t.classList.remove('active', 'bg-brand-600', 'text-white'));
    event.target.classList.add('active', 'bg-brand-600', 'text-white');

    cards.forEach(card => {
        const cardCat = card.getAttribute('data-category');
        if (category === 'all' || cardCat === category) {
            card.classList.remove('hidden');
        } else {
            card.classList.add('hidden');
        }
    });
}

function initScriptSearch() {
    const searchInput = document.getElementById('scriptSearch');
    if (!searchInput) return;

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        const cards = document.querySelectorAll('.script-card');

        cards.forEach(card => {
            const text = card.innerText.toLowerCase();
            if (text.includes(query)) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });
    });
}

// Copy script helper
function copyScript(btn, code) {
    navigator.clipboard.writeText(code).then(() => {
        const originalText = btn.innerHTML;
        btn.innerHTML = `<i class="fa-solid fa-check text-emerald-400"></i> Copied!`;
        btn.classList.add('border-emerald-500/50', 'text-emerald-300');
        showToast("Script copied to clipboard!", "success");

        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.classList.remove('border-emerald-500/50', 'text-emerald-300');
        }, 2000);
    }).catch(() => {
        showToast("Failed to copy script.", "error");
    });
}

// -------------------------------------------------------------
// 5. Install Guide Tabs
// -------------------------------------------------------------
function switchGuideTab(target) {
    const tabs = document.querySelectorAll('.guide-tab');
    const contents = document.querySelectorAll('.guide-content');

    tabs.forEach(tab => {
        tab.classList.remove('bg-brand-600', 'text-white', 'shadow-lg');
        tab.classList.add('bg-dark-800', 'text-slate-300');
    });

    const activeTab = document.getElementById(`tab-${target}`);
    if (activeTab) {
        activeTab.classList.remove('bg-dark-800', 'text-slate-300');
        activeTab.classList.add('bg-brand-600', 'text-white', 'shadow-lg');
    }

    contents.forEach(content => {
        if (content.id === `guide-${target}`) {
            content.classList.remove('hidden');
        } else {
            content.classList.add('hidden');
        }
    });
}

// -------------------------------------------------------------
// 6. FAQ Accordion
// -------------------------------------------------------------
function toggleFaq(btn) {
    const content = btn.nextElementSibling;
    const icon = btn.querySelector('i');

    if (content.classList.contains('hidden')) {
        content.classList.remove('hidden');
        icon.classList.add('rotate-180');
    } else {
        content.classList.add('hidden');
        icon.classList.remove('rotate-180');
    }
}

// -------------------------------------------------------------
// 7. Live Activity Ticker Simulation
// -------------------------------------------------------------
function initLiveTicker() {
    const container = document.getElementById('liveTickerContainer');
    if (!container) return;

    const users = [
        "RobloxKing_99", "DeltaProGamer", "BloxFruitsMaster", "xX_ShadowNinja_Xx",
        "HyperionBypasser", "BladeBallGod", "PetSimRacer", "ViperScriptz",
        "GhostReaper07", "SolRngLucky", "DaHoodEnforcer", "AlphaExecutor"
    ];

    const actions = [
        "unlocked Delta Executor APK (Android)",
        "downloaded Delta PC Windows Client",
        "generated 24h Keyless HWID License",
        "unlocked Blox Fruits Hoho Hub Script",
        "executed Blade Ball 0ms Auto-Parry",
        "downloaded Delta iOS IPA Package"
    ];

    setInterval(() => {
        const user = users[Math.floor(Math.random() * users.length)];
        const action = actions[Math.floor(Math.random() * actions.length)];
        const timeAgo = Math.floor(Math.random() * 15 + 2);

        container.style.opacity = '0';
        setTimeout(() => {
            container.innerHTML = `<span class="text-brand-300 font-semibold">${user}</span> ${action} — <span class="text-slate-400">${timeAgo} seconds ago</span>`;
            container.style.opacity = '1';
        }, 300);
    }, 4500);
}

// -------------------------------------------------------------
// 8. Toast Notifications
// -------------------------------------------------------------
function showToast(message, type = "info") {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast-enter pointer-events-auto px-4 py-3 rounded-xl backdrop-blur-md shadow-2xl border text-xs font-semibold flex items-center gap-2 max-w-sm ${
        type === 'success' ? 'bg-emerald-950/90 border-emerald-500/50 text-emerald-200' :
        type === 'error' ? 'bg-rose-950/90 border-rose-500/50 text-rose-200' :
        'bg-dark-800/90 border-brand-500/50 text-brand-200'
    }`;

    const icon = type === 'success' ? 'fa-circle-check text-emerald-400' :
                 type === 'error' ? 'fa-triangle-exclamation text-rose-400' : 'fa-circle-info text-brand-400';

    toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.remove('toast-enter');
        toast.classList.add('toast-exit');
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

// -------------------------------------------------------------
// 9. Document Ready Initialization
// -------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    initParticleCanvas();
    initScriptSearch();
    initLiveTicker();
});
