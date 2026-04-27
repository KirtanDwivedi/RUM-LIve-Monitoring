const logWin = document.getElementById('log-window');
let leakId = null;
let leakStore = [];

function log(m) {
    const d = document.createElement('div');
    d.textContent = `[${new Date().toLocaleTimeString()}] ${m}`;
    logWin.prepend(d);
}

function triggerError(type) {
    log(`Trigger: ${type}`);
    if (type === 'throw') throw new Error("Global Exception");
    if (type === 'reference') console.log(nonExistentVar);
    if (type === 'type') null.f();
    if (type === 'promise') Promise.reject("Unhandled rejection");
    if (type === 'async') { (async () => { throw new Error("Async Fail"); })(); }
}

async function callApi(url) {
    log(`Fetch: ${url}`);
    try {
        const r = await fetch(url);
        const data = await r.json();
        log(`Status ${r.status}: ${JSON.stringify(data).slice(0, 40)}`);
    } catch(e) { log(`Error: ${e.message}`); }
}

function triggerCors() {
    log("Triggering CORS Error...");
    fetch('https://google.com'); // Will fail due to CORS
}

function logStorm() {
    for(let i=0; i<100; i++) console.log("Storm Log " + i);
    log("Logged 100 times to console.");
}

function longTask() {
    log("Freezing UI for 3s...");
    const s = Date.now();
    while(Date.now() - s < 3000) {}
    log("UI thawed.");
}

function toggleLeak() {
    const s = document.getElementById('leak-status');
    if(leakId) {
        clearInterval(leakId); leakId = null; s.innerText = "OFF";
    } else {
        leakId = setInterval(() => leakStore.push(new Array(1000000).join('leak')), 100);
        s.innerText = "ON";
    }
}

function renderLargeList() {
    log("Rendering 10k items (Expect Jank)...");
    for(let i=0; i<10000; i++) {
        const el = document.createElement('div');
        el.innerText = i;
        document.body.appendChild(el);
        document.body.removeChild(el);
    }
    log("Render complete.");
}

function layoutThrash() {
    log("Thrashing layout...");
    for(let i=0; i<100; i++) {
        const h = document.body.offsetHeight; // Force reflow
        document.body.style.margin = (i % 2) + "px";
    }
}

function logFlow(name) { log(`Flow Action: ${name}`); }
function clearLogs() { logWin.innerHTML = ""; }