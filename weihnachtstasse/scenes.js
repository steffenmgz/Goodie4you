// 10 Produktszenen Weihnachtstasse. Maße in mm, Tasse steht im Ursprung, Kamera schaut entlang -z.
const warm = { top: '#efe5d6', bottom: '#e2d3bf', bokeh: 70, bokehY: [0.08, 0.55], blur: 16 };
export const SCENES = [
  { id: 1, title: 'Wunschtext mit Herz – Leinen, Kerze, Lichter', surface: 'linen', backdrop: warm,
    cam: { dist: 580, elev: 13, target: [5, 52, 0] },
    build: async ({ P, put, mug }) => {
      await mug({ design: 'wunschtext', name: 'Dein/Wunschtext', cocoa: true });
      put(P.candle(95, 24), [-115, 0, -250]);
      put(P.firBranch(260, { bend: 25 }), [10, 2, 105], -14);
      put(P.ornament(15, 0xe8dcc6, { metal: 0.3, rough: 0.35 }), [-105, 0, 70]);
      put(P.ornament(11, 0xc9b79c), [-140, 0, 20]);
      put(P.ornament(13, 0xdcc9a6), [150, 0, -120]);
    } },
  { id: 2, title: 'Lieblingsmensch – Geschenkbox auf Eiche', surface: 'wood', backdrop: { ...warm, bokeh: 30, top: '#f1ebe1', bottom: '#e6dccd' },
    cam: { dist: 640, elev: 13, target: [60, 55, 0] },
    build: async ({ P, put, mug }) => {
      await mug({ design: 'wunschtext', name: 'Lieblingsmensch' }, [0, 0, 20]);
      put(P.giftBox(170, 95, 130), [215, 0, -150], -24);
      put(P.firBranch(230, { bend: -20 }), [-250, 2, 70], 22);
      put(P.ornament(12, 0xe6d6bd, { metal: 0.2, rough: 0.4 }), [110, 0, 110]);
    } },
  { id: 3, title: 'Winterwald – Fensterbank im Schneelicht', surface: 'knit', keyColor: 0xf4f7ff, rimColor: 0xdde8ff, env: 0.9,
    backdrop: { top: '#dfe5ea', bottom: '#e8e3db', window: true, snow: 90, bokeh: 34, bokehY: [0.05, 0.3], bokehColors: ['#ffd99c', '#ffeccc'], blur: 14 },
    cam: { dist: 660, elev: 11, target: [15, 50, 0] },
    build: async ({ P, put, mug }) => {
      await mug({ design: 'winterwald', name: 'Lena', year: '2026' });
      put(P.pineCone(1.1), [130, 9, 75], 30);
      put(P.firBranch(260, { bend: 30 }), [-300, 2, -40], 25);
      put(P.ornament(10, 0xffffff, { metal: 0.1, rough: 0.5 }), [-120, 0, 90]);
    } },
  { id: 4, title: 'Plätzchenzeit – Lebkuchensterne auf Holz', surface: 'wood', backdrop: { ...warm, bokeh: 40 },
    cam: { dist: 780, elev: 20, target: [-35, 45, 0] },
    build: async ({ P, put, mug }) => {
      await mug({ design: 'plaetzchen', name: 'Paul', year: '2026' });
      put(P.plate(115), [-215, 0, -95]);
      put(P.starCookie(30), [-235, 14, -110], 10); put(P.starCookie(26), [-175, 15, -60], 40); put(P.starCookie(27), [-245, 16, -40], 70);
      put(P.starCookie(28), [95, 0, 120], 25); put(P.starCookie(24), [150, 0, 70], 60);
      put(P.cookieCutter(32), [-75, 0, 140], 15);
      put(P.firBranch(220, { bend: 15 }), [130, 2, -190], -30);
    } },
  { id: 5, title: 'Rentier – festlich mit Goldlichtern', surface: 'darkwood', exposure: 1.05, env: 0.55, key: 1.9, vignette: 0.35,
    backdrop: { top: '#1d2f23', bottom: '#2b3a2e', bokeh: 80, bokehY: [0.05, 0.6], bokehColors: ['#ffd27a', '#ffe2a8', '#f5b955'], blur: 15 },
    cam: { dist: 650, elev: 12, target: [10, 50, 0] },
    build: async ({ P, put, mug }) => {
      await mug({ design: 'rentier', name: 'Mia', year: '2026' });
      put(P.ornament(16, 0xd8b56a, { metal: 1, rough: 0.2 }), [-150, 0, 50]);
      put(P.ornament(12, 0x2f5a3e, { metal: 0.4, rough: 0.3 }), [-195, 0, -40]);
      put(P.ornament(14, 0xe9dcc4, { metal: 0.6, rough: 0.25 }), [160, 0, -100]);
      put(P.firBranch(280, { bend: 20 }), [40, 2, 110], -12);
      put(P.candle(70, 20), [-150, 0, -170]);
    } },
  { id: 6, title: 'Familienset – vier Tassen auf Eiche', surface: 'wood', backdrop: { ...warm, bokeh: 60 },
    cam: { dist: 1290, elev: 9, target: [14, 80, 0], fogNear: 1.0 },
    build: async ({ P, put, mug }) => {
      const xs = [-200, -67, 66, 199];
      const ms = [['winterwald', 'Mama'], ['plaetzchen', 'Papa'], ['rentier', 'Lena'], ['winterwald', 'Paul']];
      for (let i = 0; i < 4; i++) await mug({ design: ms[i][0], name: ms[i][1], year: '2026' }, [xs[i], 0, i % 2 ? -12 : 8]);
      put(P.firBranch(300, { bend: 15 }), [-140, 2, 120], -5);
      put(P.ornament(13, 0xe8dcc6, { metal: 0.3, rough: 0.35 }), [250, 0, 105]);
      put(P.starCookie(24), [-310, 0, 90], 20);
    } },
  { id: 7, title: 'Oma & Opa – Wunschtext im Doppel', surface: 'linen', backdrop: warm,
    cam: { dist: 830, elev: 11, target: [5, 52, 0] },
    build: async ({ P, put, mug }) => {
      await mug({ design: 'wunschtext', name: 'Beste Oma/der Welt' }, [-82, 0, 10], 4);
      await mug({ design: 'wunschtext', name: 'Bester Opa/der Welt' }, [82, 0, -18], -4);
      put(P.candle(100, 24), [-10, 0, -260]);
      put(P.firBranch(260, { bend: 20 }), [-60, 2, 130], -8);
      put(P.ornament(12, 0xc9b79c), [230, 0, 70]);
    } },
  { id: 8, title: 'Frohe Weihnachten – Kakao mit Marshmallows', surface: 'knit', backdrop: { ...warm, bokeh: 50 },
    cam: { dist: 760, elev: 32, target: [-10, 40, 20] },
    build: async ({ P, put, mug }) => {
      await mug({ design: 'wunschtext', name: 'Frohe/Weihnachten', cocoa: true, marshmallows: true });
      put(P.starCookie(26), [-140, 0, 80], 15); put(P.starCookie(22), [-100, 0, 150], 50);
      put(P.firBranch(260, { bend: 25 }), [80, 2, -170], -30);
      put(P.candle(80, 22), [-170, 0, -170]);
      put(P.ornament(12, 0xe6d6bd, { metal: 0.3, rough: 0.35 }), [170, 0, 90]);
    } },
  { id: 9, title: 'Familie Weber – hell & minimalistisch', surface: 'marble', env: 1.0, key: 2.0, surfaceRough: 0.4, vignette: 0.12,
    backdrop: { top: '#f4f2ee', bottom: '#ebe8e2', bokeh: 0 },
    cam: { dist: 640, elev: 12, target: [-10, 50, 0], az: 0 },
    build: async ({ P, put, mug }) => {
      await mug({ design: 'winterwald', name: 'Familie Weber', year: '2026' }, [0, 0, 0], 0);
      put(P.firBranch(260, { bend: -25 }), [-310, 2, -20], 8);
      put(P.pineCone(1), [150, 9, 70], -20);
    } },
  { id: 10, title: 'Nahaufnahme – die Gravur im Detail', surface: 'linen', backdrop: { ...warm, bokeh: 60, blur: 26 }, vignette: 0.28,
    cam: { dist: 420, elev: 7, target: [10, 58, 0], fogNear: 0.9 },
    build: async ({ P, put, mug }) => {
      await mug({ design: 'wunschtext', name: 'Dein/Wunschtext' });
      put(P.candle(95, 24), [-200, 0, -300]);
      put(P.firBranch(240, { bend: 20 }), [-260, 2, 40], 20);
    } },
];
