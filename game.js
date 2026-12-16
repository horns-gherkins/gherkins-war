(() => {
    // Game tuning and sprite layout.
    const SPRITE_SHEET_PATH = 'assets/combined.png';
    const SPRITE_SHEET_SIZE = 666;
    const ORIENTATION_QUERY = '(orientation: landscape)';
    const TILE_SIZE = 60;
    const LEVEL_FILES = Array.from({ length: 4 }, (_, index) =>
        `levels/level${String(index + 1).padStart(3, '0')}.csv?v=50`);
    const WATER_ROTATIONS = [0, 90, 180, 270];
    const CHARACTER_SPEED_FACTOR = 0.67;
    const WATER_SPEED_FACTOR = 0.6;
    const PLAYER_HP = 5;
    const BOSS_HP = { m: 5, i: 5, b: 10, c: 15 };
    const HIT_FLASH_MS = 250;
    const HIT_TREMBLE_PX = 1;
    const LEVEL_INTRO_MS = 1000;
    const BOSS_STEP_MS = 750;
    const BOSS_STEP_MS_FAST = 400;
    const JOYSTICK_STEP_MS = 320;
    const BOSS_FIRE_CHANCE_LOS = 0.7;
    const BOSS_FIRE_CHANCE_RANDOM = 0.25;
    const PLAYER_SHOT_RANGE = 4;
    const PLAYER_SHOT_STEP_MS = 100;
    const PLAYER_SHOT_HOLD_MS = 600;
    const BOSS_SHOT_STEP_MS = PLAYER_SHOT_STEP_MS / 2;
    const BURST_SHOT_DELAY_MS = 200;
    const SHOT_FADE_MS = 120;
    const JOYSTICK_DEADZONE = 12;
    const JOYSTICK_REACH = 0.28;
    const MAX_TILT_ANGLE = 30;
    const MIN_TILT_ANGLE = 3;
    const FIRE_FLASH_MS = 120;
    const MUZZLE_FLASH_FRAME_MS = 60;
    const FLASH_EDGE_WIDTH = 6;
    const FLASH_STRIPE_HEIGHT = 2;
    const PORTAL_ANIM_MS = 180;
    const CELL_TOP_OFFSET = 0.3;
    const WALL_FACE_H = 20;
    const WALL_TOP_NUDGE = 2;
    const BORDER_GREY_W = 20;
    const BORDER_BLACK_W = 20;
    const BOSS_MOVE_ANIM_MS = 150;
    const BOSS_DEFEAT_SPIN_STEPS = 8;
    const BOSS_DEFEAT_SPIN_STEP_MS = 150;
    const BOSS_DEFEAT_SHAKE_MS = 300;
    const BOSS_DEFEAT_SHAKE_PX = 2;
    const BOSS_DEFEAT_CIRCLE1_MS = 400;
    const BOSS_DEFEAT_CIRCLE2_MS = 400;
    const BOSS_DEFEAT_CIRCLE3_MS = 400;
    const BOSS_DEFEAT_PAUSE_MS = 500;
    const BOSS_DEFEAT_SPIN_DIRS = ['l', 'u', 'r', 'd'];

    const AUDIO_MUSIC_INTRO = 'assets/sounds/intro.ogg';
    const AUDIO_MUSIC_LEVELS = [
        'assets/sounds/song01.ogg',
        'assets/sounds/song02.ogg',
        'assets/sounds/song03.ogg',
        'assets/sounds/song04.ogg',
    ];
    const AUDIO_SFX_FILES = {
        move: 'assets/sounds/sfx_move.ogg',
        shoot: 'assets/sounds/sfx_shoot.ogg',
        minigun: 'assets/sounds/sfx_minigun.ogg',
        damage: 'assets/sounds/sfx_damage.ogg',
        levelend: 'assets/sounds/sfx_levelend.ogg',
        victory: 'assets/sounds/sfx_victory.ogg',
    };
    const DEFAULT_MUSIC_VOLUME = 0.25;
    const DEFAULT_SFX_VOLUME = 0.25;

    const DIRECTIONS = {
        u: { x: 0, y: -1 },
        r: { x: 1, y: 0 },
        d: { x: 0, y: 1 },
        l: { x: -1, y: 0 },
    };
    const OPPOSITE_DIR = { u: 'd', d: 'u', l: 'r', r: 'l' };


    const MOVE_KEYS = {
        ArrowUp: 'u',
        ArrowRight: 'r',
        ArrowDown: 'd',
        ArrowLeft: 'l',
    };
    const TURN_KEYS = {
        KeyW: 'u',
        KeyD: 'r',
        KeyS: 'd',
        KeyA: 'l',
    };

    const SPRITES = {
        floor: { x: 0, y: 100, width: 60, height: 60 },
        wallTop: { x: 60, y: 80, width: 60, height: 60 },
        wallFront: { x: 120, y: 140, width: 60, height: 20 },
        wallFrontGrey: { x: 420, y: 220, width: 60, height: 20 },
        concWallTop: { x: 360, y: 160, width: 60, height: 60 },
        concWallFront: { x: 420, y: 220, width: 60, height: 20 },
        water: { x: 180, y: 100, width: 60, height: 60 },
        player: {
            d: { x: 0, y: 1, width: 60, height: 60 },
            r: { x: 60, y: 1, width: 60, height: 60 },
            u: { x: 120, y: 1, width: 60, height: 60 },
            l: { x: 180, y: 1, width: 60, height: 60 },
        },
        boss: {
            d: { x: 240, y: 1, width: 60, height: 78 },
            l: { x: 441, y: 1, width: 62, height: 60 },
            u: { x: 380, y: 1, width: 60, height: 60 },
            r: { x: 317, y: 1, width: 62, height: 60 },
        },
        chili: {
            d: { x: 0, y: 239, width: 60, height: 80 },
            r: { x: 60, y: 239, width: 60, height: 80 },
            u: { x: 120, y: 239, width: 60, height: 80 },
            l: { x: 180, y: 239, width: 60, height: 80 },
        },
        mini: {
            d: { x: 0, y: 320, width: 60, height: 80 },
            r: { x: 60, y: 320, width: 60, height: 80 },
            u: { x: 120, y: 320, width: 60, height: 80 },
            l: { x: 180, y: 320, width: 60, height: 80 },
        },
        miniChili: {
            d: { x: 0, y: 400, width: 60, height: 80 },
            r: { x: 60, y: 400, width: 60, height: 80 },
            u: { x: 120, y: 400, width: 60, height: 80 },
            l: { x: 180, y: 400, width: 60, height: 80 },
        },
        portal: {
            floor: { x: 0, y: 180, width: 60, height: 60 },
            left: { x: 160, y: 160, width: 20, height: 80 },
            right: { x: 60, y: 160, width: 20, height: 80 },
            up: { x: 180, y: 180, width: 60, height: 60 },
            down: { x: 240, y: 160, width: 60, height: 60 },
        },
        defeatCircle1: { x: 240, y: 240, width: 60, height: 60 },
        defeatCircle2: { x: 300, y: 240, width: 60, height: 60 },
        borderCornerTL: { x: 400, y: 260, width: 20, height: 20 },
        borderCornerTR: { x: 480, y: 260, width: 20, height: 20 },
        borderCornerBL: { x: 400, y: 340, width: 20, height: 20 },
        borderCornerBR: { x: 480, y: 340, width: 20, height: 20 },
        borderSideTop:  { x: 420, y: 260, width: 60, height: 20 },
        borderSideBot:  { x: 420, y: 340, width: 60, height: 20 },
        borderSideL:    { x: 400, y: 280, width: 20, height: 60 },
        borderSideR:    { x: 480, y: 280, width: 20, height: 60 },
        muzzleFlash: {
            frame1: { x: 500, y: 240, width: 20, height: 20 },
            frame2: { x: 540, y: 240, width: 40, height: 20 },
        },
        legs: {
            lr: [
                { x: 524, y: 1, w: 12, h: 3 },
                { x: 524, y: 7, w: 12, h: 3 },
                { x: 524, y: 12, w: 12, h: 3 },
                { x: 524, y: 17, w: 12, h: 3 },
            ],
            d: [
                { x: 544, y: 1, w: 12, h: 3 },
                { x: 544, y: 7, w: 12, h: 3 },
                { x: 544, y: 12, w: 12, h: 3 },
            ],
            u: [
                { x: 564, y: 1, w: 12, h: 3 },
                { x: 564, y: 7, w: 12, h: 3 },
                { x: 564, y: 12, w: 12, h: 3 },
            ],
        },
    };

    // Bounds are measured from each source sprite; bodyCenterX excludes the minigun.
    const BOSS_SPRITE_LAYOUT = {
        d: { width: 60, bodyCenterX: 27, bodyTop: 11 },
        l: { width: 62, bodyCenterX: 45, bodyTop: 11 },
        r: { width: 62, bodyCenterX: 16, bodyTop: 11 },
        u: { width: 60, bodyCenterX: 30, bodyTop: 11 },
    };
    const CHILI_SPRITE_LAYOUT = {
        d: { width: 60, bodyCenterX: 30, bodyTop: 13 },
        r: { width: 60, bodyCenterX: 30, bodyTop: 13 },
        u: { width: 60, bodyCenterX: 30, bodyTop: 13 },
        l: { width: 60, bodyCenterX: 30, bodyTop: 13 },
    };
    const MINI_SPRITE_LAYOUT = {
        d: { width: 60, bodyCenterX: 30, bodyTop: 13 },
        r: { width: 60, bodyCenterX: 30, bodyTop: 13 },
        u: { width: 60, bodyCenterX: 30, bodyTop: 13 },
        l: { width: 60, bodyCenterX: 30, bodyTop: 13 },
    };
    const MINI_CHILI_SPRITE_LAYOUT = {
        d: { width: 60, bodyCenterX: 30, bodyTop: 13 },
        r: { width: 60, bodyCenterX: 30, bodyTop: 13 },
        u: { width: 60, bodyCenterX: 30, bodyTop: 13 },
        l: { width: 60, bodyCenterX: 30, bodyTop: 13 },
    };

    const LEG_FRAME_MS = 80;
    const LEG_OFFSET = {
        player: { x: 24, y: 55 },
        boss: { d: { x: 24, y: 55 }, r: { x: 7, y: 55 }, u: { x: 24, y: 55 }, l: { x: 43, y: 55 } },
        chili: { x: 24, y: 57 },
        mini: { x: 24, y: 56 },
        miniChili: { x: 24, y: 56 },
    };

    // DOM references and mutable game state.
    const elements = {
        fieldFrame: document.querySelector('#field-frame'),
        field: document.querySelector('#field'),
        fieldContext: document.querySelector('#field').getContext('2d'),
        joystick: document.querySelector('#joystick'),
        stickKnob: document.querySelector('#stick-knob'),
        aimButtons: [...document.querySelectorAll('.aim-direction')],
        fireButton: document.querySelector('#fire-button'),
        debugStatus: document.querySelector('#debug-status'),
        motionPrompt: document.querySelector('#motion-prompt'),
        motionEnable: document.querySelector('#motion-enable'),
        startScreen: document.querySelector('#start-screen'),
        btnResume: document.querySelector('#btn-resume'),
        btnNewGame: document.querySelector('#btn-new-game'),
        ingameMenuBtn: document.querySelector('#menu-btn'),
        confirmDialog: document.querySelector('#confirm-dialog'),
        confirmYes: document.querySelector('#confirm-yes'),
        confirmNo: document.querySelector('#confirm-no'),
        levelIntro: document.querySelector('#level-intro'),
        levelIntroText: document.querySelector('#level-intro-text'),
        levelComplete: document.querySelector('#level-complete'),
        btnNextLevel: document.querySelector('#btn-next-level'),
        gameOver: document.querySelector('#game-over'),
        btnContinueLevel: document.querySelector('#btn-continue-level'),
        btnGameoverMenu: document.querySelector('#btn-gameover-menu'),
        victory: document.querySelector('#victory'),
        btnVictoryMenu: document.querySelector('#btn-victory-menu'),
        startTitle: document.querySelector('.start-title'),
        btnSettings: document.querySelector('#btn-settings'),
        settingsScreen: document.querySelector('#settings-screen'),
        btnSettingsBack: document.querySelector('#btn-settings-back'),
        musicSlider: document.querySelector('#music-volume'),
        sfxSlider: document.querySelector('#sfx-volume'),
        musicToggle: document.querySelector('#music-enabled'),
        sfxToggle: document.querySelector('#sfx-enabled'),
    };

    const game = {
        columns: 8,
        rows: 16,
        walls: [],
        concreteTiles: new Set(),
        voidTiles: new Set(),
        waterTiles: new Set(),
        waterRotations: new Map(),
        portals: [],
        player: { x: 0, y: 0, direction: 'u' },
        bosses: [{ x: 0, y: 0, direction: 'd', type: 'b', hp: BOSS_HP.b, hitTime: null, hitDir: null, isTeleporting: false, portalLock: null, fireFlash: null, burstActive: false, burstCount: 0, burstTimer: null, timer: null, defeatAnim: null }],
        isJoystickHeld: false,
        lockedDirection: null,
        isPlayerTeleporting: false,
        playerPortalLock: null,
        joystickDirection: null,
        paused: true,
        shots: [],
        playerHp: PLAYER_HP,
        playerHitTime: null,
        playerHitDir: null,
        playerDefeatAnim: null,
        currentLevelIndex: 0,
        playerFireFlash: null,
        playerFireTimer: null,
        playerLastFireTime: null,
        playerSpriteBounds: null,
        bossSpriteBounds: null,
        chiliSpriteBounds: null,
        miniSpriteBounds: null,
        miniChiliSpriteBounds: null,
        flashCanvas: null,
        wallDepthLayers: null,
        moveTimer: null,
        keyboardMoveTimer: null,
        keyboardDirection: null,
        resizeTimer: null,
        spriteSheet: null,
        terrainCanvas: null,
        cellWidth: 0,
        cellHeight: 0,
        animationFrame: null,
        characterAnimations: { player: null },
        tiltSide: null,
        tiltEdgeWidth: 0,
        tiltStatus: null,
        introMusicTimer: null,
        levelTransitionActive: false,
        musicVolume: DEFAULT_MUSIC_VOLUME,
        sfxVolume: DEFAULT_SFX_VOLUME,
        musicEnabled: true,
        sfxEnabled: true,
    };

    // Shared tile and randomization helpers.
    function movementSpeedFactor(isOnWater) {
        return CHARACTER_SPEED_FACTOR * (isOnWater ? WATER_SPEED_FACTOR : 1);
    }

    function movementDuration(baseDuration, isOnWater) {
        return baseDuration / movementSpeedFactor(isOnWater);
    }

    function tileKey(x, y) {
        return `${x},${y}`;
    }

    function cubicBezierProgress(progress, x1, y1, x2, y2) {
        let lower = 0;
        let upper = 1;
        let parameter = progress;
        for (let iteration = 0; iteration < 8; iteration++) {
            const inverse = 1 - parameter;
            const x = 3 * inverse ** 2 * parameter * x1
                + 3 * inverse * parameter ** 2 * x2
                + parameter ** 3;
            if (Math.abs(x - progress) < 0.001) break;
            if (x < progress) lower = parameter;
            else upper = parameter;
            parameter = (lower + upper) / 2;
        }
        const inverse = 1 - parameter;
        return 3 * inverse ** 2 * parameter * y1
            + 3 * inverse * parameter ** 2 * y2
            + parameter ** 3;
    }

    function isCharacterAt(character, x, y) {
        return character.x === x && character.y === y;
    }

    function randomItem(items) {
        return items[Math.floor(Math.random() * items.length)];
    }

    // Board sizing and preloaded level parsing.
    function pitPixelRatio() {
        return Math.min(window.devicePixelRatio || 1, 2);
    }

    function pitLayout(cols, rows) {
        const nativeW = 2 * BORDER_BLACK_W + 2 * BORDER_GREY_W + cols * TILE_SIZE;
        const nativeH = 2 * BORDER_BLACK_W + 2 * BORDER_GREY_W + 2 * WALL_FACE_H + rows * TILE_SIZE;
        const gridOriginX = BORDER_BLACK_W + BORDER_GREY_W;
        const gridOriginY = BORDER_BLACK_W + BORDER_GREY_W + WALL_FACE_H;
        const gridW = cols * TILE_SIZE;
        const gridH = rows * TILE_SIZE;
        return { nativeW, nativeH, gridOriginX, gridOriginY, gridW, gridH };
    }

    function chooseDimensions() {
        const isLandscape = window.matchMedia(ORIENTATION_QUERY).matches;
        game.columns = isLandscape ? 16 : 8;
        game.rows = isLandscape ? 8 : 16;

        const vw = window.visualViewport ? window.visualViewport.width : window.innerWidth;
        const vh = window.visualViewport ? window.visualViewport.height : window.innerHeight;

        const { nativeW, nativeH } = pitLayout(game.columns, game.rows);
        const scale = Math.min(vw / nativeW, vh / nativeH);
        const scaledW = nativeW * scale;
        const scaledH = nativeH * scale;
        const offsetX = Math.round((vw - scaledW) / 2);
        const offsetY = Math.round((vh - scaledH) / 2);

        elements.fieldFrame.style.width = `${nativeW}px`;
        elements.fieldFrame.style.height = `${nativeH}px`;
        elements.fieldFrame.style.transformOrigin = 'top left';
        elements.fieldFrame.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(${scale})`;
        resizeCanvas();
    }

    async function loadLevelList() {
        const results = await Promise.all(LEVEL_FILES.map(async (path) => {
            const response = await fetch(path);
            if (response.status === 404) return null;
            if (!response.ok) {
                throw new Error(`Unable to load ${path}: HTTP ${response.status}.`);
            }
            return { path, text: await response.text() };
        }));
        return results.filter((level) => level !== null);
    }

    async function loadLevelByIndex(index) {
        const levels = await loadLevelList();
        if (levels.length === 0) {
            throw new Error('No preloaded levels found in the levels folder.');
        }
        const clamped = Math.min(index, levels.length - 1);
        const selected = levels[clamped];
        return {
            path: selected.path,
            levelCount: levels.length,
            ...parseLevel(selected.text, selected.path),
        };
    }

    function parseLevel(text, path) {
        const rows = text.trim().split(/\r?\n/).map((line) =>
            line.split(',').map((token) => token.trim().replace(/^\[|\]$/g, '')));
        const columns = rows[0]?.length ?? 0;
        if (columns === 0 || rows.some((row) => row.length !== columns)) {
            throw new Error(`${path} must contain a non-empty rectangular CSV grid.`);
        }

        const walls = [];
        const concreteTiles = new Set();
        const voidTiles = new Set();
        const waterTiles = new Set();
        const waterRotations = new Map();
        const portals = [];
        let player = null;
        const bosses = [];
        const portalDirections = {
            'w>': ['r'],
            '<w': ['l'],
            '<w>': ['l', 'r'],
            '/w\\': ['u'],
            '\\w/': ['d'],
            '/w/': ['u', 'd'],
            '/w>': ['u', 'r'],
            '<w\\': ['u', 'l'],
            '<w/': ['l', 'd'],
            '\\w>': ['d', 'r'],
            'o>': ['r'],
            '<o': ['l'],
            '<o>': ['l', 'r'],
            '/o\\': ['u'],
            '\\o/': ['d'],
            '/o/': ['u', 'd'],
            '/o>': ['u', 'r'],
            '<o\\': ['u', 'l'],
            '<o/': ['l', 'd'],
            '\\o>': ['d', 'r'],
        };

        for (let y = 0; y < rows.length; y++) {
            const wallRow = [];
            for (let x = 0; x < columns; x++) {
                const token = rows[y][x];
                const directionList = portalDirections[token];
                if (!['_', 'p', 'b', 'c', 'm', 'i', 'w', 'o', 't', 's'].includes(token) && !directionList) {
                    throw new Error(`${path} has unknown tile "${token}" at row ${y + 1}, column ${x + 1}.`);
                }

                const isWall = token === 'w' || token === 'o' || Boolean(directionList);
                const isConcrete = token === 'o' || (Boolean(directionList) && token.includes('o'));
                wallRow.push(isWall);
                if (isConcrete) concreteTiles.add(tileKey(x, y));
                if (token === '_') {
                    voidTiles.add(tileKey(x, y));
                } else if (token === 'p') {
                    if (player) throw new Error(`${path} must contain exactly one [p] tile.`);
                    player = { x, y, direction: 'r' };
                } else if (token === 'b' || token === 'c' || token === 'm' || token === 'i') {
                    bosses.push({ x, y, direction: 'd', type: token });
                } else if (token === 's') {
                    const key = tileKey(x, y);
                    waterTiles.add(key);
                    waterRotations.set(key, randomItem(WATER_ROTATIONS));
                }

                if (directionList) {
                    for (const direction of directionList) {
                        const offset = DIRECTIONS[direction];
                        portals.push({
                            kind: 'wall',
                            wall: { x, y },
                            trigger: { x: x + offset.x, y: y + offset.y },
                            direction,
                            surface: portalSurface(direction),
                        });
                    }
                }
            }
            walls.push(wallRow);
        }

        if (!player || bosses.length === 0) {
            throw new Error(`${path} must contain exactly one [p] tile and at least one boss tile ([b], [c], or [m]).`);
        }
        for (const portal of portals) {
            const { x, y } = portal.trigger;
            if (x < 0 || y < 0 || x >= columns || y >= rows.length
                || walls[y][x] || voidTiles.has(tileKey(x, y))
                || waterTiles.has(tileKey(x, y))) {
                throw new Error(`${path} has a teleport facing a non-walkable tile at row ${portal.wall.y + 1}, column ${portal.wall.x + 1}.`);
            }
        }
        if (portals.length % 2 !== 0) {
            throw new Error(`${path} must contain an even number of teleport sides so each can be paired.`);
        }
        portals.forEach((portal, index) => {
            portal.pairId = Math.floor(index / 2);
        });

        return {
            columns,
            rows: rows.length,
            walls,
            concreteTiles,
            voidTiles,
            waterTiles,
            waterRotations,
            portals,
            player,
            bosses,
        };
    }

    function wallPortalAt(x, y, movement) {
        return game.portals.find((portal) =>
            portal.kind === 'wall'
            && portal.trigger.x === x
            && portal.trigger.y === y
            && portal.wall.x === x + movement.x
            && portal.wall.y === y + movement.y);
    }

    function pairedPortal(portal) {
        return game.portals.find((item) =>
            item !== portal && item.pairId === portal.pairId);
    }

    function isInsideField(x, y) {
        return x >= 0 && y >= 0 && x < game.columns && y < game.rows;
    }

    function isWalkable(x, y) {
        return isInsideField(x, y)
            && !game.walls[y][x]
            && !game.voidTiles.has(tileKey(x, y));
    }

    function buildWallDepthLayers() {
        game.wallDepthLayers = [];
        for (let y = 0; y < game.rows; y++) {
            for (let x = 0; x < game.columns; x++) {
                if (game.walls[y][x]) {
                    game.wallDepthLayers.push({ depth: y * 4 + 3, draw: () => drawWall(x, y) });
                }
            }
        }
    }

    // Canvas rendering.
    function renderLevel() {
        clearShots();
        game.characterAnimations = { player: null };
        for (let i = 0; i < game.bosses.length; i++) {
            game.characterAnimations[`boss_${i}`] = null;
        }
        game.playerHitTime = null;
        game.playerHitDir = null;
        game.playerDefeatAnim = null;
        for (const boss of game.bosses) {
            boss.hitTime = null;
            boss.hitDir = null;
        }
        buildWallDepthLayers();
        updateEntities();
    }

    function resizeCanvas() {
        const { nativeW, nativeH } = pitLayout(game.columns, game.rows);
        const pixelRatio = pitPixelRatio();
        const pixelWidth = Math.round(nativeW * pixelRatio);
        const pixelHeight = Math.round(nativeH * pixelRatio);
        if (elements.field.width !== pixelWidth || elements.field.height !== pixelHeight) {
            elements.field.width = pixelWidth;
            elements.field.height = pixelHeight;
        }
        elements.fieldContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
        game.terrainCanvas = null;
        game.cellWidth = TILE_SIZE;
        game.cellHeight = TILE_SIZE;
    }

    function updateEntities() {
        for (const button of elements.aimButtons) {
            const isSelected = button.dataset.direction === game.lockedDirection;
            button.classList.toggle('selected', isSelected);
            button.setAttribute('aria-pressed', String(isSelected));
        }
        drawField();
    }

    function advancePlayerDefeatAnim(now) {
        const anim = game.playerDefeatAnim;
        if (!anim) return;
        const elapsed = now - anim.startMs;
        if (anim.phase === 'hit') {
            return;
        } else if (anim.phase === 'spin') {
            const step = Math.floor(elapsed / BOSS_DEFEAT_SPIN_STEP_MS);
            if (step < BOSS_DEFEAT_SPIN_STEPS) {
                game.player.direction = BOSS_DEFEAT_SPIN_DIRS[step % BOSS_DEFEAT_SPIN_DIRS.length];
            } else {
                anim.phase = 'shake';
                anim.startMs = now;
            }
        } else if (anim.phase === 'shake') {
            if (elapsed >= BOSS_DEFEAT_SHAKE_MS) {
                anim.phase = 'circle1';
                anim.startMs = now;
            }
        } else if (anim.phase === 'circle1') {
            if (elapsed >= BOSS_DEFEAT_CIRCLE1_MS) {
                anim.phase = 'circle2';
                anim.startMs = now;
            }
        } else if (anim.phase === 'circle2') {
            if (elapsed >= BOSS_DEFEAT_CIRCLE2_MS) {
                anim.phase = 'circle3';
                anim.startMs = now;
            }
        } else if (anim.phase === 'circle3') {
            if (elapsed >= BOSS_DEFEAT_CIRCLE3_MS) {
                anim.phase = 'pause';
                anim.startMs = now;
            }
        } else if (anim.phase === 'pause') {
            if (elapsed >= BOSS_DEFEAT_PAUSE_MS) {
                game.playerDefeatAnim = null;
                showGameOver();
            }
        }
    }

    function advanceBossDefeatAnim(boss, now) {
        const anim = boss.defeatAnim;
        if (!anim) return;
        const elapsed = now - anim.startMs;
        if (anim.phase === 'hit') {
            return;
        } else if (anim.phase === 'spin') {
            const step = Math.floor(elapsed / BOSS_DEFEAT_SPIN_STEP_MS);
            if (step < BOSS_DEFEAT_SPIN_STEPS) {
                boss.direction = BOSS_DEFEAT_SPIN_DIRS[step % BOSS_DEFEAT_SPIN_DIRS.length];
            } else {
                anim.phase = 'shake';
                anim.startMs = now;
            }
        } else if (anim.phase === 'shake') {
            if (elapsed >= BOSS_DEFEAT_SHAKE_MS) {
                anim.phase = 'circle1';
                anim.startMs = now;
            }
        } else if (anim.phase === 'circle1') {
            if (elapsed >= BOSS_DEFEAT_CIRCLE1_MS) {
                anim.phase = 'circle2';
                anim.startMs = now;
            }
        } else if (anim.phase === 'circle2') {
            if (elapsed >= BOSS_DEFEAT_CIRCLE2_MS) {
                anim.phase = 'circle3';
                anim.startMs = now;
            }
        } else if (anim.phase === 'circle3') {
            if (elapsed >= BOSS_DEFEAT_CIRCLE3_MS) {
                anim.phase = 'pause';
                anim.startMs = now;
            }
        } else if (anim.phase === 'pause') {
            if (elapsed >= BOSS_DEFEAT_PAUSE_MS) {
                boss.defeatAnim = null;
                const anyAlive = game.bosses.some((b) => b.hp > 0);
                const anyAnimating = game.bosses.some((b) => b.defeatAnim !== null);
                if (!anyAlive && !anyAnimating) {
                    if (anim.isLastLevel) {
                        showVictory();
                    } else {
                        showLevelComplete();
                    }
                }
            }
        }
    }

    function drawSprite(sprite, x, y, width, height) {
        elements.fieldContext.drawImage(
            game.spriteSheet,
            sprite.x,
            sprite.y,
            sprite.width,
            sprite.height,
            x,
            y,
            width,
            height,
        );
    }

    function drawField(now = performance.now()) {
        if (!game.spriteSheet || game.walls.length === 0) return;
        if (game.animationFrame !== null) {
            cancelAnimationFrame(game.animationFrame);
            game.animationFrame = null;
        }
        advanceCharacterAnimations(now);
        const context = elements.fieldContext;
        const { nativeW, nativeH, gridOriginX, gridOriginY } = pitLayout(game.columns, game.rows);
        context.clearRect(0, 0, nativeW, nativeH);
        const terrainCanvas = getTerrainCanvas();
        context.drawImage(terrainCanvas, 0, 0, nativeW, nativeH);
        context.save();
        context.translate(gridOriginX, gridOriginY);

        drawTopBoundary();
        const depthLayers = [...(game.wallDepthLayers ?? [])];
        for (const shot of game.shots) {
            if (!shot?.path.length) continue;
            const pos = shot.path[shot.path.length - 1];
            if (!pos) continue;
            depthLayers.push({ depth: pos.y * 4 + 1, draw: () => drawShotItem(shot) });
        }
        for (let i = 0; i < game.bosses.length; i++) {
            if (game.bosses[i].hp <= 0 && !game.bosses[i].defeatAnim) continue;
            const bossIndex = i;
            const bLegAnimSnapshot = game.characterAnimations[`boss_${bossIndex}`];
            const visual = getBossVisual(bossIndex, now);
            depthLayers.push({
                depth: visual.y * 4 + 2,
                draw: () => drawBoss(bossIndex, now, visual, bLegAnimSnapshot),
            });
        }
        const playerVisual = getCharacterVisual('player', now);
        depthLayers.push({
            depth: playerVisual.y * 4 + 2,
            draw: () => drawCharacter('player', now, playerVisual),
        });
        depthLayers.sort((first, second) => first.depth - second.depth);
        for (const layer of depthLayers) layer.draw();
        drawBottomBoundary();
        context.restore();

        const hasHitAnimation = (game.playerHitTime && now - game.playerHitTime < HIT_FLASH_MS)
            || game.bosses.some((b) => b.hitTime && now - b.hitTime < HIT_FLASH_MS);
        const hasDefeatAnim = game.bosses.some((b) => b.defeatAnim) || !!game.playerDefeatAnim;
        if (Object.values(game.characterAnimations).some(Boolean) || hasHitAnimation || hasDefeatAnim) {
            game.animationFrame = requestAnimationFrame(drawField);
        }
        for (const boss of game.bosses) advanceBossDefeatAnim(boss, now);
        advancePlayerDefeatAnim(now);
    }

    function getTerrainCanvas() {
        if (game.terrainCanvas) return game.terrainCanvas;

        const { nativeW, nativeH, gridOriginX, gridOriginY, gridW, gridH } = pitLayout(game.columns, game.rows);

        const canvas = document.createElement('canvas');
        canvas.width = elements.field.width;
        canvas.height = elements.field.height;
        const context = canvas.getContext('2d');
        if (!context) throw new Error('Unable to prepare the terrain canvas.');

        const pixelRatio = pitPixelRatio();
        context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

        context.fillStyle = '#000';
        context.fillRect(0, 0, nativeW, nativeH);

        context.fillStyle = '#27d532';
        context.fillRect(gridOriginX, gridOriginY, gridW, gridH);

        context.save();
        context.translate(gridOriginX, gridOriginY);

        for (let y = 0; y < game.rows; y++) {
            for (let x = 0; x < game.columns; x++) {
                const left = x * game.cellWidth;
                const top = y * game.cellHeight;
                const key = tileKey(x, y);
                if (game.voidTiles.has(key)) {
                    context.fillStyle = '#000';
                    context.fillRect(left, top, game.cellWidth, game.cellHeight);
                    continue;
                }

                context.drawImage(
                    game.spriteSheet,
                    SPRITES.floor.x,
                    SPRITES.floor.y,
                    SPRITES.floor.width,
                    SPRITES.floor.height,
                    left,
                    top,
                    game.cellWidth,
                    game.cellHeight,
                );
                if (!game.waterTiles.has(key)) continue;

                context.save();
                context.beginPath();
                context.rect(left, top, game.cellWidth, game.cellHeight);
                context.clip();
                context.translate(left + game.cellWidth / 2, top + game.cellHeight / 2);
                context.rotate(game.waterRotations.get(key) * Math.PI / 180);
                context.drawImage(
                    game.spriteSheet,
                    SPRITES.water.x,
                    SPRITES.water.y,
                    SPRITES.water.width,
                    SPRITES.water.height,
                    -game.cellWidth / 2,
                    -game.cellHeight / 2,
                    game.cellWidth,
                    game.cellHeight,
                );
                context.restore();
            }
        }

        context.fillStyle = 'rgba(0, 0, 0, 0.25)';
        for (let x = 0; x < game.columns; x++) {
            if (game.walls[0][x]) continue;
            if (game.voidTiles.has(tileKey(x, 0))) continue;
            context.fillRect(x * game.cellWidth, 0, game.cellWidth, 15);
        }
        for (let y = 0; y < game.rows - 1; y++) {
            for (let x = 0; x < game.columns; x++) {
                if (!game.walls[y][x]) continue;
                if (game.walls[y + 1][x]) continue;
                if (game.voidTiles.has(tileKey(x, y + 1))) continue;
                context.fillRect(x * game.cellWidth, (y + 1) * game.cellHeight, game.cellWidth, 15);
            }
        }

        context.restore();

        const pitX = BORDER_BLACK_W;
        const pitY = BORDER_BLACK_W;
        const pitW = 2 * BORDER_GREY_W + gridW;
        const sideStripH = gridOriginY + gridH - pitY;
        const cw = BORDER_GREY_W;
        const botY = pitY + sideStripH - cw;
        const innerW = pitW - 2 * cw;
        function blit(sprite, dx, dy, dw, dh) {
            context.drawImage(game.spriteSheet, sprite.x, sprite.y, sprite.width, sprite.height, dx, dy, dw, dh);
        }
        function drawBorderH(sprite, x, y, totalW) {
            for (let drawn = 0; drawn < totalW; drawn += sprite.width) {
                const w = Math.min(sprite.width, totalW - drawn);
                context.drawImage(game.spriteSheet, sprite.x, sprite.y, w, sprite.height, x + drawn, y, w, sprite.height);
            }
        }
        function drawBorderV(sprite, x, y, totalH) {
            for (let drawn = 0; drawn < totalH; drawn += sprite.height) {
                const h = Math.min(sprite.height, totalH - drawn);
                context.drawImage(game.spriteSheet, sprite.x, sprite.y, sprite.width, h, x, y + drawn, cw, h);
            }
        }
        drawBorderH(SPRITES.borderSideTop, pitX + cw, pitY, innerW);
        drawBorderH(SPRITES.borderSideBot, pitX + cw, botY, innerW);
        drawBorderV(SPRITES.borderSideL, pitX, pitY + cw, sideStripH - 2 * cw);
        drawBorderV(SPRITES.borderSideR, pitX + pitW - cw, pitY + cw, sideStripH - 2 * cw);
        blit(SPRITES.borderCornerTL, pitX, pitY, cw, cw);
        blit(SPRITES.borderCornerTR, pitX + pitW - cw, pitY, cw, cw);
        blit(SPRITES.borderCornerBL, pitX, botY, cw, cw);
        blit(SPRITES.borderCornerBR, pitX + pitW - cw, botY, cw, cw);

        game.terrainCanvas = canvas;
        return canvas;
    }

    function drawBottomBoundary() {
        const gridH = game.rows * game.cellHeight;
        for (let x = 0; x < game.columns; x++) {
            drawSprite(SPRITES.borderSideBot, x * game.cellWidth, gridH - WALL_FACE_H, game.cellWidth, WALL_FACE_H);
        }
    }

    function drawTopBoundary() {
        for (let x = 0; x < game.columns; x++) {
            drawSprite(
                SPRITES.wallFrontGrey,
                x * game.cellWidth,
                -WALL_FACE_H,
                game.cellWidth,
                WALL_FACE_H,
            );
        }
    }

    function drawWall(x, y) {
        const context = elements.fieldContext;
        const isConcrete = game.concreteTiles.has(tileKey(x, y));
        const left = x * game.cellWidth;
        const top = (y - CELL_TOP_OFFSET) * game.cellHeight - WALL_TOP_NUDGE;
        const isBottomRow = y === game.rows - 1;
        const { gridH } = pitLayout(game.columns, game.rows);
        const greyStripTop = gridH - WALL_FACE_H;
        const wallHeight = isBottomRow ? Math.min(game.cellHeight, greyStripTop - top) : game.cellHeight;
        context.fillStyle = '#a5aaa5';
        context.fillRect(left, top, game.cellWidth, wallHeight);
        drawSprite(isConcrete ? SPRITES.concWallTop : SPRITES.wallTop, left, top, game.cellWidth, wallHeight);
        if (!isBottomRow) {
            context.fillStyle = '#555b55';
            context.fillRect(left, top + wallHeight, game.cellWidth, WALL_FACE_H);
            drawSprite(
                isConcrete ? SPRITES.concWallFront : SPRITES.wallFront,
                left,
                top + wallHeight,
                game.cellWidth,
                WALL_FACE_H,
            );
        }

        const extendedWallH = wallHeight + (isBottomRow ? 0 : WALL_FACE_H);
        for (const portal of game.portals) {
            if (portal.kind !== 'wall' || portal.wall.x !== x || portal.wall.y !== y) continue;
            if (portal.direction === 'l' || portal.direction === 'r') {
                const isLeft = portal.direction === 'l';
                drawSprite(
                    SPRITES.portal[isLeft ? 'left' : 'right'],
                    left + (isLeft ? -game.cellWidth / 3 : game.cellWidth),
                    top,
                    game.cellWidth / 3,
                    extendedWallH,
                );
            } else {
                const isUp = portal.direction === 'u';
                drawSprite(
                    SPRITES.portal[isUp ? 'up' : 'down'],
                    left,
                    top + (isUp ? -WALL_FACE_H * 2 : wallHeight),
                    game.cellWidth,
                    wallHeight,
                );
            }
        }

        const hasOpenLeft = x === 0 || !game.walls[y][x - 1];
        const hasOpenRight = x === game.columns - 1 || !game.walls[y][x + 1];
        if (game.tiltEdgeWidth <= 0) return;
        const wallEdgeHeight = extendedWallH;
        const portalSide = game.portals.some((portal) =>
            portal.kind === 'wall'
            && portal.wall.x === x
            && portal.wall.y === y
            && portal.direction === (game.tiltSide === 'left' ? 'r' : 'l'));
        context.fillStyle = portalSide ? '#fff' : isConcrete ? '#8a8a8a' : '#198916';
        if (game.tiltSide === 'left' && hasOpenRight) {
            context.fillRect(
                left + game.cellWidth - game.tiltEdgeWidth,
                top,
                game.tiltEdgeWidth,
                wallEdgeHeight,
            );
        } else if (game.tiltSide === 'right' && hasOpenLeft) {
            context.fillRect(left, top, game.tiltEdgeWidth, wallEdgeHeight);
        }
    }

    function getBossVisual(bossIndex, now) {
        const key = `boss_${bossIndex}`;
        const animation = game.characterAnimations[key];
        const boss = game.bosses[bossIndex];
        if (!animation) return { x: boss.x, y: boss.y, opacity: 1, offsetX: 0, offsetY: 0 };
        if (animation.kind === 'move') {
            const progress = Math.min(1, (now - animation.start) / animation.duration);
            if (progress >= 1) {
                game.characterAnimations[key] = null;
                return { x: boss.x, y: boss.y, opacity: 1, offsetX: 0, offsetY: 0 };
            }
            return {
                x: animation.from.x + (animation.to.x - animation.from.x) * progress,
                y: animation.from.y + (animation.to.y - animation.from.y) * progress,
                opacity: 1,
                offsetX: 0,
                offsetY: 0,
            };
        }
        const progress = Math.min(1, (now - animation.start) / PORTAL_ANIM_MS);
        if (animation.phase === 'enter') {
            const easedProgress = cubicBezierProgress(progress, 0.42, 0, 1, 1);
            return {
                x: boss.x,
                y: boss.y,
                opacity: 1 - 0.3 * easedProgress,
                offsetX: animation.enterX * easedProgress,
                offsetY: animation.enterY * easedProgress,
            };
        }
        const easedProgress = cubicBezierProgress(progress, 0, 0, 0.58, 1);
        return {
            x: boss.x,
            y: boss.y,
            opacity: 0.7 + 0.3 * easedProgress,
            offsetX: animation.exitX * (1 - easedProgress),
            offsetY: animation.exitY * (1 - easedProgress),
        };
    }

    function getCharacterVisual(type, now) {
        const animation = game.characterAnimations[type];
        const character = game[type];
        if (!animation) return { x: character.x, y: character.y, opacity: 1, offsetX: 0, offsetY: 0 };
        if (animation.kind === 'move') {
            const progress = Math.min(1, (now - animation.start) / animation.duration);
            if (progress >= 1) {
                game.characterAnimations[type] = null;
                return { x: character.x, y: character.y, opacity: 1, offsetX: 0, offsetY: 0 };
            }
            return {
                x: animation.from.x + (animation.to.x - animation.from.x) * progress,
                y: animation.from.y + (animation.to.y - animation.from.y) * progress,
                opacity: 1,
                offsetX: 0,
                offsetY: 0,
            };
        }

        const progress = Math.min(1, (now - animation.start) / PORTAL_ANIM_MS);
        if (animation.phase === 'enter') {
            const easedProgress = cubicBezierProgress(progress, 0.42, 0, 1, 1);
            return {
                x: character.x,
                y: character.y,
                opacity: 1 - 0.3 * easedProgress,
                offsetX: animation.enterX * easedProgress,
                offsetY: animation.enterY * easedProgress,
            };
        }
        const easedProgress = cubicBezierProgress(progress, 0, 0, 0.58, 1);
        return {
            x: character.x,
            y: character.y,
            opacity: 0.7 + 0.3 * easedProgress,
            offsetX: animation.exitX * (1 - easedProgress),
            offsetY: animation.exitY * (1 - easedProgress),
        };
    }

    function advanceCharacterAnimations(now) {
        const keys = ['player', ...game.bosses.map((_, i) => `boss_${i}`)];
        for (const type of keys) {
            const animation = game.characterAnimations[type];
            if (!animation || animation.kind !== 'portal') continue;
            if (animation.phase === 'enter' && now >= animation.start + PORTAL_ANIM_MS) {
                animation.onTeleport();
                animation.phase = 'exit';
                animation.start += PORTAL_ANIM_MS;
            }
            if (animation.phase === 'exit' && now >= animation.start + PORTAL_ANIM_MS) {
                animation.onComplete();
                game.characterAnimations[type] = null;
            }
        }
    }

    function computeSpriteTightBounds(sheetContext, sprites) {
        const bounds = {};
        for (const [dir, sprite] of Object.entries(sprites)) {
            const { data } = sheetContext.getImageData(sprite.x, sprite.y, sprite.width, sprite.height);
            let minX = sprite.width, maxX = -1, minY = sprite.height, maxY = -1;
            const rowRight = new Array(sprite.height).fill(-1);
            const rowLeft = new Array(sprite.height).fill(-1);
            for (let y = 0; y < sprite.height; y++) {
                for (let x = 0; x < sprite.width; x++) {
                    if (data[(y * sprite.width + x) * 4 + 3] > 10) {
                        if (x < minX) minX = x;
                        if (x > maxX) maxX = x;
                        if (y < minY) minY = y;
                        if (y > maxY) maxY = y;
                        if (rowLeft[y] < 0) rowLeft[y] = x;
                        rowRight[y] = x;
                    }
                }
            }
            const colTop = new Array(sprite.width).fill(-1);
            const colBot = new Array(sprite.width).fill(-1);
            for (let x = 0; x < sprite.width; x++) {
                for (let y = 0; y < sprite.height; y++) {
                    if (data[(y * sprite.width + x) * 4 + 3] > 10) {
                        if (colTop[x] < 0) colTop[x] = y;
                        colBot[x] = y;
                    }
                }
            }
            const slicedRowRight = rowRight.slice(minY < sprite.height ? minY : 0, maxY >= 0 ? maxY + 1 : 0);
            const slicedRowLeft = rowLeft.slice(minY < sprite.height ? minY : 0, maxY >= 0 ? maxY + 1 : 0);
            const slicedColTop = colTop.slice(minX < sprite.width ? minX : 0, maxX >= 0 ? maxX + 1 : 0);
            const slicedColBot = colBot.slice(minX < sprite.width ? minX : 0, maxX >= 0 ? maxX + 1 : 0);
            bounds[dir] = {
                x: minX, y: minY,
                w: maxX >= 0 ? maxX - minX + 1 : 0,
                h: maxY >= 0 ? maxY - minY + 1 : 0,
                rowRight: slicedRowRight.map(v => v >= 0 ? v - minX : -1),
                rowLeft: slicedRowLeft.map(v => v >= 0 ? v - minX : -1),
                colTop: slicedColTop.map(v => v >= 0 ? v - minY : -1),
                colBot: slicedColBot.map(v => v >= 0 ? v - minY : -1),
            };
        }
        return bounds;
    }

    function drawFlashOverlay(context, sprite, tight, drawLeft, drawTop, xScale, yScale, direction, smooth) {
        if (!tight || tight.w <= 0 || tight.h <= 0) return;

        if (direction === 'l' || direction === 'r') {
            const rowData = direction === 'r' ? tight.rowRight : tight.rowLeft;
            context.fillStyle = 'rgba(255, 255, 255, 0.5)';
            const lrEdgeWidth = FLASH_EDGE_WIDTH - 2;
            for (let i = 0; i < rowData.length; i++) {
                const col = rowData[i];
                if (col < 0) continue;
                const rowY = drawTop + (tight.y + i) * yScale;
                if (direction === 'r') {
                    context.fillRect(drawLeft + (tight.x + col + 1) * xScale - lrEdgeWidth, rowY, lrEdgeWidth, yScale);
                } else {
                    context.fillRect(drawLeft + (tight.x + col) * xScale, rowY, lrEdgeWidth, yScale);
                }
            }
            return;
        }

        // Offscreen masking keeps the highlight strictly within sprite pixels.
        const offW = Math.ceil(tight.w * xScale);
        const offH = Math.ceil(tight.h * yScale);
        if (!game.flashCanvas) game.flashCanvas = document.createElement('canvas');
        game.flashCanvas.width = offW;
        game.flashCanvas.height = offH;
        const offCtx = game.flashCanvas.getContext('2d');
        offCtx.fillStyle = 'rgba(255, 255, 255, 0.5)';
        if (direction === 'u') {
            offCtx.fillRect(0, 0, offW, FLASH_STRIPE_HEIGHT);
        } else {
            offCtx.fillRect(0, 0, offW, offH);
        }
        offCtx.globalCompositeOperation = 'destination-in';
        offCtx.imageSmoothingEnabled = smooth;
        offCtx.drawImage(
            game.spriteSheet,
            sprite.x + tight.x, sprite.y + tight.y, tight.w, tight.h,
            0, 0, offW, offH,
        );
        context.drawImage(
            game.flashCanvas,
            drawLeft + tight.x * xScale, drawTop + tight.y * yScale,
            tight.w * xScale, tight.h * yScale,
        );
    }

    function makeLegTight(frame) {
        const w = frame.w, h = frame.h;
        return {
            x: 0, y: 0, w, h,
            rowLeft:  new Array(h).fill(0),
            rowRight: new Array(h).fill(w - 1),
            colTop:   new Array(w).fill(0),
            colBot:   new Array(w).fill(h - 1),
        };
    }

    function drawRimHighlight(context, tight, drawLeft, drawTop, xScale, yScale, direction) {
        if (!tight || tight.w <= 0 || tight.h <= 0) return;
        const prevAlpha = context.globalAlpha;
        const prevFill = context.fillStyle;
        context.globalAlpha = 1;
        context.fillStyle = '#ffffff';
        if (direction === 'l' || direction === 'r') {
            const rowData = direction === 'l' ? tight.rowLeft : tight.rowRight;
            for (let i = 0; i < rowData.length; i++) {
                const col = rowData[i];
                if (col < 0) continue;
                const py = Math.round(drawTop + (tight.y + i) * yScale);
                const ph = Math.max(1, Math.round(yScale));
                if (direction === 'l') {
                    context.fillRect(Math.round(drawLeft + (tight.x + col) * xScale), py, 2, ph);
                } else {
                    context.fillRect(Math.round(drawLeft + (tight.x + col - 1) * xScale), py, 2, ph);
                }
            }
        } else {
            const colData = direction === 'u' ? tight.colTop : tight.colBot;
            for (let j = 0; j < colData.length; j++) {
                const row = colData[j];
                if (row < 0) continue;
                const px = Math.round(drawLeft + (tight.x + j) * xScale);
                const pw = Math.max(1, Math.round(xScale));
                if (direction === 'u') {
                    context.fillRect(px, Math.round(drawTop + (tight.y + row) * yScale) - 2, pw, 2);
                } else {
                    context.fillRect(px, Math.round(drawTop + (tight.y + row + 1) * yScale) - 3, pw, 2);
                }
            }
        }
        context.globalAlpha = prevAlpha;
        context.fillStyle = prevFill;
    }

    function drawMuzzleFlash(context, charLeft, charTop, direction, shooterType, flashStart, scale) {
        const elapsed = performance.now() - flashStart;
        const sprite = elapsed < MUZZLE_FLASH_FRAME_MS
            ? SPRITES.muzzleFlash.frame1
            : SPRITES.muzzleFlash.frame2;
        const sw = sprite.width * scale;
        const sh = sprite.height * scale;
        const cellW = TILE_SIZE * scale;
        const cellH = TILE_SIZE * scale;
        const isMinigun = shooterType === 'b';
        const isMini = shooterType === 'm' || shooterType === 'i';
        let cx, cy, rotation, flipX = false;
        if (direction === 'r') {
            rotation = 0;
            if (isMinigun) {
                const layout = BOSS_SPRITE_LAYOUT.r;
                const bossLeft = charLeft + (TILE_SIZE / 2 - layout.bodyCenterX) * scale;
                const bossTop = charTop + (11 - layout.bodyTop) * scale;
                cx = bossLeft + layout.width * scale + sw / 2;
                cy = bossTop + 42 * scale;
            } else {
                const baseY = charTop + cellH * 0.35 + sh / 2;
                const yOffset = isMini ? 5 * scale : 0;
                cx = charLeft + cellW - 4 * scale + sw / 2;
                cy = baseY + yOffset;
            }
        } else if (direction === 'l') {
            rotation = 0;
            flipX = true;
            if (isMinigun) {
                const layout = BOSS_SPRITE_LAYOUT.l;
                const bossLeft = charLeft + (TILE_SIZE / 2 - layout.bodyCenterX) * scale;
                const bossTop = charTop + (11 - layout.bodyTop) * scale;
                cx = bossLeft - sw / 2;
                cy = bossTop + 42 * scale;
            } else {
                const baseY = charTop + cellH * 0.35 + sh / 2;
                const yOffset = isMini ? 5 * scale : 0;
                cx = charLeft + 4 * scale - sw / 2;
                cy = baseY + yOffset;
            }
        } else if (direction === 'u') {
            rotation = -Math.PI / 2;
            if (isMinigun) {
                const layout = BOSS_SPRITE_LAYOUT.u;
                const bossLeft = charLeft + (TILE_SIZE / 2 - layout.bodyCenterX) * scale;
                const bossTop = charTop + (11 - layout.bodyTop) * scale;
                cx = bossLeft + 33 * scale;
                cy = bossTop;
            } else {
                cx = charLeft + cellW / 2;
                cy = charTop - sh + 4 * scale + sw / 2;
            }
        } else {
            rotation = Math.PI / 2;
            if (isMinigun) {
                const layout = BOSS_SPRITE_LAYOUT.d;
                const bossLeft = charLeft + (TILE_SIZE / 2 - layout.bodyCenterX) * scale;
                const bossTop = charTop + (11 - layout.bodyTop) * scale;
                cx = bossLeft + 24 * scale;
                cy = bossTop + SPRITES.boss.d.height * scale + sh / 2;
            } else {
                cx = charLeft + cellW / 2;
                cy = charTop + cellH - 8 * scale + sw / 2;
            }
        }
        context.save();
        context.translate(Math.round(cx), Math.round(cy));
        if (rotation !== 0) context.rotate(rotation);
        if (flipX) context.scale(-1, 1);
        context.drawImage(
            game.spriteSheet,
            sprite.x, sprite.y, sprite.width, sprite.height,
            -sw / 2, -sh / 2, sw, sh,
        );
        context.restore();
    }

    function getHitTrembleOffset(hitTime, hitDir, now) {
        if (!hitTime || !hitDir) return { dx: 0, dy: 0 };
        const elapsed = now - hitTime;
        if (elapsed >= HIT_FLASH_MS / 2) return { dx: 0, dy: 0 };
        const vec = DIRECTIONS[hitDir];
        const px = HIT_TREMBLE_PX / game.cellWidth;
        const py = HIT_TREMBLE_PX / game.cellHeight;
        return { dx: vec.x * px, dy: vec.y * py };
    }

    function drawBoss(bossIndex, now, visual = getBossVisual(bossIndex, now), bLegAnimSnapshot = game.characterAnimations[`boss_${bossIndex}`]) {
        const context = elements.fieldContext;
        const boss = game.bosses[bossIndex];
        const tremble = getHitTrembleOffset(boss.hitTime, boss.hitDir, now);
        const left = (visual.x + tremble.dx) * game.cellWidth + visual.offsetX * game.cellWidth;
        const top = (visual.y + tremble.dy - CELL_TOP_OFFSET) * game.cellHeight + visual.offsetY * game.cellHeight;
        context.save();
        context.globalAlpha = visual.opacity;
        context.imageSmoothingEnabled = false;
        const pNow = performance.now();
        const defeatAnim = boss.defeatAnim;
        if (defeatAnim?.phase === 'circle1' || defeatAnim?.phase === 'circle2' || defeatAnim?.phase === 'circle3' || defeatAnim?.phase === 'pause') {
            if (defeatAnim.phase === 'pause') { context.restore(); return; }
            const circleSprite = defeatAnim.phase === 'circle2' ? SPRITES.defeatCircle2 : SPRITES.defeatCircle1;
            const scale = game.cellWidth / TILE_SIZE;
            const circleLeft = Math.round(defeatAnim.bossX * game.cellWidth + (game.cellWidth - circleSprite.width * scale) / 2);
            const circleTop = Math.round((defeatAnim.bossY - CELL_TOP_OFFSET) * game.cellHeight + (game.cellHeight - circleSprite.height * scale) / 2);
            drawSprite(circleSprite, circleLeft, circleTop, circleSprite.width * scale, circleSprite.height * scale);
        } else {
            const bossType = boss.type ?? 'b';
            const spriteSet = bossType === 'c' ? SPRITES.chili : bossType === 'm' ? SPRITES.mini : bossType === 'i' ? SPRITES.miniChili : SPRITES.boss;
            const layoutSet = bossType === 'c' ? CHILI_SPRITE_LAYOUT : bossType === 'm' ? MINI_SPRITE_LAYOUT : bossType === 'i' ? MINI_CHILI_SPRITE_LAYOUT : BOSS_SPRITE_LAYOUT;
            const boundsKey = bossType === 'c' ? 'chiliSpriteBounds' : bossType === 'm' ? 'miniSpriteBounds' : bossType === 'i' ? 'miniChiliSpriteBounds' : 'bossSpriteBounds';
            const layout = layoutSet[boss.direction];
            const sprite = spriteSet[boss.direction];
            const scale = game.cellWidth / TILE_SIZE;
            let bossLeft = left + (TILE_SIZE / 2 - layout.bodyCenterX) * scale;
            let bossTop = top + (11 - layout.bodyTop) * scale;
            if (defeatAnim?.phase === 'shake') {
                bossLeft += Math.round((Math.random() * 2 - 1) * BOSS_DEFEAT_SHAKE_PX);
                bossTop += Math.round((Math.random() * 2 - 1) * BOSS_DEFEAT_SHAKE_PX);
            }
            const bossWidth = layout.width * scale;
            const bossHeight = sprite.height * scale;
            const fireFlashActive = !defeatAnim && boss.fireFlash && pNow < boss.fireFlash.until;
            if (fireFlashActive && boss.fireFlash.direction === 'u') {
                drawMuzzleFlash(context, left, top, 'u', bossType, boss.fireFlash.start, scale);
            }
            drawSprite(sprite, bossLeft, bossTop, bossWidth, bossHeight);
            const bLegOff = bossType === 'c' ? LEG_OFFSET.chili : bossType === 'm' ? LEG_OFFSET.mini : bossType === 'i' ? LEG_OFFSET.miniChili : LEG_OFFSET.boss[boss.direction];
            const bLegArr = boss.direction === 'l' || boss.direction === 'r' ? SPRITES.legs.lr : boss.direction === 'd' ? SPRITES.legs.d : SPRITES.legs.u;
            const bLegFrame = bLegArr[bLegAnimSnapshot?.kind === 'move' ? Math.max(0, Math.floor((now - bLegAnimSnapshot.start) / LEG_FRAME_MS)) % bLegArr.length : 0];
            const bLegLeft = Math.round(bossLeft + bLegOff.x * scale);
            const bLegTop = Math.round(bossTop + bLegOff.y * scale);
            drawSprite({ x: bLegFrame.x, y: bLegFrame.y, width: bLegFrame.w, height: bLegFrame.h }, bLegLeft, bLegTop, Math.round(bLegFrame.w * scale), Math.round(bLegFrame.h * scale));
            if (!defeatAnim) {
                const tight = game[boundsKey]?.[boss.direction];
                if (fireFlashActive) {
                    drawRimHighlight(context, tight, bossLeft, bossTop, scale, scale, boss.fireFlash.direction);
                    drawRimHighlight(context, makeLegTight(bLegFrame), bLegLeft, bLegTop, scale, scale, boss.fireFlash.direction);
                    drawFlashOverlay(context, sprite, tight, bossLeft, bossTop, scale, scale, boss.fireFlash.direction, false);
                    if (boss.fireFlash.direction !== 'u') {
                        drawMuzzleFlash(context, left, top, boss.fireFlash.direction, bossType, boss.fireFlash.start, scale);
                    }
                } else if (boss.fireFlash) {
                    boss.fireFlash = null;
                }
                if (boss.hitTime && pNow - boss.hitTime < HIT_FLASH_MS) {
                    drawFlashOverlay(context, sprite, tight, bossLeft, bossTop, scale, scale, boss.hitDir ?? 'd', false);
                }
            }
        }
        context.restore();
    }

    function drawCharacter(type, now, visual = getCharacterVisual(type, now)) {
        const context = elements.fieldContext;
        const character = game[type];
        const defeatAnim = game.playerDefeatAnim;
        const tremble = getHitTrembleOffset(game.playerHitTime, game.playerHitDir, now);
        const left = (visual.x + tremble.dx) * game.cellWidth + visual.offsetX * game.cellWidth;
        const top = (visual.y + tremble.dy - CELL_TOP_OFFSET) * game.cellHeight + visual.offsetY * game.cellHeight;
        context.save();
        context.globalAlpha = visual.opacity;
        context.imageSmoothingEnabled = true;
        const pNow = performance.now();
        if (defeatAnim?.phase === 'circle1' || defeatAnim?.phase === 'circle2' || defeatAnim?.phase === 'circle3' || defeatAnim?.phase === 'pause') {
            if (defeatAnim.phase === 'pause') { context.restore(); return; }
            const circleSprite = defeatAnim.phase === 'circle2' ? SPRITES.defeatCircle2 : SPRITES.defeatCircle1;
            const scale = game.cellWidth / TILE_SIZE;
            const circleLeft = Math.round(defeatAnim.playerX * game.cellWidth + (game.cellWidth - circleSprite.width * scale) / 2);
            const circleTop = Math.round((defeatAnim.playerY - CELL_TOP_OFFSET) * game.cellHeight + (game.cellHeight - circleSprite.height * scale) / 2);
            context.imageSmoothingEnabled = false;
            drawSprite(circleSprite, circleLeft, circleTop, circleSprite.width * scale, circleSprite.height * scale);
        } else {
            const sprite = SPRITES.player[character.direction];
            let playerLeft = left;
            let playerTop = top;
            if (defeatAnim?.phase === 'shake') {
                playerLeft += Math.round((Math.random() * 2 - 1) * BOSS_DEFEAT_SHAKE_PX);
                playerTop += Math.round((Math.random() * 2 - 1) * BOSS_DEFEAT_SHAKE_PX);
            }
            const xScale = game.cellWidth / TILE_SIZE;
            const yScale = game.cellHeight / TILE_SIZE;
            const fireFlashActive = !defeatAnim && game.playerFireFlash && pNow < game.playerFireFlash.until;
            if (fireFlashActive && game.playerFireFlash.direction === 'u') {
                drawMuzzleFlash(context, playerLeft, playerTop, 'u', 'player', game.playerFireFlash.start, xScale);
            }
            drawSprite(sprite, playerLeft, playerTop, game.cellWidth, game.cellHeight);
            const pLegArr = character.direction === 'l' || character.direction === 'r' ? SPRITES.legs.lr : character.direction === 'd' ? SPRITES.legs.d : SPRITES.legs.u;
            const pLegAnim = game.characterAnimations.player;
            const pLegFrame = pLegArr[pLegAnim?.kind === 'move' ? Math.max(0, Math.floor((now - pLegAnim.start) / LEG_FRAME_MS)) % pLegArr.length : 0];
            const pLegLeft = Math.round(playerLeft + LEG_OFFSET.player.x * xScale);
            const pLegTop = Math.round(playerTop + LEG_OFFSET.player.y * yScale);
            drawSprite({ x: pLegFrame.x, y: pLegFrame.y, width: pLegFrame.w, height: pLegFrame.h }, pLegLeft, pLegTop, Math.round(pLegFrame.w * xScale), Math.round(pLegFrame.h * yScale));
            if (!defeatAnim) {
                const tight = game.playerSpriteBounds[character.direction];
                if (fireFlashActive) {
                    drawRimHighlight(context, tight, playerLeft, playerTop, xScale, yScale, game.playerFireFlash.direction);
                    drawRimHighlight(context, makeLegTight(pLegFrame), pLegLeft, pLegTop, xScale, yScale, game.playerFireFlash.direction);
                    drawFlashOverlay(context, sprite, tight, playerLeft, playerTop, xScale, yScale, game.playerFireFlash.direction, true);
                    if (game.playerFireFlash.direction !== 'u') {
                        drawMuzzleFlash(context, playerLeft, playerTop, game.playerFireFlash.direction, 'player', game.playerFireFlash.start, xScale);
                    }
                } else if (game.playerFireFlash) {
                    game.playerFireFlash = null;
                }
                if (game.playerHitTime && pNow - game.playerHitTime < HIT_FLASH_MS) {
                    drawFlashOverlay(context, sprite, tight, playerLeft, playerTop, xScale, yScale, game.playerHitDir ?? 'd', true);
                }
            }
        }
        context.restore();
    }

    function drawShotItem(shot) {
        if (!shot || !shot.path.length) return;
        const isPlayer = shot.owner === 'player';
        const color = '#c6f36b';
        const context = elements.fieldContext;
        const position = shot.path[shot.path.length - 1];
        if (!position) return;
        const left = position.x * game.cellWidth;
        const top = position.y * game.cellHeight;
        const isHorizontal = position.direction === 'l' || position.direction === 'r';
        const bossIndex = !isPlayer ? parseInt(shot.owner.split('_')[1], 10) : -1;
        const bossType = bossIndex >= 0 ? game.bosses[bossIndex]?.type : null;
        const isMini = bossType === 'm' || bossType === 'i';
        const isMinigun = bossType === 'b';
        const yOffset = isHorizontal ? (isMini ? -10 : (isMinigun ? -5 : -15)) : -15;
        context.save();
        context.fillStyle = 'rgba(198, 243, 107, .8)';
        context.shadowColor = color;
        context.shadowBlur = 14;
        if (!isHorizontal) {
            context.fillRect(
                left + game.cellWidth * 0.46,
                top + yOffset,
                game.cellWidth * 0.08,
                game.cellHeight,
            );
        } else {
            context.fillRect(
                left,
                top + game.cellHeight * 0.42 + yOffset,
                game.cellWidth,
                game.cellHeight * 0.08,
            );
        }
        context.restore();
    }

    function setPlayerDirection(direction) {
        if (!DIRECTIONS[direction]) return;
        game.player.direction = direction;
        updateEntities();
    }

    function toggleAimDirection(direction) {
        if (!DIRECTIONS[direction]) return;
        game.lockedDirection = game.lockedDirection === direction ? null : direction;
        setPlayerDirection(direction);
    }

    // Character movement and portal travel.
    function movePlayer(direction) {
        const vector = DIRECTIONS[direction];
        if (!vector || game.isPlayerTeleporting) return null;
        if (!game.lockedDirection && game.player.direction !== direction) {
            setPlayerDirection(direction);
        }

        const activeAnimation = game.characterAnimations.player;
        if (activeAnimation?.kind === 'move') {
            const remaining = activeAnimation.duration
                - (performance.now() - activeAnimation.start);
            if (remaining > 0) return remaining;
        }

        const moveDuration = getPlayerMoveDelay();
        const nextX = game.player.x + vector.x;
        const nextY = game.player.y + vector.y;
        const move = resolvePortalMove(
            game.player,
            game.bosses.filter((b) => b.hp > 0),
            nextX,
            nextY,
            vector,
        );
        if (move.teleported) {
            game.isPlayerTeleporting = true;
            animatePortalTravel(
                'player',
                vector,
                move.exitDirection,
                () => {
                    game.player.x = move.x;
                    game.player.y = move.y;
                    game.player.direction = game.lockedDirection ?? move.exitDirection;
                    rotateWaterAt(move.x, move.y);
                    game.playerPortalLock = move.portalLock;
                },
                () => {
                    game.isPlayerTeleporting = false;
                    resumeHeldPlayerMovement();
                },
            );
            return 360;
        }

        if (move.x !== game.player.x || move.y !== game.player.y) {
            playSfx('move');
            const visual = getCharacterVisual('player', performance.now());
            const from = {
                x: visual.x + visual.offsetX,
                y: visual.y + visual.offsetY,
            };
            game.player.x = move.x;
            game.player.y = move.y;
            rotateWaterAt(move.x, move.y);
            game.playerPortalLock = null;
            game.characterAnimations.player = {
                kind: 'move',
                from,
                to: { x: move.x, y: move.y },
                start: performance.now(),
                duration: moveDuration,
            };
        } else if (game.playerPortalLock) {
            game.playerPortalLock = null;
        } else {
            return moveDuration;
        }
        updateEntities();
        return moveDuration;
    }

    function animatePortalTravel(type, enterVector, exitDirection, onTeleport, onComplete) {
        const exitVector = DIRECTIONS[exitDirection];
        game.characterAnimations[type] = {
            kind: 'portal',
            phase: 'enter',
            start: performance.now(),
            enterX: enterVector.x * 0.3,
            enterY: enterVector.y * 0.3,
            exitX: -exitVector.x * 0.3,
            exitY: -exitVector.y * 0.3,
            onTeleport,
            onComplete,
        };
        drawField();
    }

    function isBlockedBy(blockers, x, y) {
        return blockers.some((c) => isCharacterAt(c, x, y));
    }

    function findPortalExit(portal, blockers) {
        if (!portal) return null;
        const candidates = portal.kind === 'wall'
            ? [{ ...portal.trigger, exitDirection: portal.direction }]
            : [{ ...portal.trigger, exitDirection: null }];

        return candidates.find(({ x, y }) =>
            isWalkable(x, y)
            && !isBlockedBy(blockers, x, y));
    }

    function resolvePortalMove(
        movingCharacter,
        blockers,
        nextX,
        nextY,
        movement,
        portalLock = null,
    ) {
        const foundWallPortal = wallPortalAt(movingCharacter.x, movingCharacter.y, movement);
        const portal = portalLock ? null : foundWallPortal;
        if (!portal) {
            return isWalkable(nextX, nextY)
                && !isBlockedBy(blockers, nextX, nextY)
                ? { x: nextX, y: nextY, teleported: false }
                : { x: movingCharacter.x, y: movingCharacter.y, teleported: false };
        }

        const destination = pairedPortal(portal);
        const exit = findPortalExit(destination, blockers);
        return exit
            ? {
                ...exit,
                teleported: true,
                portalLock: destination,
                exitDirection: destination.direction ?? exit.exitDirection,
            }
            : { x: movingCharacter.x, y: movingCharacter.y, teleported: false };
    }

    // Boss decisions and combat.
    function moveBoss(bossIndex) {
        const boss = game.bosses[bossIndex];
        if (boss.hp <= 0 || boss.isTeleporting) return;
        const bossType = boss.type;
        if (bossType === 'b' && boss.burstActive) return;

        const dx = game.player.x - boss.x;
        const dy = game.player.y - boss.y;
        const hasLos = dx === 0 || dy === 0;
        const fireChance = hasLos ? BOSS_FIRE_CHANCE_LOS : BOSS_FIRE_CHANCE_RANDOM;
        if (Math.random() < fireChance) {
            fireBoss(bossIndex);
            return;
        }

        const otherBlockers = [game.player, ...game.bosses.filter((b, i) => i !== bossIndex && b.hp > 0)];
        const options = Object.entries(DIRECTIONS)
            .map(([direction, vector]) => ({
                direction,
                ...resolvePortalMove(
                    boss,
                    otherBlockers,
                    boss.x + vector.x,
                    boss.y + vector.y,
                    vector,
                    boss.portalLock,
                ),
            }))
            .filter(({ x, y, teleported }) =>
                teleported || x !== boss.x || y !== boss.y);
        if (options.length === 0) {
            boss.portalLock = null;
            return;
        }

        const next = randomItem(options);
        if (next.teleported) {
            boss.isTeleporting = true;
            boss.direction = next.direction;
            updateEntities();
            animatePortalTravel(
                `boss_${bossIndex}`,
                DIRECTIONS[next.direction],
                next.exitDirection,
                () => {
                    boss.x = next.x;
                    boss.y = next.y;
                    boss.direction = next.exitDirection;
                    boss.portalLock = next.portalLock;
                    rotateWaterAt(next.x, next.y);
                },
                () => {
                    boss.isTeleporting = false;
                },
            );
            return;
        }

        const startsOnWater = game.waterTiles.has(tileKey(boss.x, boss.y));
        const from = { x: boss.x, y: boss.y };
        boss.x = next.x;
        boss.y = next.y;
        boss.portalLock = null;
        boss.direction = next.direction;
        game.characterAnimations[`boss_${bossIndex}`] = {
            kind: 'move',
            from,
            to: { x: next.x, y: next.y },
            start: performance.now(),
            duration: movementDuration(BOSS_MOVE_ANIM_MS, startsOnWater),
        };
        rotateWaterAt(next.x, next.y);
        updateEntities();
    }

    function fireBossDirection(bossIndex, direction) {
        const boss = game.bosses[bossIndex];
        if (boss.type !== 'b') playSfx('shoot');
        const now = performance.now();
        const until = now + FIRE_FLASH_MS;
        boss.direction = direction;
        boss.fireFlash = { direction, until, start: now };
        updateEntities();
        const range = boss.type === 'b' ? Infinity : PLAYER_SHOT_RANGE;
        spawnShot(`boss_${bossIndex}`, boss, direction, range);
    }

    function fireBoss(bossIndex) {
        const boss = game.bosses[bossIndex];
        const dx = game.player.x - boss.x;
        const dy = game.player.y - boss.y;
        const direction = Math.abs(dx) >= Math.abs(dy)
            ? (dx >= 0 ? 'r' : 'l')
            : (dy > 0 ? 'd' : 'u');

        if (boss.type === 'b') {
            if (boss.burstActive) return;
            boss.burstActive = true;
            boss.burstCount = 0;
            playSfx('minigun');
            fireBurstShot(bossIndex, direction);
        } else {
            fireBossDirection(bossIndex, direction);
        }
    }

    function fireBurstShot(bossIndex, direction) {
        if (game.paused) return;
        const boss = game.bosses[bossIndex];
        fireBossDirection(bossIndex, direction);
        boss.burstCount++;
        if (boss.burstCount < 3) {
            boss.burstTimer = setTimeout(() => fireBurstShot(bossIndex, direction), BURST_SHOT_DELAY_MS);
        } else {
            const waitForClear = () => {
                const hasBossShots = game.shots.some((s) => s.owner === `boss_${bossIndex}`);
                if (hasBossShots) {
                    boss.burstTimer = setTimeout(waitForClear, 50);
                } else {
                    boss.burstActive = false;
                    boss.burstCount = 0;
                }
            };
            boss.burstTimer = setTimeout(waitForClear, 50);
        }
    }

    function firePlayer() {
        if (game.paused) return;
        const now = performance.now();
        if (game.playerLastFireTime !== null && now - game.playerLastFireTime < PLAYER_SHOT_HOLD_MS) return;
        game.playerLastFireTime = now;
        playSfx('shoot');
        const dir = game.player.direction;
        const until = now + FIRE_FLASH_MS;
        game.playerFireFlash = { direction: dir, until, start: now };
        spawnShot('player', game.player, dir, PLAYER_SHOT_RANGE);
    }

    function startPlayerFire() {
        if (game.playerFireTimer !== null) return;
        firePlayer();
        game.playerFireTimer = setTimeout(function repeat() {
            if (game.paused) { game.playerFireTimer = null; return; }
            firePlayer();
            game.playerFireTimer = setTimeout(repeat, PLAYER_SHOT_HOLD_MS);
        }, PLAYER_SHOT_HOLD_MS);
    }

    function stopPlayerFire() {
        if (game.playerFireTimer !== null) {
            clearTimeout(game.playerFireTimer);
            game.playerFireTimer = null;
        }
    }

    // Projectiles advance one tile at a time; portal travel does not consume range.
    function spawnShot(owner, shooter, direction, range) {
        const shot = {
            owner,
            x: shooter.x,
            y: shooter.y,
            direction,
            remainingRange: range,
            path: [],
            portalLock: null,
            stepMs: owner !== 'player' ? BOSS_SHOT_STEP_MS : PLAYER_SHOT_STEP_MS,
            timer: null,
            done: false,
        };
        game.shots.push(shot);
        advanceShot(shot);
    }

    function advanceShot(shot) {
        if (shot.done) return;
        if (shot.remainingRange <= 0) {
            finishShot(shot);
            return;
        }

        const vector = DIRECTIONS[shot.direction];
        if (advanceShotThroughPortal(shot, vector)) return;

        const nextX = shot.x + vector.x;
        const nextY = shot.y + vector.y;

        const hitsPlayer = shot.owner !== 'player' && isCharacterAt(game.player, nextX, nextY);
        const hitBossIndex = game.bosses.findIndex((b) =>
            b.hp > 0
            && !(shot.owner === `boss_${game.bosses.indexOf(b)}`)
            && isCharacterAt(b, nextX, nextY));

        if (!isWalkable(nextX, nextY) || hitsPlayer || hitBossIndex !== -1) {
            if (hitsPlayer) applyDamage('player', shot.direction);
            if (hitBossIndex !== -1) applyDamage('boss', shot.direction, hitBossIndex);
            finishShot(shot);
            return;
        }

        if (shot.remainingRange !== Infinity) shot.remainingRange--;
        advanceShotTo(shot, nextX, nextY);
    }

    function advanceShotThroughPortal(shot, vector) {
        const portal = shot.portalLock ? null : wallPortalAt(shot.x, shot.y, vector);
        if (!portal) return false;

        const destination = pairedPortal(portal);
        const exit = destination && findPortalExit(destination, []);
        if (!exit
            || isCharacterAt(game.player, exit.x, exit.y)
            || game.bosses.some((b) => b.hp > 0 && isCharacterAt(b, exit.x, exit.y))) {
            finishShot(shot);
            return true;
        }

        shot.x = exit.x;
        shot.y = exit.y;
        shot.direction = destination.direction;
        shot.portalLock = destination;
        recordShotPosition(shot);
        return true;
    }

    function advanceShotTo(shot, x, y) {
        shot.x = x;
        shot.y = y;
        shot.portalLock = null;
        recordShotPosition(shot);
    }

    function recordShotPosition(shot) {
        shot.path.push({ x: shot.x, y: shot.y, direction: shot.direction });
        drawField();
        shot.timer = setTimeout(() => advanceShot(shot), shot.stepMs);
    }

    function finishShot(shot) {
        shot.done = true;
        if (shot.path.length) {
            shot.timer = setTimeout(() => removeShotFromList(shot), SHOT_FADE_MS);
        } else {
            removeShotFromList(shot);
        }
        drawField();
    }

    function removeShotFromList(shot) {
        const index = game.shots.indexOf(shot);
        if (index !== -1) game.shots.splice(index, 1);
        clearTimeout(shot.timer);
        drawField();
    }

    function clearShots() {
        for (const shot of game.shots) {
            clearTimeout(shot.timer);
        }
        game.shots = [];
        for (const boss of game.bosses) {
            if (boss.burstTimer) { clearTimeout(boss.burstTimer); boss.burstTimer = null; }
            boss.burstActive = false;
            boss.burstCount = 0;
        }
    }

    function applyDamage(target, shotDirection, bossIndex = 0) {
        playSfx('damage');
        const hitDir = OPPOSITE_DIR[shotDirection];
        if (target === 'player') {
            if (game.playerHp <= 0 || game.playerDefeatAnim) return;
            game.playerHp--;
            game.playerHitTime = performance.now();
            game.playerHitDir = hitDir;
            drawField();
            if (game.playerHp <= 0) {
                game.playerDefeatAnim = {
                    phase: 'hit',
                    startMs: performance.now(),
                    playerX: game.player.x,
                    playerY: game.player.y,
                };
                setTimeout(() => {
                    pauseGame();
                    clearShots();
                    pauseMusic();
                    playMusic(AUDIO_MUSIC_INTRO);
                    game.playerDefeatAnim.phase = 'spin';
                    game.playerDefeatAnim.startMs = performance.now();
                    game.player.direction = BOSS_DEFEAT_SPIN_DIRS[0];
                    drawField();
                }, HIT_FLASH_MS);
            }
        } else {
            const boss = game.bosses[bossIndex];
            boss.hp--;
            boss.hitTime = performance.now();
            boss.hitDir = hitDir;
            drawField();
            if (boss.hp <= 0) {
                if (boss.timer) { clearTimeout(boss.timer); boss.timer = null; }
                if (boss.burstTimer) { clearTimeout(boss.burstTimer); boss.burstTimer = null; }
                boss.burstActive = false;
                boss.burstCount = 0;
                const allDefeated = game.bosses.every((b) => b.hp <= 0);
                const isLastLevel = game.currentLevelIndex + 1 >= (game.levelCount ?? 1);
                boss.defeatAnim = {
                    phase: 'hit',
                    startMs: performance.now(),
                    bossX: boss.x,
                    bossY: boss.y,
                    isLastLevel,
                };
                setTimeout(() => {
                    if (allDefeated) {
                        pauseGame();
                        clearShots();
                        playSfx(isLastLevel ? 'victory' : 'levelend');
                    }
                    boss.defeatAnim.phase = 'spin';
                    boss.defeatAnim.startMs = performance.now();
                    boss.direction = BOSS_DEFEAT_SPIN_DIRS[0];
                    drawField();
                }, HIT_FLASH_MS);
            }
        }
    }

    // Water effects and joystick movement.
    function rotateWaterAt(x, y) {
        const key = tileKey(x, y);
        if (!game.waterTiles.has(key)) return;

        const previousRotation = game.waterRotations.get(key);
        const nextRotation = randomItem(
            WATER_ROTATIONS.filter((rotation) => rotation !== previousRotation),
        );
        game.waterRotations.set(key, nextRotation);
        game.terrainCanvas = null;
    }

    function getPlayerMoveDelay() {
        const isOnWater = game.waterTiles.has(tileKey(game.player.x, game.player.y));
        return JOYSTICK_STEP_MS / movementSpeedFactor(isOnWater);
    }

    function getBossStepMs(bossIndex) {
        const boss = game.bosses[bossIndex];
        const isOnWater = game.waterTiles.has(tileKey(boss.x, boss.y));
        const baseMs = boss.type === 'c' || boss.type === 'i' ? BOSS_STEP_MS_FAST : BOSS_STEP_MS;
        return baseMs / movementSpeedFactor(isOnWater);
    }

    function scheduleBossMove(bossIndex) {
        if (game.paused) return;
        const boss = game.bosses[bossIndex];
        boss.timer = setTimeout(() => {
            if (game.paused) return;
            moveBoss(bossIndex);
            scheduleBossMove(bossIndex);
        }, getBossStepMs(bossIndex));
    }

    function scheduleJoystickMove(delay = getPlayerMoveDelay()) {
        game.moveTimer = setTimeout(() => {
            if (game.paused || !game.isJoystickHeld || !game.joystickDirection) return;
            const nextDelay = movePlayer(game.joystickDirection) ?? getPlayerMoveDelay();
            scheduleJoystickMove(nextDelay);
        }, delay);
    }

    function scheduleKeyboardMove(delay = getPlayerMoveDelay()) {
        game.keyboardMoveTimer = setTimeout(() => {
            if (game.paused || !game.keyboardDirection) return;
            const nextDelay = movePlayer(game.keyboardDirection) ?? getPlayerMoveDelay();
            scheduleKeyboardMove(nextDelay);
        }, delay);
    }

    function resumeHeldPlayerMovement() {
        if (game.isJoystickHeld && game.joystickDirection) {
            clearJoystickMove();
            scheduleJoystickMove(0);
        } else if (game.keyboardDirection) {
            clearTimeout(game.keyboardMoveTimer);
            game.keyboardMoveTimer = null;
            scheduleKeyboardMove(0);
        }
    }

    function clearKeyboardMove() {
        if (game.keyboardMoveTimer) clearTimeout(game.keyboardMoveTimer);
        game.keyboardMoveTimer = null;
        game.keyboardDirection = null;
    }

    function directionFromVector(x, y) {
        if (Math.max(Math.abs(x), Math.abs(y)) < JOYSTICK_DEADZONE) return null;
        return Math.abs(x) > Math.abs(y)
            ? (x > 0 ? 'r' : 'l')
            : (y > 0 ? 'd' : 'u');
    }

    function updateJoystick(event) {
        const bounds = elements.joystick.getBoundingClientRect();
        const centerX = bounds.left + bounds.width / 2;
        const centerY = bounds.top + bounds.height / 2;
        let x = event.clientX - centerX;
        let y = event.clientY - centerY;
        const maxDistance = bounds.width * JOYSTICK_REACH;
        const distance = Math.hypot(x, y);

        if (distance > maxDistance) {
            x = x / distance * maxDistance;
            y = y / distance * maxDistance;
        }

        elements.stickKnob.style.transform =
            `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;

        const direction = directionFromVector(x, y);
        if (!direction) {
            game.joystickDirection = null;
            clearJoystickMove();
            return;
        }

        const directionChanged = direction !== game.joystickDirection;
        if (directionChanged) clearJoystickMove();
        game.joystickDirection = direction;
        let moveDelay = getPlayerMoveDelay();
        if (directionChanged) {
            moveDelay = movePlayer(direction) ?? moveDelay;
        }
        if (directionChanged || game.moveTimer === null) scheduleJoystickMove(moveDelay);
    }

    function clearJoystickMove() {
        if (game.moveTimer) clearTimeout(game.moveTimer);
        game.moveTimer = null;
    }

    function releaseJoystick() {
        game.isJoystickHeld = false;
        game.joystickDirection = null;
        clearJoystickMove();
        elements.stickKnob.style.transform = 'translate(-50%, -50%)';
    }

    function handleKeyDown(event) {
        if (game.paused) return;
        const moveDirection = MOVE_KEYS[event.code];
        const turnDirection = TURN_KEYS[event.code];

        if (moveDirection) {
            event.preventDefault();
            if (event.repeat) return;
            clearKeyboardMove();
            game.keyboardDirection = moveDirection;
            const moveDelay = movePlayer(moveDirection) ?? getPlayerMoveDelay();
            scheduleKeyboardMove(moveDelay);
        } else if (turnDirection) {
            event.preventDefault();
            if (!event.repeat) toggleAimDirection(turnDirection);
        } else if (event.code === 'Space') {
            event.preventDefault();
            if (!event.repeat) startPlayerFire();
        }
    }

    function handleKeyUp(event) {
        if (MOVE_KEYS[event.code] === game.keyboardDirection) {
            clearKeyboardMove();
        } else if (event.code === 'Space') {
            stopPlayerFire();
        }
    }

    // Resize handling preserves the current map by rotating it between layouts.
    function handleResize() {
        const previousColumns = game.columns;
        const previousRows = game.rows;
        chooseDimensions();
        if (game.walls.length === 0) {
            return;
        }
        if (game.columns !== previousColumns || game.rows !== previousRows) {
            const rotationTurns = game.columns > previousColumns ? 1 : -1;
            rotateLevel(previousColumns, previousRows, rotationTurns);
            renderLevel();
        } else {
            drawField();
        }
        updateDebugStatus();
    }

    function scheduleResize() {
        clearTimeout(game.resizeTimer);
        game.resizeTimer = setTimeout(() => {
            requestAnimationFrame(handleResize);
        }, 250);
    }

    function rotateLevel(previousColumns, previousRows, rotationTurns) {
        const quarterTurn = Math.abs(rotationTurns) === 1;
        const rotatedColumns = quarterTurn ? previousRows : previousColumns;
        const rotatedRows = quarterTurn ? previousColumns : previousRows;
        const rotatedWalls = Array.from({ length: rotatedRows }, () =>
            Array(rotatedColumns),
        );
        const rotatePosition = ({ x, y }) => {
            if (rotationTurns === 1) return { x: previousRows - 1 - y, y: x };
            if (rotationTurns === -1) return { x: y, y: previousColumns - 1 - x };
            return { x: previousColumns - 1 - x, y: previousRows - 1 - y };
        };

        for (let y = 0; y < previousRows; y++) {
            for (let x = 0; x < previousColumns; x++) {
                const rotated = rotatePosition({ x, y });
                rotatedWalls[rotated.y][rotated.x] = game.walls[y][x];
            }
        }

        game.walls = rotatedWalls;
        game.concreteTiles = rotateKeySet(game.concreteTiles, rotatePosition);
        game.voidTiles = rotateKeySet(game.voidTiles, rotatePosition);
        game.player = {
            ...rotatePosition(game.player),
            direction: rotateDirection(game.player.direction, rotationTurns),
        };
        if (game.lockedDirection) {
            game.lockedDirection = rotateDirection(game.lockedDirection, rotationTurns);
        }
        game.bosses = game.bosses.map((boss) => ({
            ...boss,
            ...rotatePosition(boss),
            direction: rotateDirection(boss.direction, rotationTurns),
        }));
        game.waterTiles = rotateKeySet(game.waterTiles, rotatePosition);
        game.waterRotations = new Map(
            [...game.waterRotations].map(([key, rotation]) => {
                const [x, y] = key.split(',').map(Number);
                const r = rotatePosition({ x, y });
                return [tileKey(r.x, r.y), (rotation + rotationTurns * 90 + 360) % 360];
            }),
        );
        game.portals = game.portals.map((portal) => {
            const direction = portal.direction
                ? rotateDirection(portal.direction, rotationTurns)
                : null;
            return {
                ...portal,
                trigger: rotatePosition(portal.trigger),
                ...(portal.wall && { wall: rotatePosition(portal.wall) }),
                ...(direction && {
                    direction,
                    surface: portalSurface(direction),
                }),
            };
        });
    }

    function rotateKeySet(set, rotatePosition) {
        return new Set([...set].map((key) => {
            const [x, y] = key.split(',').map(Number);
            const r = rotatePosition({ x, y });
            return tileKey(r.x, r.y);
        }));
    }

    function portalSurface(direction) {
        return { u: 'back', r: 'right', d: 'front', l: 'left' }[direction];
    }

    function rotateDirection(direction, rotationTurns) {
        const directions = ['u', 'r', 'd', 'l'];
        const directionIndex = directions.indexOf(direction);
        return directions[(directionIndex + rotationTurns + directions.length) % directions.length];
    }

    function getOrientationLabel() {
        return window.matchMedia(ORIENTATION_QUERY).matches ? 'Landscape' : 'Portrait';
    }

    function updateDebugStatus(tiltLabel = game.tiltStatus ?? 'Tilt: waiting for motion') {
        game.tiltStatus = tiltLabel;
        elements.debugStatus.value = `${getOrientationLabel()} | ${tiltLabel}`;
    }

    // Motion permission and tilt feedback.
    function enterFullscreen() {
        const requestFullscreen = document.documentElement.requestFullscreen;
        if (!requestFullscreen || document.fullscreenElement) return;

        requestFullscreen.call(document.documentElement)
            .catch((error) => console.info('Fullscreen is unavailable:', error));
    }

    async function enableTilt() {
        const orientation = window.DeviceOrientationEvent;
        if (!orientation) {
            updateDebugStatus('Tilt: unavailable');
            elements.motionPrompt.hidden = true;
            return;
        }

        elements.motionEnable.disabled = true;
        try {
            if (typeof orientation.requestPermission === 'function') {
                const permission = await orientation.requestPermission();
                if (permission !== 'granted') {
                    updateDebugStatus('Tilt: permission denied');
                    elements.motionPrompt.hidden = true;
                    return;
                }
            }

            listenForTilt();
        } catch (error) {
            updateDebugStatus('Tilt: permission unavailable');
            console.info('Device tilt is unavailable:', error);
        } finally {
            elements.motionEnable.disabled = false;
            elements.motionPrompt.hidden = true;
        }
    }

    function handleTilt(event) {
        const gamma = event.gamma;
        const beta = event.beta;
        if (!Number.isFinite(gamma) && !Number.isFinite(beta)) {
            updateDebugStatus('Tilt: waiting for sensor');
            return;
        }

        const orientationAngle = screen.orientation?.angle;
        const screenAngle = Number.isFinite(orientationAngle)
            ? orientationAngle
            : Number(window.orientation ?? 0);
        const angle = screenAngle * Math.PI / 180;
        const horizontalTilt = (Number.isFinite(gamma) ? gamma : 0) * Math.cos(angle)
            - (Number.isFinite(beta) ? beta : 0) * Math.sin(angle);
        const tilt = Math.max(-MAX_TILT_ANGLE, Math.min(MAX_TILT_ANGLE, horizontalTilt));
        const tiltStrength = Math.abs(tilt);
        const edgeWidth = tiltStrength <= MIN_TILT_ANGLE
            ? 0
            : (tiltStrength - MIN_TILT_ANGLE)
                / (MAX_TILT_ANGLE - MIN_TILT_ANGLE) * 2;

        const tiltSide = tilt < -MIN_TILT_ANGLE ? 'left' : tilt > MIN_TILT_ANGLE ? 'right' : null;
        const tiltLabel = tiltSide ? `Tilt: ${tiltSide}` : 'Tilt: neutral';
        if (game.tiltSide !== tiltSide || Math.abs(game.tiltEdgeWidth - edgeWidth) >= 0.02) {
            game.tiltSide = tiltSide;
            game.tiltEdgeWidth = edgeWidth;
            drawField();
            const steps = Math.round(edgeWidth);
            const dir = tiltSide === 'left' ? -1 : tiltSide === 'right' ? 1 : 0;
            let tiltLayers = '';
            for (let i = 1; i <= steps; i++) {
                tiltLayers += `, ${i * dir}px 0 0 #fff`;
            }
            elements.startTitle.style.textShadow = `0 0 20px rgba(198, 243, 107, .5), 3px 3px 0 #1a2e1b${tiltLayers}`;
        }
        if (game.tiltStatus !== tiltLabel) {
            updateDebugStatus(tiltLabel);
        }
    }

    function listenForTilt() {
        window.addEventListener('deviceorientation', handleTilt);
        window.addEventListener('deviceorientationabsolute', handleTilt);
        updateDebugStatus('Tilt: waiting for sensor');
    }

    function startImmersiveMode() {
        if (!elements.motionPrompt.hidden) return;
        enterFullscreen();
        document.removeEventListener('pointerdown', startImmersiveMode);
    }

    // Audio engine.
    const audio = {
        ctx: null,
        musicGain: null,
        sfxGain: null,
        musicNode: null,
        musicPausedAt: 0,
        musicStartedAt: 0,
        musicLoop: true,
        sfxBuffers: {},
        musicBuffers: {},
        musicFetching: new Set(),
        sfxFetching: new Set(),
        unlocked: false,
        currentUrl: null,
    };

    function getAudioContext() {
        if (!audio.ctx) {
            audio.ctx = new (window.AudioContext || window.webkitAudioContext)();
            audio.musicGain = audio.ctx.createGain();
            audio.sfxGain = audio.ctx.createGain();
            audio.musicGain.gain.value = game.musicVolume;
            audio.sfxGain.gain.value = game.sfxVolume;
            audio.musicGain.connect(audio.ctx.destination);
            audio.sfxGain.connect(audio.ctx.destination);
        }
        return audio.ctx;
    }

    function unlockAudio() {
        if (audio.unlocked) return;
        audio.unlocked = true;
        const ctx = getAudioContext();
        if (!audio.currentUrl) audio.currentUrl = AUDIO_MUSIC_INTRO;
        preloadMusic();
        preloadSfx();
        void ctx.resume();
    }

    function preloadSfx() {
        for (const [key, url] of Object.entries(AUDIO_SFX_FILES)) {
            if (audio.sfxBuffers[key] || audio.sfxFetching.has(key)) continue;
            audio.sfxFetching.add(key);
            fetch(url)
                .then((r) => r.arrayBuffer())
                .then((buf) => getAudioContext().decodeAudioData(buf.slice(0)))
                .then((decoded) => { audio.sfxBuffers[key] = decoded; })
                .catch(() => {});
        }
    }

    function preloadMusic() {
        for (const url of [AUDIO_MUSIC_INTRO, ...AUDIO_MUSIC_LEVELS]) {
            if (audio.musicBuffers[url] || audio.musicFetching.has(url)) continue;
            audio.musicFetching.add(url);
            fetch(url)
                .then((r) => r.arrayBuffer())
                .then((buf) => getAudioContext().decodeAudioData(buf.slice(0)))
                .then((decoded) => {
                    audio.musicBuffers[url] = decoded;
                    if (audio.currentUrl === url) startMusicNode(url, audio.musicLoop);
                })
                .catch(() => {});
        }
    }

    function playSfx(key) {
        if (!audio.unlocked || !game.sfxEnabled) return;
        const buffer = audio.sfxBuffers[key];
        if (!buffer) return;
        const ctx = getAudioContext();
        const play = () => {
            const source = ctx.createBufferSource();
            source.buffer = buffer;
            source.connect(audio.sfxGain);
            source.start();
        };
        if (ctx.state === 'suspended' || ctx.state === 'interrupted') {
            void ctx.resume().then(play);
        } else {
            play();
        }
    }

    function startMusicNode(url, loop) {
        if (audio.musicNode) {
            try { audio.musicNode.stop(); } catch (e) {}
            audio.musicNode = null;
        }
        audio.musicLoop = loop ?? true;
        audio.musicPausedAt = 0;
        audio.musicStartedAt = 0;
        if (!game.musicEnabled) return;
        const buffer = audio.musicBuffers[url];
        if (!buffer) return;
        const ctx = getAudioContext();
        const play = () => {
            if (audio.currentUrl !== url) return;
            if (audio.musicNode) {
                try { audio.musicNode.stop(); } catch (e) {}
                audio.musicNode = null;
            }
            const node = ctx.createBufferSource();
            node.buffer = buffer;
            node.loop = audio.musicLoop;
            node.connect(audio.musicGain);
            node.start(0);
            audio.musicNode = node;
            audio.musicStartedAt = ctx.currentTime;
        };
        if (ctx.state === 'suspended' || ctx.state === 'interrupted') {
            void ctx.resume().then(play);
        } else {
            play();
        }
    }

    function playMusic(url, loop) {
        const prev = audio.currentUrl;
        audio.currentUrl = url;
        audio.musicLoop = loop ?? true;
        if (!audio.unlocked) return;
        if (prev === url && audio.musicNode) return;
        startMusicNode(url, audio.musicLoop);
    }

    function resumeAudioContext() {
        if (!audio.ctx) return;
        const ctx = audio.ctx;
        if (ctx.state === 'suspended' || ctx.state === 'interrupted') {
            void ctx.resume().then(() => {
                console.log('[audio] ctx resumed from ' + ctx.state + ' → ' + ctx.state);
                if (!audio.musicNode && audio.currentUrl && game.musicEnabled) {
                    resumeMusic();
                }
            });
        }
    }

    function pauseMusic() {
        if (!audio.musicNode) return;
        const ctx = getAudioContext();
        audio.musicPausedAt = ctx.currentTime - audio.musicStartedAt;
        try { audio.musicNode.stop(); } catch (e) {}
        audio.musicNode = null;
    }

    function resumeMusic() {
        if (!audio.unlocked || !game.musicEnabled) return;
        if (audio.musicNode || !audio.currentUrl) return;
        const buffer = audio.musicBuffers[audio.currentUrl];
        if (!buffer) return;
        const ctx = getAudioContext();
        const offset = audio.musicLoop
            ? audio.musicPausedAt % buffer.duration
            : audio.musicPausedAt;
        const play = () => {
            const node = ctx.createBufferSource();
            node.buffer = buffer;
            node.loop = audio.musicLoop;
            node.connect(audio.musicGain);
            node.start(0, offset);
            audio.musicNode = node;
            audio.musicStartedAt = ctx.currentTime - offset;
        };
        if (ctx.state === 'suspended' || ctx.state === 'interrupted') {
            void ctx.resume().then(play);
        } else {
            play();
        }
    }

    function loadAudioSettings() {
        const mv = parseFloat(localStorage.getItem('musicVolume'));
        const sv = parseFloat(localStorage.getItem('sfxVolume'));
        if (!isNaN(mv)) game.musicVolume = mv;
        if (!isNaN(sv)) game.sfxVolume = sv;
        const me = localStorage.getItem('musicEnabled');
        const se = localStorage.getItem('sfxEnabled');
        if (me !== null) game.musicEnabled = me !== 'false';
        if (se !== null) game.sfxEnabled = se !== 'false';
    }

    function saveAudioSettings() {
        localStorage.setItem('musicVolume', String(game.musicVolume));
        localStorage.setItem('sfxVolume', String(game.sfxVolume));
        localStorage.setItem('musicEnabled', String(game.musicEnabled));
        localStorage.setItem('sfxEnabled', String(game.sfxEnabled));
    }

    function showSettings() {
        elements.settingsScreen.removeAttribute('hidden');
        elements.musicSlider.value = String(game.musicVolume);
        elements.sfxSlider.value = String(game.sfxVolume);
        elements.musicToggle.checked = game.musicEnabled;
        elements.sfxToggle.checked = game.sfxEnabled;
    }

    function hideSettings() {
        elements.settingsScreen.hidden = true;
    }

    function bindSettingsControls() {
        elements.btnSettings.addEventListener('click', showSettings);

        elements.btnSettingsBack.addEventListener('click', () => {
            hideSettings();
            elements.startScreen.removeAttribute('hidden');
        });

        elements.musicToggle.addEventListener('change', () => {
            game.musicEnabled = elements.musicToggle.checked;
            if (!game.musicEnabled) {
                pauseMusic();
            } else {
                resumeMusic();
            }
            saveAudioSettings();
        });

        elements.sfxToggle.addEventListener('change', () => {
            game.sfxEnabled = elements.sfxToggle.checked;
            saveAudioSettings();
        });

        elements.musicSlider.addEventListener('input', () => {
            game.musicVolume = parseFloat(elements.musicSlider.value);
            if (audio.musicGain) audio.musicGain.gain.value = game.musicVolume;
            if (game.musicVolume === 0) {
                pauseMusic();
            } else {
                resumeMusic();
            }
            saveAudioSettings();
        });

        elements.sfxSlider.addEventListener('input', () => {
            game.sfxVolume = parseFloat(elements.sfxSlider.value);
            if (audio.sfxGain) audio.sfxGain.gain.value = game.sfxVolume;
            saveAudioSettings();
        });
    }

    // Control bindings and game startup.
    function bindControls() {
        elements.joystick.addEventListener('pointerdown', (event) => {
            event.preventDefault();
            elements.joystick.setPointerCapture(event.pointerId);
            game.isJoystickHeld = true;
            updateJoystick(event);
        });
        elements.joystick.addEventListener('pointermove', (event) => {
            if (game.isJoystickHeld) updateJoystick(event);
        });
        elements.joystick.addEventListener('pointerup', releaseJoystick);
        elements.joystick.addEventListener('pointercancel', releaseJoystick);
        elements.joystick.addEventListener('lostpointercapture', releaseJoystick);

        for (const button of elements.aimButtons) {
            button.addEventListener('click', () => {
                toggleAimDirection(button.dataset.direction);
            });
        }
        elements.fireButton.addEventListener('pointerdown', (event) => {
            event.preventDefault();
            startPlayerFire();
        });
        elements.fireButton.addEventListener('pointerup', stopPlayerFire);
        elements.fireButton.addEventListener('pointercancel', stopPlayerFire);
        elements.fireButton.addEventListener('lostpointercapture', stopPlayerFire);
        elements.motionEnable.addEventListener('click', () => {
            void enableTilt();
            enterFullscreen();
            document.removeEventListener('pointerdown', startImmersiveMode);
        });
        document.addEventListener('keydown', handleKeyDown);
        document.addEventListener('keyup', handleKeyUp);
        window.addEventListener('blur', clearKeyboardMove);
        document.addEventListener('pointerdown', startImmersiveMode);
        window.addEventListener('resize', scheduleResize);
        window.addEventListener('orientationchange', scheduleResize);
        window.visualViewport?.addEventListener('resize', scheduleResize);
        screen.orientation?.addEventListener?.('change', scheduleResize);
    }

    function pauseGame() {
        game.paused = true;
        for (const boss of game.bosses) {
            if (boss.timer) { clearTimeout(boss.timer); boss.timer = null; }
            if (boss.burstTimer) { clearTimeout(boss.burstTimer); boss.burstTimer = null; }
        }
        clearJoystickMove();
        clearKeyboardMove();
        stopPlayerFire();
        pauseMusic();
    }

    function resumeGame() {
        game.paused = false;
        for (let i = 0; i < game.bosses.length; i++) {
            if (game.bosses[i].hp > 0) scheduleBossMove(i);
        }
        resumeMusic();
    }

    function showStartMenu(gameStarted) {
        pauseGame();
        playMusic(AUDIO_MUSIC_INTRO, true);
        elements.startScreen.removeAttribute('hidden');
        if (gameStarted) {
            elements.btnResume.disabled = false;
            elements.btnResume.setAttribute('aria-disabled', 'false');
            elements.btnResume.classList.remove('menu-btn--inactive');
            elements.ingameMenuBtn.hidden = true;
        }
    }

    function hideStartMenu() {
        elements.startScreen.hidden = true;
        elements.ingameMenuBtn.hidden = false;
    }

    function hideAllOverlays() {
        elements.levelIntro.hidden = true;
        elements.levelComplete.hidden = true;
        elements.gameOver.hidden = true;
        elements.victory.hidden = true;
    }

    function showLevelIntro(levelNumber) {
        hideAllOverlays();
        elements.levelIntroText.textContent = `Level ${levelNumber}`;
        elements.levelIntro.hidden = false;
    }

    function hideLevelIntro() {
        elements.levelIntro.hidden = true;
    }

    function showLevelComplete() {
        pauseGame();
        clearShots();
        pauseMusic();
        game.introMusicTimer = setTimeout(() => playMusic(AUDIO_MUSIC_INTRO), 2000);
        elements.levelComplete.hidden = false;
    }

    function showGameOver() {
        elements.gameOver.hidden = false;
    }

    function showVictory() {
        pauseGame();
        clearShots();
        pauseMusic();
        game.introMusicTimer = setTimeout(() => playMusic(AUDIO_MUSIC_INTRO), 2000);
        elements.victory.hidden = false;
    }

    async function loadLevelAtIndex(index) {
        for (const boss of game.bosses) {
            if (boss.timer) { clearTimeout(boss.timer); boss.timer = null; }
        }
        clearJoystickMove();
        clearKeyboardMove();
        stopPlayerFire();
        clearShots();
        game.playerFireFlash = null;
        game.terrainCanvas = null;

        const level = await loadLevelByIndex(index);
        game.currentLevelIndex = index;
        game.levelCount = level.levelCount;
        game.columns = level.columns;
        game.rows = level.rows;
        game.walls = level.walls;
        game.concreteTiles = level.concreteTiles;
        game.voidTiles = level.voidTiles;
        game.waterTiles = level.waterTiles;
        game.waterRotations = level.waterRotations;
        game.portals = level.portals;
        game.player = level.player;
        game.bosses = level.bosses.map((b) => ({
            ...b,
            hp: BOSS_HP[b.type] ?? BOSS_HP.b,
            hitTime: null,
            hitDir: null,
            isTeleporting: false,
            portalLock: null,
            fireFlash: null,
            burstActive: false,
            burstCount: 0,
            burstTimer: null,
            timer: null,
            defeatAnim: null,
        }));
        game.playerHp = PLAYER_HP;
        game.isPlayerTeleporting = false;
        game.playerPortalLock = null;
        game.lockedDirection = null;

        const levelColumns = game.columns;
        const levelRows = game.rows;
        chooseDimensions();
        if (game.columns !== levelColumns || game.rows !== levelRows) {
            const rotationTurns = game.columns > levelColumns ? 1 : -1;
            rotateLevel(levelColumns, levelRows, rotationTurns);
        }
        renderLevel();
        drawField();
        updateDebugStatus();
    }

    async function loadNewLevel() {
        await loadLevelAtIndex(0);
    }

    async function startLevelWithIntro(index) {
        if (game.levelTransitionActive) return;
        game.levelTransitionActive = true;
        if (game.introMusicTimer) { clearTimeout(game.introMusicTimer); game.introMusicTimer = null; }
        showLevelIntro(index + 1);
        const minDisplayPromise = new Promise((resolve) => setTimeout(resolve, LEVEL_INTRO_MS));
        try {
            await loadLevelAtIndex(index);
            playMusic(AUDIO_MUSIC_LEVELS[index % AUDIO_MUSIC_LEVELS.length]);
            await minDisplayPromise;
            resumeGame();
        } catch (error) {
            console.error('Failed to load level', index, error);
        } finally {
            hideLevelIntro();
            game.levelTransitionActive = false;
        }
    }

    function bindMenuControls() {
        elements.btnNewGame.addEventListener('click', () => {
            if (!game.spriteSheet) return;
            const hasActiveGame = !elements.btnResume.disabled;
            if (hasActiveGame) {
                elements.confirmDialog.hidden = false;
            } else {
                hideStartMenu();
                startLevelWithIntro(0);
            }
        });

        elements.btnResume.addEventListener('click', () => {
            if (elements.btnResume.disabled) return;
            hideStartMenu();
            resumeGame();
        });

        elements.confirmYes.addEventListener('click', () => {
            elements.confirmDialog.hidden = true;
            hideStartMenu();
            startLevelWithIntro(0);
        });

        elements.confirmNo.addEventListener('click', () => {
            elements.confirmDialog.hidden = true;
        });

        elements.ingameMenuBtn.addEventListener('click', () => {
            showStartMenu(true);
        });

        elements.btnNextLevel.addEventListener('click', () => {
            hideAllOverlays();
            const nextIndex = game.currentLevelIndex + 1;
            if (nextIndex >= game.levelCount) {
                showVictory();
            } else {
                startLevelWithIntro(nextIndex);
            }
        });

        elements.btnContinueLevel.addEventListener('click', () => {
            hideAllOverlays();
            startLevelWithIntro(game.currentLevelIndex);
        });

        elements.btnGameoverMenu.addEventListener('click', () => {
            hideAllOverlays();
            showStartMenu(false);
        });

        elements.btnVictoryMenu.addEventListener('click', () => {
            hideAllOverlays();
            showStartMenu(false);
        });
    }

    async function start() {
        const image = new Image();
        image.src = SPRITE_SHEET_PATH;
        await image.decode();

        const canvas = document.createElement('canvas');
        canvas.width = SPRITE_SHEET_SIZE;
        canvas.height = SPRITE_SHEET_SIZE;
        const context = canvas.getContext('2d', { willReadFrequently: true });
        if (!context) throw new Error('Unable to prepare the sprite sheet.');
        context.drawImage(image, 0, 0);

        const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
        for (let index = 0; index < imageData.data.length; index += 4) {
            if (imageData.data[index] === 255
                && imageData.data[index + 1] === 0
                && imageData.data[index + 2] === 0) {
                imageData.data[index + 3] = 0;
            }
        }
        context.putImageData(imageData, 0, 0);
        game.spriteSheet = canvas;
        game.playerSpriteBounds = computeSpriteTightBounds(context, SPRITES.player);
        game.bossSpriteBounds = computeSpriteTightBounds(context, SPRITES.boss);
        game.chiliSpriteBounds = computeSpriteTightBounds(context, SPRITES.chili);
        game.miniSpriteBounds = computeSpriteTightBounds(context, SPRITES.mini);
        game.miniChiliSpriteBounds = computeSpriteTightBounds(context, SPRITES.miniChili);

        loadAudioSettings();
        bindControls();
        bindMenuControls();
        bindSettingsControls();
        document.addEventListener('pointerdown', unlockAudio, { once: true });
        document.addEventListener('touchstart', unlockAudio, { once: true, passive: true });
        document.addEventListener('pointerdown', resumeAudioContext);
        document.addEventListener('touchstart', resumeAudioContext, { passive: true });
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                if (elements.startScreen.hidden) {
                    showStartMenu(true);
                } else {
                    pauseMusic();
                }
            } else if (!game.paused) {
                resumeMusic();
            }
        });
        playMusic(AUDIO_MUSIC_INTRO);
        chooseDimensions();
        requestAnimationFrame(drawField);
        updateDebugStatus();
        if (window.DeviceOrientationEvent
            && typeof window.DeviceOrientationEvent.requestPermission === 'function') {
            elements.motionPrompt.hidden = false;
            elements.motionEnable.focus();
        } else if (window.DeviceOrientationEvent) {
            listenForTilt();
        } else {
            updateDebugStatus('Tilt: unavailable');
        }
    }

    start().catch((error) => {
        console.error('Unable to start the game:', error);
        elements.field.setAttribute('aria-label', 'Unable to load a playable level.');
        const context = elements.fieldContext;
        context.fillStyle = '#18251a';
        const width = elements.field.clientWidth || elements.field.width;
        const height = elements.field.clientHeight || elements.field.height;
        context.fillRect(0, 0, width, height);
        context.fillStyle = '#f3f5e8';
        context.font = '16px system-ui, sans-serif';
        context.textAlign = 'center';
        context.fillText(
            'Unable to load a playable level.',
            width / 2,
            height / 2,
        );
    });
})();
