/**
 * ===================================================================
 * UI NAVIGATION, REAL CARTOON VOICE CHANGER, LIP-SYNC & VIDEO EXPORT
 * ===================================================================
 */

function populateCatalogUI() {
    const thumbCache = {};
    CHARACTER_CATALOG.forEach(c => {
        thumbCache[c.id] = renderCharacterPortraitDataURL(c.id);
    });

    const homeCharGrid = document.getElementById('hpanel-characters');
    if (homeCharGrid) {
        homeCharGrid.innerHTML = CHARACTER_CATALOG.map(c => `
            <div class="bg-slate-900 border border-slate-800 p-2 rounded-2xl text-center space-y-1">
                <img src="${thumbCache[c.id]}" alt="${c.name}" class="w-16 h-16 mx-auto rounded-xl object-cover border border-slate-700 shadow bg-slate-800">
                <h4 class="font-bold text-xs text-white">${c.name}</h4>
                <p class="text-[10px] text-slate-400">${c.desc}</p>
            </div>
        `).join('');
    }

    const homeBgGrid = document.getElementById('hpanel-backgrounds');
    if (homeBgGrid) {
        homeBgGrid.innerHTML = BACKGROUND_CATALOG.map(b => `
            <div class="bg-slate-900 border border-slate-800 p-2.5 rounded-2xl text-center space-y-1">
                <div class="h-12 rounded-xl bg-gradient-to-b ${b.grad} shadow-inner"></div>
                <h4 class="font-bold text-xs text-white">${b.name}</h4>
            </div>
        `).join('');
    }

    const studioCharGrid = document.getElementById('studioCharButtonsGrid');
    if (studioCharGrid) {
        studioCharGrid.innerHTML = CHARACTER_CATALOG.map(c => `
            <button onclick="addCharacterToScene('${c.id}')" class="bg-slate-800 hover:bg-indigo-600/30 border border-slate-700 hover:border-indigo-500 p-1 rounded-xl flex flex-col items-center transition">
                <img src="${thumbCache[c.id]}" alt="${c.name}" class="w-10 h-10 rounded-lg object-cover border border-slate-600 bg-slate-900">
                <span class="font-bold text-slate-200 truncate w-full text-center mt-0.5 text-[9px]">${c.name}</span>
            </button>
        `).join('');
    }

    const studioBgGrid = document.getElementById('studioBgButtonsGrid');
    if (studioBgGrid) {
        studioBgGrid.innerHTML = BACKGROUND_CATALOG.map(b => `
            <button onclick="setBg('${b.id}')" class="bg-slate-800 hover:bg-indigo-600/30 border border-slate-700 hover:border-indigo-500 p-1.5 rounded-xl flex flex-col items-center transition">
                <div class="w-full h-4 rounded bg-gradient-to-r ${b.grad} mb-1"></div>
                <span class="font-semibold text-slate-200 truncate w-full text-center">${b.name}</span>
            </button>
        `).join('');
    }
}

let appBooted = false;
function bootToonCraftApp() {
    if (appBooted) return;
    appBooted = true;
    try { populateCatalogUI(); } catch (err) { console.error(err); }

    const bar = document.getElementById('splash-progress');
    const status = document.getElementById('splash-status');

    setTimeout(() => {
        if (bar) bar.style.width = '60%';
        if (status) status.innerText = '31 कैरेक्टर्स और कार्टून वॉइस इंजन तैयार...';
    }, 120);

    setTimeout(() => {
        if (bar) bar.style.width = '100%';
        if (status) status.innerText = 'स्टूडियो तैयार है!';
    }, 350);

    setTimeout(() => {
        const splash = document.getElementById('screen-splash');
        const home = document.getElementById('screen-home');
        if (splash) {
            splash.classList.add('opacity-0');
            setTimeout(() => splash.classList.add('hidden'), 250);
        }
        if (home) home.classList.remove('hidden');
        try { renderSavedProjectsList(); } catch (e) {}
        try { drawHomeHeroPreview(); } catch (e) {}
    }, 550);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootToonCraftApp);
} else {
    bootToonCraftApp();
}
window.addEventListener('load', bootToonCraftApp);

function drawHomeHeroPreview() {
    const hCanvas = document.getElementById('homePreviewCanvas');
    if (!hCanvas) return;
    const hCtx = hCanvas.getContext('2d');
    hCtx.fillStyle = '#0f172a';
    hCtx.fillRect(0, 0, 250, 145);
    const c1 = createCharacterObject('raju', 62, 86);
    c1.scale = 0.62;
    c1.rHandRelX = 48; c1.rHandRelY = -45;
    const c2 = createCharacterObject('pinki', 128, 86);
    c2.scale = 0.62;
    const c3 = createCharacterObject('police', 194, 86);
    c3.scale = 0.62; c3.flip = true;
    drawDetailedCharacter(hCtx, c1, -1, true);
    drawDetailedCharacter(hCtx, c2, -1, true);
    drawDetailedCharacter(hCtx, c3, -1, true);
}

function showToast(msg) {
    const t = document.getElementById('toastMsg');
    if (!t) return;
    t.innerText = msg;
    t.classList.remove('hidden');
    setTimeout(() => t.classList.add('hidden'), 2600);
}

function switchHomeTab(tab) {
    ['projects', 'characters', 'backgrounds'].forEach(t => {
        document.getElementById('hpanel-' + t).classList.add('hidden');
        document.getElementById('htab-' + t).className = 'px-3.5 py-1.5 rounded-xl text-xs font-bold bg-slate-900 text-slate-400 hover:text-white';
    });
    document.getElementById('hpanel-' + tab).classList.remove('hidden');
    document.getElementById('htab-' + tab).className = 'px-3.5 py-1.5 rounded-xl text-xs font-bold bg-indigo-600 text-white';
}

function openAspectRatioModal() { document.getElementById('modal-aspect').classList.remove('hidden'); }
function closeAspectRatioModal() { document.getElementById('modal-aspect').classList.add('hidden'); }

function goBackHome() {
    studioState.isPlaying = false;
    stopBGM();
    closeStudioDrawer();
    document.getElementById('screen-studio').classList.add('hidden');
    document.getElementById('screen-home').classList.remove('hidden');
    renderSavedProjectsList();
}

let currentOpenTab = null;
const TAB_TITLES = {
    bg: 'सीन और कैमरा (Scene & Camera)',
    char: '31 कार्टून कैरेक्टर्स',
    rig: 'चेहरा घुमाना और IK पोज़',
    builder: 'कपड़े, बाल और कस्टमाइज़ेशन',
    exp: 'चेहरे के भाव और हरकतें',
    props: 'फोटो, स्टिकर और सामान',
    vfx: 'VFX और डायलॉग बबल',
    audio: 'आवाज़, वॉइस प्रोफाइल और म्यूजिक'
};

function toggleStudioTab(tab) {
    const drawer = document.getElementById('inspectorDrawer');
    if (currentOpenTab === tab && !drawer.classList.contains('hidden')) {
        closeStudioDrawer();
        return;
    }

    currentOpenTab = tab;
    drawer.classList.remove('hidden');
    document.getElementById('drawerTitle').innerText = TAB_TITLES[tab] || 'ऑप्शन पैनल';

    ['bg', 'char', 'rig', 'builder', 'exp', 'props', 'vfx', 'audio'].forEach(t => {
        document.getElementById('spanel-' + t).classList.add('hidden');
        document.getElementById('stab-' + t).className = 'stool-btn flex flex-col items-center px-2 py-1.5 rounded-xl hover:bg-slate-800 text-slate-300 min-w-[54px] transition';
    });

    document.getElementById('spanel-' + tab).classList.remove('hidden');
    document.getElementById('stab-' + tab).className = 'stool-btn flex flex-col items-center px-2 py-1.5 rounded-xl bg-indigo-600/30 text-indigo-300 border border-indigo-500/60 min-w-[54px] transition';
}

function closeStudioDrawer() {
    currentOpenTab = null;
    const drawer = document.getElementById('inspectorDrawer');
    if (drawer) drawer.classList.add('hidden');
    ['bg', 'char', 'rig', 'builder', 'exp', 'props', 'vfx', 'audio'].forEach(t => {
        const btn = document.getElementById('stab-' + t);
        if (btn) btn.className = 'stool-btn flex flex-col items-center px-2 py-1.5 rounded-xl hover:bg-slate-800 text-slate-300 min-w-[54px] transition';
    });
}

function uploadCustomBackground(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
            const customId = 'upload_bg_' + Date.now();
            loadedCustomBgImages[customId] = img;
            studioState.bg = customId;
            timelineFrames[studioState.currentFrameIdx] = captureCurrentFrame();
            showToast('आपका बैकग्राउंड सीन पर लग गया!');
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

function importCustomCharacterSprite(event) {
    const file = event.target.files[0];
    if (!file) return;
    if (studioState.characters.length >= 6) {
        showToast('स्टेज पर अधिकतम 6 कैरेक्टर रख सकते हैं!');
        return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
            const spriteKey = 'custom_char_' + Date.now();
            loadedCustomCharImages[spriteKey] = img;
            const newChar = createCharacterObject('raju', canvas.width * 0.5, canvas.height * 0.62);
            newChar.name = 'Custom';
            newChar.customSpriteKey = spriteKey;
            newChar.scale = getDefaultCharScale();
            studioState.characters.push(newChar);
            studioState.activeCharIdx = studioState.characters.length - 1;
            syncInspectorUI();
            timelineFrames[studioState.currentFrameIdx] = captureCurrentFrame();
            showToast('आपका कैरेक्टर स्टेज पर जुड़ गया!');
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

let timelineFrames = [];
let frameAudioStore = {};
let loopStarted = false;

function setHDCanvasResolution(ratio) {
    if (ratio === '16:9') { canvas.width = 1280; canvas.height = 720; }
    else if (ratio === '9:16') { canvas.width = 720; canvas.height = 1280; }
    else { canvas.width = 1080; canvas.height = 1080; }
}

function startNewStudio(ratio) {
    closeAspectRatioModal();
    closeStudioDrawer();
    document.getElementById('screen-home').classList.add('hidden');
    document.getElementById('screen-studio').classList.remove('hidden');

    studioState.aspectRatio = ratio;
    setHDCanvasResolution(ratio);

    const wrapper = document.getElementById('stageWrapper');
    wrapper.classList.remove('aspect-video', 'aspect-[9/16]', 'aspect-square', 'max-w-3xl', 'max-w-xs', 'max-w-md');
    if (ratio === '16:9') wrapper.classList.add('aspect-video', 'max-w-3xl');
    else if (ratio === '9:16') wrapper.classList.add('aspect-[9/16]', 'max-w-xs');
    else wrapper.classList.add('aspect-square', 'max-w-md');

    studioState.bg = 'park';
    studioState.cameraZoom = 1.0;
    studioState.cameraPanX = 0;
    studioState.vfx = 'none';
    studioState.props = [];
    frameAudioStore = {};

    const c1 = createCharacterObject('raju', canvas.width * 0.34, canvas.height * 0.62);
    const c2 = createCharacterObject('pinki', canvas.width * 0.66, canvas.height * 0.62);
    c1.scale = getDefaultCharScale();
    c2.scale = getDefaultCharScale();
    studioState.characters = [c1, c2];
    studioState.activeCharIdx = 0;
    studioState.speakingCharIdx = -1;

    timelineFrames = [captureCurrentFrame()];
    studioState.currentFrameIdx = 0;
    updateTimelineUI();
    syncInspectorUI();
    if (!loopStarted) {
        loopStarted = true;
        studioRenderLoop();
    }
}

function loadDemoProject() {
    startNewStudio('16:9');
    const c1 = createCharacterObject('raju', canvas.width * 0.25, canvas.height * 0.62);
    const c2 = createCharacterObject('pinki', canvas.width * 0.50, canvas.height * 0.62);
    const c3 = createCharacterObject('police', canvas.width * 0.76, canvas.height * 0.62);
    c1.scale = 1.85; c2.scale = 1.85; c3.scale = 1.92; c3.flip = true;

    studioState.characters = [c1, c2, c3];
    timelineFrames = [captureCurrentFrame()];

    studioState.characters[0].rHandRelX = 50;
    studioState.characters[0].rHandRelY = -48;
    studioState.characters[0].rFootRelX = 28;
    studioState.characters[0].rFootRelY = 66;
    studioState.characters[0].headAngle = 10;
    timelineFrames.push(captureCurrentFrame());

    studioState.characters[2].lHandRelX = -52;
    studioState.characters[2].lHandRelY = -28;
    studioState.characters[2].neckAngle = -8;
    timelineFrames.push(captureCurrentFrame());

    studioState.currentFrameIdx = 0;
    applyFrameState(timelineFrames[0]);
    updateTimelineUI();
    showToast('डेमो कहानी लोड हो गई! Play Movie दबाएं।');
}

function studioRenderLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    studioState.animTick++;

    studioState.blinkTimer++;
    if (studioState.blinkTimer > 165) {
        studioState.isBlinking = true;
        if (studioState.blinkTimer > 175) { studioState.isBlinking = false; studioState.blinkTimer = 0; }
    }

    ctx.save();
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    ctx.translate(cx + studioState.cameraPanX, cy);
    ctx.scale(studioState.cameraZoom, studioState.cameraZoom);
    ctx.translate(-cx, -cy);

    drawLayer1Background();
    drawVectorPropsLayer('back');
    studioState.characters.forEach((c, i) => drawDetailedCharacter(ctx, c, i));
    drawVectorPropsLayer('front');
    drawLayer5VFX();

    ctx.restore();
    requestAnimationFrame(studioRenderLoop);
}

let dragTarget = null;
let selectedPropIdx = -1;

function getCanvasCoords(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const rawX = (clientX - rect.left) * (canvas.width / rect.width);
    const rawY = (clientY - rect.top) * (canvas.height / rect.height);

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    return {
        x: (rawX - cx - studioState.cameraPanX) / studioState.cameraZoom + cx,
        y: (rawY - cy) / studioState.cameraZoom + cy
    };
}

canvas.addEventListener('pointerdown', (e) => {
    if (studioState.isPlaying) return;
    const pos = getCanvasCoords(e);

    const activeChar = studioState.characters[studioState.activeCharIdx];
    if (activeChar && studioState.showIK && !activeChar.customSpriteKey) {
        const dir = activeChar.flip ? -1 : 1;
        const torsoW = activeChar.bodyType === 'chubby' ? 64 : (activeChar.bodyType === 'kid' ? 38 : 46);
        const legLen = activeChar.bodyType === 'kid' ? 21 : (activeChar.bodyType === 'tall' ? 28 : 25);

        const lArmIK = solveTwoBoneIK(-torsoW * 0.46, -18, activeChar.lHandRelX, activeChar.lHandRelY, 24, 22, 1);
        const rArmIK = solveTwoBoneIK(torsoW * 0.46, -18, activeChar.rHandRelX, activeChar.rHandRelY, 24, 22, -1);
        const lLegIK = solveTwoBoneIK(-11, 26, activeChar.lFootRelX, activeChar.lFootRelY, legLen, legLen, -1);
        const rLegIK = solveTwoBoneIK(11, 26, activeChar.rFootRelX, activeChar.rFootRelY, legLen, legLen, -1);

        const totalHeadRad = ((activeChar.neckAngle + activeChar.headAngle) * Math.PI) / 180;
        const headWorldX = activeChar.x + (Math.sin(totalHeadRad) * 68) * activeChar.scale * dir;
        const headWorldY = activeChar.y + (-34 - Math.cos(totalHeadRad) * 58) * activeChar.scale;

        const ikChecks = [
            { type: 'ik_head', wx: headWorldX, wy: headWorldY },
            { type: 'ik_lhand', wx: activeChar.x + lArmIK.ex * activeChar.scale * dir, wy: activeChar.y + lArmIK.ey * activeChar.scale },
            { type: 'ik_rhand', wx: activeChar.x + rArmIK.ex * activeChar.scale * dir, wy: activeChar.y + rArmIK.ey * activeChar.scale },
            { type: 'ik_lfoot', wx: activeChar.x + lLegIK.ex * activeChar.scale * dir, wy: activeChar.y + lLegIK.ey * activeChar.scale },
            { type: 'ik_rfoot', wx: activeChar.x + rLegIK.ex * activeChar.scale * dir, wy: activeChar.y + rLegIK.ey * activeChar.scale }
        ];

        for (const item of ikChecks) {
            if (Math.hypot(pos.x - item.wx, pos.y - item.wy) < 32) {
                dragTarget = { type: item.type, index: studioState.activeCharIdx };
                return;
            }
        }
    }

    for (let i = studioState.props.length - 1; i >= 0; i--) {
        if (Math.hypot(pos.x - studioState.props[i].x, pos.y - studioState.props[i].y) < 65 * (studioState.props[i].scale || 1)) {
            selectedPropIdx = i;
            const scaleSlider = document.getElementById('propScaleSlider');
            if (scaleSlider) scaleSlider.value = studioState.props[i].scale || 1.0;
            dragTarget = { type: 'prop', index: i };
            return;
        }
    }
    selectedPropIdx = -1;

    for (let i = studioState.characters.length - 1; i >= 0; i--) {
        const c = studioState.characters[i];
        if (Math.abs(pos.x - c.x) < 48 * c.scale && Math.abs(pos.y - c.y) < 95 * c.scale) {
            studioState.activeCharIdx = i;
            syncInspectorUI();
            dragTarget = { type: 'char', index: i };
            return;
        }
    }

    closeStudioDrawer();
});

canvas.addEventListener('pointermove', (e) => {
    if (!dragTarget) return;
    const pos = getCanvasCoords(e);
    const c = studioState.characters[dragTarget.index];

    if (dragTarget.type === 'char') {
        c.x = pos.x; c.y = pos.y;
    } else if (dragTarget.type === 'prop') {
        studioState.props[dragTarget.index].x = pos.x;
        studioState.props[dragTarget.index].y = pos.y;
    } else if (c) {
        const dir = c.flip ? -1 : 1;
        const relX = (pos.x - c.x) / (c.scale * dir);
        const relY = (pos.y - c.y) / c.scale;

        if (dragTarget.type === 'ik_lhand') { c.lHandRelX = relX; c.lHandRelY = relY; }
        else if (dragTarget.type === 'ik_rhand') { c.rHandRelX = relX; c.rHandRelY = relY; }
        else if (dragTarget.type === 'ik_lfoot') { c.lFootRelX = relX; c.lFootRelY = relY; }
        else if (dragTarget.type === 'ik_rfoot') { c.rFootRelX = relX; c.rFootRelY = relY; }
        else if (dragTarget.type === 'ik_head') {
            const angleDeg = Math.max(-35, Math.min(35, Math.round(Math.atan2(relX, -relY - 25) * (180 / Math.PI))));
            c.headAngle = angleDeg;
            c.neckAngle = Math.round(angleDeg * 0.4);
            c.faceYaw = Math.max(-1, Math.min(1, parseFloat((relX / 35).toFixed(2))));
            c.facePitch = Math.max(-1, Math.min(1, parseFloat(((relY + 92) / 30).toFixed(2))));
            syncInspectorUI();
        }
    }
});

window.addEventListener('pointerup', () => {
    if (dragTarget) {
        timelineFrames[studioState.currentFrameIdx] = captureCurrentFrame();
        dragTarget = null;
    }
});

/**
 * ===================================================================
 * REAL-TIME GRANULAR PITCH-SHIFTER (कार्टून आवाज़ बदलने वाला इंजन)
 * ===================================================================
 */
let sharedAudioCtx = null;
let exportAudioDest = null;
let isRecordingVoice = false;
let mediaRecorder = null;
let micStream = null;
let recordedChunks = [];
let liveLipSyncCurve = [];
let activeBgmInterval = null;
let customBgmAudioBuffer = null;
let customBgmSourceNode = null;

function ensureAudioContext() {
    if (!sharedAudioCtx) {
        const AudioCtxClass = window.AudioContext || window.webkitAudioContext;
        sharedAudioCtx = new AudioCtxClass();
        exportAudioDest = sharedAudioCtx.createMediaStreamDestination();
        const silentOsc = sharedAudioCtx.createOscillator();
        const silentGain = sharedAudioCtx.createGain();
        silentGain.gain.value = 0.0001;
        silentOsc.connect(silentGain);
        silentGain.connect(exportAudioDest);
        silentOsc.start();
    }
    if (sharedAudioCtx.state === 'suspended') sharedAudioCtx.resume();
    return sharedAudioCtx;
}

// असली आवाज को बिना स्पीड बदले कार्टून (Ladies/Kid/Old/Heavy/Robot) में बदलने वाला DSP नोड
function createCartoonPitchShifterNode(ctxA, semitones) {
    const bufferSize = 2048;
    const processor = ctxA.createScriptProcessor(bufferSize, 1, 1);
    const pitchRatio = Math.pow(2, semitones / 12);

    const ringSize = 8192;
    const ringBuffer = new Float32Array(ringSize);
    let writeIdx = 0;
    let phase = 0;
    const grainSize = 2048;

    processor.onaudioprocess = (e) => {
        const input = e.inputBuffer.getChannelData(0);
        const output = e.outputBuffer.getChannelData(0);

        for (let i = 0; i < input.length; i++) {
            ringBuffer[writeIdx] = input[i];

            // अगर pitchRatio == 1 है तो सीधी आवाज दें
            if (Math.abs(pitchRatio - 1.0) < 0.02) {
                output[i] = input[i];
            } else {
                phase += (1.0 - pitchRatio) / grainSize;
                if (phase >= 1.0) phase -= 1.0;
                if (phase < 0.0) phase += 1.0;

                const phase2 = (phase + 0.5) % 1.0;
                const delay1 = phase * grainSize;
                const delay2 = phase2 * grainSize;

                // Dual-tap crossfading grain read
                const readPos1 = (writeIdx - delay1 + ringSize) % ringSize;
                const readPos2 = (writeIdx - delay2 + ringSize) % ringSize;

                const idx1A = Math.floor(readPos1);
                const idx1B = (idx1A + 1) % ringSize;
                const frac1 = readPos1 - idx1A;
                const s1 = ringBuffer[idx1A] * (1 - frac1) + ringBuffer[idx1B] * frac1;

                const idx2A = Math.floor(readPos2);
                const idx2B = (idx2A + 1) % ringSize;
                const frac2 = readPos2 - idx2A;
                const s2 = ringBuffer[idx2A] * (1 - frac2) + ringBuffer[idx2B] * frac2;

                const w1 = 1.0 - Math.abs(2.0 * phase - 1.0);
                const w2 = 1.0 - Math.abs(2.0 * phase2 - 1.0);

                output[i] = (s1 * w1 + s2 * w2) * 1.15;
            }

            writeIdx = (writeIdx + 1) % ringSize;
        }
    };

    return processor;
}

function getSemitonesForProfile(profile) {
    const map = {
        gents: -2.0,    // गहरा कार्टून पुरुष
        ladies: 5.5,    // पतली और मीठी महिला आवाज
        kid: 8.5,       // छोटे बच्चे की आवाज
        old: -4.0,      // बूढ़े बाबा / दादी की आवाज
        heavy: -7.0,    // भारी विलेन / बॉस आवाज
        robot: -4.5     // रोबोटिक आवाज
    };
    return map[profile] !== undefined ? map[profile] : 0;
}

function stopBGM() {
    if (activeBgmInterval) {
        clearInterval(activeBgmInterval);
        activeBgmInterval = null;
    }
    if (customBgmSourceNode) {
        try { customBgmSourceNode.stop(); } catch (e) {}
        customBgmSourceNode = null;
    }
}

async function importCustomBGMMusic(event) {
    const file = event.target.files[0];
    if (!file) return;
    try {
        const ctxA = ensureAudioContext();
        const buf = await file.arrayBuffer();
        customBgmAudioBuffer = await ctxA.decodeAudioData(buf);
        document.getElementById('customBgmName').innerText = file.name;
        document.getElementById('customBgmStatus').classList.remove('hidden');
        startCustomBGMLoop();
        showToast('आपका कस्टम म्यूजिक BGM में जुड़ गया!');
    } catch (err) {
        showToast('म्यूजिक फाइल लोड करने में समस्या हुई।');
    }
}

function startCustomBGMLoop() {
    stopBGM();
    if (!customBgmAudioBuffer) return;
    const ctxA = ensureAudioContext();
    const src = ctxA.createBufferSource();
    src.buffer = customBgmAudioBuffer;
    src.loop = true;
    const gain = ctxA.createGain();
    gain.gain.value = 0.25;
    src.connect(gain);
    gain.connect(ctxA.destination);
    if (exportAudioDest) gain.connect(exportAudioDest);
    src.start(0);
    customBgmSourceNode = src;
}

function clearCustomBGMMusic() {
    stopBGM();
    customBgmAudioBuffer = null;
    document.getElementById('customBgmStatus').classList.add('hidden');
    showToast('कस्टम म्यूजिक हटा दिया गया।');
}

function setBGM(mode) {
    stopBGM();
    if (mode === 'none') { showToast('BGM बंद किया गया'); return; }
    const ctxA = ensureAudioContext();
    const notes = mode === 'comedy' ? [261.6, 329.6, 392.0, 329.6] : [146.8, 155.6, 138.6, 130.8];
    let step = 0;
    activeBgmInterval = setInterval(() => {
        const osc = ctxA.createOscillator();
        const gain = ctxA.createGain();
        osc.type = mode === 'comedy' ? 'triangle' : 'sine';
        osc.frequency.value = notes[step % notes.length];
        gain.gain.setValueAtTime(0.06, ctxA.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.005, ctxA.currentTime + 0.32);
        osc.connect(gain);
        gain.connect(ctxA.destination);
        if (exportAudioDest) gain.connect(exportAudioDest);
        osc.start(); osc.stop(ctxA.currentTime + 0.34);
        step++;
    }, 420);
    showToast(`${mode === 'comedy' ? 'कॉमेडी' : 'सस्पेंस'} BGM चालू!`);
}

// ऑडियो बफर से सटीक लिप-सिंक एनवेलप निकालना
function extractAccurateLipSyncCurve(audioBuffer) {
    const channelData = audioBuffer.getChannelData(0);
    const duration = audioBuffer.duration;
    // हर 1/30 सेकंड (30 FPS) के लिए एक लिप-सिंक सैंपल निकालें
    const totalSamples = Math.max(15, Math.ceil(duration * 30));
    const blockSize = Math.max(1, Math.floor(channelData.length / totalSamples));
    const curve = [];

    for (let i = 0; i < totalSamples; i++) {
        let sumSq = 0;
        const start = i * blockSize;
        const end = Math.min(channelData.length, start + blockSize);
        for (let j = start; j < end; j++) {
            const val = channelData[j];
            sumSq += val * val;
        }
        const rms = Math.sqrt(sumSq / Math.max(1, end - start));
        // सेंसिटिविटी बूस्ट ताकि हल्की आवाज पर भी मुँह साफ हिले और चुप होने पर बंद हो
        const mouthOpen = rms < 0.015 ? 0 : Math.min(1, rms * 5.2);
        curve.push(mouthOpen);
    }
    return curve;
}

async function toggleRealMicRecording() {
    const btn = document.getElementById('micRecordBtn');
    const txt = document.getElementById('micRecordText');
    const badge = document.getElementById('liveMicBadge');

    if (isRecordingVoice) {
        isRecordingVoice = false;
        if (mediaRecorder && mediaRecorder.state !== 'inactive') mediaRecorder.stop();
        if (micStream) micStream.getTracks().forEach(t => t.stop());
        studioState.mouthOpenness = 0;
        studioState.speakingCharIdx = -1;
        btn.classList.remove('recording-pulse');
        txt.innerText = 'आवाज़ रिकॉर्ड करें';
        badge.classList.add('hidden');
        return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        showToast('माइक उपलब्ध नहीं है, ऑडियो फाइल इम्पोर्ट करें।');
        return;
    }

    try {
        const ctxA = ensureAudioContext();
        micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const source = ctxA.createMediaStreamSource(micStream);
        const analyser = ctxA.createAnalyser();
        analyser.fftSize = 256;
        source.connect(analyser);

        recordedChunks = [];
        liveLipSyncCurve = [];
        mediaRecorder = new MediaRecorder(micStream);

        mediaRecorder.ondataavailable = (e) => { if (e.data.size > 0) recordedChunks.push(e.data); };
        mediaRecorder.onstop = async () => {
            try {
                const blob = new Blob(recordedChunks, { type: mediaRecorder.mimeType || 'audio/webm' });
                const arrayBuf = await blob.arrayBuffer();
                const audioBuffer = await ctxA.decodeAudioData(arrayBuf);
                const activeChar = studioState.characters[studioState.activeCharIdx];
                const accurateCurve = extractAccurateLipSyncCurve(audioBuffer);

                frameAudioStore[studioState.currentFrameIdx] = {
                    audioBuffer,
                    lipCurve: accurateCurve,
                    voiceProfile: activeChar ? activeChar.voiceProfile : 'gents',
                    semitones: activeChar ? activeChar.voiceSemitones : -2,
                    charIdx: studioState.activeCharIdx
                };
                updateTimelineUI();
                syncInspectorUI();
                showToast(`${activeChar ? activeChar.name : 'कैरेक्टर'} की कार्टून आवाज़ और लिप-सिंक सेव हो गए!`);
                // रिकॉर्डिंग खत्म होते ही तुरंत कार्टून आवाज़ सुनाएं
                playCurrentFrameAudio();
            } catch (decodeErr) {
                showToast('ऑडियो प्रोसेस करने में समस्या हुई।');
            }
        };

        mediaRecorder.start();
        isRecordingVoice = true;
        studioState.speakingCharIdx = studioState.activeCharIdx;
        btn.classList.add('recording-pulse');
        txt.innerText = 'रिकॉर्डिंग रोकें';
        badge.classList.remove('hidden');

        const timeData = new Uint8Array(analyser.fftSize);
        function sampleVoiceEnvelope() {
            if (!isRecordingVoice) return;
            analyser.getByteTimeDomainData(timeData);
            let sumSq = 0;
            for (let i = 0; i < timeData.length; i++) {
                const norm = (timeData[i] - 128) / 128;
                sumSq += norm * norm;
            }
            const rms = Math.sqrt(sumSq / timeData.length);
            const openVal = rms < 0.02 ? 0 : Math.min(1, rms * 5.5);
            studioState.mouthOpenness = openVal;
            requestAnimationFrame(sampleVoiceEnvelope);
        }
        sampleVoiceEnvelope();
    } catch (err) {
        showToast('माइक की अनुमति दें या ऑडियो फाइल इम्पोर्ट करें।');
    }
}

async function importAudioFile(event) {
    const file = event.target.files[0];
    if (!file) return;
    try {
        const ctxA = ensureAudioContext();
        const buf = await file.arrayBuffer();
        const audioBuffer = await ctxA.decodeAudioData(buf);
        const curve = extractAccurateLipSyncCurve(audioBuffer);

        const activeChar = studioState.characters[studioState.activeCharIdx];
        frameAudioStore[studioState.currentFrameIdx] = {
            audioBuffer,
            lipCurve: curve,
            voiceProfile: activeChar ? activeChar.voiceProfile : 'gents',
            semitones: activeChar ? activeChar.voiceSemitones : -2,
            charIdx: studioState.activeCharIdx
        };
        updateTimelineUI();
        syncInspectorUI();
        showToast('ऑडियो फाइल और लिप-सिंक जुड़ गए!');
    } catch (e) {
        showToast('ऑडियो फाइल लोड करने में त्रुटि हुई।');
    }
}

function playFrameStoredAudio(frameIdx) {
    const entry = frameAudioStore[frameIdx];
    if (!entry || !entry.audioBuffer) return 0;

    const ctxA = ensureAudioContext();
    const src = ctxA.createBufferSource();
    src.buffer = entry.audioBuffer;

    const activeChar = studioState.characters[entry.charIdx];
    const profile = activeChar ? activeChar.voiceProfile : (entry.voiceProfile || 'gents');
    const semitones = activeChar && activeChar.voiceSemitones !== undefined
        ? activeChar.voiceSemitones
        : getSemitonesForProfile(profile);

    // रियल-टाइम पिच शिफ्टर से आवाज बदलें
    const pitchShifter = createCartoonPitchShifterNode(ctxA, semitones);

    // आवाज को और स्पष्ट और कार्टूनी बनाने के लिए फॉर्मेट फिल्टर
    const filter = ctxA.createBiquadFilter();
    if (profile === 'ladies') {
        filter.type = 'peaking';
        filter.frequency.value = 2800;
        filter.Q.value = 1.3;
        filter.gain.value = 8.0;
    } else if (profile === 'kid') {
        filter.type = 'highshelf';
        filter.frequency.value = 2000;
        filter.gain.value = 9.0;
    } else if (profile === 'old') {
        filter.type = 'bandpass';
        filter.frequency.value = 1100;
        filter.Q.value = 0.9;
        // बुजुर्ग आवाज में हल्की कंपन (Tremolo)
        const lfo = ctxA.createOscillator();
        const lfoGain = ctxA.createGain();
        lfo.frequency.value = 7.0;
        lfoGain.gain.value = 0.035;
        lfo.connect(lfoGain);
        lfoGain.connect(src.playbackRate);
        lfo.start(0);
        lfo.stop(ctxA.currentTime + entry.audioBuffer.duration + 0.1);
    } else if (profile === 'heavy') {
        filter.type = 'lowshelf';
        filter.frequency.value = 240;
        filter.gain.value = 10.0;
    } else if (profile === 'robot') {
        filter.type = 'bandpass';
        filter.frequency.value = 1400;
        filter.Q.value = 2.5;
    } else {
        filter.type = 'lowshelf';
        filter.frequency.value = 200;
        filter.gain.value = 5.5;
    }

    const masterGain = ctxA.createGain();
    masterGain.gain.value = 1.25;

    src.connect(pitchShifter);
    pitchShifter.connect(filter);
    filter.connect(masterGain);

    masterGain.connect(ctxA.destination);
    if (exportAudioDest) masterGain.connect(exportAudioDest);

    if (document.getElementById('echoToggle')?.checked) {
        const delay = ctxA.createDelay();
        delay.delayTime.value = 0.22;
        const feedback = ctxA.createGain();
        feedback.gain.value = 0.35;
        masterGain.connect(delay);
        delay.connect(feedback);
        feedback.connect(delay);
        delay.connect(ctxA.destination);
        if (exportAudioDest) delay.connect(exportAudioDest);
    }

    src.start(0);
    return entry.audioBuffer.duration;
}

let activeLipSyncInterval = null;
function playCurrentFrameAudio() {
    const entry = frameAudioStore[studioState.currentFrameIdx];
    if (!entry) { showToast('इस फ्रेम में कोई रिकॉर्डेड आवाज़ नहीं है।'); return; }

    if (activeLipSyncInterval) clearInterval(activeLipSyncInterval);
    const dur = playFrameStoredAudio(studioState.currentFrameIdx);
    studioState.speakingCharIdx = entry.charIdx;
    studioState.activeCharIdx = entry.charIdx;
    syncInspectorUI();

    const startTime = performance.now();
    const totalMs = dur * 1000;
    const curve = entry.lipCurve || [];

    activeLipSyncInterval = setInterval(() => {
        const elapsed = performance.now() - startTime;
        if (elapsed >= totalMs) {
            clearInterval(activeLipSyncInterval);
            studioState.mouthOpenness = 0;
            studioState.speakingCharIdx = -1;
            return;
        }
        const progress = elapsed / totalMs;
        const cIdx = Math.min(curve.length - 1, Math.floor(progress * curve.length));
        studioState.mouthOpenness = curve[cIdx] || 0;
    }, 25);
}

function playSynthSFX(type) {
    const ctxA = ensureAudioContext();
    const osc = ctxA.createOscillator();
    const gain = ctxA.createGain();
    osc.connect(gain); gain.connect(ctxA.destination);
    if (exportAudioDest) gain.connect(exportAudioDest);
    const now = ctxA.currentTime;
    if (type === 'pop') {
        osc.type = 'sine'; osc.frequency.setValueAtTime(300, now); osc.frequency.exponentialRampToValueAtTime(750, now + 0.12);
        gain.gain.setValueAtTime(0.4, now); gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
        osc.start(now); osc.stop(now + 0.12);
    } else if (type === 'slap') {
        osc.type = 'sawtooth'; osc.frequency.setValueAtTime(180, now); osc.frequency.exponentialRampToValueAtTime(40, now + 0.15);
        gain.gain.setValueAtTime(0.6, now); gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
        osc.start(now); osc.stop(now + 0.15);
    } else if (type === 'shock') {
        osc.type = 'square'; osc.frequency.setValueAtTime(600, now); osc.frequency.linearRampToValueAtTime(150, now + 0.35);
        gain.gain.setValueAtTime(0.3, now); gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
        osc.start(now); osc.stop(now + 0.35);
    } else if (type === 'laugh') {
        osc.type = 'triangle'; [400, 500, 400, 520, 420].forEach((f, i) => osc.frequency.setValueAtTime(f, now + i * 0.1));
        gain.gain.setValueAtTime(0.35, now); gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5);
        osc.start(now); osc.stop(now + 0.5);
    }
}

function captureCurrentFrame() {
    return JSON.parse(JSON.stringify({
        bg: studioState.bg,
        cameraZoom: studioState.cameraZoom,
        cameraPanX: studioState.cameraPanX,
        vfx: studioState.vfx,
        characters: studioState.characters,
        props: studioState.props
    }));
}

function applyFrameState(frame) {
    studioState.bg = frame.bg;
    studioState.cameraZoom = frame.cameraZoom;
    studioState.cameraPanX = frame.cameraPanX;
    studioState.vfx = frame.vfx;
    studioState.characters = JSON.parse(JSON.stringify(frame.characters));
    studioState.props = JSON.parse(JSON.stringify(frame.props));
    syncInspectorUI();
}

function addKeyframe() {
    timelineFrames.push(captureCurrentFrame());
    studioState.currentFrameIdx = timelineFrames.length - 1;
    updateTimelineUI();
    syncInspectorUI();
    showToast(`Frame ${timelineFrames.length} जोड़ा गया!`);
}

function duplicateCurrentKeyframe() {
    const copy = JSON.parse(JSON.stringify(timelineFrames[studioState.currentFrameIdx]));
    timelineFrames.splice(studioState.currentFrameIdx + 1, 0, copy);
    studioState.currentFrameIdx++;
    updateTimelineUI();
    showToast('फ्रेम की कॉपी बन गई!');
}

function deleteKeyframe(idx, e) {
    e.stopPropagation();
    if (timelineFrames.length <= 1) { showToast('कम से कम 1 फ्रेम ज़रूरी है!'); return; }
    timelineFrames.splice(idx, 1);
    const newAudioStore = {};
    Object.keys(frameAudioStore).forEach(k => {
        const ki = parseInt(k);
        if (ki < idx) newAudioStore[ki] = frameAudioStore[ki];
        else if (ki > idx) newAudioStore[ki - 1] = frameAudioStore[ki];
    });
    frameAudioStore = newAudioStore;
    studioState.currentFrameIdx = Math.max(0, idx - 1);
    applyFrameState(timelineFrames[studioState.currentFrameIdx]);
    updateTimelineUI();
}

function updateTimelineUI() {
    const container = document.getElementById('timelineContainer');
    container.innerHTML = '';
    timelineFrames.forEach((f, idx) => {
        const active = idx === studioState.currentFrameIdx;
        const hasAudio = !!frameAudioStore[idx];
        const el = document.createElement('div');
        el.onclick = () => {
            if (studioState.isPlaying) return;
            studioState.currentFrameIdx = idx;
            applyFrameState(timelineFrames[idx]);
            updateTimelineUI();
        };
        el.className = `relative flex-shrink-0 w-16 h-10 px-1.5 rounded-lg border-2 cursor-pointer flex flex-col items-center justify-center transition ${
            active ? 'border-amber-400 bg-slate-800 shadow-md' : 'border-slate-700 bg-slate-900 hover:border-slate-500'
        }`;
        el.innerHTML = `
            <span class="text-[10px] font-bold ${active ? 'text-amber-400' : 'text-slate-300'}">Frame ${idx + 1}</span>
            <span class="text-[8px] ${hasAudio ? 'text-emerald-400 font-bold' : 'text-slate-500'}">${hasAudio ? 'Audio' : '1.0s'}</span>
            ${timelineFrames.length > 1 ? `<button onclick="deleteKeyframe(${idx}, event)" class="absolute -top-1.5 -right-1.5 bg-red-600 text-white w-4 h-4 rounded-full text-[9px] flex items-center justify-center">×</button>` : ''}
        `;
        container.appendChild(el);
    });
    document.getElementById('hudFrameInfo').innerText = `Frame ${studioState.currentFrameIdx + 1} / ${timelineFrames.length}`;
}

function playFullMovie(onCompleteCallback = null) {
    if (timelineFrames.length < 2) addKeyframe();
    if (studioState.isPlaying) return;
    closeStudioDrawer();
    studioState.isPlaying = true;
    const btn = document.getElementById('playMovieBtn');
    const btnM = document.getElementById('playMovieBtnMobile');
    if (btn) btn.innerText = 'Playing...';
    if (btnM) btnM.innerText = 'Playing';

    let fIdx = 0;
    let frameStartTime = performance.now();
    let frameDurationMs = 900;
    let currentAudioEntry = null;

    function startFrameAudioIfAny(index) {
        frameStartTime = performance.now();
        currentAudioEntry = frameAudioStore[index] || null;
        if (currentAudioEntry) {
            const dur = playFrameStoredAudio(index);
            studioState.speakingCharIdx = currentAudioEntry.charIdx;
            studioState.activeCharIdx = currentAudioEntry.charIdx;
            frameDurationMs = Math.max(850, dur * 1000);
        } else {
            studioState.speakingCharIdx = -1;
            frameDurationMs = 850;
        }
    }

    startFrameAudioIfAny(0);

    function playbackStep() {
        if (fIdx >= timelineFrames.length - 1) {
            studioState.isPlaying = false;
            studioState.mouthOpenness = 0;
            studioState.speakingCharIdx = -1;
            if (btn) btn.innerText = '▶ Play Movie';
            if (btnM) btnM.innerText = '▶ Play';
            studioState.currentFrameIdx = timelineFrames.length - 1;
            applyFrameState(timelineFrames[studioState.currentFrameIdx]);
            updateTimelineUI();
            if (onCompleteCallback) onCompleteCallback();
            return;
        }

        const f1 = timelineFrames[fIdx];
        const f2 = timelineFrames[fIdx + 1];
        const elapsed = performance.now() - frameStartTime;
        const t = Math.min(1, elapsed / frameDurationMs);

        studioState.bg = f2.bg;
        studioState.vfx = f2.vfx;
        studioState.cameraZoom = f1.cameraZoom + (f2.cameraZoom - f1.cameraZoom) * t;
        studioState.cameraPanX = f1.cameraPanX + (f2.cameraPanX - f1.cameraPanX) * t;

        studioState.characters.forEach((c, i) => {
            const c1 = f1.characters[i] || f2.characters[i];
            const c2 = f2.characters[i] || c1;
            if (!c1 || !c2) return;
            c.x = c1.x + (c2.x - c1.x) * t;
            c.y = c1.y + (c2.y - c1.y) * t;
            c.scale = c1.scale + (c2.scale - c1.scale) * t;
            c.neckAngle = c1.neckAngle + (c2.neckAngle - c1.neckAngle) * t;
            c.headAngle = c1.headAngle + (c2.headAngle - c1.headAngle) * t;
            c.faceYaw = (c1.faceYaw || 0) + ((c2.faceYaw || 0) - (c1.faceYaw || 0)) * t;
            c.facePitch = (c1.facePitch || 0) + ((c2.facePitch || 0) - (c1.facePitch || 0)) * t;
            c.eyeLookX = c1.eyeLookX + (c2.eyeLookX - c1.eyeLookX) * t;
            c.eyeLookY = c1.eyeLookY + (c2.eyeLookY - c1.eyeLookY) * t;
            c.lHandRelX = c1.lHandRelX + (c2.lHandRelX - c1.lHandRelX) * t;
            c.lHandRelY = c1.lHandRelY + (c2.lHandRelY - c1.lHandRelY) * t;
            c.rHandRelX = c1.rHandRelX + (c2.rHandRelX - c1.rHandRelX) * t;
            c.rHandRelY = c1.rHandRelY + (c2.rHandRelY - c1.rHandRelY) * t;
            c.lFootRelX = c1.lFootRelX + (c2.lFootRelX - c1.lFootRelX) * t;
            c.lFootRelY = c1.lFootRelY + (c2.lFootRelY - c1.lFootRelY) * t;
            c.rFootRelX = c1.rFootRelX + (c2.rFootRelX - c1.rFootRelX) * t;
            c.rFootRelY = c1.rFootRelY + (c2.rFootRelY - c1.rFootRelY) * t;
            c.expression = c2.expression;
            c.action = c2.action;
            c.dialogue = c2.dialogue;
            c.bubbleType = c2.bubbleType;
        });

        if (currentAudioEntry && currentAudioEntry.lipCurve.length > 0) {
            const curveIdx = Math.min(currentAudioEntry.lipCurve.length - 1, Math.floor(t * currentAudioEntry.lipCurve.length));
            studioState.mouthOpenness = currentAudioEntry.lipCurve[curveIdx];
        } else {
            const speakingChar = studioState.characters.find(ch => ch.dialogue && ch.dialogue.trim() !== '');
            if (speakingChar) {
                studioState.speakingCharIdx = studioState.characters.indexOf(speakingChar);
                studioState.mouthOpenness = Math.abs(Math.sin(elapsed * 0.02)) * 0.85;
            } else {
                studioState.mouthOpenness = 0;
            }
        }

        document.getElementById('hudFrameInfo').innerText = `Playing: ${fIdx + 1} → ${fIdx + 2}`;

        if (t >= 1) {
            fIdx++;
            if (fIdx < timelineFrames.length - 1) startFrameAudioIfAny(fIdx);
        }
        requestAnimationFrame(playbackStep);
    }
    playbackStep();
}

function syncInspectorUI() {
    const c = studioState.characters[studioState.activeCharIdx];
    if (!c) return;
    document.getElementById('selectedCharLabel').innerText = `एक्टिव: ${c.name}`;
    const baseSc = getDefaultCharScale();
    document.getElementById('charScaleSlider').value = (c.scale / baseSc).toFixed(2);
    document.getElementById('charScaleVal').innerText = (c.scale / baseSc).toFixed(2) + 'x';
    document.getElementById('neckAngleSlider').value = c.neckAngle || 0;
    document.getElementById('neckAngleVal').innerText = (c.neckAngle || 0) + '°';
    document.getElementById('headAngleSlider').value = c.headAngle || 0;
    document.getElementById('headAngleVal').innerText = (c.headAngle || 0) + '°';
    document.getElementById('faceYawSlider').value = c.faceYaw || 0;
    document.getElementById('faceYawVal').innerText = Math.round((c.faceYaw || 0) * 100) + '%';
    document.getElementById('facePitchSlider').value = c.facePitch || 0;
    document.getElementById('facePitchVal').innerText = Math.round((c.facePitch || 0) * 100) + '%';
    document.getElementById('speechTextInput').value = c.dialogue || '';
    document.getElementById('camZoomSlider').value = studioState.cameraZoom;
    document.getElementById('camZoomVal').innerText = studioState.cameraZoom.toFixed(2) + 'x';
    document.getElementById('camPanSlider').value = studioState.cameraPanX;
    document.getElementById('camPanVal').innerText = studioState.cameraPanX;

    document.querySelectorAll('.vp-btn').forEach(b => b.classList.remove('ring-2', 'ring-indigo-400', 'bg-indigo-600/30'));
    const activeVpBtn = document.getElementById('vp-' + (c.voiceProfile || 'gents'));
    if (activeVpBtn) activeVpBtn.classList.add('ring-2', 'ring-indigo-400', 'bg-indigo-600/30');

    const audioBadge = document.getElementById('frameAudioBadge');
    if (frameAudioStore[studioState.currentFrameIdx]) audioBadge.classList.remove('hidden');
    else audioBadge.classList.add('hidden');
}

function setFaceDirection(yaw, pitch) {
    const c = studioState.characters[studioState.activeCharIdx];
    if (!c) return;
    c.faceYaw = Math.max(-1, Math.min(1, yaw));
    c.facePitch = Math.max(-1, Math.min(1, pitch));
    syncInspectorUI();
    timelineFrames[studioState.currentFrameIdx] = captureCurrentFrame();
}

function nudgeFaceDirection(dyaw, dpitch) {
    const c = studioState.characters[studioState.activeCharIdx];
    if (!c) return;
    setFaceDirection((c.faceYaw || 0) + dyaw, (c.facePitch || 0) + dpitch);
}

function setCharacterVoiceProfile(profile) {
    const c = studioState.characters[studioState.activeCharIdx];
    if (!c) return;
    const semitoneVal = getSemitonesForProfile(profile);
    c.voiceProfile = profile;
    c.voiceSemitones = semitoneVal;

    if (frameAudioStore[studioState.currentFrameIdx]) {
        frameAudioStore[studioState.currentFrameIdx].voiceProfile = profile;
        frameAudioStore[studioState.currentFrameIdx].semitones = semitoneVal;
        frameAudioStore[studioState.currentFrameIdx].charIdx = studioState.activeCharIdx;
    }
    syncInspectorUI();
    const labelMap = { gents: 'पुरुष (Gents)', ladies: 'महिला (Ladies)', kid: 'बच्चा (Kid)', old: 'बुजुर्ग (Old)', heavy: 'भारी बॉस' };
    showToast(`${c.name} की आवाज़: ${labelMap[profile]} सेट हुई!`);
}

function importCustomStickerOrPhoto(event, removeWhiteBg) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
            const finalizeImage = (finalImg) => {
                const key = 'prop_img_' + Date.now();
                loadedPropImages[key] = finalImg;
                studioState.props.push({
                    kind: 'custom_image',
                    imgKey: key,
                    layer: 'front',
                    scale: 1.0,
                    x: canvas.width * 0.5,
                    y: canvas.height * 0.5
                });
                selectedPropIdx = studioState.props.length - 1;
                timelineFrames[studioState.currentFrameIdx] = captureCurrentFrame();
                showToast(removeWhiteBg ? 'स्टिकर कैनवास पर जुड़ गया!' : 'फोटो कैनवास पर जुड़ गई!');
            };

            if (removeWhiteBg) {
                const off = document.createElement('canvas');
                off.width = img.width;
                off.height = img.height;
                const oCtx = off.getContext('2d');
                oCtx.drawImage(img, 0, 0);
                const imgData = oCtx.getImageData(0, 0, off.width, off.height);
                const d = imgData.data;
                for (let i = 0; i < d.length; i += 4) {
                    if (d[i] > 235 && d[i + 1] > 235 && d[i + 2] > 235) d[i + 3] = 0;
                }
                oCtx.putImageData(imgData, 0, 0);
                const cleanImg = new Image();
                cleanImg.onload = () => finalizeImage(cleanImg);
                cleanImg.src = off.toDataURL('image/png');
            } else {
                finalizeImage(img);
            }
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

function addVectorSticker(stickerId) {
    studioState.props.push({
        kind: 'vector_sticker',
        stickerId,
        layer: 'front',
        scale: 1.0,
        x: canvas.width * 0.5,
        y: canvas.height * 0.38
    });
    selectedPropIdx = studioState.props.length - 1;
    timelineFrames[studioState.currentFrameIdx] = captureCurrentFrame();
    showToast('स्टिकर जोड़ा गया!');
}

function resizeSelectedProp(val) {
    if (selectedPropIdx >= 0 && studioState.props[selectedPropIdx]) {
        studioState.props[selectedPropIdx].scale = parseFloat(val);
        timelineFrames[studioState.currentFrameIdx] = captureCurrentFrame();
    }
}

function toggleIKHandles() {
    studioState.showIK = !studioState.showIK;
    document.getElementById('ikToggleBtn').innerText = `IK Dots: ${studioState.showIK ? 'ON' : 'OFF'}`;
}

function setEyeGaze(lx, ly) {
    const c = studioState.characters[studioState.activeCharIdx];
    if (!c) return;
    c.eyeLookX = lx;
    c.eyeLookY = ly;
    timelineFrames[studioState.currentFrameIdx] = captureCurrentFrame();
}

function applyLimbPreset(pose) {
    const c = studioState.characters[studioState.activeCharIdx];
    if (!c) return;
    if (pose === 'stand') {
        c.lHandRelX = -36; c.lHandRelY = 22;
        c.rHandRelX = 36; c.rHandRelY = 22;
        c.lFootRelX = -14; c.lFootRelY = 76;
        c.rFootRelX = 14; c.rFootRelY = 76;
        c.neckAngle = 0; c.headAngle = 0;
    } else if (pose === 'kick') {
        c.lFootRelX = -14; c.lFootRelY = 76;
        c.rFootRelX = 52; c.rFootRelY = 28;
        c.lHandRelX = -42; c.lHandRelY = -12;
        c.rHandRelX = 38; c.rHandRelY = -15;
        c.headAngle = -8;
    } else if (pose === 'jump') {
        c.lHandRelX = -46; c.lHandRelY = -52;
        c.rHandRelX = 46; c.rHandRelY = -52;
        c.lFootRelX = -24; c.lFootRelY = 60;
        c.rFootRelX = 24; c.rFootRelY = 60;
    } else if (pose === 'namaste') {
        c.lHandRelX = 4; c.lHandRelY = -12;
        c.rHandRelX = 8; c.rHandRelY = -12;
        c.headAngle = 12;
    }
    syncInspectorUI();
    timelineFrames[studioState.currentFrameIdx] = captureCurrentFrame();
}

function resetActiveCharPose() { applyLimbPreset('stand'); }
function setBg(bg) { studioState.bg = bg; timelineFrames[studioState.currentFrameIdx] = captureCurrentFrame(); }
function setVFX(v) { studioState.vfx = v; timelineFrames[studioState.currentFrameIdx] = captureCurrentFrame(); }

function addCharacterToScene(preset) {
    if (studioState.characters.length >= 6) { showToast('अधिकतम 6 कैरेक्टर जोड़ सकते हैं!'); return; }
    const c = createCharacterObject(preset, canvas.width * 0.5, canvas.height * 0.62);
    c.scale = getDefaultCharScale();
    studioState.characters.push(c);
    studioState.activeCharIdx = studioState.characters.length - 1;
    syncInspectorUI();
    timelineFrames[studioState.currentFrameIdx] = captureCurrentFrame();
    showToast(`${c.name} स्टेज पर आ गए!`);
}

function removeActiveChar() {
    if (studioState.characters.length <= 1) { showToast('कम से कम 1 कैरेक्टर होना ज़रूरी है!'); return; }
    studioState.characters.splice(studioState.activeCharIdx, 1);
    studioState.activeCharIdx = 0;
    syncInspectorUI();
    timelineFrames[studioState.currentFrameIdx] = captureCurrentFrame();
}

function flipActiveChar() {
    const c = studioState.characters[studioState.activeCharIdx];
    if (c) { c.flip = !c.flip; timelineFrames[studioState.currentFrameIdx] = captureCurrentFrame(); }
}

function setCharProp(prop, val) {
    const c = studioState.characters[studioState.activeCharIdx];
    if (c) { c[prop] = val; timelineFrames[studioState.currentFrameIdx] = captureCurrentFrame(); }
}

function toggleCharBool(prop) {
    const c = studioState.characters[studioState.activeCharIdx];
    if (c) { c[prop] = !c[prop]; timelineFrames[studioState.currentFrameIdx] = captureCurrentFrame(); }
}

function addVectorProp(kind, layer) {
    studioState.props.push({ kind, layer, scale: 1.0, x: canvas.width * 0.5, y: canvas.height * 0.72 });
    selectedPropIdx = studioState.props.length - 1;
    timelineFrames[studioState.currentFrameIdx] = captureCurrentFrame();
    showToast('सामान जोड़ा गया! कैनवास पर ड्रैग करें।');
}

function clearProps() {
    studioState.props = [];
    selectedPropIdx = -1;
    timelineFrames[studioState.currentFrameIdx] = captureCurrentFrame();
}

function applySpeechBubble(type) {
    const c = studioState.characters[studioState.activeCharIdx];
    if (!c) return;
    c.dialogue = document.getElementById('speechTextInput').value;
    c.bubbleType = type;
    timelineFrames[studioState.currentFrameIdx] = captureCurrentFrame();
}

function clearSpeechBubble() {
    const c = studioState.characters[studioState.activeCharIdx];
    if (!c) return;
    c.dialogue = '';
    document.getElementById('speechTextInput').value = '';
    timelineFrames[studioState.currentFrameIdx] = captureCurrentFrame();
}

document.getElementById('camZoomSlider').addEventListener('input', (e) => {
    studioState.cameraZoom = parseFloat(e.target.value);
    document.getElementById('camZoomVal').innerText = studioState.cameraZoom.toFixed(2) + 'x';
    timelineFrames[studioState.currentFrameIdx] = captureCurrentFrame();
});

document.getElementById('camPanSlider').addEventListener('input', (e) => {
    studioState.cameraPanX = parseInt(e.target.value);
    document.getElementById('camPanVal').innerText = studioState.cameraPanX;
    timelineFrames[studioState.currentFrameIdx] = captureCurrentFrame();
});

document.getElementById('charScaleSlider').addEventListener('input', (e) => {
    const c = studioState.characters[studioState.activeCharIdx];
    if (!c) return;
    const mult = parseFloat(e.target.value);
    c.scale = getDefaultCharScale() * mult;
    document.getElementById('charScaleVal').innerText = mult.toFixed(2) + 'x';
    timelineFrames[studioState.currentFrameIdx] = captureCurrentFrame();
});

document.getElementById('neckAngleSlider').addEventListener('input', (e) => {
    const c = studioState.characters[studioState.activeCharIdx];
    if (!c) return;
    c.neckAngle = parseInt(e.target.value);
    document.getElementById('neckAngleVal').innerText = c.neckAngle + '°';
    timelineFrames[studioState.currentFrameIdx] = captureCurrentFrame();
});

document.getElementById('headAngleSlider').addEventListener('input', (e) => {
    const c = studioState.characters[studioState.activeCharIdx];
    if (!c) return;
    c.headAngle = parseInt(e.target.value);
    document.getElementById('headAngleVal').innerText = c.headAngle + '°';
    timelineFrames[studioState.currentFrameIdx] = captureCurrentFrame();
});

document.getElementById('faceYawSlider').addEventListener('input', (e) => {
    const c = studioState.characters[studioState.activeCharIdx];
    if (!c) return;
    c.faceYaw = parseFloat(e.target.value);
    document.getElementById('faceYawVal').innerText = Math.round(c.faceYaw * 100) + '%';
    timelineFrames[studioState.currentFrameIdx] = captureCurrentFrame();
});

document.getElementById('facePitchSlider').addEventListener('input', (e) => {
    const c = studioState.characters[studioState.activeCharIdx];
    if (!c) return;
    c.facePitch = parseFloat(e.target.value);
    document.getElementById('facePitchVal').innerText = Math.round(c.facePitch * 100) + '%';
    timelineFrames[studioState.currentFrameIdx] = captureCurrentFrame();
});

function saveProjectToLocal() {
    try {
        const title = document.getElementById('projectTitleInput').value || 'बिना नाम प्रोजेक्ट';
        const saved = JSON.parse(localStorage.getItem('tooncraft_ai_projects') || '[]');
        saved.unshift({
            id: Date.now(),
            title,
            aspectRatio: studioState.aspectRatio,
            frames: timelineFrames,
            date: new Date().toLocaleDateString('hi-IN')
        });
        localStorage.setItem('tooncraft_ai_projects', JSON.stringify(saved.slice(0, 6)));
        showToast('प्रोजेक्ट ड्राफ्ट में सेव हो गया!');
    } catch (e) {
        showToast('स्टोरेज भर गया है, पुराने ड्राफ्ट हटाएं।');
    }
}

function renderSavedProjectsList() {
    const container = document.getElementById('savedProjectsContainer');
    if (!container) return;
    let saved = [];
    try {
        saved = JSON.parse(localStorage.getItem('tooncraft_ai_projects') || '[]');
    } catch (e) {}
    container.innerHTML = '';
    saved.forEach((proj) => {
        const card = document.createElement('div');
        card.onclick = () => {
            startNewStudio(proj.aspectRatio);
            document.getElementById('projectTitleInput').value = proj.title;
            timelineFrames = proj.frames;
            studioState.currentFrameIdx = 0;
            applyFrameState(timelineFrames[0]);
            updateTimelineUI();
        };
        card.className = 'bg-slate-900 border border-slate-800 hover:border-indigo-500/50 rounded-2xl overflow-hidden cursor-pointer transition shadow-lg';
        card.innerHTML = `
            <div class="h-24 bg-gradient-to-tr from-indigo-900 to-purple-800 relative flex items-center justify-center">
                <span class="text-lg font-bold text-white">Saved Draft</span>
                <span class="absolute top-2 right-2 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded-md font-bold">${proj.aspectRatio}</span>
            </div>
            <div class="p-3.5">
                <h3 class="font-bold text-sm text-white truncate">${proj.title}</h3>
                <p class="text-xs text-slate-400 mt-0.5">${proj.frames.length} फ्रेम्स • ${proj.date}</p>
            </div>
        `;
        container.appendChild(card);
    });
}

function openExportModal() {
    document.getElementById('renderProgressBox').classList.add('hidden');
    document.getElementById('downloadReadyBox').classList.add('hidden');
    document.getElementById('startRenderBtn').classList.remove('hidden');
    document.getElementById('modal-export').classList.remove('hidden');
}

function closeExportModal() {
    const vid = document.getElementById('exportedVideoPreview');
    if (vid) vid.pause();
    document.getElementById('modal-export').classList.add('hidden');
}

function selectExportRes(ev, res) {
    document.querySelectorAll('.res-btn').forEach(b => b.className = 'res-btn bg-slate-800 border border-slate-700 py-2 rounded-xl font-bold');
    ev.target.className = 'res-btn bg-indigo-600/30 border-2 border-indigo-500 py-2 rounded-xl font-bold text-indigo-300';
}

function getBestSupportedMimeType() {
    const candidates = [
        'video/webm;codecs=vp8,opus',
        'video/webm;codecs=vp9,opus',
        'video/webm',
        'video/mp4'
    ];
    for (const mime of candidates) {
        if (typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(mime)) {
            return mime;
        }
    }
    return '';
}

function renderAndDownloadVideo() {
    try {
        if (typeof canvas.captureStream !== 'function' || typeof MediaRecorder === 'undefined') {
            showToast('वीडियो रिकॉर्डिंग इस ब्राउज़र में सपोर्टेड नहीं है।');
            return;
        }

        ensureAudioContext();
        if (customBgmAudioBuffer) startCustomBGMLoop();
        if (timelineFrames.length < 2) addKeyframe();

        document.getElementById('startRenderBtn').classList.add('hidden');
        document.getElementById('renderProgressBox').classList.remove('hidden');

        const bar = document.getElementById('renderBar');
        const pct = document.getElementById('renderPercent');
        let progress = 0;

        const videoStream = canvas.captureStream(30);
        const audioTracks = exportAudioDest ? exportAudioDest.stream.getAudioTracks() : [];
        const combinedStream = new MediaStream([
            ...videoStream.getVideoTracks(),
            ...audioTracks
        ]);

        const mimeType = getBestSupportedMimeType();
        const recorder = mimeType ? new MediaRecorder(combinedStream, { mimeType }) : new MediaRecorder(combinedStream);
        const chunks = [];

        recorder.ondataavailable = (e) => {
            if (e.data && e.data.size > 0) chunks.push(e.data);
        };

        recorder.onstop = () => {
            const outType = mimeType || 'video/webm';
            const ext = outType.includes('mp4') ? '.mp4' : '.webm';
            const blob = new Blob(chunks, { type: outType });
            const fileName = (document.getElementById('projectTitleInput').value || 'ToonCraft_Cartoon') + ext;
            const url = URL.createObjectURL(blob);

            const previewVid = document.getElementById('exportedVideoPreview');
            previewVid.src = url;

            const link = document.getElementById('downloadVideoLink');
            link.href = url;
            link.download = fileName;

            document.getElementById('renderProgressBox').classList.add('hidden');
            document.getElementById('downloadReadyBox').classList.remove('hidden');
            showToast('पूरा वीडियो और ऑडियो बनकर तैयार है!');
        };

        recorder.start(100);

        const progInterval = setInterval(() => {
            progress = Math.min(95, progress + 5);
            bar.style.width = progress + '%';
            pct.innerText = progress + '%';
        }, 140);

        playFullMovie(() => {
            clearInterval(progInterval);
            bar.style.width = '100%';
            pct.innerText = '100%';
            setTimeout(() => {
                if (recorder.state !== 'inactive') recorder.stop();
            }, 300);
        });
    } catch (err) {
        document.getElementById('renderProgressBox').classList.add('hidden');
        document.getElementById('startRenderBtn').classList.remove('hidden');
        showToast('वीडियो रेंडर करने में समस्या हुई: ' + err.message);
    }
}
