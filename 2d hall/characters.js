/**
 * ===================================================================
 * 31 ORIGINAL CHARACTERS, 12 BACKGROUNDS, IK SOLVER & LIP-SYNC RENDERER
 * ===================================================================
 */

const CHARACTER_CATALOG = [
    // पुराने 16 कैरेक्टर्स
    { id: 'raju', name: 'राजू', voiceType: 'gents', desc: 'जवान लड़का' },
    { id: 'pinki', name: 'पिंकी', voiceType: 'ladies', desc: 'महिला कैरेक्टर' },
    { id: 'police', name: 'इंस्पेक्टर', voiceType: 'gents', desc: 'पुलिस ऑफिसर' },
    { id: 'sardar', name: 'सरदार जी', voiceType: 'gents', desc: 'पगड़ी वाले सरदार' },
    { id: 'doctor', name: 'डॉ. वर्मा', voiceType: 'gents', desc: 'डॉक्टर' },
    { id: 'teacher', name: 'मैडम जी', voiceType: 'ladies', desc: 'टीचर' },
    { id: 'seth', name: 'मोटू सेठ', voiceType: 'heavy', desc: 'सेठ जी' },
    { id: 'golu', name: 'छोटा गोलू', voiceType: 'kid', desc: 'बच्चा' },
    { id: 'dadi', name: 'दादी माँ', voiceType: 'old', desc: 'बुजुर्ग महिला' },
    { id: 'hero', name: 'सुपरहीरो', voiceType: 'gents', desc: 'हीरो' },
    { id: 'baba', name: 'बाबा जी', voiceType: 'old', desc: 'बूढ़े बाबा' },
    { id: 'villain', name: 'बॉस कालिया', voiceType: 'heavy', desc: 'विलेन बॉस' },
    { id: 'kisan', name: 'किसान भाई', voiceType: 'gents', desc: 'गाँव का किसान' },
    { id: 'bunty', name: 'बंटी बच्चा', voiceType: 'kid', desc: 'नटखट बच्चा' },
    { id: 'dulhan', name: 'रानी जी', voiceType: 'ladies', desc: 'महिला' },
    { id: 'robot', name: 'रोबोट चिट्टी', voiceType: 'robot', desc: 'रोबोट' },

    // 15 नए कैरेक्टर्स
    { id: 'chhutki', name: 'छुटकी', voiceType: 'kid', desc: 'छोटी बच्ची' },
    { id: 'jadugar', name: 'जादूगर', voiceType: 'heavy', desc: 'जादूगर सम्राट' },
    { id: 'chef', name: 'शेफ राज', voiceType: 'gents', desc: 'मास्टर शेफ' },
    { id: 'cricketer', name: 'विराट हीरो', voiceType: 'gents', desc: 'क्रिकेटर' },
    { id: 'nurse', name: 'नर्स प्रिया', voiceType: 'ladies', desc: 'नर्स' },
    { id: 'dulha', name: 'दूल्हा राजा', voiceType: 'gents', desc: 'दूल्हा' },
    { id: 'princess', name: 'राजकुमारी', voiceType: 'ladies', desc: 'परी / राजकुमारी' },
    { id: 'pahalwan', name: 'पहलवान', voiceType: 'heavy', desc: 'ताकतवर पहलवान' },
    { id: 'scientist', name: 'वैज्ञानिक', voiceType: 'old', desc: 'प्रोफेसर' },
    { id: 'detective', name: 'जासूस', voiceType: 'gents', desc: 'डिटेक्टिव' },
    { id: 'college_boy', name: 'आर्यन', voiceType: 'gents', desc: 'कॉलेज बॉय' },
    { id: 'modern_girl', name: 'काव्या', voiceType: 'ladies', desc: 'मॉडर्न लड़की' },
    { id: 'pandit', name: 'पंडित जी', voiceType: 'old', desc: 'पुजारी जी' },
    { id: 'hawaldar', name: 'हवलदार', voiceType: 'gents', desc: 'सिपाही' },
    { id: 'alien', name: 'जादू एलियन', voiceType: 'kid', desc: 'अंतरिक्ष दोस्त' }
];

const BACKGROUND_CATALOG = [
    { id: 'park', name: 'हरा पार्क', grad: 'from-sky-400 to-green-500' },
    { id: 'room', name: 'लिविंग रूम', grad: 'from-amber-200 to-amber-700' },
    { id: 'school', name: 'क्लासरूम', grad: 'from-slate-200 to-emerald-800' },
    { id: 'night', name: 'डरावनी रात', grad: 'from-slate-900 to-indigo-950' },
    { id: 'village', name: 'गाँव के खेत', grad: 'from-amber-300 to-lime-600' },
    { id: 'city', name: 'शहर की सड़क', grad: 'from-sky-500 to-slate-600' },
    { id: 'police_station', name: 'पुलिस थाना', grad: 'from-amber-100 to-stone-600' },
    { id: 'hospital', name: 'अस्पताल', grad: 'from-cyan-100 to-teal-600' },
    { id: 'palace', name: 'शाही महल', grad: 'from-rose-300 to-amber-600' },
    { id: 'cafe', name: 'चाय कैफे', grad: 'from-orange-200 to-amber-800' },
    { id: 'beach', name: 'समंदर किनारा', grad: 'from-cyan-400 to-yellow-300' },
    { id: 'space', name: 'अंतरिक्ष/चाँद', grad: 'from-black to-purple-950' }
];

const loadedCustomBgImages = {};
const loadedCustomCharImages = {};
const loadedPropImages = {};

const canvas = document.getElementById('studioCanvas');
const ctx = canvas.getContext('2d');

let studioState = {
    aspectRatio: '16:9',
    bg: 'park',
    cameraZoom: 1.0,
    cameraPanX: 0,
    vfx: 'none',
    showIK: true,
    activeCharIdx: 0,
    speakingCharIdx: -1,
    mouthOpenness: 0,
    blinkTimer: 0,
    isBlinking: false,
    animTick: 0,
    isPlaying: false,
    currentFrameIdx: 0,
    characters: [],
    props: []
};

let particles = Array.from({ length: 65 }, () => ({
    x: Math.random() * 1280,
    y: Math.random() * 720,
    speed: 6 + Math.random() * 7
}));

function getDefaultCharScale() {
    return studioState.aspectRatio === '9:16' ? 2.1 : 1.85;
}

function createCharacterObject(preset, x, y) {
    const base = {
        id: Date.now() + Math.random(),
        name: 'राजू',
        preset,
        x, y,
        scale: 1.85,
        flip: false,
        bodyType: 'normal',
        skinColor: '#ffdbac',
        hairColor: '#1e293b',
        hairStyle: 'spiky',
        outfitStyle: 'tshirt',
        outfitColor: '#3b82f6',
        pantsColor: '#1e293b',
        hasGlasses: false,
        hasMustache: false,
        hasBeard: false,
        expression: 'normal',
        action: 'idle',
        neckAngle: 0,
        headAngle: 0,
        faceYaw: 0,
        facePitch: 0,
        eyeLookX: 0,
        eyeLookY: 0,
        lHandRelX: -36,
        lHandRelY: 22,
        rHandRelX: 36,
        rHandRelY: 22,
        lFootRelX: -14,
        lFootRelY: 76,
        rFootRelX: 14,
        rFootRelY: 76,
        voiceProfile: 'gents',
        voiceSemitones: -2,
        dialogue: '',
        bubbleType: 'speech',
        customSpriteKey: null
    };

    switch (preset) {
        case 'pinki':
            return { ...base, name: 'पिंकी', flip: true, skinColor: '#ffe0bd', hairColor: '#3f2e21', hairStyle: 'ponytail', outfitStyle: 'kurti', outfitColor: '#ec4899', pantsColor: '#312e81', voiceProfile: 'ladies', voiceSemitones: 5.5 };
        case 'police':
            return { ...base, name: 'इंस्पेक्टर', scale: 1.92, skinColor: '#e0ac69', hairColor: '#0f172a', hairStyle: 'police_cap', outfitStyle: 'police', outfitColor: '#b45309', pantsColor: '#92400e', hasMustache: true, voiceProfile: 'gents', voiceSemitones: -3.5 };
        case 'sardar':
            return { ...base, name: 'सरदार जी', scale: 1.9, skinColor: '#f1c27d', hairColor: '#1e293b', hairStyle: 'turban', outfitStyle: 'formal', outfitColor: '#10b981', pantsColor: '#1e293b', hasMustache: true, hasBeard: true, voiceProfile: 'gents', voiceSemitones: -2.5 };
        case 'doctor':
            return { ...base, name: 'डॉ. वर्मा', skinColor: '#ffe0bd', hairColor: '#334155', hairStyle: 'side', outfitStyle: 'doctor', outfitColor: '#f8fafc', pantsColor: '#334155', hasGlasses: true, voiceProfile: 'gents', voiceSemitones: -1.5 };
        case 'teacher':
            return { ...base, name: 'मैडम जी', flip: true, skinColor: '#f1c27d', hairColor: '#1e293b', hairStyle: 'bun', outfitStyle: 'kurti', outfitColor: '#8b5cf6', pantsColor: '#4c1d95', hasGlasses: true, voiceProfile: 'ladies', voiceSemitones: 4.5 };
        case 'seth':
            return { ...base, name: 'मोटू सेठ', bodyType: 'chubby', skinColor: '#f1c27d', hairColor: '#1e293b', hairStyle: 'side', outfitStyle: 'formal', outfitColor: '#f59e0b', pantsColor: '#78350f', hasMustache: true, voiceProfile: 'heavy', voiceSemitones: -6 };
        case 'golu':
            return { ...base, name: 'छोटा गोलू', bodyType: 'kid', scale: 1.55, skinColor: '#ffe0bd', hairColor: '#1e293b', hairStyle: 'spiky', outfitStyle: 'tshirt', outfitColor: '#ef4444', pantsColor: '#1d4ed8', voiceProfile: 'kid', voiceSemitones: 8 };
        case 'dadi':
            return { ...base, name: 'दादी माँ', scale: 1.75, skinColor: '#f1c27d', hairColor: '#e2e8f0', hairStyle: 'bun', outfitStyle: 'kurti', outfitColor: '#14b8a6', pantsColor: '#0f766e', hasGlasses: true, voiceProfile: 'old', voiceSemitones: 3 };
        case 'hero':
            return { ...base, name: 'सुपरहीरो', bodyType: 'tall', scale: 1.98, skinColor: '#ffdbac', hairColor: '#0f172a', hairStyle: 'spiky', outfitStyle: 'superhero', outfitColor: '#dc2626', pantsColor: '#1d4ed8', voiceProfile: 'gents', voiceSemitones: -4 };
        case 'baba':
            return { ...base, name: 'बाबा जी', skinColor: '#c68642', hairColor: '#e2e8f0', hairStyle: 'bun', outfitStyle: 'kurti', outfitColor: '#ea580c', pantsColor: '#9a3412', hasBeard: true, hasMustache: true, voiceProfile: 'old', voiceSemitones: -4.5 };
        case 'villain':
            return { ...base, name: 'बॉस कालिया', bodyType: 'tall', scale: 1.95, skinColor: '#8d5524', hairColor: '#0f172a', hairStyle: 'side', outfitStyle: 'formal', outfitColor: '#18181b', pantsColor: '#09090b', hasGlasses: true, hasBeard: true, voiceProfile: 'heavy', voiceSemitones: -7.5 };
        case 'kisan':
            return { ...base, name: 'किसान भाई', skinColor: '#c68642', hairColor: '#1e293b', hairStyle: 'turban', outfitStyle: 'tshirt', outfitColor: '#eab308', pantsColor: '#713f12', hasMustache: true, voiceProfile: 'gents', voiceSemitones: -2 };
        case 'bunty':
            return { ...base, name: 'बंटी बच्चा', bodyType: 'kid', scale: 1.52, skinColor: '#f1c27d', hairColor: '#3f2e21', hairStyle: 'side', outfitStyle: 'tshirt', outfitColor: '#06b6d4', pantsColor: '#0f172a', voiceProfile: 'kid', voiceSemitones: 7.5 };
        case 'dulhan':
            return { ...base, name: 'रानी जी', flip: true, skinColor: '#ffe0bd', hairColor: '#1e293b', hairStyle: 'bun', outfitStyle: 'kurti', outfitColor: '#e11d48', pantsColor: '#881337', voiceProfile: 'ladies', voiceSemitones: 5 };
        case 'robot':
            return { ...base, name: 'रोबोट चिट्टी', skinColor: '#94a3b8', hairColor: '#334155', hairStyle: 'police_cap', outfitStyle: 'superhero', outfitColor: '#475569', pantsColor: '#1e293b', hasGlasses: true, voiceProfile: 'robot', voiceSemitones: -5 };

        // 15 नए कैरेक्टर्स
        case 'chhutki':
            return { ...base, name: 'छुटकी', bodyType: 'kid', scale: 1.5, flip: true, skinColor: '#ffe0bd', hairColor: '#3f2e21', hairStyle: 'ponytail', outfitStyle: 'kurti', outfitColor: '#f472b6', pantsColor: '#db2777', voiceProfile: 'kid', voiceSemitones: 8.5 };
        case 'jadugar':
            return { ...base, name: 'जादूगर', bodyType: 'tall', scale: 1.94, skinColor: '#f1c27d', hairColor: '#0f172a', hairStyle: 'police_cap', outfitStyle: 'superhero', outfitColor: '#6d28d9', pantsColor: '#3b0764', hasMustache: true, hasBeard: true, voiceProfile: 'heavy', voiceSemitones: -6.5 };
        case 'chef':
            return { ...base, name: 'शेफ राज', bodyType: 'chubby', skinColor: '#ffdbac', hairColor: '#1e293b', hairStyle: 'bun', outfitStyle: 'doctor', outfitColor: '#ffffff', pantsColor: '#1e293b', hasMustache: true, voiceProfile: 'gents', voiceSemitones: -1.5 };
        case 'cricketer':
            return { ...base, name: 'विराट हीरो', skinColor: '#e0ac69', hairColor: '#0f172a', hairStyle: 'spiky', outfitStyle: 'tshirt', outfitColor: '#2563eb', pantsColor: '#1d4ed8', hasBeard: true, voiceProfile: 'gents', voiceSemitones: -2 };
        case 'nurse':
            return { ...base, name: 'नर्स प्रिया', flip: true, skinColor: '#ffe0bd', hairColor: '#1e293b', hairStyle: 'bun', outfitStyle: 'doctor', outfitColor: '#38bdf8', pantsColor: '#0284c7', voiceProfile: 'ladies', voiceSemitones: 5 };
        case 'dulha':
            return { ...base, name: 'दूल्हा राजा', scale: 1.9, skinColor: '#f1c27d', hairColor: '#1e293b', hairStyle: 'turban', outfitStyle: 'kurti', outfitColor: '#f59e0b', pantsColor: '#b45309', hasMustache: true, voiceProfile: 'gents', voiceSemitones: -2 };
        case 'princess':
            return { ...base, name: 'राजकुमारी', flip: true, skinColor: '#ffe0bd', hairColor: '#78350f', hairStyle: 'ponytail', outfitStyle: 'kurti', outfitColor: '#c084fc', pantsColor: '#7e22ce', voiceProfile: 'ladies', voiceSemitones: 6 };
        case 'pahalwan':
            return { ...base, name: 'पहलवान', bodyType: 'chubby', scale: 2.0, skinColor: '#c68642', hairColor: '#0f172a', hairStyle: 'spiky', outfitStyle: 'tshirt', outfitColor: '#dc2626', pantsColor: '#7f1d1d', hasMustache: true, voiceProfile: 'heavy', voiceSemitones: -7 };
        case 'scientist':
            return { ...base, name: 'वैज्ञानिक', skinColor: '#f1c27d', hairColor: '#cbd5e1', hairStyle: 'spiky', outfitStyle: 'doctor', outfitColor: '#e2e8f0', pantsColor: '#475569', hasGlasses: true, hasMustache: true, voiceProfile: 'old', voiceSemitones: -3.5 };
        case 'detective':
            return { ...base, name: 'जासूस', bodyType: 'tall', skinColor: '#ffdbac', hairColor: '#1e293b', hairStyle: 'side', outfitStyle: 'formal', outfitColor: '#78350f', pantsColor: '#451a03', hasGlasses: true, voiceProfile: 'gents', voiceSemitones: -3 };
        case 'college_boy':
            return { ...base, name: 'आर्यन', skinColor: '#ffdbac', hairColor: '#3f2e21', hairStyle: 'spiky', outfitStyle: 'tshirt', outfitColor: '#10b981', pantsColor: '#064e3b', voiceProfile: 'gents', voiceSemitones: -1 };
        case 'modern_girl':
            return { ...base, name: 'काव्या', flip: true, skinColor: '#ffe0bd', hairColor: '#78350f', hairStyle: 'ponytail', outfitStyle: 'tshirt', outfitColor: '#f43f5e', pantsColor: '#1e293b', hasGlasses: true, voiceProfile: 'ladies', voiceSemitones: 5.5 };
        case 'pandit':
            return { ...base, name: 'पंडित जी', skinColor: '#f1c27d', hairColor: '#e2e8f0', hairStyle: 'bun', outfitStyle: 'kurti', outfitColor: '#facc15', pantsColor: '#ca8a04', hasMustache: true, voiceProfile: 'old', voiceSemitones: -3 };
        case 'hawaldar':
            return { ...base, name: 'हवलदार', bodyType: 'chubby', skinColor: '#c68642', hairColor: '#1e293b', hairStyle: 'police_cap', outfitStyle: 'police', outfitColor: '#d97706', pantsColor: '#92400e', hasMustache: true, voiceProfile: 'gents', voiceSemitones: -2.5 };
        case 'alien':
            return { ...base, name: 'जादू एलियन', bodyType: 'kid', scale: 1.65, skinColor: '#4ade80', hairColor: '#16a34a', hairStyle: 'spiky', outfitStyle: 'superhero', outfitColor: '#0ea5e9', pantsColor: '#0369a1', voiceProfile: 'kid', voiceSemitones: 9 };
        default:
            return base;
    }
}

function solveTwoBoneIK(sx, sy, tx, ty, L1, L2, bendDir) {
    let dx = tx - sx;
    let dy = ty - sy;
    let dist = Math.hypot(dx, dy);
    const maxReach = L1 + L2 - 1;
    const minReach = Math.abs(L1 - L2) + 2;

    if (dist > maxReach) {
        dx = (dx / dist) * maxReach;
        dy = (dy / dist) * maxReach;
        dist = maxReach;
    } else if (dist < minReach) {
        dist = minReach;
    }

    const baseAngle = Math.atan2(dy, dx);
    const cosAngle = Math.max(-1, Math.min(1, (L1 * L1 + dist * dist - L2 * L2) / (2 * L1 * dist)));
    const jointOffset = Math.acos(cosAngle) * bendDir;
    const jointAngle = baseAngle + jointOffset;

    const jx = sx + Math.cos(jointAngle) * L1;
    const jy = sy + Math.sin(jointAngle) * L1;
    return { jx, jy, ex: sx + dx, ey: sy + dy };
}

function renderCharacterPortraitDataURL(presetId) {
    try {
        const off = document.createElement('canvas');
        off.width = 110;
        off.height = 110;
        const oCtx = off.getContext('2d');
        oCtx.fillStyle = '#1e293b';
        oCtx.fillRect(0, 0, 110, 110);
        const sampleChar = createCharacterObject(presetId, 55, 84);
        sampleChar.scale = 0.95;
        sampleChar.flip = false;
        drawDetailedCharacter(oCtx, sampleChar, -1, true);
        return off.toDataURL('image/png');
    } catch (e) {
        return '';
    }
}

function drawLayer1Background() {
    const w = canvas.width;
    const h = canvas.height;
    const parallax = studioState.cameraPanX * 0.35;

    if (loadedCustomBgImages[studioState.bg]) {
        const img = loadedCustomBgImages[studioState.bg];
        ctx.drawImage(img, -80 + parallax * 0.5, 0, w + 160, h);
        return;
    }

    const bg = studioState.bg;
    if (bg === 'park') {
        const sky = ctx.createLinearGradient(0, 0, 0, h * 0.72);
        sky.addColorStop(0, '#0284c7'); sky.addColorStop(1, '#e0f2fe');
        ctx.fillStyle = sky; ctx.fillRect(-350, 0, w + 700, h);
        ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(w * 0.85 + parallax, h * 0.16, 48, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#4ade80';
        ctx.beginPath(); ctx.moveTo(-350, h * 0.72); ctx.quadraticCurveTo(w * 0.3 + parallax, h * 0.48, w * 0.65 + parallax, h * 0.68); ctx.lineTo(w + 350, h * 0.72); ctx.fill();
        const tx = w * 0.14 + parallax, ty = h * 0.72;
        ctx.fillStyle = '#78350f'; ctx.fillRect(tx - 18, ty - 170, 36, 170);
        ctx.fillStyle = '#15803d'; ctx.beginPath(); ctx.arc(tx, ty - 195, 76, 0, Math.PI * 2); ctx.arc(tx - 50, ty - 165, 55, 0, Math.PI * 2); ctx.arc(tx + 50, ty - 165, 55, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#22c55e'; ctx.fillRect(-350, h * 0.7, w + 700, h * 0.3);
        ctx.fillStyle = '#fde68a'; ctx.fillRect(-350, h * 0.83, w + 700, h * 0.11);
    } else if (bg === 'room') {
        ctx.fillStyle = '#fef3c7'; ctx.fillRect(-350, 0, w + 700, h * 0.72);
        const wx = w * 0.16 + parallax, wy = h * 0.14;
        ctx.fillStyle = '#7dd3fc'; ctx.fillRect(wx, wy, 175, 155);
        ctx.strokeStyle = '#78350f'; ctx.lineWidth = 7; ctx.strokeRect(wx, wy, 175, 155);
        ctx.fillStyle = '#e11d48'; ctx.fillRect(wx - 22, wy - 6, 36, 170); ctx.fillRect(wx + 160, wy - 6, 36, 170);
        ctx.fillStyle = '#b45309'; ctx.fillRect(-350, h * 0.72, w + 700, h * 0.28);
        ctx.fillStyle = '#991b1b'; ctx.beginPath(); ctx.ellipse(w * 0.5 + parallax, h * 0.85, w * 0.3, 40, 0, 0, Math.PI * 2); ctx.fill();
    } else if (bg === 'school') {
        ctx.fillStyle = '#f1f5f9'; ctx.fillRect(-350, 0, w + 700, h * 0.72);
        ctx.fillStyle = '#475569'; ctx.fillRect(-350, h * 0.72, w + 700, h * 0.28);
        const bx = w * 0.22 + parallax, by = h * 0.12, bw = w * 0.56, bh = h * 0.4;
        ctx.fillStyle = '#064e3b'; ctx.fillRect(bx, by, bw, bh);
        ctx.strokeStyle = '#92400e'; ctx.lineWidth = 10; ctx.strokeRect(bx, by, bw, bh);
        ctx.fillStyle = '#ffffff'; ctx.font = 'bold 26px "Noto Sans Devanagari", sans-serif';
        ctx.fillText('कक्षा - आज का पाठ', bx + 36, by + 62);
    } else if (bg === 'night') {
        ctx.fillStyle = '#020617'; ctx.fillRect(-350, 0, w + 700, h * 0.72);
        ctx.fillStyle = '#fef9c3'; ctx.beginPath(); ctx.arc(w * 0.82 + parallax, h * 0.18, 46, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff';
        for (let s = 0; s < 35; s++) ctx.fillRect(((s * 97) % w) + parallax * 0.5, (s * 53) % (h * 0.55), 4, 4);
        ctx.fillStyle = '#0f172a'; ctx.fillRect(-350, h * 0.72, w + 700, h * 0.28);
    } else if (bg === 'village') {
        ctx.fillStyle = '#fde68a'; ctx.fillRect(-350, 0, w + 700, h * 0.7);
        ctx.fillStyle = '#f97316'; ctx.beginPath(); ctx.arc(w * 0.75 + parallax, h * 0.22, 54, 0, Math.PI * 2); ctx.fill();
        const hx = w * 0.2 + parallax, hy = h * 0.7;
        ctx.fillStyle = '#d97706'; ctx.fillRect(hx - 80, hy - 100, 160, 100);
        ctx.fillStyle = '#78350f'; ctx.beginPath(); ctx.moveTo(hx - 105, hy - 100); ctx.lineTo(hx, hy - 190); ctx.lineTo(hx + 105, hy - 100); ctx.fill();
        ctx.fillStyle = '#65a30d'; ctx.fillRect(-350, h * 0.7, w + 700, h * 0.3);
    } else if (bg === 'city') {
        ctx.fillStyle = '#7dd3fc'; ctx.fillRect(-350, 0, w + 700, h * 0.72);
        [0.1, 0.28, 0.52, 0.75].forEach((pos, idx) => {
            ctx.fillStyle = idx % 2 === 0 ? '#475569' : '#64748b';
            ctx.fillRect(w * pos + parallax, h * (0.22 + (idx % 2) * 0.1), 135, h * 0.5);
        });
        ctx.fillStyle = '#1e293b'; ctx.fillRect(-350, h * 0.72, w + 700, h * 0.28);
        ctx.strokeStyle = '#facc15'; ctx.setLineDash([32, 24]); ctx.lineWidth = 6;
        ctx.beginPath(); ctx.moveTo(-350, h * 0.85); ctx.lineTo(w + 350, h * 0.85); ctx.stroke(); ctx.setLineDash([]);
    } else if (bg === 'police_station') {
        ctx.fillStyle = '#fef3c7'; ctx.fillRect(-350, 0, w + 700, h * 0.72);
        ctx.fillStyle = '#1e3a8a'; ctx.fillRect(w * 0.32 + parallax, h * 0.12, w * 0.36, 68);
        ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 24px "Noto Sans Devanagari", sans-serif';
        ctx.fillText('पुलिस स्टेशन (POLICE)', w * 0.36 + parallax, h * 0.12 + 44);
        ctx.strokeStyle = '#334155'; ctx.lineWidth = 7;
        for (let b = 0; b < 6; b++) {
            ctx.beginPath(); ctx.moveTo(w * 0.76 + b * 24 + parallax, h * 0.2); ctx.lineTo(w * 0.76 + b * 24 + parallax, h * 0.72); ctx.stroke();
        }
        ctx.fillStyle = '#57534e'; ctx.fillRect(-350, h * 0.72, w + 700, h * 0.28);
    } else if (bg === 'hospital') {
        ctx.fillStyle = '#ecfeff'; ctx.fillRect(-350, 0, w + 700, h * 0.72);
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(w * 0.48 + parallax, h * 0.16, 22, 76);
        ctx.fillRect(w * 0.48 - 27 + parallax, h * 0.16 + 27, 76, 22);
        ctx.fillStyle = '#cbd5e1'; ctx.fillRect(-350, h * 0.72, w + 700, h * 0.28);
    } else if (bg === 'palace') {
        ctx.fillStyle = '#ffe4e6'; ctx.fillRect(-350, 0, w + 700, h * 0.72);
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(w * 0.12 + parallax, h * 0.1, 48, h * 0.62);
        ctx.fillRect(w * 0.84 + parallax, h * 0.1, 48, h * 0.62);
        ctx.fillStyle = '#be123c'; ctx.fillRect(-350, h * 0.72, w + 700, h * 0.28);
    } else if (bg === 'cafe') {
        ctx.fillStyle = '#ffedd5'; ctx.fillRect(-350, 0, w + 700, h * 0.72);
        ctx.fillStyle = '#9a3412'; ctx.fillRect(w * 0.2 + parallax, h * 0.14, w * 0.6, 64);
        ctx.fillStyle = '#ffffff'; ctx.font = 'bold 26px "Noto Sans Devanagari", sans-serif';
        ctx.fillText('अपना चाय कैफे', w * 0.4 + parallax, h * 0.14 + 42);
        ctx.fillStyle = '#78350f'; ctx.fillRect(-350, h * 0.72, w + 700, h * 0.28);
    } else if (bg === 'beach') {
        ctx.fillStyle = '#38bdf8'; ctx.fillRect(-350, 0, w + 700, h * 0.55);
        ctx.fillStyle = '#0284c7'; ctx.fillRect(-350, h * 0.55, w + 700, h * 0.18);
        ctx.fillStyle = '#fde047'; ctx.fillRect(-350, h * 0.73, w + 700, h * 0.27);
    } else if (bg === 'space') {
        ctx.fillStyle = '#030712'; ctx.fillRect(-350, 0, w + 700, h);
        ctx.fillStyle = '#a855f7'; ctx.beginPath(); ctx.arc(w * 0.22 + parallax, h * 0.24, 62, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#9ca3af'; ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.92, w * 0.65, h * 0.25, 0, 0, Math.PI * 2); ctx.fill();
    }
}

function drawVectorPropsLayer(layerType) {
    studioState.props.forEach((p, idx) => {
        if (p.layer !== layerType) return;
        ctx.save();
        ctx.translate(p.x, p.y);
        const sc = (p.scale || 1.0) * 1.75;
        ctx.scale(sc, sc);

        if (p.kind === 'custom_image' && loadedPropImages[p.imgKey]) {
            const img = loadedPropImages[p.imgKey];
            const aspect = img.width / Math.max(1, img.height);
            const drawH = 95;
            const drawW = drawH * aspect;
            ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
        } else if (p.kind === 'vector_sticker') {
            if (p.stickerId === 'boom') {
                ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 3;
                ctx.beginPath(); ctx.roundRect(-45, -22, 90, 44, 12); ctx.fill(); ctx.stroke();
                ctx.fillStyle = '#dc2626'; ctx.font = '900 18px sans-serif'; ctx.textAlign = 'center';
                ctx.fillText('BOOM!', 0, 7);
            } else if (p.stickerId === 'heart') {
                ctx.fillStyle = '#f43f5e';
                ctx.beginPath(); ctx.arc(-12, -8, 15, 0, Math.PI * 2); ctx.arc(12, -8, 15, 0, Math.PI * 2); ctx.lineTo(0, 26); ctx.fill();
            } else if (p.stickerId === 'crown') {
                ctx.fillStyle = '#f59e0b';
                ctx.beginPath(); ctx.moveTo(-26, 16); ctx.lineTo(-26, -14); ctx.lineTo(-10, 2); ctx.lineTo(0, -20); ctx.lineTo(10, 2); ctx.lineTo(26, -14); ctx.lineTo(26, 16); ctx.closePath(); ctx.fill();
            } else if (p.stickerId === 'star') {
                ctx.fillStyle = '#38bdf8';
                ctx.beginPath(); ctx.arc(0, 0, 22, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#ffffff'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('STAR', 0, 5);
            }
        } else if (p.kind === 'chair') {
            ctx.fillStyle = '#92400e';
            ctx.fillRect(-22, -45, 8, 45);
            ctx.fillRect(-22, -5, 44, 8);
            ctx.fillRect(-20, 3, 7, 32);
            ctx.fillRect(13, 3, 7, 32);
        } else if (p.kind === 'table') {
            ctx.fillStyle = '#78350f';
            ctx.beginPath(); ctx.roundRect(-55, -10, 110, 12, 4); ctx.fill();
            ctx.fillRect(-45, 2, 10, 42);
            ctx.fillRect(35, 2, 10, 42);
        } else if (p.kind === 'car') {
            ctx.fillStyle = '#ef4444';
            ctx.beginPath(); ctx.roundRect(-65, -20, 130, 34, 10); ctx.fill();
            ctx.fillStyle = '#dc2626';
            ctx.beginPath(); ctx.roundRect(-40, -45, 78, 28, 12); ctx.fill();
            ctx.fillStyle = '#bae6fd';
            ctx.beginPath(); ctx.roundRect(-32, -40, 28, 18, 4); ctx.fill();
            ctx.beginPath(); ctx.roundRect(4, -40, 28, 18, 4); ctx.fill();
            ctx.fillStyle = '#0f172a';
            ctx.beginPath(); ctx.arc(-38, 16, 15, 0, Math.PI * 2); ctx.arc(38, 16, 15, 0, Math.PI * 2); ctx.fill();
        } else if (p.kind === 'phone') {
            ctx.fillStyle = '#1e293b'; ctx.beginPath(); ctx.roundRect(-9, -16, 18, 32, 4); ctx.fill();
            ctx.fillStyle = '#38bdf8'; ctx.fillRect(-7, -12, 14, 24);
        } else if (p.kind === 'cup') {
            ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.roundRect(-10, -10, 20, 20, 4); ctx.fill();
            ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(10, 0, 6, -Math.PI / 2, Math.PI / 2); ctx.stroke();
        } else if (p.kind === 'mic') {
            ctx.fillStyle = '#475569'; ctx.fillRect(-2, -10, 4, 55); ctx.fillRect(-16, 43, 32, 5);
            ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(0, -16, 9, 0, Math.PI * 2); ctx.fill();
        }

        if (typeof selectedPropIdx !== 'undefined' && idx === selectedPropIdx && !studioState.isPlaying) {
            ctx.strokeStyle = '#10b981';
            ctx.lineWidth = 2;
            ctx.setLineDash([4, 3]);
            ctx.strokeRect(-42, -42, 84, 84);
            ctx.setLineDash([]);
        }
        ctx.restore();
    });
}

function drawDetailedCharacter(cCtx, char, idx, isThumbnail = false) {
    cCtx.save();
    cCtx.translate(char.x, char.y);
    const dir = char.flip ? -1 : 1;
    cCtx.scale(char.scale * dir, char.scale);

    if (idx === studioState.activeCharIdx && !studioState.isPlaying && !isThumbnail) {
        cCtx.strokeStyle = 'rgba(99, 102, 241, 0.9)';
        cCtx.lineWidth = 2.5;
        cCtx.setLineDash([5, 4]);
        cCtx.beginPath(); cCtx.ellipse(0, 82, 40, 10, 0, 0, Math.PI * 2); cCtx.stroke();
        cCtx.setLineDash([]);
    }

    if (char.customSpriteKey && loadedCustomCharImages[char.customSpriteKey]) {
        const sp = loadedCustomCharImages[char.customSpriteKey];
        const bob = (char.action === 'walk' || char.action === 'dance') ? Math.abs(Math.sin(studioState.animTick * 0.25)) * -8 : 0;
        cCtx.save();
        cCtx.translate(0, bob);
        cCtx.rotate((char.headAngle * Math.PI) / 180);
        cCtx.drawImage(sp, -55, -95, 110, 175);
        cCtx.restore();
        cCtx.restore();
        if (char.dialogue && char.dialogue.trim() !== '' && !isThumbnail) {
            drawLayer6Bubble(cCtx, char.x, char.y - 115 * char.scale, char.dialogue, char.bubbleType);
        }
        return;
    }

    let torsoW = 46, torsoH = 56, legLen = 25;
    if (char.bodyType === 'chubby') { torsoW = 64; torsoH = 58; }
    else if (char.bodyType === 'kid') { torsoW = 38; torsoH = 44; legLen = 21; }
    else if (char.bodyType === 'tall') { torsoW = 44; torsoH = 62; legLen = 28; }

    let bodyYOffset = 0;
    let lHandTargetX = char.lHandRelX, lHandTargetY = char.lHandRelY;
    let rHandTargetX = char.rHandRelX, rHandTargetY = char.rHandRelY;
    let lFootTargetX = char.lFootRelX, lFootTargetY = char.lFootRelY;
    let rFootTargetX = char.rFootRelX, rFootTargetY = char.rFootRelY;

    if (char.action === 'walk') {
        const sw = Math.sin(studioState.animTick * 0.25) * 18;
        bodyYOffset = -Math.abs(Math.cos(studioState.animTick * 0.25)) * 4;
        lFootTargetX = -12 + sw; rFootTargetX = 12 - sw;
        rHandTargetX = 24 - sw * 0.8; lHandTargetX = -24 + sw * 0.8;
    } else if (char.action === 'run') {
        const sw = Math.sin(studioState.animTick * 0.42) * 26;
        bodyYOffset = -Math.abs(Math.cos(studioState.animTick * 0.42)) * 7;
        lFootTargetX = -14 + sw; lFootTargetY = 70 - Math.max(0, sw * 0.4);
        rFootTargetX = 14 - sw; rFootTargetY = 70 - Math.max(0, -sw * 0.4);
        rHandTargetX = 34 - sw; rHandTargetY = -2;
        lHandTargetX = -34 + sw; lHandTargetY = -2;
    } else if (char.action === 'wave') {
        rHandTargetX = 46 + Math.sin(studioState.animTick * 0.35) * 14;
        rHandTargetY = -55;
    } else if (char.action === 'dance') {
        bodyYOffset = -Math.abs(Math.sin(studioState.animTick * 0.3)) * 9;
        lHandTargetX = -46; lHandTargetY = -42 + Math.sin(studioState.animTick * 0.3) * 16;
        rHandTargetX = 46; rHandTargetY = -42 - Math.sin(studioState.animTick * 0.3) * 16;
    } else if (char.action === 'sit') {
        bodyYOffset = 22;
        lFootTargetX = 18; lFootTargetY = 54;
        rFootTargetX = 28; rFootTargetY = 54;
    }

    cCtx.translate(0, bodyYOffset);

    cCtx.lineCap = 'round';
    cCtx.lineJoin = 'round';
    const lHipX = -11, rHipX = 11, hipY = 26;
    const lLegIK = solveTwoBoneIK(lHipX, hipY, lFootTargetX, lFootTargetY, legLen, legLen, -1);
    const rLegIK = solveTwoBoneIK(rHipX, hipY, rFootTargetX, rFootTargetY, legLen, legLen, -1);

    function drawArticulatedLeg(hx, hy, kx, ky, fx, fy) {
        cCtx.strokeStyle = char.pantsColor;
        cCtx.lineWidth = 13;
        cCtx.beginPath(); cCtx.moveTo(hx, hy); cCtx.lineTo(kx, ky); cCtx.lineTo(fx, fy); cCtx.stroke();

        cCtx.fillStyle = '#0f172a';
        cCtx.beginPath(); cCtx.roundRect(fx - 7, fy - 4, 21, 10, [4, 8, 3, 3]); cCtx.fill();
        cCtx.fillStyle = '#ffffff';
        cCtx.fillRect(fx - 7, fy + 4, 21, 3);
    }

    drawArticulatedLeg(lHipX, hipY, lLegIK.jx, lLegIK.jy, lLegIK.ex, lLegIK.ey);
    drawArticulatedLeg(rHipX, hipY, rLegIK.jx, rLegIK.jy, rLegIK.ex, rLegIK.ey);

    if (char.outfitStyle === 'superhero') {
        cCtx.fillStyle = '#b91c1c';
        cCtx.beginPath();
        cCtx.moveTo(-torsoW * 0.45, -22);
        cCtx.lineTo(-torsoW * 0.85, 58);
        cCtx.lineTo(torsoW * 0.4, 58);
        cCtx.lineTo(torsoW * 0.45, -22);
        cCtx.fill();
    }

    const lShoulderX = -torsoW * 0.46, lShoulderY = -18;
    const lArmIK = solveTwoBoneIK(lShoulderX, lShoulderY, lHandTargetX, lHandTargetY, 24, 22, 1);
    drawArmLimb(cCtx, lShoulderX, lShoulderY, lArmIK.jx, lArmIK.jy, lArmIK.ex, lArmIK.ey, char);

    const torsoGrad = cCtx.createLinearGradient(-torsoW / 2, -24, torsoW / 2, 34);
    torsoGrad.addColorStop(0, char.outfitColor);
    torsoGrad.addColorStop(1, shadeColor(char.outfitColor, -28));
    cCtx.fillStyle = torsoGrad;

    if (char.outfitStyle === 'kurti') {
        cCtx.beginPath();
        cCtx.moveTo(-torsoW * 0.44, -24);
        cCtx.lineTo(torsoW * 0.44, -24);
        cCtx.lineTo(torsoW * 0.62, 42);
        cCtx.lineTo(-torsoW * 0.62, 42);
        cCtx.closePath();
        cCtx.fill();
        cCtx.strokeStyle = '#fbbf24'; cCtx.lineWidth = 2;
        cCtx.beginPath(); cCtx.moveTo(-torsoW * 0.6, 38); cCtx.lineTo(torsoW * 0.6, 38); cCtx.stroke();
    } else {
        cCtx.beginPath();
        cCtx.roundRect(-torsoW / 2, -24, torsoW, torsoH, char.bodyType === 'chubby' ? 22 : 13);
        cCtx.fill();
    }

    if (char.outfitStyle === 'formal') {
        cCtx.fillStyle = '#ffffff'; cCtx.beginPath(); cCtx.moveTo(-9, -24); cCtx.lineTo(9, -24); cCtx.lineTo(0, 6); cCtx.fill();
        cCtx.fillStyle = '#dc2626'; cCtx.beginPath(); cCtx.moveTo(-3, -18); cCtx.lineTo(3, -18); cCtx.lineTo(4, 16); cCtx.lineTo(0, 22); cCtx.lineTo(-4, 16); cCtx.fill();
    } else if (char.outfitStyle === 'police') {
        cCtx.fillStyle = '#78350f'; cCtx.fillRect(-torsoW / 2, 14, torsoW, 6);
        cCtx.fillStyle = '#fbbf24'; cCtx.fillRect(-5, 13, 10, 8);
        cCtx.beginPath(); cCtx.arc(11, -8, 4, 0, Math.PI * 2); cCtx.fill();
    } else if (char.outfitStyle === 'doctor') {
        cCtx.strokeStyle = '#334155'; cCtx.lineWidth = 2.5;
        cCtx.beginPath(); cCtx.arc(0, -14, 12, 0, Math.PI); cCtx.stroke();
    } else if (char.outfitStyle === 'superhero') {
        cCtx.fillStyle = '#facc15';
        cCtx.beginPath(); cCtx.moveTo(0, -14); cCtx.lineTo(12, -4); cCtx.lineTo(0, 10); cCtx.lineTo(-12, -4); cCtx.closePath(); cCtx.fill();
    }

    // Neck & Head
    cCtx.save();
    cCtx.translate(0, -24);
    cCtx.rotate((char.neckAngle * Math.PI) / 180);

    cCtx.fillStyle = shadeColor(char.skinColor, -14);
    cCtx.fillRect(-7, -12, 14, 14);

    cCtx.translate(0, -10);
    cCtx.rotate((char.headAngle * Math.PI) / 180);

    const yaw = Math.max(-1, Math.min(1, char.faceYaw || 0));
    const pitch = Math.max(-1, Math.min(1, char.facePitch || 0));
    const yawShiftX = yaw * 14;
    const pitchShiftY = pitch * 10;
    const perspScaleX = Math.max(0.58, Math.cos(yaw * 0.75));

    if (char.hairStyle === 'ponytail') {
        cCtx.fillStyle = char.hairColor;
        cCtx.beginPath(); cCtx.arc(-26 - yawShiftX * 0.4, -34 + pitchShiftY * 0.3, 14, 0, Math.PI * 2); cCtx.fill();
        cCtx.beginPath(); cCtx.ellipse(-34 - yawShiftX * 0.4, -18 + pitchShiftY * 0.3, 9, 20, 0.25, 0, Math.PI * 2); cCtx.fill();
    } else if (char.hairStyle === 'bun') {
        cCtx.fillStyle = char.hairColor;
        cCtx.beginPath(); cCtx.arc(-yawShiftX * 0.35, -56 - pitchShiftY * 0.3, 13, 0, Math.PI * 2); cCtx.fill();
    }

    cCtx.fillStyle = shadeColor(char.skinColor, -10);
    if (yaw < 0.7) {
        cCtx.beginPath(); cCtx.arc(-29 - yawShiftX * 0.25, -25 - pitchShiftY * 0.25, 6 * (1 - Math.max(0, yaw) * 0.5), 0, Math.PI * 2); cCtx.fill();
    }
    if (yaw > -0.7) {
        cCtx.beginPath(); cCtx.arc(29 - yawShiftX * 0.25, -25 - pitchShiftY * 0.25, 6 * (1 - Math.max(0, -yaw) * 0.5), 0, Math.PI * 2); cCtx.fill();
    }

    const faceGrad = cCtx.createRadialGradient(-6 + yawShiftX * 0.4, -32 + pitchShiftY * 0.4, 5, 0, -26, 33);
    faceGrad.addColorStop(0, lightenColor(char.skinColor, 14));
    faceGrad.addColorStop(0.75, char.skinColor);
    faceGrad.addColorStop(1, shadeColor(char.skinColor, -16));
    cCtx.fillStyle = char.expression === 'angry' ? '#fca5a5' : faceGrad;
    cCtx.beginPath(); cCtx.arc(0, -27, 29, 0, Math.PI * 2); cCtx.fill();

    cCtx.fillStyle = char.hairColor;
    if (char.hairStyle === 'spiky') {
        cCtx.beginPath();
        cCtx.arc(0, -33 + pitchShiftY * 0.3, 29, Math.PI, Math.PI * 2);
        cCtx.lineTo(24, -44); cCtx.lineTo(14 + yawShiftX * 0.3, -62); cCtx.lineTo(4 + yawShiftX * 0.3, -50);
        cCtx.lineTo(-4 + yawShiftX * 0.3, -65); cCtx.lineTo(-14 + yawShiftX * 0.3, -50); cCtx.lineTo(-24, -60);
        cCtx.closePath(); cCtx.fill();
    } else if (char.hairStyle === 'side' || char.hairStyle === 'ponytail' || char.hairStyle === 'bun') {
        cCtx.beginPath(); cCtx.arc(0, -33 + pitchShiftY * 0.3, 29, Math.PI, Math.PI * 2);
        cCtx.quadraticCurveTo(15 + yawShiftX * 0.4, -26 + pitchShiftY * 0.3, -29, -30); cCtx.fill();
    } else if (char.hairStyle === 'turban') {
        cCtx.fillStyle = '#f59e0b';
        cCtx.beginPath(); cCtx.ellipse(yawShiftX * 0.2, -47 + pitchShiftY * 0.25, 32, 18, 0, 0, Math.PI * 2); cCtx.fill();
        cCtx.strokeStyle = '#d97706'; cCtx.lineWidth = 2.5;
        cCtx.beginPath(); cCtx.moveTo(-26, -42); cCtx.lineTo(26, -52); cCtx.moveTo(-26, -52); cCtx.lineTo(26, -42); cCtx.stroke();
    } else if (char.hairStyle === 'police_cap') {
        cCtx.fillStyle = '#78350f';
        cCtx.beginPath(); cCtx.roundRect(-30, -58 + pitchShiftY * 0.25, 60, 20, 10); cCtx.fill();
        cCtx.fillStyle = '#0f172a'; cCtx.fillRect(-28, -40 + pitchShiftY * 0.25, 56, 6);
        cCtx.fillStyle = '#fbbf24'; cCtx.beginPath(); cCtx.arc(yawShiftX * 0.4, -48 + pitchShiftY * 0.25, 5, 0, Math.PI * 2); cCtx.fill();
    }

    cCtx.save();
    cCtx.translate(yawShiftX, pitchShiftY);
    cCtx.scale(perspScaleX, 1);

    cCtx.fillStyle = 'rgba(244, 63, 94, 0.22)';
    cCtx.beginPath(); cCtx.ellipse(-16, -16, 6, 3.5, 0, 0, Math.PI * 2); cCtx.ellipse(16, -16, 6, 3.5, 0, 0, Math.PI * 2); cCtx.fill();

    if (char.outfitStyle === 'superhero') {
        cCtx.fillStyle = '#1e3a8a';
        cCtx.beginPath(); cCtx.roundRect(-24, -34, 48, 15, 7); cCtx.fill();
    }

    const eyeY = -26;
    const autoLookX = (char.eyeLookX || 0) + yaw * 2.2;
    const autoLookY = (char.eyeLookY || 0) + pitch * 2.0;

    if (studioState.isBlinking && !isThumbnail) {
        cCtx.strokeStyle = '#0f172a'; cCtx.lineWidth = 2.5;
        cCtx.beginPath(); cCtx.moveTo(-16, eyeY); cCtx.lineTo(-5, eyeY); cCtx.moveTo(5, eyeY); cCtx.lineTo(16, eyeY); cCtx.stroke();
    } else {
        drawArticulatedEye(cCtx, -10, eyeY, autoLookX, autoLookY);
        if (char.expression === 'wink') {
            cCtx.strokeStyle = '#0f172a'; cCtx.lineWidth = 2.8;
            cCtx.beginPath(); cCtx.moveTo(5, eyeY); cCtx.quadraticCurveTo(10, eyeY - 4, 16, eyeY); cCtx.stroke();
        } else {
            drawArticulatedEye(cCtx, 10, eyeY, autoLookX, autoLookY);
        }
    }

    if (char.hasGlasses) {
        cCtx.strokeStyle = '#1e293b'; cCtx.lineWidth = 2.2;
        cCtx.strokeRect(-19, eyeY - 8, 17, 15);
        cCtx.strokeRect(2, eyeY - 8, 17, 15);
        cCtx.beginPath(); cCtx.moveTo(-2, eyeY - 1); cCtx.lineTo(2, eyeY - 1); cCtx.stroke();
    }

    cCtx.strokeStyle = '#0f172a'; cCtx.lineWidth = 2.8;
    cCtx.beginPath();
    if (char.expression === 'angry') {
        cCtx.moveTo(-17, -38); cCtx.lineTo(-4, -32);
        cCtx.moveTo(17, -38); cCtx.lineTo(4, -32);
    } else if (char.expression === 'sad' || char.expression === 'crying') {
        cCtx.moveTo(-17, -32); cCtx.lineTo(-4, -38);
        cCtx.moveTo(17, -32); cCtx.lineTo(4, -38);
    } else if (char.expression === 'shocked') {
        cCtx.arc(-10, -34, 7, Math.PI, Math.PI * 2);
        cCtx.moveTo(3, -34); cCtx.arc(10, -34, 7, Math.PI, Math.PI * 2);
    } else {
        cCtx.moveTo(-16, -36); cCtx.quadraticCurveTo(-10, -39, -4, -36);
        cCtx.moveTo(4, -36); cCtx.quadraticCurveTo(10, -39, 16, -36);
    }
    cCtx.stroke();

    cCtx.strokeStyle = shadeColor(char.skinColor, -38); cCtx.lineWidth = 2.2;
    const noseTipX = yaw >= 0 ? 4 + yaw * 4 : -4 + yaw * 4;
    cCtx.beginPath(); cCtx.moveTo(0, -23); cCtx.lineTo(noseTipX, -17); cCtx.lineTo(0, -15); cCtx.stroke();

    if (char.hasBeard) {
        cCtx.fillStyle = char.hairColor;
        cCtx.beginPath(); cCtx.arc(0, -18, 24, 0.12 * Math.PI, 0.88 * Math.PI); cCtx.fill();
    }
    if (char.hasMustache) {
        cCtx.fillStyle = char.hairColor;
        cCtx.beginPath(); cCtx.moveTo(-14, -12); cCtx.quadraticCurveTo(0, -18, 14, -12); cCtx.quadraticCurveTo(0, -10, -14, -12); cCtx.fill();
    }

    if (char.expression === 'crying') {
        cCtx.fillStyle = '#38bdf8';
        cCtx.beginPath(); cCtx.ellipse(-12, -13, 3, 6, 0, 0, Math.PI * 2); cCtx.ellipse(12, -13, 3, 6, 0, 0, Math.PI * 2); cCtx.fill();
    }

    // =========================================================================
    // सटीक लिप-सिंक (ACCURATE LIP-SYNC MOUTH SHAPE MATCHING VOICE AMPLITUDE)
    // =========================================================================
    const mouthY = -8;
    const activeSpeaker = studioState.speakingCharIdx >= 0 ? studioState.speakingCharIdx : studioState.activeCharIdx;
    const isSpeaking = (idx === activeSpeaker && studioState.mouthOpenness > 0.05 && !isThumbnail);

    if (isSpeaking) {
        const amp = Math.min(1, studioState.mouthOpenness);
        const openH = 2.5 + amp * 11.5;
        const openW = 5.5 + (1 - amp * 0.45) * 4.5;

        // मुँह का अंदरूनी हिस्सा
        cCtx.fillStyle = '#650d1b';
        cCtx.beginPath();
        cCtx.ellipse(0, mouthY + 1, openW, openH, 0, 0, Math.PI * 2);
        cCtx.fill();

        // ऊपरी दाँत (जब मुँह मीडियम या ज्यादा खुले)
        if (amp > 0.22) {
            cCtx.fillStyle = '#ffffff';
            cCtx.beginPath();
            cCtx.roundRect(-openW * 0.65, mouthY - openH + 1.5, openW * 1.3, Math.min(4.2, openH * 0.42), 2);
            cCtx.fill();
        }

        // जीभ (Tongue)
        if (amp > 0.35) {
            cCtx.fillStyle = '#fb7185';
            cCtx.beginPath();
            cCtx.ellipse(0, mouthY + openH * 0.55, openW * 0.58, openH * 0.38, 0, 0, Math.PI * 2);
            cCtx.fill();
        }

        // होंठों की आउटलाइन
        cCtx.strokeStyle = '#0f172a';
        cCtx.lineWidth = 1.8;
        cCtx.beginPath();
        cCtx.ellipse(0, mouthY + 1, openW, openH, 0, 0, Math.PI * 2);
        cCtx.stroke();
    } else {
        cCtx.strokeStyle = '#0f172a'; cCtx.lineWidth = 2.2;
        if (char.expression === 'happy' || char.expression === 'wink') {
            cCtx.fillStyle = '#ffffff';
            cCtx.beginPath(); cCtx.arc(0, mouthY - 2, 9, 0.05 * Math.PI, 0.95 * Math.PI); cCtx.closePath(); cCtx.fill(); cCtx.stroke();
        } else if (char.expression === 'angry' || char.expression === 'crying' || char.expression === 'sad') {
            cCtx.beginPath(); cCtx.arc(0, mouthY + 6, 8, 1.1 * Math.PI, 1.9 * Math.PI); cCtx.stroke();
        } else if (char.expression === 'shocked') {
            cCtx.fillStyle = '#7f1d1d';
            cCtx.beginPath(); cCtx.ellipse(0, mouthY + 1, 6, 8, 0, 0, Math.PI * 2); cCtx.fill(); cCtx.stroke();
        } else {
            cCtx.beginPath(); cCtx.moveTo(-7, mouthY); cCtx.quadraticCurveTo(0, mouthY + 2, 7, mouthY); cCtx.stroke();
        }
    }

    cCtx.restore();
    cCtx.restore();

    const rShoulderX = torsoW * 0.46, rShoulderY = -18;
    const rArmIK = solveTwoBoneIK(rShoulderX, rShoulderY, rHandTargetX, rHandTargetY, 24, 22, -1);
    drawArmLimb(cCtx, rShoulderX, rShoulderY, rArmIK.jx, rArmIK.jy, rArmIK.ex, rArmIK.ey, char);

    cCtx.restore();

    if (idx === studioState.activeCharIdx && studioState.showIK && !studioState.isPlaying && !isThumbnail) {
        const totalHeadRad = ((char.neckAngle + char.headAngle) * Math.PI) / 180;
        const headWorldX = char.x + (Math.sin(totalHeadRad) * 68) * char.scale * dir;
        const headWorldY = char.y + (-34 - Math.cos(totalHeadRad) * 58 + bodyYOffset) * char.scale;

        const handles = [
            { x: headWorldX, y: headWorldY, color: '#ec4899' },
            { x: char.x + lArmIK.ex * char.scale * dir, y: char.y + (lArmIK.ey + bodyYOffset) * char.scale, color: '#f59e0b' },
            { x: char.x + rArmIK.ex * char.scale * dir, y: char.y + (rArmIK.ey + bodyYOffset) * char.scale, color: '#10b981' },
            { x: char.x + lLegIK.ex * char.scale * dir, y: char.y + (lLegIK.ey + bodyYOffset) * char.scale, color: '#06b6d4' },
            { x: char.x + rLegIK.ex * char.scale * dir, y: char.y + (rLegIK.ey + bodyYOffset) * char.scale, color: '#3b82f6' }
        ];

        handles.forEach(pt => {
            cCtx.fillStyle = pt.color;
            cCtx.strokeStyle = '#ffffff';
            cCtx.lineWidth = 3;
            cCtx.beginPath(); cCtx.arc(pt.x, pt.y, 11, 0, Math.PI * 2); cCtx.fill(); cCtx.stroke();
        });
    }

    if (char.dialogue && char.dialogue.trim() !== '' && !isThumbnail) {
        drawLayer6Bubble(cCtx, char.x, char.y - 115 * char.scale, char.dialogue, char.bubbleType);
    }
}

function drawArmLimb(cCtx, sx, sy, ex, ey, hx, hy, char) {
    cCtx.strokeStyle = char.outfitColor;
    cCtx.lineWidth = 12;
    cCtx.beginPath(); cCtx.moveTo(sx, sy); cCtx.lineTo((sx + ex) * 0.55, (sy + ey) * 0.55); cCtx.stroke();

    cCtx.strokeStyle = char.skinColor;
    cCtx.lineWidth = 9.5;
    cCtx.beginPath(); cCtx.moveTo((sx + ex) * 0.5, (sy + ey) * 0.5); cCtx.lineTo(ex, ey); cCtx.lineTo(hx, hy); cCtx.stroke();

    cCtx.fillStyle = char.skinColor;
    cCtx.beginPath(); cCtx.arc(hx, hy, 6.5, 0, Math.PI * 2); cCtx.fill();
}

function drawArticulatedEye(cCtx, ex, ey, lookX, lookY) {
    cCtx.fillStyle = '#ffffff';
    cCtx.beginPath(); cCtx.ellipse(ex, ey, 6.5, 7.5, 0, 0, Math.PI * 2); cCtx.fill();
    cCtx.strokeStyle = '#cbd5e1'; cCtx.lineWidth = 1; cCtx.stroke();

    const px = ex + Math.max(-3, Math.min(3, lookX));
    const py = ey + Math.max(-3, Math.min(3, lookY));
    cCtx.fillStyle = '#1e293b';
    cCtx.beginPath(); cCtx.arc(px, py, 3.8, 0, Math.PI * 2); cCtx.fill();

    cCtx.fillStyle = '#ffffff';
    cCtx.beginPath(); cCtx.arc(px + 1.2, py - 1.5, 1.4, 0, Math.PI * 2); cCtx.fill();
}

function shadeColor(hex, percent) {
    const num = parseInt(hex.replace('#', ''), 16);
    const amt = Math.round(2.55 * percent);
    const R = Math.max(0, Math.min(255, (num >> 16) + amt));
    const G = Math.max(0, Math.min(255, ((num >> 8) & 0x00FF) + amt));
    const B = Math.max(0, Math.min(255, (num & 0x0000FF) + amt));
    return '#' + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
}
function lightenColor(hex, percent) { return shadeColor(hex, percent); }

function drawLayer6Bubble(cCtx, x, y, text, type) {
    cCtx.save();
    cCtx.font = 'bold 22px "Noto Sans Devanagari", sans-serif';
    const tw = cCtx.measureText(text).width;
    const bw = Math.max(150, tw + 44);
    const bh = 54;
    const bx = Math.max(16, Math.min(canvas.width - bw - 16, x - bw / 2));
    const by = Math.max(16, y);

    cCtx.fillStyle = '#ffffff';
    cCtx.strokeStyle = '#0f172a';
    cCtx.lineWidth = 3.5;
    cCtx.beginPath(); cCtx.roundRect(bx, by, bw, bh, type === 'thought' ? 26 : 16); cCtx.fill(); cCtx.stroke();

    if (type === 'thought') {
        cCtx.beginPath(); cCtx.arc(x, by + bh + 10, 7, 0, Math.PI * 2); cCtx.fill(); cCtx.stroke();
        cCtx.beginPath(); cCtx.arc(x - 5, by + bh + 22, 4, 0, Math.PI * 2); cCtx.fill(); cCtx.stroke();
    } else {
        cCtx.beginPath(); cCtx.moveTo(x - 10, by + bh); cCtx.lineTo(x, by + bh + 14); cCtx.lineTo(x + 10, by + bh); cCtx.fill();
    }

    cCtx.fillStyle = '#0f172a';
    cCtx.textAlign = 'center';
    cCtx.fillText(text, bx + bw / 2, by + 35);
    cCtx.restore();
}

function drawLayer5VFX() {
    if (studioState.vfx === 'none') return;
    particles.forEach(p => {
        if (studioState.vfx === 'rain') {
            ctx.strokeStyle = 'rgba(186, 230, 253, 0.85)';
            ctx.lineWidth = 2.5;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - 5, p.y + 22); ctx.stroke();
            p.y += p.speed * 2.2; p.x -= 2;
            if (p.y > canvas.height) { p.y = -15; p.x = Math.random() * canvas.width; }
        } else if (studioState.vfx === 'hearts') {
            ctx.fillStyle = '#f43f5e';
            ctx.beginPath();
            ctx.arc(p.x - 5, p.y, 7, 0, Math.PI * 2);
            ctx.arc(p.x + 5, p.y, 7, 0, Math.PI * 2);
            ctx.lineTo(p.x, p.y + 15); ctx.fill();
            p.y -= p.speed * 0.7;
            if (p.y < -15) { p.y = canvas.height + 15; p.x = Math.random() * canvas.width; }
        }
    });
}
