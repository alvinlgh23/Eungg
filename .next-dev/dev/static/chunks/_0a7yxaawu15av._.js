(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/character/ambient.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Quiet, bounded glance windows, with a per-visit seed. No timers or frame allocations. */ __turbopack_context__.s([
    "ambientGaze",
    ()=>ambientGaze
]);
function ambientGaze(seconds, seed) {
    const interval = 30 + seed * 12;
    const cycle = Math.floor(seconds / interval);
    const t = seconds % interval;
    const strength = t > interval - 4 ? Math.sin((t - (interval - 4)) / 4 * Math.PI) : 0;
    return strength * [
        .16,
        -.18,
        .1
    ][cycle % 3];
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/character/cat.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CAT_BODY",
    ()=>CAT_BODY,
    "CAT_HEAD",
    ()=>CAT_HEAD,
    "CAT_NECK",
    ()=>CAT_NECK,
    "TAIL",
    ()=>TAIL,
    "catBodySDF",
    ()=>catBodySDF,
    "catColor",
    ()=>catColor,
    "catFacePoint",
    ()=>catFacePoint,
    "catHeadSDF",
    ()=>catHeadSDF,
    "catSDF",
    ()=>catSDF
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/character/sdf.ts [app-client] (ecmascript)");
;
const CAT_HEAD = [
    -.3,
    .33,
    .24
];
const CAT_NECK = [
    -.17,
    .25,
    .08
];
const CAT_BODY = {
    chest: [
        -.02,
        .25,
        0
    ],
    hips: [
        .3,
        .25,
        -.01
    ],
    shoulder: [
        [
            -.16,
            .15,
            -.08
        ],
        [
            -.14,
            .15,
            .12
        ]
    ],
    forePaw: [
        [
            -.48,
            .045,
            .42
        ],
        [
            -.15,
            .045,
            .48
        ]
    ],
    thigh: [
        [
            .38,
            .21,
            -.24
        ],
        [
            .38,
            .21,
            .24
        ]
    ],
    hock: [
        [
            .54,
            .07,
            -.3
        ],
        [
            .53,
            .07,
            .31
        ]
    ],
    hindPaw: [
        [
            .22,
            .05,
            -.39
        ],
        [
            .21,
            .05,
            .4
        ]
    ]
};
const earBase = (s)=>[
        CAT_HEAD[0] + s * .18,
        CAT_HEAD[1] + .19,
        CAT_HEAD[2] - .03
    ];
const earTip = (s)=>[
        CAT_HEAD[0] + s * .28,
        CAT_HEAD[1] + .34,
        CAT_HEAD[2] - .05
    ];
/** Catmull-Rom sampling of the tail spine: rump -> around the haunch -> along the front. */ const tailKnots = [
    [
        .64,
        .26,
        -.08
    ],
    [
        .8,
        .17,
        .02
    ],
    [
        .83,
        .09,
        .24
    ],
    [
        .67,
        .075,
        .44
    ],
    [
        .42,
        .075,
        .57
    ],
    [
        .13,
        .075,
        .62
    ]
];
const TAIL = (()=>{
    const out = [];
    const k = tailKnots;
    for(let i = 0; i < k.length - 1; i++){
        const p0 = k[Math.max(0, i - 1)], p1 = k[i], p2 = k[i + 1], p3 = k[Math.min(k.length - 1, i + 2)];
        for(let j = 0; j < 4; j++){
            const t = j / 4, t2 = t * t, t3 = t2 * t;
            out.push([
                0,
                1,
                2
            ].map((a)=>.5 * (2 * p1[a] + (-p0[a] + p2[a]) * t + (2 * p0[a] - 5 * p1[a] + 4 * p2[a] - p3[a]) * t2 + (-p0[a] + 3 * p1[a] - 3 * p2[a] + p3[a]) * t3)));
        }
    }
    out.push(k[k.length - 1]);
    return out;
})();
/** Bushy tail: thick root, a slight mid swell, rounded brush tip. */ function tail(x, y, z) {
    let d = Infinity;
    const n = TAIL.length - 1;
    const r = (t)=>.1 + .016 * Math.sin(t * Math.PI) - .016 * t;
    for(let i = 0; i < n; i++)d = (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["smin"])(d, (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["roundCone"])(x, y, z, TAIL[i], TAIL[i + 1], r(i / n), r((i + 1) / n)), .02);
    return d;
}
/** Inner ear cup: stops short of the tip so the rim stays thick. */ const innerEar = (x, y, z, s)=>{
    const b = earBase(s), t = earTip(s);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["roundCone"])(x, y, z, [
        b[0],
        b[1] + .02,
        b[2] + .07
    ], [
        t[0] - s * .025,
        t[1] - .05,
        t[2] + .045
    ], .07, .026);
};
function ear(x, y, z, s) {
    const b = earBase(s), t = earTip(s);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["smax"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["roundCone"])(x, y, z, b, t, .12, .035), -innerEar(x, y, z, s), .025);
}
/** Plump paw: a soft pad with four rounded toes at the front, pointing along `yaw`. */ function paw(x, y, z, c, yaw, size = 1) {
    const [lx, ly, lz] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rotateYX"])(x, y, z, c, yaw, 0);
    const r = size;
    let d = (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ellipsoid"])(lx, ly, lz, c, [
        .085 * r,
        .055 * r,
        .09 * r
    ]);
    for (const o of [
        -1.5,
        -.5,
        .5,
        1.5
    ])d = (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["smin"])(d, (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ellipsoid"])(lx, ly, lz, [
        c[0] + o * .036 * r,
        c[1] - .006,
        c[2] + .068 * r - Math.abs(o) * .012
    ], [
        .03 * r,
        .038 * r,
        .032 * r
    ]), .01);
    return d;
}
function catHeadSDF(x, y, z) {
    const [hx, hy, hz] = CAT_HEAD;
    let head = (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["smin"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ellipsoid"])(x, y, z, CAT_HEAD, [
        .34,
        .3,
        .29
    ]), (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ellipsoid"])(x, y, z, [
        hx,
        hy - .09,
        hz + .04
    ], [
        .39,
        .21,
        .26
    ]), .09);
    for (const s of [
        -1,
        1
    ]){
        head = (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["smin"])(head, (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ellipsoid"])(x, y, z, [
            hx + s * .32,
            hy - .11,
            hz + .02
        ], [
            .13,
            .11,
            .13
        ]), .07);
        head = (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["smin"])(head, (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ellipsoid"])(x, y, z, [
            hx + s * .05,
            hy - .1,
            hz + .255
        ], [
            .06,
            .048,
            .05
        ]), .03);
    }
    head = (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["smin"])(head, (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ellipsoid"])(x, y, z, [
        hx,
        hy - .155,
        hz + .23
    ], [
        .05,
        .035,
        .04
    ]), .03);
    head = (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["smin"])(head, Math.min(ear(x, y, z, -1), ear(x, y, z, 1)), .045);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["smax"])(head, -y, .02);
}
function catBodySDF(x, y, z) {
    const B = CAT_BODY;
    const chest = (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ellipsoid"])(x, y, z, B.chest, [
        .39,
        .28,
        .37
    ]);
    const hips = (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ellipsoid"])(x, y, z, B.hips, [
        .36,
        .28,
        .38
    ]);
    const belly = (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ellipsoid"])(x, y, z, [
        .12,
        .13,
        .05
    ], [
        .46,
        .16,
        .4
    ]);
    let d = (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["smin"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["smin"])(chest, hips, .18), belly, .12);
    for (const i of [
        0,
        1
    ]){
        const s = i ? 1 : -1;
        const fp = B.forePaw[i], wrist = [
            fp[0] + .01,
            fp[1] + .012,
            fp[2] - .07
        ];
        d = (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["smin"])(d, (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["smin"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["roundCone"])(x, y, z, B.shoulder[i], wrist, .1, .075), paw(x, y, z, fp, s * .12, 1.25), .035), .08);
        const th = (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ellipsoid"])(x, y, z, B.thigh[i], [
            .25,
            .2,
            .16
        ]);
        const hp = B.hindPaw[i];
        const lower = (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["roundCone"])(x, y, z, B.hock[i], [
            hp[0] + .07,
            hp[1] + .008,
            hp[2]
        ], .075, .06);
        d = (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["smin"])(d, (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["smin"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["smin"])(th, lower, .06), paw(x, y, z, hp, Math.PI / 2 + s * .08, 1.15), .035), .06);
    }
    d = (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["smin"])(d, tail(x, y, z), .05);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["smax"])(d, -y, .02);
}
function catSDF(x, y, z) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["smin"])(catHeadSDF(x, y, z), catBodySDF(x, y, z), .06);
}
const white = [
    .97,
    .955,
    .94
], cream = [
    .97,
    .91,
    .82
], grey = [
    .56,
    .54,
    .59
], dark = [
    .45,
    .43,
    .48
], pink = [
    .94,
    .64,
    .69
];
const mix = (a, b, t)=>[
        a[0] + (b[0] - a[0]) * t,
        a[1] + (b[1] - a[1]) * t,
        a[2] + (b[2] - a[2]) * t
    ];
const step = (e0, e1, v)=>{
    const t = Math.max(0, Math.min(1, (v - e0) / (e1 - e0)));
    return t * t * (3 - 2 * t);
};
/** Cheap smooth 3D noise (sum of offset sines), used to break up patch edges and the coat tone. */ const wobble = (x, y, z, f)=>(Math.sin(x * f + Math.sin(z * f * .7) * 1.7) * Math.sin(y * f * 1.1 + Math.sin(x * f * .6) * 1.3) + Math.sin(z * f * .9 + Math.sin(y * f * .8) * 1.5) * .6) / 1.6;
function catColor(x, y, z, nx, ny, nz) {
    const [hx, hy, hz] = CAT_HEAD;
    const n = wobble(x, y, z, 9), fine = wobble(x + 3.1, y, z, 31);
    const region = (c, r)=>Math.hypot((x - c[0]) / r[0], (y - c[1]) / r[1], (z - c[2]) / r[2]) + .09 * n + .03 * fine;
    const cap = region([
        hx - .18,
        hy + .22,
        hz - .04
    ], [
        .25,
        .27,
        .36
    ]), saddle = region([
        .3,
        .5,
        -.06
    ], [
        .34,
        .2,
        .42
    ]);
    const end = TAIL[TAIL.length - 1];
    const tipD = Math.hypot(x - end[0], y - end[1], z - end[2]) / .2 + .08 * n;
    const patch = Math.min(cap, saddle, tipD);
    // Cream fringe around each patch, plus a warm wash on the haunch.
    const haunch = region([
        .42,
        .3,
        .24
    ], [
        .24,
        .2,
        .24
    ]);
    let c = mix(white, cream, Math.max(step(1.3, 1.02, patch) * .45, step(1.15, .8, haunch) * .3));
    c = mix(c, mix(grey, dark, step(.6, .2, patch) * .5), step(1.08, .9, patch));
    for (const s of [
        -1,
        1
    ]){
        const b = earBase(s), t = earTip(s);
        const ax = t[0] - b[0], ay = t[1] - b[1], az = t[2] - b[2];
        const l = Math.hypot(ax, ay, az);
        const u = ((x - b[0]) * ax + (y - b[1]) * ay + (z - b[2]) * az) / (l * l);
        if (u > .05 && u < .9 && nz > .1) {
            const inner = step(.035, 0, innerEar(x, y, z, s) + .012) * step(.03, 0, (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["roundCone"])(x, y, z, b, t, .105, .05)) * step(.05, .2, u);
            c = mix(c, pink, inner * .85);
        }
        // Cheek blush under each closed eye.
        const blush = step(1, .35, Math.hypot((x - hx - s * .17) / .07, (y - hy + .07) / .045, (z - hz - .25) / .08));
        c = mix(c, pink, blush * .28 * Math.max(0, nz));
    }
    const tone = 1 + .035 * n + .025 * fine - .06 * step(0, -.8, ny);
    return [
        c[0] * tone,
        c[1] * tone,
        c[2] * (tone + .01 * step(0, -.8, ny))
    ];
}
function catFacePoint(x, y) {
    let z = .8;
    for(let i = 0; i < 200; i++){
        const d = catSDF(x, y, z);
        if (d < .001) break;
        z -= Math.max(d, .002);
    }
    return z;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/character/composition.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Continuous compact-room factor; keeps foreground objects around the larger face. */ __turbopack_context__.s([
    "catPlacement",
    ()=>catPlacement,
    "compactComposition",
    ()=>compactComposition,
    "roomDistance",
    ()=>roomDistance,
    "roomFraming",
    ()=>roomFraming
]);
function compactComposition(aspect) {
    return 1 - Math.max(0, Math.min(1, (aspect - .7) / .65));
}
const tanHalfFov = Math.tan(19 * Math.PI / 180);
function roomFraming(aspect) {
    const compact = compactComposition(aspect);
    // Separate portrait factor: tablets (aspect ~.75) keep more room than phones (~.46).
    const portrait = Math.max(0, Math.min(1, (1.3 - aspect) / .8));
    const halfWidth = 3.32 - 2.12 * portrait, halfHeight = 2.2;
    const distance = Math.max(halfWidth / (tanHalfFov * aspect), halfHeight / tanHalfFov);
    const targetY = .42 + .2 * portrait;
    return {
        distance,
        compact,
        target: [
            .1 - .05 * compact,
            targetY,
            0
        ],
        position: [
            .3 - .15 * compact,
            targetY + .9 + .12 * portrait * distance * tanHalfFov,
            distance
        ]
    };
}
function roomDistance(aspect) {
    return roomFraming(aspect).distance;
}
function catPlacement(compact) {
    return {
        position: [
            1.95 - .95 * compact,
            -.2,
            1.2 + .5 * compact
        ],
        rotation: [
            0,
            -.2 + .38 * compact,
            0
        ],
        scale: 1 - .13 * compact
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/character/expressions.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Default identity is deadpan: half-lidded, outer lids drooping (bored, never angry), tiny flat mouth. */ __turbopack_context__.s([
    "blend",
    ()=>blend,
    "expressions",
    ()=>expressions
]);
const expressions = {
    resting: {
        eyes: [
            .37,
            .32
        ],
        gaze: -.008,
        brow: -.04,
        mouth: .015,
        curve: -.004,
        tilt: -.07,
        duration: .45
    },
    sleepy: {
        eyes: [
            .12,
            .1
        ],
        gaze: 0,
        brow: 0,
        mouth: .025,
        curve: 0,
        tilt: -.12,
        duration: .8
    },
    deepSleep: {
        eyes: [
            0,
            0
        ],
        gaze: 0,
        brow: 0,
        mouth: .018,
        curve: 0,
        tilt: -.16,
        duration: .9
    },
    confused: {
        eyes: [
            .75,
            .28
        ],
        gaze: .01,
        brow: .12,
        mouth: .04,
        curve: 0,
        tilt: .12,
        duration: .65
    },
    annoyed: {
        eyes: [
            .22,
            .18
        ],
        gaze: -.04,
        brow: -.15,
        mouth: .014,
        curve: -.028,
        tilt: .03,
        duration: .5
    },
    /** Concept sheet "Focus": level, slightly more open lids, straight mouth, gaze centred. */ focused: {
        eyes: [
            .42,
            .42
        ],
        gaze: 0,
        brow: .01,
        mouth: .012,
        curve: 0,
        tilt: 0,
        duration: .4
    },
    curious: {
        eyes: [
            .7,
            .65
        ],
        gaze: 0,
        brow: .05,
        mouth: .025,
        curve: 0,
        tilt: -.025,
        duration: .32
    },
    surprised: {
        eyes: [
            1,
            1
        ],
        gaze: 0,
        brow: .17,
        mouth: .075,
        curve: 0,
        tilt: .04,
        duration: .18
    },
    secretlyHappy: {
        eyes: [
            .48,
            .4
        ],
        gaze: .015,
        brow: .04,
        mouth: .014,
        curve: .035,
        tilt: -.09,
        duration: .5
    },
    'side-eye': {
        eyes: [
            .32,
            .2
        ],
        gaze: .06,
        brow: .03,
        mouth: .012,
        curve: -.008,
        tilt: .06,
        duration: .5
    },
    excited: {
        eyes: [
            .95,
            .9
        ],
        gaze: 0,
        brow: .15,
        mouth: .055,
        curve: .025,
        tilt: 0,
        duration: .22
    }
};
function blend(current, target, delta, duration, still = false) {
    return still ? target : current + (target - current) * (1 - Math.exp(-Math.min(delta, .05) * 5 / duration));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/character/motion.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "blinkClosure",
    ()=>blinkClosure,
    "reactionLead",
    ()=>reactionLead,
    "smoothStep",
    ()=>smoothStep
]);
/** Pure frame-level curves; no timers and no competing character state. */ const slowBlinks = [
    5.1,
    12.6
], normalBlinks = [
    3.7,
    9.2,
    9.57,
    15.1
];
function smoothStep(start, end, value) {
    const t = Math.max(0, Math.min(1, (value - start) / (end - start)));
    return t * t * (3 - 2 * t);
}
function blinkClosure(time, side, sleepy = false) {
    const cycle = time % 17.3, lag = side > 0 ? .035 : 0;
    const starts = sleepy ? slowBlinks : normalBlinks;
    let closure = 0;
    for (const start of starts){
        const t = cycle - start - lag;
        const close = sleepy ? .18 : .065, hold = sleepy ? .14 : .025, open = sleepy ? .4 : .15;
        if (t >= 0 && t < close + hold + open) closure = Math.max(closure, t < close ? smoothStep(0, close, t) : 1 - smoothStep(close + hold, close + hold + open, t));
    }
    return closure;
}
function reactionLead(elapsed, part, reduced = false) {
    return reduced ? 1 : part === 'eyes' ? smoothStep(.045, .16, elapsed) : smoothStep(.2, .48, elapsed);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/character/plush.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Plush material (Material Refinement 1.2, variant B "balanced", chosen over A "soft" and
 * C "fluffy" in a side-by-side studio comparison; see docs/material-1.2/).
 * Velvet base: sheen-driven softness, low specular and a faint filtered pile normal map.
 * Fuzz: a few fibre shells that show mostly at grazing angles (the silhouette), with fibres that
 * fade to their average once smaller than ~2 px, so there is no procedural grain.
 */ __turbopack_context__.s([
    "PLUSH",
    ()=>PLUSH
]);
const PLUSH = {
    momo: {
        normal: .14,
        sheenRoughness: .48,
        shells: 3,
        length: .022,
        rim: 2.4,
        strength: .7
    },
    cat: {
        normal: .14,
        sheenRoughness: .42,
        shells: 3,
        length: .018,
        rim: 2.2,
        strength: .75
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/character/sdf.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ellipsoid",
    ()=>ellipsoid,
    "meshSDF",
    ()=>meshSDF,
    "rotateYX",
    ()=>rotateYX,
    "roundBox",
    ()=>roundBox,
    "roundCone",
    ()=>roundCone,
    "roundRectPrism",
    ()=>roundRectPrism,
    "smax",
    ()=>smax,
    "smin",
    ()=>smin
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
;
const len = (x, y, z)=>Math.sqrt(x * x + y * y + z * z);
function smin(a, b, k) {
    const h = Math.max(k - Math.abs(a - b), 0) / k;
    return Math.min(a, b) - h * h * k * .25;
}
function smax(a, b, k) {
    return -smin(-a, -b, k);
}
function ellipsoid(px, py, pz, c, r) {
    const x = (px - c[0]) / r[0], y = (py - c[1]) / r[1], z = (pz - c[2]) / r[2];
    const k0 = len(x, y, z);
    const k1 = len(x / r[0], y / r[1], z / r[2]);
    return k1 === 0 ? -Math.min(...r) : k0 * (k0 - 1) / k1;
}
function roundCone(px, py, pz, a, b, ra, rb) {
    const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2];
    const qx = px - a[0], qy = py - a[1], qz = pz - a[2];
    const l2 = bx * bx + by * by + bz * bz;
    const t = Math.max(0, Math.min(1, (qx * bx + qy * by + qz * bz) / l2));
    return len(qx - bx * t, qy - by * t, qz - bz * t) - (ra + (rb - ra) * t);
}
function roundBox(px, py, pz, c, h, r) {
    const qx = Math.abs(px - c[0]) - h[0] + r, qy = Math.abs(py - c[1]) - h[1] + r, qz = Math.abs(pz - c[2]) - h[2] + r;
    return len(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0) - r;
}
function roundRectPrism(px, py, pz, c, h, rxy, re, dome = 0) {
    const qx = Math.abs(px - c[0]) - h[0] + rxy, qy = Math.abs(py - c[1]) - h[1] + rxy;
    const d2 = Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - rxy;
    const u = (px - c[0]) / h[0], v = (py - c[1]) / h[1];
    const bulge = dome * Math.max(0, 1 - .6 * u * u - .6 * v * v);
    const dz = Math.abs(pz - c[2]) - h[2] - (pz > c[2] ? bulge : 0);
    const ax = Math.max(d2 + re, 0), az = Math.max(dz + re, 0);
    return Math.hypot(ax, az) + Math.min(Math.max(d2 + re, dz + re), 0) - re;
}
function rotateYX(px, py, pz, c, ry, rx) {
    let x = px - c[0], y = py - c[1], z = pz - c[2];
    const cy = Math.cos(ry), sy = Math.sin(ry);
    [x, z] = [
        x * cy - z * sy,
        x * sy + z * cy
    ];
    const cx = Math.cos(rx), sx = Math.sin(rx);
    [y, z] = [
        y * cx - z * sx,
        y * sx + z * cx
    ];
    return [
        x + c[0],
        y + c[1],
        z + c[2]
    ];
}
function meshSDF({ sdf, min, max, step, color, occluder, ao = 1, smooth = 1 }) {
    const nx = Math.ceil((max[0] - min[0]) / step) + 1, ny = Math.ceil((max[1] - min[1]) / step) + 1, nz = Math.ceil((max[2] - min[2]) / step) + 1;
    const field = new Float32Array(nx * ny * nz);
    const at = (i, j, k)=>i + nx * (j + ny * k);
    for(let k = 0; k < nz; k++)for(let j = 0; j < ny; j++)for(let i = 0; i < nx; i++)field[at(i, j, k)] = sdf(min[0] + i * step, min[1] + j * step, min[2] + k * step);
    const cellVertex = new Int32Array((nx - 1) * (ny - 1) * (nz - 1)).fill(-1);
    const cell = (i, j, k)=>i + (nx - 1) * (j + (ny - 1) * k);
    const positions = [];
    const corners = [
        [
            0,
            0,
            0
        ],
        [
            1,
            0,
            0
        ],
        [
            0,
            1,
            0
        ],
        [
            1,
            1,
            0
        ],
        [
            0,
            0,
            1
        ],
        [
            1,
            0,
            1
        ],
        [
            0,
            1,
            1
        ],
        [
            1,
            1,
            1
        ]
    ];
    const edges = [
        [
            0,
            1
        ],
        [
            2,
            3
        ],
        [
            4,
            5
        ],
        [
            6,
            7
        ],
        [
            0,
            2
        ],
        [
            1,
            3
        ],
        [
            4,
            6
        ],
        [
            5,
            7
        ],
        [
            0,
            4
        ],
        [
            1,
            5
        ],
        [
            2,
            6
        ],
        [
            3,
            7
        ]
    ];
    const v = new Float32Array(8);
    for(let k = 0; k < nz - 1; k++)for(let j = 0; j < ny - 1; j++)for(let i = 0; i < nx - 1; i++){
        let mask = 0;
        for(let c = 0; c < 8; c++){
            const [a, b, d] = corners[c];
            v[c] = field[at(i + a, j + b, k + d)];
            if (v[c] < 0) mask |= 1 << c;
        }
        if (mask === 0 || mask === 255) continue;
        let sx = 0, sy = 0, sz = 0, n = 0;
        for (const [e0, e1] of edges){
            const a = v[e0], b = v[e1];
            if (a < 0 === b < 0) continue;
            const t = a / (a - b);
            const c0 = corners[e0], c1 = corners[e1];
            sx += c0[0] + (c1[0] - c0[0]) * t;
            sy += c0[1] + (c1[1] - c0[1]) * t;
            sz += c0[2] + (c1[2] - c0[2]) * t;
            n++;
        }
        cellVertex[cell(i, j, k)] = positions.length / 3;
        positions.push(min[0] + (i + sx / n) * step, min[1] + (j + sy / n) * step, min[2] + (k + sz / n) * step);
    }
    const indices = [];
    const quad = (a, b, c, d, flip)=>{
        if (a < 0 || b < 0 || c < 0 || d < 0) return;
        if (flip) indices.push(a, c, b, a, d, c);
        else indices.push(a, b, c, a, c, d);
    };
    for(let k = 1; k < nz - 1; k++)for(let j = 1; j < ny - 1; j++)for(let i = 1; i < nx - 1; i++){
        const inside = field[at(i, j, k)] < 0;
        if (i < nx - 1 && inside !== field[at(i + 1, j, k)] < 0) quad(cellVertex[cell(i, j - 1, k - 1)], cellVertex[cell(i, j, k - 1)], cellVertex[cell(i, j, k)], cellVertex[cell(i, j - 1, k)], !inside);
        if (j < ny - 1 && inside !== field[at(i, j + 1, k)] < 0) quad(cellVertex[cell(i - 1, j, k - 1)], cellVertex[cell(i - 1, j, k)], cellVertex[cell(i, j, k)], cellVertex[cell(i, j, k - 1)], !inside);
        if (k < nz - 1 && inside !== field[at(i, j, k + 1)] < 0) quad(cellVertex[cell(i - 1, j - 1, k)], cellVertex[cell(i, j - 1, k)], cellVertex[cell(i, j, k)], cellVertex[cell(i - 1, j, k)], !inside);
    }
    // Project vertices onto the surface (removes surface-nets terracing), then analytic normals.
    const e = step * .5, count = positions.length / 3, normals = new Float32Array(count * 3), colors = new Float32Array(count * 3);
    const grad = (x, y, z)=>{
        const gx = sdf(x + e, y, z) - sdf(x - e, y, z), gy = sdf(x, y + e, z) - sdf(x, y - e, z), gz = sdf(x, y, z + e) - sdf(x, y, z - e);
        const l = len(gx, gy, gz) || 1;
        return [
            gx / l,
            gy / l,
            gz / l
        ];
    };
    for(let s = 0; s < smooth; s++)for(let p = 0; p < count; p++){
        const x = positions[p * 3], y = positions[p * 3 + 1], z = positions[p * 3 + 2];
        const d = sdf(x, y, z);
        const [gx, gy, gz] = grad(x, y, z);
        positions[p * 3] = x - gx * d;
        positions[p * 3 + 1] = y - gy * d;
        positions[p * 3 + 2] = z - gz * d;
    }
    const scene = occluder ? (x, y, z)=>Math.min(sdf(x, y, z), occluder(x, y, z)) : sdf;
    for(let p = 0; p < count; p++){
        const x = positions[p * 3], y = positions[p * 3 + 1], z = positions[p * 3 + 2];
        const [gx, gy, gz] = grad(x, y, z);
        normals.set([
            gx,
            gy,
            gz
        ], p * 3);
        // SDF ambient occlusion: how much nearby geometry intrudes along the normal.
        let occ = 0, w = .5;
        for(let s = 1; s <= 5; s++){
            const h = .035 * s;
            occ += w * (h - scene(x + gx * h, y + gy * h, z + gz * h));
            w *= .5;
        }
        const light = Math.max(.35, Math.min(1, 1 - occ * ao * 9));
        const base = color ? color(x, y, z, gx, gy, gz) : [
            1,
            1,
            1
        ];
        colors.set([
            base[0] * light,
            base[1] * light,
            base[2] * light
        ], p * 3);
    }
    const g = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferGeometry"]();
    g.setAttribute('position', new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Float32BufferAttribute"](positions, 3));
    g.setAttribute('normal', new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Float32BufferAttribute"](normals, 3));
    g.setAttribute('color', new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Float32BufferAttribute"](colors, 3));
    g.setIndex(indices);
    g.computeBoundingSphere();
    g.computeBoundingBox();
    return g;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/character/speech-layout.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "speechLayout",
    ()=>speechLayout
]);
const clamp = (min, max, value)=>Math.max(min, Math.min(max, value));
function speechLayout(width, height, mouthX, mouthY, faceLeft, faceRight, textHeight, side, faceTop) {
    const margin = 8, gap = 8;
    const available = side === 'left' ? faceLeft - gap - margin : width - faceRight - gap - margin;
    if (faceTop !== undefined && side && available < 120) {
        const w = clamp(120, 170, width * .44);
        const desired = side === 'left' ? mouthX - w + 14 : mouthX - 14;
        return {
            x: clamp(margin, width - w - margin, desired),
            y: clamp(margin + 64, height - textHeight - margin, faceTop - textHeight - gap),
            width: w,
            stacked: true
        };
    }
    const w = Math.max(52, Math.min(width < 600 ? 110 : 170, available));
    const desired = side === 'left' ? faceLeft - gap - w : faceRight + gap;
    const x = Math.max(margin, Math.min(width - w - margin, desired));
    const y = Math.max(margin, Math.min(height - textHeight - margin, mouthY - textHeight * .3));
    return {
        x,
        y,
        width: w,
        stacked: false
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/character/sunken.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SUNKEN_BASE",
    ()=>SUNKEN_BASE,
    "SUNKEN_CROWN",
    ()=>SUNKEN_CROWN,
    "SUNKEN_FACE",
    ()=>SUNKEN_FACE,
    "SUNKEN_LIFT",
    ()=>SUNKEN_LIFT,
    "SUNKEN_LOBE",
    ()=>SUNKEN_LOBE,
    "SUNKEN_MASS",
    ()=>SUNKEN_MASS,
    "SUNKEN_POSE",
    ()=>SUNKEN_POSE,
    "SUNKEN_RISE",
    ()=>SUNKEN_RISE,
    "SUNKEN_SINK",
    ()=>SUNKEN_SINK,
    "SUNKEN_SURFACE",
    ()=>SUNKEN_SURFACE,
    "sunkenFacePoint",
    ()=>sunkenFacePoint,
    "sunkenSDF",
    ()=>sunkenSDF
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/character/sdf.ts [app-client] (ecmascript)");
;
const SUNKEN_BASE = .2;
const SUNKEN_SURFACE = 1.06;
const SUNKEN_RISE = .15;
const SUNKEN_SINK = .2;
const SUNKEN_LIFT = .46;
const SUNKEN_POSE = {
    y: -.01,
    lean: -.05,
    roll: -.1
};
const SUNKEN_FACE = {
    eyeX: .31,
    eyeY: 1.29,
    mouthY: .85,
    eye: [
        .36,
        .25
    ],
    mouth: [
        .11,
        .08
    ]
};
const SUNKEN_CROWN = {
    c: [
        .1,
        .95,
        .02
    ],
    r: [
        .95,
        .66,
        .86
    ]
};
const SUNKEN_MASS = {
    c: [
        0,
        .5,
        -.04
    ],
    r: [
        .84,
        .6,
        .76
    ]
};
const SUNKEN_LOBE = {
    c: [
        -.52,
        .95,
        -.02
    ],
    r: [
        .52,
        .5,
        .5
    ]
};
function sunkenSDF(x, y, z) {
    let d = (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["smin"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ellipsoid"])(x, y, z, SUNKEN_CROWN.c, SUNKEN_CROWN.r), (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ellipsoid"])(x, y, z, SUNKEN_MASS.c, SUNKEN_MASS.r), .36);
    d = (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["smin"])(d, (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ellipsoid"])(x, y, z, SUNKEN_LOBE.c, SUNKEN_LOBE.r), .3);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["smax"])(d, SUNKEN_BASE - y, .1);
}
function sunkenFacePoint(x, y) {
    let z = 1.6;
    for(let i = 0; i < 200; i++){
        const d = sunkenSDF(x, y, z);
        if (d < .001) break;
        z -= Math.max(d, .002);
    }
    return z;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/Atmosphere.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GlowPool",
    ()=>GlowPool,
    "LampSpot",
    ()=>LampSpot,
    "MoodEnvironment",
    ()=>MoodEnvironment,
    "WindowView",
    ()=>WindowView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export D as useThree>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.module.js [app-client] (ecmascript) <locals>");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature();
;
;
;
/** Deterministic pseudo-random sequence so the skyline is identical on every visit. */ function random(seed) {
    return ()=>{
        seed = seed * 16807 % 2147483647;
        return (seed - 1) / 2147483646;
    };
}
let sky = null, glow = null;
/**
 * An overcast afternoon: a flat pale sky, a haze band, a rooftop line barely darker than the air
 * and one bare branch. Deliberately without stars, lit windows or a gradient to look at — night in
 * a city reads as "I chose to stay up", and the whole point of this room is that nothing was chosen.
 */ function skyTexture() {
    if (sky) return sky;
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 320;
    const g = c.getContext('2d');
    const r = random(7);
    const air = g.createLinearGradient(0, 0, 0, 320);
    air.addColorStop(0, '#d2d3cf');
    air.addColorStop(.62, '#c8c9c5');
    air.addColorStop(1, '#bfc0bc');
    g.fillStyle = air;
    g.fillRect(0, 0, 256, 320);
    // Rooftops, only a few percent darker than the air: a city nobody is looking at.
    let x = -10;
    while(x < 256){
        const w = 20 + r() * 40, h = 26 + r() * 54;
        g.fillStyle = `rgba(176,178,176,${.3 + r() * .22})`;
        g.fillRect(x, 238 - h, w, h + 90);
        x += w + 3 + r() * 8;
    }
    const haze = g.createLinearGradient(0, 196, 0, 268);
    haze.addColorStop(0, 'rgba(210,211,207,0)');
    haze.addColorStop(1, 'rgba(210,211,207,.92)');
    g.fillStyle = haze;
    g.fillRect(0, 196, 256, 72);
    // One bare branch across the upper pane. Nothing is in leaf.
    g.strokeStyle = 'rgba(150,140,133,.55)';
    g.lineCap = 'round';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(-4, 54);
    g.bezierCurveTo(70, 40, 140, 70, 256, 44);
    g.stroke();
    g.lineWidth = 1.6;
    for (const [bx, by, tx, ty] of [
        [
            48,
            47,
            36,
            20
        ],
        [
            92,
            52,
            104,
            24
        ],
        [
            150,
            62,
            142,
            32
        ],
        [
            196,
            52,
            210,
            28
        ]
    ]){
        g.beginPath();
        g.moveTo(bx, by);
        g.quadraticCurveTo((bx + tx) / 2, (by + ty) / 2 - 6, tx, ty);
        g.stroke();
    }
    sky = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CanvasTexture"](c);
    sky.colorSpace = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SRGBColorSpace"];
    return sky;
}
function glowTexture() {
    if (glow) return glow;
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d');
    const b = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    b.addColorStop(0, 'rgba(255,255,255,1)');
    b.addColorStop(.35, 'rgba(255,255,255,.45)');
    b.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = b;
    g.fillRect(0, 0, 128, 128);
    glow = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CanvasTexture"](c);
    return glow;
}
function WindowView(props) {
    _s();
    const map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])(skyTexture, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
        position: props.position,
        raycast: ()=>null,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("planeGeometry", {
                args: props.size
            }, void 0, false, {
                fileName: "[project]/components/Atmosphere.tsx",
                lineNumber: 31,
                columnNumber: 181
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshBasicMaterial", {
                map: map
            }, void 0, false, {
                fileName: "[project]/components/Atmosphere.tsx",
                lineNumber: 31,
                columnNumber: 215
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Atmosphere.tsx",
        lineNumber: 31,
        columnNumber: 130
    }, this);
}
_s(WindowView, "JeOpYFfQ1iWGEGxGNP8dZtLfD0w=");
_c = WindowView;
function GlowPool({ position, rotation = [
    0,
    0,
    0
], size, color, opacity }) {
    _s1();
    const map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])(glowTexture, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
        position: position,
        rotation: rotation,
        visible: opacity > 0,
        raycast: ()=>null,
        renderOrder: -1,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("planeGeometry", {
                args: size
            }, void 0, false, {
                fileName: "[project]/components/Atmosphere.tsx",
                lineNumber: 33,
                columnNumber: 333
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshBasicMaterial", {
                map: map,
                color: color,
                transparent: true,
                opacity: opacity,
                blending: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AdditiveBlending"],
                depthWrite: false
            }, void 0, false, {
                fileName: "[project]/components/Atmosphere.tsx",
                lineNumber: 33,
                columnNumber: 361
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Atmosphere.tsx",
        lineNumber: 33,
        columnNumber: 231
    }, this);
}
_s1(GlowPool, "JeOpYFfQ1iWGEGxGNP8dZtLfD0w=");
_c1 = GlowPool;
function LampSpot({ position, target, on }) {
    _s2();
    const aim = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "LampSpot.useMemo[aim]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Object3D"]()
    }["LampSpot.useMemo[aim]"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("primitive", {
                object: aim,
                position: target
            }, void 0, false, {
                fileName: "[project]/components/Atmosphere.tsx",
                lineNumber: 36,
                columnNumber: 173
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("spotLight", {
                position: position,
                target: aim,
                color: "#ffc98a",
                intensity: on ? 9 : 0,
                angle: .95,
                penumbra: 1,
                decay: 1.7,
                distance: 9
            }, void 0, false, {
                fileName: "[project]/components/Atmosphere.tsx",
                lineNumber: 36,
                columnNumber: 216
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Atmosphere.tsx",
        lineNumber: 36,
        columnNumber: 171
    }, this);
}
_s2(LampSpot, "tl3cD/nSjPMRCb36sONfR1Up5/c=");
_c2 = LampSpot;
function MoodEnvironment({ lampOn }) {
    _s3();
    const { gl, scene } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MoodEnvironment.useEffect": ()=>{
            const c = document.createElement('canvas');
            c.width = 256;
            c.height = 128;
            const g = c.getContext('2d');
            const h = g.createLinearGradient(0, 0, 256, 0);
            h.addColorStop(0, '#cdcfcc');
            h.addColorStop(.25, '#dadcd8');
            h.addColorStop(.5, '#c8c3c2');
            h.addColorStop(.72, lampOn ? '#e6c79c' : '#c3bfbe');
            h.addColorStop(1, '#bab6b6');
            g.fillStyle = h;
            g.fillRect(0, 0, 256, 128);
            const v = g.createLinearGradient(0, 0, 0, 128);
            v.addColorStop(0, 'rgba(255,255,255,.14)');
            v.addColorStop(.55, 'rgba(0,0,0,0)');
            v.addColorStop(1, 'rgba(48,44,48,.38)');
            g.fillStyle = v;
            g.fillRect(0, 0, 256, 128);
            if (lampOn) {
                const r = g.createRadialGradient(186, 40, 0, 186, 40, 26);
                r.addColorStop(0, 'rgba(255,243,220,.9)');
                r.addColorStop(1, 'rgba(255,210,150,0)');
                g.fillStyle = r;
                g.fillRect(150, 10, 72, 60);
            }
            const t = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CanvasTexture"](c);
            t.mapping = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EquirectangularReflectionMapping"];
            t.colorSpace = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SRGBColorSpace"];
            const pm = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["PMREMGenerator"](gl);
            const env = pm.fromEquirectangular(t).texture;
            t.dispose();
            pm.dispose();
            scene.environment = env;
            scene.environmentIntensity = .7;
            return ({
                "MoodEnvironment.useEffect": ()=>{
                    if (scene.environment === env) scene.environment = null;
                    env.dispose();
                }
            })["MoodEnvironment.useEffect"];
        }
    }["MoodEnvironment.useEffect"], [
        gl,
        scene,
        lampOn
    ]);
    return null;
}
_s3(MoodEnvironment, "U/WAlwUNuAMLiGG5YQgjEnrYOqc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"]
    ];
});
_c3 = MoodEnvironment;
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "WindowView");
__turbopack_context__.k.register(_c1, "GlowPool");
__turbopack_context__.k.register(_c2, "LampSpot");
__turbopack_context__.k.register(_c3, "MoodEnvironment");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/Backdrop.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Backdrop
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
;
;
// A shallow curved wall/floor join removes the hard horizon without post-processing.
const rows = [
    [
        -.2,
        20
    ],
    [
        -.2,
        -1.4
    ]
];
for(let i = 1; i <= 12; i++){
    const a = i / 12 * Math.PI / 2;
    rows.push([
        .4 - .6 * Math.cos(a),
        -1.4 - .6 * Math.sin(a)
    ]);
}
rows.push([
    30,
    -2
]);
const positions = [], colors = [], indices = [];
const floor = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]('#9c918c'), wall = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]('#c4bcbe');
rows.forEach(([y, z], i)=>{
    const color = floor.clone().lerp(wall, Math.max(0, Math.min(1, (y + .2) / .6)));
    for (const x of [
        -30,
        30
    ]){
        positions.push(x, y, z);
        colors.push(color.r, color.g, color.b);
    }
    if (i < rows.length - 1) {
        const a = i * 2;
        indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
});
const geometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferGeometry"]();
geometry.setAttribute('position', new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Float32BufferAttribute"](positions, 3));
geometry.setAttribute('color', new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Float32BufferAttribute"](colors, 3));
geometry.setIndex(indices);
geometry.computeVertexNormals();
function Backdrop() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
        geometry: geometry,
        receiveShadow: true,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
            vertexColors: true,
            roughness: .95
        }, void 0, false, {
            fileName: "[project]/components/Backdrop.tsx",
            lineNumber: 10,
            columnNumber: 83
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/Backdrop.tsx",
        lineNumber: 10,
        columnNumber: 43
    }, this);
}
_c = Backdrop;
var _c;
__turbopack_context__.k.register(_c, "Backdrop");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/Fabric.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Fabric,
    "surfaceMaps",
    ()=>surfaceMaps
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
;
;
const hash = (x, y)=>{
    const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return s - Math.floor(s);
};
/** Height fields (no per-texel white noise on plush/fur, which read as grain): V-stitch knit columns, vertical cuff ribs, woven cloth and soft fleece pile. */ function height(kind, u, v, x, y) {
    if (kind === 'knit') {
        const cu = u * 8 % 1 - .5, rv = v * 8 % 1;
        const lobe = (o)=>Math.exp(-((cu * o - .22 + (rv - .5) * .35) ** 2) / .012);
        return Math.max(lobe(1), lobe(-1)) * (.65 + .35 * Math.sin(rv * Math.PI)) + (hash(x, y) - .5) * .04;
    }
    if (kind === 'rib') return .5 + .5 * Math.cos(u * 16 * Math.PI * 2) + (hash(x, y) - .5) * .1;
    const T = Math.PI * 2;
    // Plush: short soft pile. Fur: strands running along v (body length), gently waving and clumping.
    if (kind === 'plush') return .5 + .16 * Math.sin(u * T * 24 + 1.5 * Math.sin(v * T * 5)) * Math.sin(v * T * 20 + 1.2 * Math.sin(u * T * 6)) + .05 * Math.sin(u * T * 61 + v * T * 7);
    if (kind === 'fur') return .5 + .4 * Math.sin(u * T * 36 + 2.2 * Math.sin(v * T * 3 + u * T * 2)) * (.6 + .4 * Math.sin(v * T * 7 + u * T * 11));
    if (kind === 'fleece') return .5 + .25 * Math.sin(u * 48 * Math.PI + Math.sin(v * 20) * 2) * Math.sin(v * 44 * Math.PI) + (hash(x, y) - .5) * .5;
    return .5 + .22 * Math.sin(u * 32 * Math.PI) * Math.sin(v * 32 * Math.PI) + (hash(x, y) - .5) * .2;
}
/** Normal map from the height field (tangent space, RG = slope). */ function normalMap(kind, repeat, strength) {
    const size = 128, h = new Float32Array(size * size), data = new Uint8Array(size * size * 4);
    for(let y = 0; y < size; y++)for(let x = 0; x < size; x++)h[y * size + x] = height(kind, x / size, y / size, x, y);
    for(let y = 0; y < size; y++)for(let x = 0; x < size; x++){
        const at = (i, j)=>h[(j + size) % size * size + (i + size) % size];
        const dx = (at(x + 1, y) - at(x - 1, y)) * strength, dy = (at(x, y + 1) - at(x, y - 1)) * strength;
        const l = Math.hypot(dx, dy, 1);
        const i = (y * size + x) * 4;
        data[i] = Math.round((-dx / l * .5 + .5) * 255);
        data[i + 1] = Math.round((-dy / l * .5 + .5) * 255);
        data[i + 2] = Math.round((1 / l * .5 + .5) * 255);
        data[i + 3] = 255;
    }
    const t = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DataTexture"](data, size, size, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RGBAFormat"]);
    t.wrapS = t.wrapT = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RepeatWrapping"];
    t.repeat.set(...repeat);
    t.magFilter = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LinearFilter"];
    t.minFilter = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LinearMipmapLinearFilter"];
    t.generateMipmaps = true;
    t.anisotropy = 8;
    t.colorSpace = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NoColorSpace"];
    t.needsUpdate = true;
    return t;
}
const maps = {
    knit: normalMap('knit', [
        3.5,
        1.6
    ], 1.6),
    rib: normalMap('rib', [
        4,
        1
    ], 1.6),
    cloth: normalMap('cloth', [
        12,
        8
    ], 1.2),
    fleece: normalMap('fleece', [
        12,
        9
    ], .8),
    plush: normalMap('plush', [
        9,
        6
    ], .6),
    fur: normalMap('fur', [
        9,
        8
    ], 1.2)
};
const surfaceMaps = maps;
function Fabric({ color, knit = false, kind = knit ? 'knit' : 'cloth', sheen, vertexColors = false }) {
    const yarn = kind === 'knit' || kind === 'rib';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshPhysicalMaterial", {
        color: color,
        vertexColors: vertexColors,
        roughness: yarn ? .92 : .96,
        normalMap: maps[kind],
        normalScale: yarn ? [
            .85,
            .85
        ] : kind === 'fleece' ? [
            .5,
            .5
        ] : kind === 'plush' ? [
            .3,
            .3
        ] : [
            .6,
            .6
        ],
        sheen: yarn ? .8 : .65,
        sheenRoughness: yarn ? .5 : .6,
        sheenColor: sheen ?? (yarn ? '#ffd98f' : '#e9d9ee')
    }, void 0, false, {
        fileName: "[project]/components/Fabric.tsx",
        lineNumber: 29,
        columnNumber: 9
    }, this);
}
_c = Fabric;
var _c;
__turbopack_context__.k.register(_c, "Fabric");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/Nest.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createNest",
    ()=>createNest,
    "default",
    ()=>Nest
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Fabric$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Fabric.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$character$2f$surfaceUV$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/character/surfaceUV.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$character$2f$SculptedModel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/character/SculptedModel.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
;
;
;
;
;
function createNest() {
    const g = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SphereGeometry"](1, 48, 32), p = g.attributes.position;
    for(let i = 0; i < p.count; i++){
        const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
        const top = Math.max(0, y);
        const dip = Math.exp(-(x * x / .17 + z * z / .15)) * top;
        p.setXYZ(i, x * 2.02 + .08, (y - 1.15 * dip) * .63 + .32, z * 1.48 - .3);
    }
    g.computeVertexNormals();
    return g;
}
function SculptedNest({ color }) {
    _s();
    const node = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$character$2f$SculptedModel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBakedPart"])('Nest');
    const geometry = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "SculptedNest.useMemo[geometry]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$character$2f$surfaceUV$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sphericalUV"])(node, [
                .05,
                .3,
                -.25
            ])
    }["SculptedNest.useMemo[geometry]"], [
        node
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
        name: "Nest",
        geometry: geometry,
        position: node.position,
        scale: node.scale,
        castShadow: true,
        receiveShadow: true,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Fabric$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            color: color,
            kind: "fleece",
            vertexColors: true
        }, void 0, false, {
            fileName: "[project]/components/Nest.tsx",
            lineNumber: 16,
            columnNumber: 260
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/Nest.tsx",
        lineNumber: 16,
        columnNumber: 153
    }, this);
}
_s(SculptedNest, "8+xJyhBcKvFPrITLktTLk0NeGLY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$character$2f$SculptedModel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBakedPart"]
    ];
});
_c = SculptedNest;
let fallback = null;
function ProceduralNest({ color }) {
    _s1();
    const geometry = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ProceduralNest.useMemo[geometry]": ()=>fallback ??= createNest()
    }["ProceduralNest.useMemo[geometry]"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
        name: "Nest",
        geometry: geometry,
        castShadow: true,
        receiveShadow: true,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Fabric$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            color: color,
            kind: "fleece"
        }, void 0, false, {
            fileName: "[project]/components/Nest.tsx",
            lineNumber: 18,
            columnNumber: 174
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/Nest.tsx",
        lineNumber: 18,
        columnNumber: 111
    }, this);
}
_s1(ProceduralNest, "02hlve5eMynmluEywvGvnlLCucU=");
_c1 = ProceduralNest;
function Nest({ color = '#7b7986' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$character$2f$SculptedModel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BakedBoundary"], {
        fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ProceduralNest, {
            color: color
        }, void 0, false, {
            fileName: "[project]/components/Nest.tsx",
            lineNumber: 20,
            columnNumber: 97
        }, this),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SculptedNest, {
            color: color
        }, void 0, false, {
            fileName: "[project]/components/Nest.tsx",
            lineNumber: 20,
            columnNumber: 130
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/Nest.tsx",
        lineNumber: 20,
        columnNumber: 72
    }, this);
}
_c2 = Nest;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "SculptedNest");
__turbopack_context__.k.register(_c1, "ProceduralNest");
__turbopack_context__.k.register(_c2, "Nest");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/PerformanceProbe.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>PerformanceProbe
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export F as useFrame>");
var _s = __turbopack_context__.k.signature();
'use client';
;
;
function PerformanceProbe() {
    _s();
    const commits = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PerformanceProbe.useEffect": ()=>{
            commits.current++;
        }
    }["PerformanceProbe.useEffect"]);
    const frames = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]), elapsed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"])({
        "PerformanceProbe.useFrame": ({ gl, scene }, dt)=>{
            if (!location.search.includes('profile=1')) return;
            frames.current.push(dt * 1000);
            elapsed.current += dt;
            if (elapsed.current < 2) return;
            const materials = new Set();
            scene.traverse({
                "PerformanceProbe.useFrame": (object)=>{
                    if ('material' in object) {
                        const m = object.material;
                        for (const item of Array.isArray(m) ? m : [
                            m
                        ])materials.add(item);
                    }
                }
            }["PerformanceProbe.useFrame"]);
            const sorted = frames.current.sort({
                "PerformanceProbe.useFrame.sorted": (a, b)=>a - b
            }["PerformanceProbe.useFrame.sorted"]);
            gl.domElement.dataset.profile = JSON.stringify({
                materials: materials.size,
                reactCommits: commits.current,
                medianMs: sorted[Math.floor(sorted.length / 2)],
                p95Ms: sorted[Math.floor(sorted.length * .95)],
                calls: gl.info.render.calls,
                triangles: gl.info.render.triangles,
                geometries: gl.info.memory.geometries,
                textures: gl.info.memory.textures,
                programs: gl.info.programs?.length,
                dpr: gl.getPixelRatio(),
                frames: sorted.length
            });
            frames.current = [];
            elapsed.current = 0;
        }
    }["PerformanceProbe.useFrame"]);
    return null;
}
_s(PerformanceProbe, "Er7PXovpHAFVphQNuZbiLGSZLRM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"]
    ];
});
_c = PerformanceProbe;
var _c;
__turbopack_context__.k.register(_c, "PerformanceProbe");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/Room.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Room
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export F as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export D as useThree>");
var __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$composition$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/character/composition.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$interaction$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/interaction.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Backdrop$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Backdrop.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Atmosphere$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Atmosphere.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Line$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/core/Line.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/core/Text.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Shapes$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Shapes.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Nest$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Nest.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$character$2f$Cat$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/character/Cat.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
;
;
;
;
// Self-hosted font: avoids drei/troika's default third-party CDN font lookup.
const roomFont = '/fonts/nunito-sans-600.ttf';
/** The sticky note keeps score of how hard the visitor has been poking, and never improves. */ const NOTE = [
    'later.',
    'still later.',
    'tomorrow.'
];
;
;
;
function Plant({ position }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        position: position,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("cylinderGeometry", {
                        args: [
                            .19,
                            .13,
                            .34,
                            24
                        ]
                    }, void 0, false, {
                        fileName: "[project]/components/Room.tsx",
                        lineNumber: 16,
                        columnNumber: 102
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                        color: "#b3a79d",
                        roughness: 1
                    }, void 0, false, {
                        fileName: "[project]/components/Room.tsx",
                        lineNumber: 16,
                        columnNumber: 145
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Room.tsx",
                lineNumber: 16,
                columnNumber: 96
            }, this),
            [
                -1,
                0,
                1
            ].map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Line$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Line"], {
                            points: [
                                [
                                    0,
                                    .1,
                                    0
                                ],
                                [
                                    s * .2,
                                    .55,
                                    0
                                ],
                                [
                                    s * .35,
                                    .85,
                                    .02
                                ]
                            ],
                            color: "#6d7567",
                            lineWidth: 2
                        }, void 0, false, {
                            fileName: "[project]/components/Room.tsx",
                            lineNumber: 16,
                            columnNumber: 239
                        }, this),
                        [
                            0,
                            1,
                            2
                        ].map((i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Shapes$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Pebble"], {
                                position: [
                                    s * .15 + (i % 2 ? .1 : -.08),
                                    .3 + i * .2,
                                    .04
                                ],
                                scale: [
                                    .13,
                                    .22,
                                    .035
                                ],
                                rotation: [
                                    0,
                                    0,
                                    s * .6 + (i % 2 ? .5 : -.5)
                                ],
                                color: "#808d79"
                            }, i, false, {
                                fileName: "[project]/components/Room.tsx",
                                lineNumber: 16,
                                columnNumber: 341
                            }, this))
                    ]
                }, s, true, {
                    fileName: "[project]/components/Room.tsx",
                    lineNumber: 16,
                    columnNumber: 224
                }, this))
        ]
    }, void 0, true, {
        fileName: "[project]/components/Room.tsx",
        lineNumber: 16,
        columnNumber: 69
    }, this);
}
_c = Plant;
/** A floor fan aimed at nothing in particular and left there. The guard spins only while it is on. */ function Fan({ spin }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                position: [
                    0,
                    .045,
                    0
                ],
                castShadow: true,
                receiveShadow: true,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("cylinderGeometry", {
                        args: [
                            .3,
                            .36,
                            .09,
                            24
                        ]
                    }, void 0, false, {
                        fileName: "[project]/components/Room.tsx",
                        lineNumber: 19,
                        columnNumber: 55
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                        color: "#8d8789",
                        roughness: .85
                    }, void 0, false, {
                        fileName: "[project]/components/Room.tsx",
                        lineNumber: 19,
                        columnNumber: 97
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Room.tsx",
                lineNumber: 19,
                columnNumber: 2
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                position: [
                    0,
                    .5,
                    0
                ],
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("cylinderGeometry", {
                        args: [
                            .045,
                            .055,
                            .82,
                            12
                        ]
                    }, void 0, false, {
                        fileName: "[project]/components/Room.tsx",
                        lineNumber: 20,
                        columnNumber: 28
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                        color: "#8d8789",
                        roughness: .85
                    }, void 0, false, {
                        fileName: "[project]/components/Room.tsx",
                        lineNumber: 20,
                        columnNumber: 73
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Room.tsx",
                lineNumber: 20,
                columnNumber: 2
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                position: [
                    0,
                    .95,
                    .07
                ],
                rotation: [
                    -.14,
                    0,
                    0
                ],
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                        ref: spin,
                        children: [
                            0,
                            1,
                            2
                        ].map((i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                                rotation: [
                                    0,
                                    0,
                                    i * 2.0944
                                ],
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circleGeometry", {
                                        args: [
                                            .27,
                                            14,
                                            0,
                                            1.45
                                        ]
                                    }, void 0, false, {
                                        fileName: "[project]/components/Room.tsx",
                                        lineNumber: 22,
                                        columnNumber: 77
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                        color: "#d6d0d0",
                                        roughness: .75,
                                        side: 2
                                    }, void 0, false, {
                                        fileName: "[project]/components/Room.tsx",
                                        lineNumber: 22,
                                        columnNumber: 117
                                    }, this)
                                ]
                            }, i, true, {
                                fileName: "[project]/components/Room.tsx",
                                lineNumber: 22,
                                columnNumber: 37
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/Room.tsx",
                        lineNumber: 22,
                        columnNumber: 3
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                        position: [
                            0,
                            0,
                            -.04
                        ],
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circleGeometry", {
                                args: [
                                    .08,
                                    14
                                ]
                            }, void 0, false, {
                                fileName: "[project]/components/Room.tsx",
                                lineNumber: 23,
                                columnNumber: 31
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                color: "#9b9497",
                                roughness: .7
                            }, void 0, false, {
                                fileName: "[project]/components/Room.tsx",
                                lineNumber: 23,
                                columnNumber: 64
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Room.tsx",
                        lineNumber: 23,
                        columnNumber: 3
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("torusGeometry", {
                                args: [
                                    .31,
                                    .022,
                                    6,
                                    26
                                ]
                            }, void 0, false, {
                                fileName: "[project]/components/Room.tsx",
                                lineNumber: 24,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                color: "#b0aaac",
                                roughness: .6,
                                metalness: .18
                            }, void 0, false, {
                                fileName: "[project]/components/Room.tsx",
                                lineNumber: 24,
                                columnNumber: 48
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Room.tsx",
                        lineNumber: 24,
                        columnNumber: 3
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Room.tsx",
                lineNumber: 21,
                columnNumber: 2
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Room.tsx",
        lineNumber: 18,
        columnNumber: 58
    }, this);
}
_c1 = Fan;
/** Dropped face down on the fabric, the way it was put down. Its placement is the one spot on the
 * nest that is inside both the desktop and the phone frustum; turning it over never lasts. */ function Phone({ flip, up }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        ref: flip,
        rotation: [
            0,
            0,
            Math.PI
        ],
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                castShadow: true,
                receiveShadow: true,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("boxGeometry", {
                        args: [
                            .3,
                            .022,
                            .6
                        ]
                    }, void 0, false, {
                        fileName: "[project]/components/Room.tsx",
                        lineNumber: 30,
                        columnNumber: 33
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                        color: "#55505a",
                        roughness: .5
                    }, void 0, false, {
                        fileName: "[project]/components/Room.tsx",
                        lineNumber: 30,
                        columnNumber: 67
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Room.tsx",
                lineNumber: 30,
                columnNumber: 2
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                position: [
                    0,
                    .013,
                    0
                ],
                rotation: [
                    -Math.PI / 2,
                    0,
                    0
                ],
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("planeGeometry", {
                        args: [
                            .25,
                            .53
                        ]
                    }, void 0, false, {
                        fileName: "[project]/components/Room.tsx",
                        lineNumber: 31,
                        columnNumber: 58
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                        color: "#c9d2da",
                        emissive: "#9fb6cd",
                        emissiveIntensity: up ? 1.8 : 0,
                        roughness: .35
                    }, void 0, false, {
                        fileName: "[project]/components/Room.tsx",
                        lineNumber: 31,
                        columnNumber: 91
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Room.tsx",
                lineNumber: 31,
                columnNumber: 2
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Room.tsx",
        lineNumber: 29,
        columnNumber: 74
    }, this);
}
_c2 = Phone;
function Book({ y, color }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        position: [
            -1.85,
            y,
            .75
        ],
        rotation: [
            0,
            y * .3,
            0
        ],
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Shapes$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SoftBox"], {
                scale: [
                    .9,
                    .16,
                    .65
                ],
                color: color
            }, void 0, false, {
                fileName: "[project]/components/Room.tsx",
                lineNumber: 33,
                columnNumber: 111
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Shapes$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SoftBox"], {
                position: [
                    0,
                    0,
                    .02
                ],
                scale: [
                    .83,
                    .11,
                    .65
                ],
                color: "#e4ddd0"
            }, void 0, false, {
                fileName: "[project]/components/Room.tsx",
                lineNumber: 33,
                columnNumber: 156
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Room.tsx",
        lineNumber: 33,
        columnNumber: 57
    }, this);
}
_c3 = Book;
function Room({ onObject, lampOn, catPulse, laptopOpen, noteStage, fanOn, phoneUp, reduced }) {
    _s();
    const size = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"])({
        "Room.useThree[size]": (s)=>s.size
    }["Room.useThree[size]"]);
    const compact = (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$composition$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["compactComposition"])(size.width / size.height);
    const cat = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null), spin = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null), flip = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null), lid = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null), pulse = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(10);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Room.useEffect": ()=>{
            if (catPulse) pulse.current = 0;
        }
    }["Room.useEffect"], [
        catPulse
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"])({
        "Room.useFrame": (_, dt)=>{
            pulse.current += dt;
            if (cat.current) cat.current.rotation.z = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].damp(cat.current.rotation.z, reduced ? 0 : Math.sin(Math.min(pulse.current, 1.6) * Math.PI / 1.6) * .055, 8, dt);
            if (spin.current && fanOn && !reduced) spin.current.rotation.z -= dt * 9;
            if (flip.current) flip.current.rotation.z = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].damp(flip.current.rotation.z, phoneUp ? 0 : Math.PI, reduced ? 40 : 9, dt);
            if (lid.current) lid.current.rotation.x = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].damp(lid.current.rotation.x, laptopOpen ? -.2 : -1.42, reduced ? 40 : 7, dt);
        }
    }["Room.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Backdrop$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/components/Room.tsx",
                lineNumber: 35,
                columnNumber: 1
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Atmosphere$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LampSpot"], {
                on: lampOn,
                position: [
                    1.95 - .5 * compact,
                    2.5,
                    -.5
                ],
                target: [
                    .2,
                    .2,
                    .6
                ]
            }, void 0, false, {
                fileName: "[project]/components/Room.tsx",
                lineNumber: 36,
                columnNumber: 1
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Atmosphere$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GlowPool"], {
                position: [
                    1.55 - .5 * compact,
                    2.05,
                    -1.9
                ],
                size: [
                    4.6,
                    4.2
                ],
                color: "#ffcf96",
                opacity: lampOn ? .2 : 0
            }, void 0, false, {
                fileName: "[project]/components/Room.tsx",
                lineNumber: 37,
                columnNumber: 1
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Atmosphere$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GlowPool"], {
                position: [
                    -2.7,
                    2.35,
                    -1.9
                ],
                size: [
                    3.6,
                    3.8
                ],
                color: "#e2e7e8",
                opacity: .16
            }, void 0, false, {
                fileName: "[project]/components/Room.tsx",
                lineNumber: 38,
                columnNumber: 1
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("pointLight", {
                position: [
                    -1.6,
                    1.3,
                    .4
                ],
                intensity: lampOn ? .5 : .1,
                color: "#ffd6a8",
                distance: 3.2
            }, void 0, false, {
                fileName: "[project]/components/Room.tsx",
                lineNumber: 39,
                columnNumber: 1
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Shapes$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SoftBox"], {
                position: [
                    -2.7,
                    2.4,
                    -1.87
                ],
                scale: [
                    2.2,
                    2.7,
                    .12
                ],
                color: "#8e8a86"
            }, void 0, false, {
                fileName: "[project]/components/Room.tsx",
                lineNumber: 40,
                columnNumber: 1
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Atmosphere$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WindowView"], {
                position: [
                    -2.7,
                    2.4,
                    -1.79
                ],
                size: [
                    1.98,
                    2.45
                ]
            }, void 0, false, {
                fileName: "[project]/components/Room.tsx",
                lineNumber: 40,
                columnNumber: 77
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Shapes$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SoftBox"], {
                position: [
                    -2.7,
                    2.4,
                    -1.65
                ],
                scale: [
                    .065,
                    2.5,
                    .1
                ],
                color: "#a7a0a0"
            }, void 0, false, {
                fileName: "[project]/components/Room.tsx",
                lineNumber: 41,
                columnNumber: 1
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Shapes$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SoftBox"], {
                position: [
                    -2.7,
                    2.4,
                    -1.65
                ],
                scale: [
                    2,
                    .065,
                    .1
                ],
                color: "#a7a0a0"
            }, void 0, false, {
                fileName: "[project]/components/Room.tsx",
                lineNumber: 41,
                columnNumber: 77
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Shapes$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SoftBox"], {
                position: [
                    -2.7,
                    1.1,
                    -1.6
                ],
                scale: [
                    2.3,
                    .12,
                    .4
                ],
                color: "#b8b2b1"
            }, void 0, false, {
                fileName: "[project]/components/Room.tsx",
                lineNumber: 41,
                columnNumber: 151
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Plant, {
                position: [
                    -3.65,
                    .25,
                    -.8
                ]
            }, void 0, false, {
                fileName: "[project]/components/Room.tsx",
                lineNumber: 42,
                columnNumber: 1
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                position: [
                    1.3,
                    2.1,
                    -1.62
                ],
                rotation: [
                    0,
                    0,
                    -.12
                ],
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Shapes$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SoftBox"], {
                        scale: [
                            .65,
                            .7,
                            .03
                        ],
                        color: "#dfd08a"
                    }, void 0, false, {
                        fileName: "[project]/components/Room.tsx",
                        lineNumber: 43,
                        columnNumber: 57
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Text"], {
                        font: roomFont,
                        position: [
                            0,
                            0,
                            .025
                        ],
                        fontSize: .13,
                        maxWidth: .55,
                        textAlign: "center",
                        color: "#655346",
                        children: NOTE[Math.min(noteStage, NOTE.length - 1)]
                    }, void 0, false, {
                        fileName: "[project]/components/Room.tsx",
                        lineNumber: 43,
                        columnNumber: 104
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Shapes$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SoftBox"], {
                        position: [
                            0,
                            .35,
                            .025
                        ],
                        scale: [
                            .17,
                            .1,
                            .015
                        ],
                        color: "#bdb6b8"
                    }, void 0, false, {
                        fileName: "[project]/components/Room.tsx",
                        lineNumber: 43,
                        columnNumber: 261
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Room.tsx",
                lineNumber: 43,
                columnNumber: 1
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Nest$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/components/Room.tsx",
                lineNumber: 44,
                columnNumber: 1
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$interaction$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["objectEvents"])('laptop', onObject),
                scale: 1 - .1 * compact,
                position: [
                    -.83 + .12 * compact,
                    -.165,
                    1.65 - .1 * compact
                ],
                rotation: [
                    0,
                    -.23,
                    0
                ],
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Shapes$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SoftBox"], {
                        scale: [
                            1.45,
                            .07,
                            .85
                        ],
                        color: "#6f6a71"
                    }, void 0, false, {
                        fileName: "[project]/components/Room.tsx",
                        lineNumber: 45,
                        columnNumber: 140
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Shapes$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SoftBox"], {
                        position: [
                            0,
                            .045,
                            -.12
                        ],
                        scale: [
                            1.16,
                            .015,
                            .38
                        ],
                        color: laptopOpen ? '#b4acb4' : '#6c686d'
                    }, void 0, false, {
                        fileName: "[project]/components/Room.tsx",
                        lineNumber: 45,
                        columnNumber: 189
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                        ref: lid,
                        position: [
                            0,
                            .08,
                            .35
                        ],
                        rotation: [
                            -.2,
                            0,
                            0
                        ],
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Shapes$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LaptopLid"], {}, void 0, false, {
                                fileName: "[project]/components/Room.tsx",
                                lineNumber: 45,
                                columnNumber: 348
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Text"], {
                                font: roomFont,
                                position: [
                                    .35,
                                    .3,
                                    .066
                                ],
                                fontSize: .2,
                                color: "#cdc7cb",
                                children: "e."
                            }, void 0, false, {
                                fileName: "[project]/components/Room.tsx",
                                lineNumber: 45,
                                columnNumber: 360
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Room.tsx",
                        lineNumber: 45,
                        columnNumber: 287
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Room.tsx",
                lineNumber: 45,
                columnNumber: 1
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                position: [
                    .38 * compact,
                    -.12,
                    -.1 * compact
                ],
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Book, {
                        y: 0,
                        color: "#8f8992"
                    }, void 0, false, {
                        fileName: "[project]/components/Room.tsx",
                        lineNumber: 47,
                        columnNumber: 50
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Book, {
                        y: .19,
                        color: "#7b747a"
                    }, void 0, false, {
                        fileName: "[project]/components/Room.tsx",
                        lineNumber: 47,
                        columnNumber: 79
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Book, {
                        y: .38,
                        color: "#bdb09f"
                    }, void 0, false, {
                        fileName: "[project]/components/Room.tsx",
                        lineNumber: 47,
                        columnNumber: 110
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                        name: "Mug",
                        position: [
                            -1.62,
                            .655,
                            .6
                        ],
                        rotation: [
                            0,
                            .12,
                            0
                        ],
                        scale: .85,
                        ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$interaction$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["objectEvents"])('mug', onObject),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("cylinderGeometry", {
                                        args: [
                                            .2,
                                            .17,
                                            .36,
                                            32
                                        ]
                                    }, void 0, false, {
                                        fileName: "[project]/components/Room.tsx",
                                        lineNumber: 47,
                                        columnNumber: 259
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                        color: "#f1d6be",
                                        roughness: .85
                                    }, void 0, false, {
                                        fileName: "[project]/components/Room.tsx",
                                        lineNumber: 47,
                                        columnNumber: 301
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/Room.tsx",
                                lineNumber: 47,
                                columnNumber: 253
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                                position: [
                                    0,
                                    .183,
                                    0
                                ],
                                rotation: [
                                    -Math.PI / 2,
                                    0,
                                    0
                                ],
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circleGeometry", {
                                        args: [
                                            .17,
                                            32
                                        ]
                                    }, void 0, false, {
                                        fileName: "[project]/components/Room.tsx",
                                        lineNumber: 47,
                                        columnNumber: 419
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                        color: "#8a7b72",
                                        roughness: 1
                                    }, void 0, false, {
                                        fileName: "[project]/components/Room.tsx",
                                        lineNumber: 47,
                                        columnNumber: 452
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/Room.tsx",
                                lineNumber: 47,
                                columnNumber: 363
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                                position: [
                                    .2,
                                    .02,
                                    0
                                ],
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("torusGeometry", {
                                        args: [
                                            .11,
                                            .035,
                                            10,
                                            24
                                        ]
                                    }, void 0, false, {
                                        fileName: "[project]/components/Room.tsx",
                                        lineNumber: 47,
                                        columnNumber: 540
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                        color: "#f1d6be",
                                        roughness: .85
                                    }, void 0, false, {
                                        fileName: "[project]/components/Room.tsx",
                                        lineNumber: 47,
                                        columnNumber: 580
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/Room.tsx",
                                lineNumber: 47,
                                columnNumber: 512
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Text"], {
                                font: roomFont,
                                position: [
                                    0,
                                    0,
                                    .2
                                ],
                                fontSize: .16,
                                color: "#594657",
                                children: "e."
                            }, void 0, false, {
                                fileName: "[project]/components/Room.tsx",
                                lineNumber: 47,
                                columnNumber: 642
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Room.tsx",
                        lineNumber: 47,
                        columnNumber: 141
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Room.tsx",
                lineNumber: 47,
                columnNumber: 1
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$interaction$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["objectEvents"])('lamp', onObject),
                position: [
                    2.4 - .5 * compact,
                    0,
                    -.65
                ],
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("cylinderGeometry", {
                                args: [
                                    .36,
                                    .4,
                                    .14,
                                    32
                                ]
                            }, void 0, false, {
                                fileName: "[project]/components/Room.tsx",
                                lineNumber: 48,
                                columnNumber: 84
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                color: "#7b7478"
                            }, void 0, false, {
                                fileName: "[project]/components/Room.tsx",
                                lineNumber: 48,
                                columnNumber: 126
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Room.tsx",
                        lineNumber: 48,
                        columnNumber: 78
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                        position: [
                            0,
                            1.25,
                            0
                        ],
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("cylinderGeometry", {
                                args: [
                                    .045,
                                    .055,
                                    2.5,
                                    16
                                ]
                            }, void 0, false, {
                                fileName: "[project]/components/Room.tsx",
                                lineNumber: 48,
                                columnNumber: 200
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                color: "#776c70",
                                roughness: .82
                            }, void 0, false, {
                                fileName: "[project]/components/Room.tsx",
                                lineNumber: 48,
                                columnNumber: 245
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Room.tsx",
                        lineNumber: 48,
                        columnNumber: 172
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                        position: [
                            -.23,
                            2.62,
                            0
                        ],
                        rotation: [
                            0,
                            0,
                            .87
                        ],
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("cylinderGeometry", {
                                args: [
                                    .047,
                                    .047,
                                    .65,
                                    16
                                ]
                            }, void 0, false, {
                                fileName: "[project]/components/Room.tsx",
                                lineNumber: 48,
                                columnNumber: 359
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                color: "#776c70",
                                roughness: .82
                            }, void 0, false, {
                                fileName: "[project]/components/Room.tsx",
                                lineNumber: 48,
                                columnNumber: 404
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Room.tsx",
                        lineNumber: 48,
                        columnNumber: 307
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                        position: [
                            -.5,
                            2.75,
                            0
                        ],
                        rotation: [
                            -.5,
                            0,
                            -.48
                        ],
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("cylinderGeometry", {
                                        args: [
                                            .27,
                                            .44,
                                            .55,
                                            40,
                                            1,
                                            true
                                        ]
                                    }, void 0, false, {
                                        fileName: "[project]/components/Room.tsx",
                                        lineNumber: 48,
                                        columnNumber: 527
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                        color: "#8e868b",
                                        side: 2
                                    }, void 0, false, {
                                        fileName: "[project]/components/Room.tsx",
                                        lineNumber: 48,
                                        columnNumber: 577
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/Room.tsx",
                                lineNumber: 48,
                                columnNumber: 521
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                                position: [
                                    0,
                                    -.26,
                                    0
                                ],
                                rotation: [
                                    -Math.PI / 2,
                                    0,
                                    0
                                ],
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circleGeometry", {
                                        args: [
                                            .42,
                                            40
                                        ]
                                    }, void 0, false, {
                                        fileName: "[project]/components/Room.tsx",
                                        lineNumber: 48,
                                        columnNumber: 688
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                        color: "#fff1c5",
                                        emissive: "#ffc77b",
                                        emissiveIntensity: lampOn ? 1.3 : 0
                                    }, void 0, false, {
                                        fileName: "[project]/components/Room.tsx",
                                        lineNumber: 48,
                                        columnNumber: 721
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/Room.tsx",
                                lineNumber: 48,
                                columnNumber: 632
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("pointLight", {
                                position: [
                                    0,
                                    -.4,
                                    .1
                                ],
                                intensity: lampOn ? 4 : 0,
                                color: "#ffcc93",
                                distance: 5
                            }, void 0, false, {
                                fileName: "[project]/components/Room.tsx",
                                lineNumber: 48,
                                columnNumber: 819
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Room.tsx",
                        lineNumber: 48,
                        columnNumber: 466
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Room.tsx",
                lineNumber: 48,
                columnNumber: 1
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                position: [
                    -2 + .4 * compact,
                    -.2,
                    1.45
                ],
                ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$interaction$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["objectEvents"])('fan', onObject),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Fan, {
                    spin: spin
                }, void 0, false, {
                    fileName: "[project]/components/Room.tsx",
                    lineNumber: 49,
                    columnNumber: 78
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/Room.tsx",
                lineNumber: 49,
                columnNumber: 1
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                position: [
                    .55,
                    .53,
                    1.1
                ],
                rotation: [
                    .3,
                    .35,
                    0
                ],
                ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$interaction$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["objectEvents"])('phone', onObject),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Phone, {
                    flip: flip,
                    up: phoneUp
                }, void 0, false, {
                    fileName: "[project]/components/Room.tsx",
                    lineNumber: 50,
                    columnNumber: 91
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/Room.tsx",
                lineNumber: 50,
                columnNumber: 1
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$character$2f$Cat$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                ref: cat,
                ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$interaction$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["objectEvents"])('cat', onObject),
                ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$composition$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["catPlacement"])(compact)
            }, void 0, false, {
                fileName: "[project]/components/Room.tsx",
                lineNumber: 51,
                columnNumber: 1
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Room.tsx",
        lineNumber: 34,
        columnNumber: 989
    }, this);
}
_s(Room, "9hsDWwhifoq6SE2ROoLp2GyY7q0=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"]
    ];
});
_c4 = Room;
var _c, _c1, _c2, _c3, _c4;
__turbopack_context__.k.register(_c, "Plant");
__turbopack_context__.k.register(_c1, "Fan");
__turbopack_context__.k.register(_c2, "Phone");
__turbopack_context__.k.register(_c3, "Book");
__turbopack_context__.k.register(_c4, "Room");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/Scene.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Scene
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$react$2d$three$2d$fiber$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/react-three-fiber.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export D as useThree>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$ContactShadows$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/core/ContactShadows.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Sunken$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Sunken.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Room$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Room.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Atmosphere$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Atmosphere.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PerformanceProbe$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/PerformanceProbe.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$study$2f$Studio$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/study/Studio.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$composition$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/character/composition.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
;
;
const StableRoom = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["memo"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Room$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]);
_c = StableRoom;
// Inspection cameras (?view=eung|cat|floor) for close-up art review; read-only and ignored otherwise.
const inspection = {
    eung: {
        position: [
            .55,
            .45,
            3.3
        ],
        target: [
            .05,
            -.4,
            .2
        ]
    },
    cat: {
        position: [
            2.35,
            -.25,
            3.25
        ],
        target: [
            1.85,
            -.82,
            1.12
        ]
    },
    floor: {
        position: [
            .4,
            -1.17,
            6.2
        ],
        target: [
            .4,
            -1.1,
            0
        ]
    }
};
function Framing() {
    _s();
    const { camera, size } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Framing.useEffect": ()=>{
            const view = inspection[new URLSearchParams(location.search).get('view') ?? ''];
            const { position, target } = view ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$composition$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["roomFraming"])(size.width / size.height);
            camera.position.set(...position);
            camera.lookAt(...target);
            camera.updateProjectionMatrix();
        }
    }["Framing.useEffect"], [
        camera,
        size.width,
        size.height
    ]);
    return null;
}
_s(Framing, "awWTKhsWY2pqPq/xzZ11XCz2yo4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"]
    ];
});
_c1 = Framing;
function Ready({ onReady }) {
    _s1();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(onReady, [
        onReady
    ]);
    return null;
}
_s1(Ready, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c2 = Ready;
function Fallback({ onReady, speech }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "scene-fallback",
        role: "status",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Ready, {
                onReady: onReady
            }, void 0, false, {
                fileName: "[project]/components/Scene.tsx",
                lineNumber: 21,
                columnNumber: 123
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "The room is taking a screen break."
            }, void 0, false, {
                fileName: "[project]/components/Scene.tsx",
                lineNumber: 21,
                columnNumber: 149
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "Use “Explore the room” below to spend time with Eungi."
            }, void 0, false, {
                fileName: "[project]/components/Scene.tsx",
                lineNumber: 21,
                columnNumber: 190
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "fallback-dialogue",
                lang: speech.language,
                children: speech.text
            }, void 0, false, {
                fileName: "[project]/components/Scene.tsx",
                lineNumber: 21,
                columnNumber: 251
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Scene.tsx",
        lineNumber: 21,
        columnNumber: 77
    }, this);
}
_c3 = Fallback;
class SceneBoundary extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Component"] {
    state = {
        failed: false
    };
    static getDerivedStateFromError() {
        return {
            failed: true
        };
    }
    render() {
        return this.state.failed ? this.props.fallback : this.props.children;
    }
}
function Scene(props) {
    _s2();
    const [supported, setSupported] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Scene.useEffect": ()=>{
            try {
                if (("TURBOPACK compile-time value", "development") === 'development' && new URLSearchParams(location.search).has('noWebGL')) {
                    setSupported(false);
                    return;
                }
                const canvas = document.createElement('canvas');
                const context = canvas.getContext('webgl2') || canvas.getContext('webgl');
                setSupported(!!context);
                context?.getExtension('WEBGL_lose_context')?.loseContext();
            } catch  {
                setSupported(false);
            }
        }
    }["Scene.useEffect"], []);
    // Neutral studio inspection is development-only (see study/Studio.tsx).
    const [studio] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "Scene.useState": ()=>("TURBOPACK compile-time value", "development") === 'development' && typeof location !== 'undefined' ? new URLSearchParams(location.search).get('studio') : null
    }["Scene.useState"]);
    const fallback = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Fallback, {
        onReady: props.onReady,
        speech: props.speech
    }, void 0, false, {
        fileName: "[project]/components/Scene.tsx",
        lineNumber: 28,
        columnNumber: 17
    }, this);
    if (supported === null) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "scene-loading",
        role: "status",
        children: "settling in…"
    }, void 0, false, {
        fileName: "[project]/components/Scene.tsx",
        lineNumber: 29,
        columnNumber: 29
    }, this);
    if (!supported) return fallback;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SceneBoundary, {
        fallback: fallback,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$react$2d$three$2d$fiber$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Canvas"], {
            shadows: {
                type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PCFSoftShadowMap"]
            },
            dpr: [
                1,
                1.5
            ],
            camera: {
                position: [
                    .3,
                    1.45,
                    7.4
                ],
                fov: 38
            },
            gl: {
                antialias: true,
                alpha: true
            },
            fallback: fallback,
            children: studio ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                position: [
                    0,
                    -1.1,
                    0
                ],
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
                    fallback: null,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$study$2f$Studio$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            subject: studio,
                            eung: props
                        }, void 0, false, {
                            fileName: "[project]/components/Scene.tsx",
                            lineNumber: 31,
                            columnNumber: 257
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Ready, {
                            onReady: props.onReady
                        }, void 0, false, {
                            fileName: "[project]/components/Scene.tsx",
                            lineNumber: 31,
                            columnNumber: 296
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/Scene.tsx",
                    lineNumber: 31,
                    columnNumber: 231
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/Scene.tsx",
                lineNumber: 31,
                columnNumber: 202
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Framing, {}, void 0, false, {
                        fileName: "[project]/components/Scene.tsx",
                        lineNumber: 31,
                        columnNumber: 350
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PerformanceProbe$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                        fileName: "[project]/components/Scene.tsx",
                        lineNumber: 31,
                        columnNumber: 360
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Atmosphere$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MoodEnvironment"], {
                        lampOn: props.lampOn
                    }, void 0, false, {
                        fileName: "[project]/components/Scene.tsx",
                        lineNumber: 31,
                        columnNumber: 379
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ambientLight", {
                        intensity: .42
                    }, void 0, false, {
                        fileName: "[project]/components/Scene.tsx",
                        lineNumber: 31,
                        columnNumber: 419
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("hemisphereLight", {
                        args: [
                            '#e2e4e0',
                            '#9c9188',
                            .62
                        ]
                    }, void 0, false, {
                        fileName: "[project]/components/Scene.tsx",
                        lineNumber: 31,
                        columnNumber: 450
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("directionalLight", {
                        position: [
                            -4.2,
                            3.2,
                            2.4
                        ],
                        intensity: .52,
                        color: "#e3e7e9"
                    }, void 0, false, {
                        fileName: "[project]/components/Scene.tsx",
                        lineNumber: 31,
                        columnNumber: 501
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("directionalLight", {
                        position: [
                            4,
                            5,
                            3
                        ],
                        intensity: props.lampOn ? .16 : 0,
                        color: "#ffd9ad"
                    }, void 0, false, {
                        fileName: "[project]/components/Scene.tsx",
                        lineNumber: 31,
                        columnNumber: 578
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("pointLight", {
                        position: [
                            -2.5,
                            1.3,
                            -1.1
                        ],
                        intensity: 2.2,
                        color: "#dde6ea",
                        distance: 6
                    }, void 0, false, {
                        fileName: "[project]/components/Scene.tsx",
                        lineNumber: 31,
                        columnNumber: 663
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                        position: [
                            0,
                            -1.1,
                            0
                        ],
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
                                fallback: null,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Sunken$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        phase: props.phase,
                                        mood: props.mood,
                                        speech: props.speech,
                                        speechTarget: props.speechTarget,
                                        reduced: props.reduced,
                                        onObject: props.onObject,
                                        activity: props.activity,
                                        clicks: props.clicks,
                                        attention: props.attention,
                                        onPull: props.onPull,
                                        pullPulse: props.pullPulse,
                                        fanOn: props.fanOn
                                    }, void 0, false, {
                                        fileName: "[project]/components/Scene.tsx",
                                        lineNumber: 31,
                                        columnNumber: 803
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(StableRoom, {
                                        onObject: props.onObject,
                                        lampOn: props.lampOn,
                                        catPulse: props.catPulse,
                                        laptopOpen: props.laptopOpen,
                                        noteStage: props.noteStage,
                                        fanOn: props.fanOn,
                                        phoneUp: props.phoneUp,
                                        reduced: props.reduced
                                    }, void 0, false, {
                                        fileName: "[project]/components/Scene.tsx",
                                        lineNumber: 31,
                                        columnNumber: 1102
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Ready, {
                                        onReady: props.onReady
                                    }, void 0, false, {
                                        fileName: "[project]/components/Scene.tsx",
                                        lineNumber: 31,
                                        columnNumber: 1315
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/Scene.tsx",
                                lineNumber: 31,
                                columnNumber: 777
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$ContactShadows$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ContactShadows"], {
                                frames: 1,
                                position: [
                                    0,
                                    -.19,
                                    0
                                ],
                                opacity: .48,
                                scale: 12,
                                blur: 3.5,
                                far: 4
                            }, void 0, false, {
                                fileName: "[project]/components/Scene.tsx",
                                lineNumber: 31,
                                columnNumber: 1358
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Scene.tsx",
                        lineNumber: 31,
                        columnNumber: 748
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Scene.tsx",
                lineNumber: 31,
                columnNumber: 348
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/Scene.tsx",
            lineNumber: 31,
            columnNumber: 44
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/Scene.tsx",
        lineNumber: 31,
        columnNumber: 9
    }, this);
}
_s2(Scene, "8eLiffcSiV4ZdIwdwtoSW5EEXwc=");
_c4 = Scene;
var _c, _c1, _c2, _c3, _c4;
__turbopack_context__.k.register(_c, "StableRoom");
__turbopack_context__.k.register(_c1, "Framing");
__turbopack_context__.k.register(_c2, "Ready");
__turbopack_context__.k.register(_c3, "Fallback");
__turbopack_context__.k.register(_c4, "Scene");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/Scene.tsx [app-client] (ecmascript, next/dynamic entry)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/components/Scene.tsx [app-client] (ecmascript)"));
}),
"[project]/components/Shapes.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Cushion",
    ()=>Cushion,
    "LaptopLid",
    ()=>LaptopLid,
    "Pebble",
    ()=>Pebble,
    "Shell",
    ()=>Shell,
    "SoftBox",
    ()=>SoftBox
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$utils$2f$BufferGeometryUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/examples/jsm/utils/BufferGeometryUtils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Fabric$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Fabric.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$RoundedBox$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/core/RoundedBox.js [app-client] (ecmascript)");
;
;
;
;
;
const pebbleGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SphereGeometry"](1, 48, 32);
// Shared rounded shell: softened square profile, not a box or a perfect sphere.
const shellGeometry = pebbleGeometry.clone();
const shellPosition = shellGeometry.attributes.position;
for(let i = 0; i < shellPosition.count; i++){
    const round = (v, power)=>Math.sign(v) * Math.pow(Math.abs(v), power);
    shellPosition.setXYZ(i, round(shellPosition.getX(i), .72), round(shellPosition.getY(i), .72), round(shellPosition.getZ(i), .9));
}
shellGeometry.computeVertexNormals();
function Shell({ color = '#f4e5d1', ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
        castShadow: true,
        receiveShadow: true,
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("primitive", {
                attach: "geometry",
                object: shellGeometry
            }, void 0, false, {
                fileName: "[project]/components/Shapes.tsx",
                lineNumber: 15,
                columnNumber: 138
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                color: color,
                roughness: .78
            }, void 0, false, {
                fileName: "[project]/components/Shapes.tsx",
                lineNumber: 15,
                columnNumber: 191
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Shapes.tsx",
        lineNumber: 15,
        columnNumber: 96
    }, this);
}
_c = Shell;
function Pebble({ color = '#eee0cc', ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
        castShadow: true,
        receiveShadow: true,
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("primitive", {
                attach: "geometry",
                object: pebbleGeometry
            }, void 0, false, {
                fileName: "[project]/components/Shapes.tsx",
                lineNumber: 17,
                columnNumber: 139
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                color: color,
                roughness: .88,
                onBeforeCompile: (shader)=>{
                    shader.fragmentShader = shader.fragmentShader.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor *= 0.96 + 0.04 * sin(vViewPosition.x * 220.0) * sin(vViewPosition.y * 220.0);');
                }
            }, void 0, false, {
                fileName: "[project]/components/Shapes.tsx",
                lineNumber: 17,
                columnNumber: 193
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Shapes.tsx",
        lineNumber: 17,
        columnNumber: 97
    }, this);
}
_c1 = Pebble;
function SoftBox({ position = [
    0,
    0,
    0
], scale = [
    1,
    1,
    1
], color = '#eee0cc' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$RoundedBox$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoundedBox"], {
        args: scale,
        radius: Math.min(...scale) * .35,
        smoothness: 4,
        position: position,
        castShadow: true,
        receiveShadow: true,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
            color: color,
            roughness: .85
        }, void 0, false, {
            fileName: "[project]/components/Shapes.tsx",
            lineNumber: 18,
            columnNumber: 278
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/Shapes.tsx",
        lineNumber: 18,
        columnNumber: 161
    }, this);
}
_c2 = SoftBox;
function Cushion({ color = '#b09aaf', ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
        castShadow: true,
        receiveShadow: true,
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("primitive", {
                attach: "geometry",
                object: pebbleGeometry
            }, void 0, false, {
                fileName: "[project]/components/Shapes.tsx",
                lineNumber: 20,
                columnNumber: 140
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Fabric$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                color: color
            }, void 0, false, {
                fileName: "[project]/components/Shapes.tsx",
                lineNumber: 20,
                columnNumber: 194
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Shapes.tsx",
        lineNumber: 20,
        columnNumber: 98
    }, this);
}
_c3 = Cushion;
const lidShape = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Shape"]();
const w = .725, h = .46, r = .12;
lidShape.moveTo(-w + r, -h);
lidShape.lineTo(w - r, -h);
lidShape.quadraticCurveTo(w, -h, w, -h + r);
lidShape.lineTo(w, h - r);
lidShape.quadraticCurveTo(w, h, w - r, h);
lidShape.lineTo(-w + r, h);
lidShape.quadraticCurveTo(-w, h, -w, h - r);
lidShape.lineTo(-w, -h + r);
lidShape.quadraticCurveTo(-w, -h, -w + r, -h);
const lidGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ExtrudeGeometry"](lidShape, {
    depth: .045,
    bevelEnabled: true,
    bevelThickness: .012,
    bevelSize: .012,
    bevelSegments: 3,
    curveSegments: 8
});
/** Brushed-aluminium lid with the reference's stickers: a sleepy cloud and a round "e." badge (text added by Room). */ const cloudGeometry = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$utils$2f$BufferGeometryUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mergeGeometries"])([
    [
        -.09,
        0,
        .075
    ],
    [
        0,
        .035,
        .09
    ],
    [
        .09,
        0,
        .075
    ],
    [
        0,
        -.02,
        .1
    ]
].map(([x, y, r])=>{
    const g = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SphereGeometry"](1, 20, 12);
    g.scale(r * 1.25, r, .008);
    g.translate(x, y, 0);
    return g;
}));
function LaptopLid() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                position: [
                    0,
                    .46,
                    0
                ],
                castShadow: true,
                receiveShadow: true,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("primitive", {
                        attach: "geometry",
                        object: lidGeometry
                    }, void 0, false, {
                        fileName: "[project]/components/Shapes.tsx",
                        lineNumber: 27,
                        columnNumber: 95
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshPhysicalMaterial", {
                        color: "#6b666e",
                        metalness: .3,
                        roughness: .46,
                        clearcoat: .2,
                        clearcoatRoughness: .5
                    }, void 0, false, {
                        fileName: "[project]/components/Shapes.tsx",
                        lineNumber: 27,
                        columnNumber: 146
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Shapes.tsx",
                lineNumber: 27,
                columnNumber: 43
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                position: [
                    -.18,
                    .6,
                    .062
                ],
                geometry: cloudGeometry,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                    color: "#d8d3d6",
                    roughness: .6
                }, void 0, false, {
                    fileName: "[project]/components/Shapes.tsx",
                    lineNumber: 27,
                    columnNumber: 319
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/Shapes.tsx",
                lineNumber: 27,
                columnNumber: 262
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                position: [
                    .35,
                    .3,
                    .061
                ],
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circleGeometry", {
                        args: [
                            .16,
                            40
                        ]
                    }, void 0, false, {
                        fileName: "[project]/components/Shapes.tsx",
                        lineNumber: 27,
                        columnNumber: 411
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                        color: "#d8d3d6",
                        roughness: .6
                    }, void 0, false, {
                        fileName: "[project]/components/Shapes.tsx",
                        lineNumber: 27,
                        columnNumber: 444
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Shapes.tsx",
                lineNumber: 27,
                columnNumber: 380
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Shapes.tsx",
        lineNumber: 27,
        columnNumber: 36
    }, this);
}
_c4 = LaptopLid;
var _c, _c1, _c2, _c3, _c4;
__turbopack_context__.k.register(_c, "Shell");
__turbopack_context__.k.register(_c1, "Pebble");
__turbopack_context__.k.register(_c2, "SoftBox");
__turbopack_context__.k.register(_c3, "Cushion");
__turbopack_context__.k.register(_c4, "LaptopLid");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/SpatialSpeech.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SpatialSpeech
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export F as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$speech$2d$layout$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/character/speech-layout.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
function SpatialSpeech({ speech, target, offset = [
    0,
    -.25,
    .72
], half = 1.05, top = 1.45 }) {
    _s();
    const anchor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null), point = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]()), edge = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]()), height = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(40);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SpatialSpeech.useEffect": ()=>{
            const el = target.current;
            if (!el) return;
            const observer = new ResizeObserver({
                "SpatialSpeech.useEffect": ()=>{
                    height.current = el.offsetHeight;
                }
            }["SpatialSpeech.useEffect"]);
            observer.observe(el);
            return ({
                "SpatialSpeech.useEffect": ()=>observer.disconnect()
            })["SpatialSpeech.useEffect"];
        }
    }["SpatialSpeech.useEffect"], [
        target
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"])({
        "SpatialSpeech.useFrame": ({ camera, size })=>{
            const el = target.current, group = anchor.current;
            if (!group || !el) return;
            group.getWorldPosition(point.current);
            point.current.project(camera);
            const x = (point.current.x + 1) * size.width / 2, y = (1 - point.current.y) * size.height / 2;
            edge.current.set(-half, 0, 0);
            group.localToWorld(edge.current).project(camera);
            const left = (edge.current.x + 1) * size.width / 2;
            edge.current.set(half, 0, 0);
            group.localToWorld(edge.current).project(camera);
            const right = (edge.current.x + 1) * size.width / 2;
            edge.current.set(0, top, 0);
            group.localToWorld(edge.current).project(camera);
            const headTop = (1 - edge.current.y) * size.height / 2;
            const layout = (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$speech$2d$layout$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["speechLayout"])(size.width, size.height, x, y, left, right, height.current, speech.side, headTop);
            el.dataset.stacked = String(layout.stacked);
            const visible = !!speech.text && Number.isFinite(layout.x) && point.current.z >= -1 && point.current.z <= 1;
            el.style.width = `${layout.width}px`;
            el.style.transform = `translate3d(${layout.x}px,${layout.y}px,0)`;
            el.style.visibility = visible ? 'visible' : 'hidden';
            el.dataset.mouthY = y.toFixed(1);
            el.dataset.x = layout.x.toFixed(1);
            el.dataset.y = layout.y.toFixed(1);
            el.dataset.visible = String(visible);
        }
    }["SpatialSpeech.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        ref: anchor,
        position: offset
    }, void 0, false, {
        fileName: "[project]/components/SpatialSpeech.tsx",
        lineNumber: 17,
        columnNumber: 9
    }, this);
}
_s(SpatialSpeech, "KoS/4KPjV3GRFIxdw2baS4Tvty4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"]
    ];
});
_c = SpatialSpeech;
var _c;
__turbopack_context__.k.register(_c, "SpatialSpeech");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/Sunken.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Sunken
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export F as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export D as useThree>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$character$2f$FurShells$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/character/FurShells.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$plush$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/character/plush.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Shapes$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Shapes.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Fabric$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Fabric.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SpatialSpeech$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/SpatialSpeech.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$character$2f$SculptedModel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/character/SculptedModel.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$character$2f$surfaceUV$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/character/surfaceUV.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$character$2f$PlushFace$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/character/PlushFace.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sunken$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/character/sunken.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$composition$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/character/composition.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$personality$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/character/personality.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$ambient$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/character/ambient.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/character/motion.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$expressions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/character/expressions.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
const P = __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$plush$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PLUSH"].momo;
const plushParams = {
    color: '#f0dcc2',
    vertexColors: true,
    roughness: .9,
    specularIntensity: .4,
    sheen: 1,
    sheenRoughness: P.sheenRoughness,
    sheenColor: '#fff6ea'
};
const plush = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshPhysicalMaterial"]({
    ...plushParams,
    normalMap: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Fabric$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["surfaceMaps"].plush,
    normalScale: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector2"](P.normal, P.normal)
});
const { eyeX, eyeY, mouthY } = __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sunken$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SUNKEN_FACE"];
const faceClear = [
    ...[
        -1,
        1
    ].map((s)=>new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector4"](s * eyeX, eyeY, (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sunken$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sunkenFacePoint"])(s * eyeX, eyeY), .22)),
    new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector4"](0, mouthY, (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sunken$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sunkenFacePoint"])(0, mouthY), .14)
];
/** Heavier lid line and more droop than the old robot: the eyes are the whole performance. */ const face = {
    surface: __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sunken$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sunkenFacePoint"],
    eyeX,
    eyeY,
    mouthY,
    eye: __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sunken$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SUNKEN_FACE"].eye,
    mouth: __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sunken$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SUNKEN_FACE"].mouth,
    style: {
        stroke: .13,
        droop: .3,
        rx: .62,
        ry: .44
    }
};
function SculptedSunken({ shells }) {
    _s();
    const node = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$character$2f$SculptedModel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBakedPart"])('SunkenBody');
    const geometry = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "SculptedSunken.useMemo[geometry]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$character$2f$surfaceUV$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sphericalUV"])(node, [
                .08,
                .95,
                0
            ])
    }["SculptedSunken.useMemo[geometry]"], [
        node
    ]);
    const fur = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "SculptedSunken.useMemo[fur]": ()=>({
                shells,
                length: P.length,
                density: 260,
                clear: faceClear,
                root: .96,
                rim: P.rim,
                strength: P.strength,
                scale: node.scale.clone(),
                offset: node.position.clone()
            })
    }["SculptedSunken.useMemo[fur]"], [
        node,
        shells
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                name: "SunkenBody",
                geometry: geometry,
                material: plush,
                position: node.position,
                scale: node.scale,
                castShadow: true,
                receiveShadow: true
            }, void 0, false, {
                fileName: "[project]/components/Sunken.tsx",
                lineNumber: 32,
                columnNumber: 11
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$character$2f$FurShells$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FurShells"], {
                geometry: geometry,
                params: plushParams,
                options: fur,
                position: node.position,
                scale: node.scale
            }, void 0, false, {
                fileName: "[project]/components/Sunken.tsx",
                lineNumber: 32,
                columnNumber: 142
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Sunken.tsx",
        lineNumber: 32,
        columnNumber: 9
    }, this);
}
_s(SculptedSunken, "apDPaRiYTkYowKRU/LhUuCZ3BSc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$character$2f$SculptedModel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBakedPart"]
    ];
});
_c = SculptedSunken;
function ProceduralSunken() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Shapes$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Pebble"], {
                position: __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sunken$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SUNKEN_CROWN"].c,
                scale: __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sunken$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SUNKEN_CROWN"].r,
                color: "#f0dcc2"
            }, void 0, false, {
                fileName: "[project]/components/Sunken.tsx",
                lineNumber: 34,
                columnNumber: 43
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Shapes$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Pebble"], {
                position: __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sunken$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SUNKEN_MASS"].c,
                scale: __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sunken$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SUNKEN_MASS"].r,
                color: "#f0dcc2"
            }, void 0, false, {
                fileName: "[project]/components/Sunken.tsx",
                lineNumber: 34,
                columnNumber: 117
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Sunken.tsx",
        lineNumber: 34,
        columnNumber: 36
    }, this);
}
_c1 = ProceduralSunken;
function Sunken({ phase, mood, speech, speechTarget, reduced, onObject, activity, clicks, attention, fanOn, onPull, pullPulse, pinnedLift }) {
    _s1();
    const gaze = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0), reactionTime = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(2), idleTime = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0), seed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(.5);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Sunken.useEffect": ()=>{
            reactionTime.current = 0;
        }
    }["Sunken.useEffect"], [
        activity
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Sunken.useEffect": ()=>{
            seed.current = Math.random();
        }
    }["Sunken.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Sunken.useEffect": ()=>{
            idleTime.current = 0;
        }
    }["Sunken.useEffect"], [
        activity,
        phase
    ]);
    const body = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null), sway = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const lift = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0), vel = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0), goal = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0), moved = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0), start = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        y: 0,
        base: 0
    }), sink = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const [dragging, setDragging] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Keyboard/menu pull: hold it up briefly, then let the same spring take it back down.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Sunken.useEffect": ()=>{
            if (!pullPulse) return;
            goal.current = __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sunken$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SUNKEN_LIFT"];
            const timer = setTimeout({
                "Sunken.useEffect.timer": ()=>{
                    goal.current = 0;
                }
            }["Sunken.useEffect.timer"], 900);
            return ({
                "Sunken.useEffect": ()=>clearTimeout(timer)
            })["Sunken.useEffect"];
        }
    }["Sunken.useEffect"], [
        pullPulse
    ]);
    const shells = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"])({
        "Sunken.useThree[shells]": (s)=>Math.max(0, P.shells - (s.size.width < 700 ? 1 : 0))
    }["Sunken.useThree[shells]"]);
    // Narrow viewports see a flat crescent unless more of the creature is above the fabric.
    const rise = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"])({
        "Sunken.useThree[rise]": (s)=>__TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sunken$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SUNKEN_RISE"] * (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$composition$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["compactComposition"])(s.size.width / s.size.height)
    }["Sunken.useThree[rise]"]);
    // Drag tracking lives on the window: the pointer leaves the small visible crown almost at once.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Sunken.useEffect": ()=>{
            if (!dragging) return;
            document.body.style.cursor = 'grabbing';
            // Keep holding it up and it says so; the hold then stands in for the line on release.
            let held = false;
            const holdTimer = setTimeout({
                "Sunken.useEffect.holdTimer": ()=>{
                    held = true;
                    onPull?.('hold');
                }
            }["Sunken.useEffect.holdTimer"], 1600);
            const move = {
                "Sunken.useEffect.move": (event)=>{
                    const d = (start.current.y - event.clientY) / window.innerHeight * 2.6;
                    moved.current = Math.max(moved.current, Math.abs(d));
                    goal.current = Math.max(0, Math.min(__TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sunken$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SUNKEN_LIFT"], start.current.base + d));
                }
            }["Sunken.useEffect.move"];
            const release = {
                "Sunken.useEffect.release": ()=>{
                    setDragging(false);
                    goal.current = 0;
                    if (moved.current > .05) onPull?.('pull');
                    else if (!held) onObject('eung');
                }
            }["Sunken.useEffect.release"];
            window.addEventListener('pointermove', move);
            window.addEventListener('pointerup', release);
            window.addEventListener('pointercancel', release);
            return ({
                "Sunken.useEffect": ()=>{
                    clearTimeout(holdTimer);
                    document.body.style.cursor = '';
                    window.removeEventListener('pointermove', move);
                    window.removeEventListener('pointerup', release);
                    window.removeEventListener('pointercancel', release);
                }
            })["Sunken.useEffect"];
        }
    }["Sunken.useEffect"], [
        dragging,
        onObject,
        onPull
    ]);
    const grab = (event)=>{
        event.stopPropagation();
        start.current = {
            y: event.nativeEvent.clientY,
            base: lift.current
        };
        moved.current = 0;
        setDragging(true);
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"])({
        "Sunken.useFrame": ({ clock, pointer }, delta)=>{
            const dt = Math.min(delta, .05), t = clock.elapsedTime;
            reactionTime.current += dt;
            idleTime.current += dt;
            if (pinnedLift !== undefined) {
                lift.current = pinnedLift;
                vel.current = 0;
            } else if (reduced) {
                lift.current = goal.current;
                vel.current = 0;
            } else if (dragging) {
                lift.current += (goal.current - lift.current) * Math.min(1, dt * 18);
                vel.current = 0;
            } else {
                // Underdamped spring back down: it never snaps, and it settles once before going still.
                vel.current += (goal.current - lift.current) * 22 * dt - vel.current * 5.4 * dt;
                lift.current += vel.current * dt;
                if (Math.abs(lift.current) < 5e-4 && Math.abs(vel.current) < 2e-3) {
                    lift.current = 0;
                    vel.current = 0;
                }
            }
            const glance = reduced ? 0 : phase === 'idle' ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$ambient$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ambientGaze"])(idleTime.current, seed.current) : attention;
            gaze.current = glance;
            const asleep = [
                'sleep',
                'rest',
                'doze',
                'drowsy'
            ].includes(phase);
            const pose = __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$expressions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["expressions"][mood];
            const tracking = !asleep && ![
                'one-eye',
                'hello'
            ].includes(phase);
            const ease = {
                "Sunken.useFrame.ease": (a, b, d = pose.duration)=>reduced ? b : (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$expressions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["blend"])(a, b, delta, phase === 'recover' ? 1 : d)
            }["Sunken.useFrame.ease"];
            const breath = reduced ? 0 : Math.sin(t * 1.2) * (asleep ? .6 : 1);
            // Withdrawal: the more a visitor pokes, the deeper it settles. The intensity decays on its own,
            // so this is read per frame rather than kept in React state, and it resurfaces if left alone.
            const since = activity > 0 ? Date.now() - activity : 0;
            sink.current = (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$expressions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["blend"])(sink.current, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sunken$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SUNKEN_SINK"] * (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$personality$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["withdrawal"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$personality$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["intensityAt"])(clicks, since)) / 3 + (fanOn ? .05 : 0), delta, 1.1, reduced);
            if (body.current) {
                // Boneless: lift stretches the mass and the spring's velocity squashes it on the way down.
                const s = 1 + .008 * breath + lift.current * .05 + vel.current * .03;
                body.current.position.y = __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sunken$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SUNKEN_POSE"].y + rise + lift.current - sink.current;
                body.current.scale.set(1 - (s - 1) * .55, s, 1 - (s - 1) * .55);
                body.current.rotation.x = ease(body.current.rotation.x, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sunken$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SUNKEN_POSE"].lean + (asleep ? .025 : 0));
                body.current.rotation.z = __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$sunken$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SUNKEN_POSE"].roll + vel.current * .05;
            }
            if (sway.current) {
                sway.current.rotation.y = ease(sway.current.rotation.y, tracking && !reduced ? (pointer.x * .14 + glance) * .34 * (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["reactionLead"])(reactionTime.current, 'head', reduced) + (mood === 'side-eye' ? .04 : 0) : 0);
                sway.current.rotation.x = ease(sway.current.rotation.x, asleep ? .03 : mood === 'curious' ? -.018 : tracking && !reduced ? -pointer.y * .018 : 0);
                sway.current.rotation.z = ease(sway.current.rotation.z, pose.tilt * .26 + (!reduced && phase === 'idle' && t % 23 > 21 ? Math.sin((t % 23 - 21) * Math.PI) * .013 : 0));
            }
        }
    }["Sunken.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        name: "Sunken",
        ref: body,
        onPointerDown: grab,
        onPointerOver: (event)=>{
            event.stopPropagation();
            document.body.style.cursor = 'grab';
        },
        onPointerOut: ()=>{
            if (!dragging) document.body.style.cursor = '';
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
            name: "Sway",
            ref: sway,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$character$2f$SculptedModel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BakedBoundary"], {
                    fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ProceduralSunken, {}, void 0, false, {
                        fileName: "[project]/components/Sunken.tsx",
                        lineNumber: 113,
                        columnNumber: 29
                    }, this),
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SculptedSunken, {
                        shells: shells
                    }, void 0, false, {
                        fileName: "[project]/components/Sunken.tsx",
                        lineNumber: 113,
                        columnNumber: 50
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/Sunken.tsx",
                    lineNumber: 113,
                    columnNumber: 4
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$character$2f$PlushFace$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ExpressionFace"], {
                    spec: face,
                    mood,
                    phase,
                    reduced,
                    gaze,
                    reactionAge: reactionTime
                }, void 0, false, {
                    fileName: "[project]/components/Sunken.tsx",
                    lineNumber: 114,
                    columnNumber: 4
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                    name: "SpeechAnchor",
                    position: [
                        0,
                        1.2,
                        .55
                    ],
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SpatialSpeech$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        speech: speech,
                        target: speechTarget,
                        offset: [
                            0,
                            0,
                            0
                        ],
                        half: .95,
                        top: .45
                    }, void 0, false, {
                        fileName: "[project]/components/Sunken.tsx",
                        lineNumber: 115,
                        columnNumber: 54
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/Sunken.tsx",
                    lineNumber: 115,
                    columnNumber: 4
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/Sunken.tsx",
            lineNumber: 112,
            columnNumber: 3
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/Sunken.tsx",
        lineNumber: 111,
        columnNumber: 9
    }, this);
}
_s1(Sunken, "RdZ2B1PhEsCJm/GV1SpuYd09HbY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"]
    ];
});
_c2 = Sunken;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "SculptedSunken");
__turbopack_context__.k.register(_c1, "ProceduralSunken");
__turbopack_context__.k.register(_c2, "Sunken");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/character/Cat.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export D as useThree>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$character$2f$FurShells$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/character/FurShells.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$plush$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/character/plush.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Fabric$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Fabric.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$character$2f$surfaceUV$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/character/surfaceUV.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$utils$2f$BufferGeometryUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/examples/jsm/utils/BufferGeometryUtils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$cat$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/character/cat.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$character$2f$PlushFace$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/character/PlushFace.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$character$2f$SculptedModel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/character/SculptedModel.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Shapes$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Shapes.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
;
;
;
;
/** Soft short fur: matte, directional strand normal map (along the body), bright velvet sheen rim. */ /** Short dense plush fur: velvet sheen, low specular, faint directional pile (preset: character/plush.ts). */ const P = __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$plush$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PLUSH"].cat;
const furParams = {
    color: '#fff8ef',
    vertexColors: true,
    roughness: .9,
    specularIntensity: .45,
    sheen: 1,
    sheenRoughness: P.sheenRoughness,
    sheenColor: '#ffffff'
};
const fur = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshPhysicalMaterial"]({
    ...furParams,
    normalMap: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Fabric$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["surfaceMaps"].fur,
    normalScale: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector2"](P.normal, P.normal)
});
/** Pile clears around the eyes, nose and mouth so the face stays crisp; slightly longer elsewhere. */ const catClear = (()=>{
    const [hx, hy] = __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$cat$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CAT_HEAD"];
    return [
        ...[
            -1,
            1
        ].map((s)=>new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector4"](hx + s * .15, hy, (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$cat$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["catFacePoint"])(hx + s * .15, hy), .11)),
        new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector4"](hx, hy - .075, (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$cat$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["catFacePoint"])(hx, hy - .075), .1)
    ];
})();
const ink = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
    color: '#4a3a46',
    roughness: .9
});
const contour = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
    color: '#c9bcc3',
    roughness: .9
});
const whisker = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
    color: '#8f868d',
    roughness: .6
});
const noseMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshPhysicalMaterial"]({
    color: '#e08e9b',
    roughness: .42,
    clearcoat: .4,
    clearcoatRoughness: .4
});
/**
 * Sleepy, unimpressed face, laid onto the sculpted face surface once. Asleep: heavy closed lid
 * strokes drooping at the outer corners. Awake (prototype for the future wake behaviour): the
 * shared plush shader eye on conforming patches, half-lidded, with opening/droop/tilt uniforms. Tubes add a small
 * lash flick, a faint flat upper-eye contour, the "ʌ" mouth and three fine whiskers per side;
 * the nose is a rounded triangle.
 */ function faceDetails() {
    const [hx, hy] = __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$cat$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CAT_HEAD"];
    const ink2 = [], shut = [], soft = [], hair = [];
    const on = (x, y, lift = .006)=>new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](x, y, (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$cat$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["catFacePoint"])(x, y) + lift);
    const along = (out, pts, r, seg = 16)=>out.push(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TubeGeometry"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CatmullRomCurve3"](pts), seg, r, 5, false));
    for (const s of [
        -1,
        1
    ]){
        const x0 = hx + s * .075, x1 = hx + s * .225, lid = (t)=>[
                x0 + (x1 - x0) * t,
                hy + .012 - .008 * Math.sin(t * Math.PI) - .018 * t * t
            ];
        along(shut, Array.from({
            length: 7
        }, (_, i)=>on(...lid(i / 6))), .0105);
        along(ink2, [
            on(x1, hy - .012),
            on(x1 + s * .014, hy - .022),
            on(x1 + s * .024, hy - .03)
        ], .0055, 6);
        along(soft, Array.from({
            length: 5
        }, (_, i)=>{
            const t = i / 4;
            return on(hx + s * (.1 + .08 * t), hy + .045 - .008 * t * t, .003);
        }), .0038, 10);
        along(ink2, [
            on(hx, hy - .062),
            on(hx, hy - .077),
            on(hx + s * .021, hy - .09),
            on(hx + s * .043, hy - .101)
        ], .0055, 10);
        for (const k of [
            -1,
            0,
            1
        ]){
            const y0 = hy - .093 + k * .012, root = on(hx + s * .075, y0, .002);
            along(hair, [
                root,
                new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](hx + s * .2, y0 + .004 + k * .014, root.z - .02),
                new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](hx + s * .4, y0 - .012 + k * .036, root.z - .09)
            ], .0032, 10);
        }
    }
    const nose = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SphereGeometry"](1, 16, 10), p = nose.attributes.position;
    for(let i = 0; i < p.count; i++){
        const y = p.getY(i);
        p.setX(i, p.getX(i) * (y < 0 ? 1 + y * .65 : 1 + y * .08));
    }
    nose.computeVertexNormals();
    nose.scale(.034, .022, .018);
    nose.translate(hx, hy - .05, (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$cat$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["catFacePoint"])(hx, hy - .05) + .004);
    const eyes = [
        -1,
        1
    ].map((s)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$character$2f$PlushFace$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["conformingPatch"])(__TURBOPACK__imported__module__$5b$project$5d2f$character$2f$cat$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["catFacePoint"], hx + s * .15, hy - .004, .21, .12, .005, 12, 8));
    return {
        lids: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$utils$2f$BufferGeometryUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mergeGeometries"])(shut),
        lines: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$utils$2f$BufferGeometryUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mergeGeometries"])(ink2),
        contour: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$utils$2f$BufferGeometryUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mergeGeometries"])(soft),
        whiskers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$utils$2f$BufferGeometryUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mergeGeometries"])(hair),
        nose,
        eyes
    };
}
let details = null;
const [nx, ny, nz] = __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$cat$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CAT_NECK"];
function SculptedCat({ awake }) {
    _s();
    const body = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$character$2f$SculptedModel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBakedPart"])('CatBody'), head = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$character$2f$SculptedModel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBakedPart"])('CatHead');
    const shells = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"])({
        "SculptedCat.useThree[shells]": (s)=>Math.max(0, P.shells - (s.size.width < 700 ? 1 : 0))
    }["SculptedCat.useThree[shells]"]);
    const bodyFur = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "SculptedCat.useMemo[bodyFur]": ()=>({
                shells,
                length: P.length,
                density: 320,
                root: .97,
                rim: P.rim,
                strength: P.strength,
                scale: body.scale.clone(),
                offset: body.position.clone()
            })
    }["SculptedCat.useMemo[bodyFur]"], [
        body,
        shells
    ]), headFur = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "SculptedCat.useMemo[headFur]": ()=>({
                shells,
                length: P.length * .9,
                density: 320,
                root: .97,
                rim: P.rim,
                strength: P.strength,
                scale: head.scale.clone(),
                offset: head.position.clone(),
                clear: catClear
            })
    }["SculptedCat.useMemo[headFur]"], [
        head,
        shells
    ]);
    const face = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "SculptedCat.useMemo[face]": ()=>details ??= faceDetails()
    }["SculptedCat.useMemo[face]"], []);
    const bodyGeometry = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "SculptedCat.useMemo[bodyGeometry]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$character$2f$surfaceUV$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cylindricalUV"])(body, .22)
    }["SculptedCat.useMemo[bodyGeometry]"], [
        body
    ]), headGeometry = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "SculptedCat.useMemo[headGeometry]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$character$2f$surfaceUV$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cylindricalUV"])(head, .22)
    }["SculptedCat.useMemo[headGeometry]"], [
        head
    ]);
    const eyes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "SculptedCat.useMemo[eyes]": ()=>[
                -1,
                1
            ].map({
                "SculptedCat.useMemo[eyes]": (s)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$character$2f$PlushFace$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["eyeMaterial"])({
                        side: s,
                        stroke: .11,
                        droop: .7,
                        rx: .7,
                        ry: .5,
                        color: '#3a2c36'
                    })
            }["SculptedCat.useMemo[eyes]"])
    }["SculptedCat.useMemo[eyes]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SculptedCat.useEffect": ()=>{
            for (const m of eyes){
                m.uniforms.opening.value = awake ? .42 : 0;
                m.uniforms.tilt.value = awake ? -.04 : 0;
            }
        }
    }["SculptedCat.useEffect"], [
        eyes,
        awake
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                name: "CatBody",
                geometry: bodyGeometry,
                material: fur,
                position: body.position,
                scale: body.scale,
                castShadow: true,
                receiveShadow: true
            }, void 0, false, {
                fileName: "[project]/components/character/Cat.tsx",
                lineNumber: 60,
                columnNumber: 16
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$character$2f$FurShells$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FurShells"], {
                geometry: bodyGeometry,
                params: furParams,
                options: bodyFur,
                position: body.position,
                scale: body.scale
            }, void 0, false, {
                fileName: "[project]/components/character/Cat.tsx",
                lineNumber: 60,
                columnNumber: 146
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                name: "CatHeadPivot",
                position: __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$cat$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CAT_NECK"],
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                    position: [
                        -nx,
                        -ny,
                        -nz
                    ],
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                            name: "CatHead",
                            geometry: headGeometry,
                            material: fur,
                            position: head.position,
                            scale: head.scale,
                            castShadow: true,
                            receiveShadow: true
                        }, void 0, false, {
                            fileName: "[project]/components/character/Cat.tsx",
                            lineNumber: 63,
                            columnNumber: 4
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$character$2f$FurShells$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FurShells"], {
                            geometry: headGeometry,
                            params: furParams,
                            options: headFur,
                            position: head.position,
                            scale: head.scale
                        }, void 0, false, {
                            fileName: "[project]/components/character/Cat.tsx",
                            lineNumber: 63,
                            columnNumber: 134
                        }, this),
                        awake ? face.eyes.map((g, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                                name: i ? 'CatEyeRight' : 'CatEyeLeft',
                                geometry: g,
                                material: eyes[i],
                                renderOrder: 2,
                                raycast: ()=>null
                            }, i, false, {
                                fileName: "[project]/components/character/Cat.tsx",
                                lineNumber: 64,
                                columnNumber: 32
                            }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                            name: "CatLids",
                            geometry: face.lids,
                            material: ink,
                            raycast: ()=>null
                        }, void 0, false, {
                            fileName: "[project]/components/character/Cat.tsx",
                            lineNumber: 64,
                            columnNumber: 152
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                            name: "CatFace",
                            geometry: face.lines,
                            material: ink,
                            raycast: ()=>null
                        }, void 0, false, {
                            fileName: "[project]/components/character/Cat.tsx",
                            lineNumber: 65,
                            columnNumber: 4
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                            name: "CatContour",
                            geometry: face.contour,
                            material: contour,
                            raycast: ()=>null
                        }, void 0, false, {
                            fileName: "[project]/components/character/Cat.tsx",
                            lineNumber: 65,
                            columnNumber: 82
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                            name: "CatWhiskers",
                            geometry: face.whiskers,
                            material: whisker,
                            raycast: ()=>null
                        }, void 0, false, {
                            fileName: "[project]/components/character/Cat.tsx",
                            lineNumber: 65,
                            columnNumber: 169
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                            name: "CatNose",
                            geometry: face.nose,
                            material: noseMaterial,
                            raycast: ()=>null
                        }, void 0, false, {
                            fileName: "[project]/components/character/Cat.tsx",
                            lineNumber: 65,
                            columnNumber: 258
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/character/Cat.tsx",
                    lineNumber: 62,
                    columnNumber: 50
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/character/Cat.tsx",
                lineNumber: 62,
                columnNumber: 3
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/character/Cat.tsx",
        lineNumber: 60,
        columnNumber: 9
    }, this);
}
_s(SculptedCat, "gXH6gcdU0L5IyYtB4jx8HaWkTTE=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$character$2f$SculptedModel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBakedPart"],
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$character$2f$SculptedModel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBakedPart"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"]
    ];
});
_c = SculptedCat;
/** Previous primitive cat, kept only as the asset-failure fallback. */ function PrimitiveCat() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Shapes$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Pebble"], {
                position: [
                    .25,
                    .22,
                    0
                ],
                scale: [
                    .66,
                    .31,
                    .46
                ],
                color: "#dfcad5"
            }, void 0, false, {
                fileName: "[project]/components/character/Cat.tsx",
                lineNumber: 69,
                columnNumber: 39
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Shapes$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Pebble"], {
                position: [
                    -.2,
                    .27,
                    .19
                ],
                scale: [
                    .43,
                    .34,
                    .35
                ],
                color: "#f0dce1"
            }, void 0, false, {
                fileName: "[project]/components/character/Cat.tsx",
                lineNumber: 69,
                columnNumber: 109
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/character/Cat.tsx",
        lineNumber: 69,
        columnNumber: 32
    }, this);
}
_c1 = PrimitiveCat;
/** The cat keeps its group transform/ref so existing pulse and click handling are unchanged. */ const Cat = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c2 = function Cat({ awake = false, ...props }, ref) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        ref: ref,
        ...props,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$character$2f$SculptedModel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BakedBoundary"], {
            fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PrimitiveCat, {}, void 0, false, {
                fileName: "[project]/components/character/Cat.tsx",
                lineNumber: 71,
                columnNumber: 193
            }, this),
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SculptedCat, {
                awake: awake
            }, void 0, false, {
                fileName: "[project]/components/character/Cat.tsx",
                lineNumber: 71,
                columnNumber: 210
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/character/Cat.tsx",
            lineNumber: 71,
            columnNumber: 168
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/character/Cat.tsx",
        lineNumber: 71,
        columnNumber: 140
    }, this);
});
_c3 = Cat;
const __TURBOPACK__default__export__ = Cat;
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "SculptedCat");
__turbopack_context__.k.register(_c1, "PrimitiveCat");
__turbopack_context__.k.register(_c2, "Cat$forwardRef");
__turbopack_context__.k.register(_c3, "Cat");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/character/FurShells.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FurShells",
    ()=>FurShells,
    "furMaterial",
    ()=>furMaterial
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
const MAX_CLEAR = 6;
function furMaterial(params, { shells, length, density, scale = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](1, 1, 1), offset = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](), clear = [], root = .78, rim = 2, strength = .8 }) {
    const m = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshPhysicalMaterial"](params);
    const clears = Array.from({
        length: MAX_CLEAR
    }, (_, i)=>clear[i] ?? new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector4"](0, -99, 0, 0));
    m.onBeforeCompile = (shader)=>{
        Object.assign(shader.uniforms, {
            furShells: {
                value: shells
            },
            furLength: {
                value: length
            },
            furDensity: {
                value: density
            },
            furScale: {
                value: scale
            },
            furOffset: {
                value: offset
            },
            furClear: {
                value: clears
            },
            furRoot: {
                value: root
            },
            furRim: {
                value: rim
            },
            furStrength: {
                value: strength
            }
        });
        shader.vertexShader = shader.vertexShader.replace('#include <common>', `#include <common>
uniform float furShells,furLength;uniform vec3 furScale,furOffset;uniform vec4 furClear[${MAX_CLEAR}];varying float vFurH;varying float vFurMask;varying vec3 vFurP;`).replace('#include <begin_vertex>', `#include <begin_vertex>
vFurH=(float(gl_InstanceID)+1.)/furShells;vec3 furReal=position*furScale+furOffset;float furM=1.;
for(int i=0;i<${MAX_CLEAR};i++){float r=furClear[i].w;if(r>0.)furM*=smoothstep(r*.3,r,distance(furReal,furClear[i].xyz));}
vFurMask=furM;vFurP=furReal;transformed+=normalize(objectNormal)*furLength*furM*vFurH/furScale;`);
        shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>
uniform float furDensity,furRoot,furRim,furStrength;varying float vFurH;varying float vFurMask;varying vec3 vFurP;
float furHash(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}`).replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
float furAlpha;
{vec3 q=vFurP*furDensity;vec3 c=floor(q);vec3 f=fract(q)-.5;float h=furHash(c);
 float r=.6*(1.-vFurH*.5);float fibre=(1.-smoothstep(r*.55,r,length(f)))*step(vFurH*.9,h);
 // Filtered fibres: once a fibre cell is under ~2 px it fades to its average coverage (no sparkle).
 float lod=1.-smoothstep(.3,.65,length(fwidth(q)));float cov=mix(.45*(1.-vFurH*.9),fibre,lod);
 // Fuzz lives at grazing angles (the silhouette); faces seen head-on stay smooth velvet.
 float rim=pow(1.-abs(dot(normalize(vNormal),normalize(vViewPosition))),furRim);
 furAlpha=cov*rim*furStrength*smoothstep(.25,.6,vFurMask)*(1.-vFurH*.35);
 if(furAlpha<.01)discard;}`).replace('#include <color_fragment>', `#include <color_fragment>
diffuseColor.rgb*=mix(furRoot,1.02,vFurH);diffuseColor.a*=furAlpha;`);
    };
    m.transparent = true;
    m.depthWrite = false;
    m.customProgramCacheKey = ()=>`fur${shells}`;
    return m;
}
function FurShells({ geometry, params, options, position, scale }) {
    _s();
    const material = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "FurShells.useMemo[material]": ()=>furMaterial(params, options)
    }["FurShells.useMemo[material]"], [
        params,
        options
    ]);
    if (!options.shells) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("instancedMesh", {
        args: [
            geometry,
            material,
            options.shells
        ],
        position: position,
        scale: scale,
        renderOrder: 1,
        receiveShadow: true,
        frustumCulled: false,
        raycast: ()=>null
    }, void 0, false, {
        fileName: "[project]/components/character/FurShells.tsx",
        lineNumber: 55,
        columnNumber: 9
    }, this);
}
_s(FurShells, "JN+ma1M3Yo0s+NkpTM7NTJyhuuw=");
_c = FurShells;
var _c;
__turbopack_context__.k.register(_c, "FurShells");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/character/PlushFace.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ExpressionFace",
    ()=>ExpressionFace,
    "conformingPatch",
    ()=>conformingPatch,
    "eyeMaterial",
    ()=>eyeMaterial,
    "mouthMaterial",
    ()=>mouthMaterial
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export F as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$expressions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/character/expressions.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/character/motion.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
function conformingPatch(surface, cx, cy, w, h, lift = .006, nx = 16, ny = 10) {
    const pos = [], uv = [], index = [];
    for(let j = 0; j <= ny; j++)for(let i = 0; i <= nx; i++){
        const u = i / nx, v = j / ny, x = cx + (u - .5) * w, y = cy + (v - .5) * h;
        pos.push(x, y, surface(x, y) + lift);
        uv.push(u, v);
    }
    for(let j = 0; j < ny; j++)for(let i = 0; i < nx; i++){
        const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1;
        index.push(a, b, d, a, d, c);
    }
    const g = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferGeometry"]();
    g.setAttribute('position', new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Float32BufferAttribute"](pos, 3));
    g.setAttribute('uv', new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Float32BufferAttribute"](uv, 2));
    g.setIndex(index);
    g.computeVertexNormals();
    return g;
}
const vertex = 'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
/**
 * Half-lidded eye: a half-moon hanging under a heavy, nearly flat upper lid drawn as a thick
 * line. opening 0 = closed (lid line only), 1 = wide. droop lowers the outer corner (sleepy,
 * never angry); tilt (the expression's brow) lowers the inner corner for annoyance.
 */ const eyeFragment = `varying vec2 v;uniform float opening,tilt,side,droop,stroke,rx,ry;uniform vec2 gaze;uniform vec3 color;
void main(){vec2 p=v-gaze;float xs=p.x*side/rx;float ax=abs(xs);float o=clamp(opening,0.,1.);
float lid=ry*(.3+.05*(1.-xs*xs)-droop*max(0.,xs)*.5-tilt*1.5*xs);
float depth=ry*min(1.5,.12+1.9*o)*sqrt(max(0.,1.-xs*xs));
float fill=max(p.y-lid,lid-depth-p.y);fill=max(fill,(ax-1.)*rx);
float aa=max(fwidth(fill),.004);float ink=(1.-smoothstep(-aa,aa,fill))*smoothstep(.03,.14,o);
float w=stroke*mix(1.,.45,smoothstep(.85,1.12,ax));float line=max(abs(p.y-lid)-w,(ax-1.12)*rx);float la=max(fwidth(line),.004);
ink=max(ink,1.-smoothstep(-la,la,line));
// Soft embroidered depth: a faint shadow where the stitched eye presses into the plush.
float edge=min(max(fill,0.),max(line,0.));ink=max(ink,.16*(1.-smoothstep(0.,.14,edge))*step(abs(xs),1.3));
if(ink<.01)discard;gl_FragColor=vec4(color,ink);}`;
const mouthFragment = `varying vec2 v;uniform float opening,curve;uniform vec3 color;void main(){float y=v.y-curve*12.*(v.x*v.x-1.);float d=length(vec2(v.x,y/max(.06,opening*7.)))-.65;float a=1.-smoothstep(-.06,.06,d);if(a<.01)discard;gl_FragColor=vec4(color,a);}`;
function eyeMaterial({ side, stroke, droop, rx, ry, color = '#1f1820' }) {
    return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ShaderMaterial"]({
        vertexShader: vertex,
        fragmentShader: eyeFragment,
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        uniforms: {
            opening: {
                value: .35
            },
            tilt: {
                value: 0
            },
            side: {
                value: side
            },
            droop: {
                value: droop
            },
            stroke: {
                value: stroke
            },
            rx: {
                value: rx
            },
            ry: {
                value: ry
            },
            gaze: {
                value: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector2"]()
            },
            color: {
                value: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](color)
            }
        }
    });
}
function mouthMaterial(color = '#3a2a36') {
    return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ShaderMaterial"]({
        vertexShader: vertex,
        fragmentShader: mouthFragment,
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        uniforms: {
            opening: {
                value: .02
            },
            curve: {
                value: 0
            },
            color: {
                value: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](color)
            }
        }
    });
}
function ExpressionFace({ spec, mood, phase, reduced, gaze, reactionAge }) {
    _s();
    const parts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ExpressionFace.useMemo[parts]": ()=>{
            const [ew, eh] = spec.eye, [mw, mh] = spec.mouth;
            return {
                eyes: [
                    -1,
                    1
                ].map({
                    "ExpressionFace.useMemo[parts]": (s)=>({
                            geometry: conformingPatch(spec.surface, s * spec.eyeX, spec.eyeY, ew, eh),
                            material: eyeMaterial({
                                ...spec.style,
                                side: s
                            })
                        })
                }["ExpressionFace.useMemo[parts]"]),
                mouth: {
                    geometry: conformingPatch(spec.surface, 0, spec.mouthY, mw, mh, .006, 8, 6),
                    material: mouthMaterial()
                }
            };
        }
    }["ExpressionFace.useMemo[parts]"], [
        spec
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"])({
        "ExpressionFace.useFrame": ({ clock, pointer }, dt)=>{
            const p = __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$expressions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["expressions"][mood];
            const [ew, eh] = spec.eye;
            parts.eyes.forEach({
                "ExpressionFace.useFrame": ({ material }, i)=>{
                    const side = i ? 1 : -1, u = material.uniforms;
                    const target = p.eyes[i];
                    let opening = target;
                    if ((phase === 'one-eye' || phase === 'wake') && side > 0) opening = 0;
                    if (!reduced) opening *= 1 - (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["blinkClosure"])(clock.elapsedTime, side, mood === 'sleepy');
                    u.opening.value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$expressions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["blend"])(u.opening.value, opening, dt, opening < target ? .09 : p.duration, reduced);
                    u.tilt.value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$expressions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["blend"])(u.tilt.value, p.brow, dt, p.duration, reduced);
                    const still = reduced || mood === 'deepSleep';
                    const gx = Math.max(-.32, Math.min(.32, (p.gaze + (still ? 0 : (pointer.x * .035 + gaze.current * .2) * (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["reactionLead"])(reactionAge.current, 'eyes', reduced))) / (ew / 2)));
                    const gy = still ? 0 : pointer.y * .018 / (eh / 2);
                    u.gaze.value.set((0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$expressions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["blend"])(u.gaze.value.x, gx, dt, .16, reduced), (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$expressions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["blend"])(u.gaze.value.y, gy, dt, .22, reduced));
                }
            }["ExpressionFace.useFrame"]);
            const m = parts.mouth.material.uniforms;
            m.opening.value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$expressions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["blend"])(m.opening.value, p.mouth, dt, p.duration, reduced);
            m.curve.value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$expressions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["blend"])(m.curve.value, p.curve, dt, p.duration, reduced);
        }
    }["ExpressionFace.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        name: "Face",
        children: [
            parts.eyes.map((e, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                    name: i ? 'EyeRight' : 'EyeLeft',
                    geometry: e.geometry,
                    material: e.material,
                    renderOrder: 2,
                    raycast: ()=>null
                }, i, false, {
                    fileName: "[project]/components/character/PlushFace.tsx",
                    lineNumber: 62,
                    columnNumber: 51
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                name: "Mouth",
                geometry: parts.mouth.geometry,
                material: parts.mouth.material,
                renderOrder: 2,
                raycast: ()=>null
            }, void 0, false, {
                fileName: "[project]/components/character/PlushFace.tsx",
                lineNumber: 62,
                columnNumber: 177
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/character/PlushFace.tsx",
        lineNumber: 62,
        columnNumber: 9
    }, this);
}
_s(ExpressionFace, "b/7N2YCBC244BTt28D4re7wsJrA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"]
    ];
});
_c = ExpressionFace;
var _c;
__turbopack_context__.k.register(_c, "ExpressionFace");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/character/SculptedModel.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BakedBoundary",
    ()=>BakedBoundary,
    "CHARACTER_URL",
    ()=>CHARACTER_URL,
    "useBakedPart",
    ()=>useBakedPart
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__H__as__useLoader$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export H as useLoader>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$loaders$2f$GLTFLoader$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/examples/jsm/loaders/GLTFLoader.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$libs$2f$meshopt_decoder$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/examples/jsm/libs/meshopt_decoder.module.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
const CHARACTER_URL = '/models/characters.glb';
const withMeshopt = (loader)=>{
    loader.setMeshoptDecoder(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$libs$2f$meshopt_decoder$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshoptDecoder"]);
};
if ("TURBOPACK compile-time truthy", 1) __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__H__as__useLoader$3e$__["useLoader"].preload(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$loaders$2f$GLTFLoader$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GLTFLoader"], CHARACTER_URL, withMeshopt);
function useBakedPart(name) {
    _s();
    const gltf = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__H__as__useLoader$3e$__["useLoader"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$loaders$2f$GLTFLoader$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GLTFLoader"], CHARACTER_URL, withMeshopt);
    const node = gltf.scene.getObjectByName(name);
    if (!node) throw new Error(`Missing baked mesh ${name}`);
    return node;
}
_s(useBakedPart, "/mQP3JhHVfBVax7R1fyeo+Vn9YY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__H__as__useLoader$3e$__["useLoader"]
    ];
});
class BakedBoundary extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Component"] {
    state = {
        failed: false
    };
    static getDerivedStateFromError() {
        return {
            failed: true
        };
    }
    render() {
        return this.state.failed ? this.props.fallback : this.props.children;
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/character/surfaceUV.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cylindricalUV",
    ()=>cylindricalUV,
    "sphericalUV",
    ()=>sphericalUV
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
;
function mapUV(node, f) {
    const g = node.geometry.clone(), p = g.attributes.position, uv = new Float32Array(p.count * 2), { position: o, scale: k } = node;
    for(let i = 0; i < p.count; i++){
        const [u, v] = f(p.getX(i) * k.x + o.x, p.getY(i) * k.y + o.y, p.getZ(i) * k.z + o.z);
        uv[i * 2] = u;
        uv[i * 2 + 1] = v;
    }
    g.setAttribute('uv', new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Float32BufferAttribute"](uv, 2));
    return g;
}
const sphericalUV = (node, [cx, cy, cz])=>mapUV(node, (x, y, z)=>{
        x -= cx;
        y -= cy;
        z -= cz;
        const l = Math.hypot(x, y, z) || 1;
        return [
            Math.atan2(x, z) / (Math.PI * 2) + .5,
            Math.acos(Math.max(-1, Math.min(1, y / l))) / Math.PI
        ];
    });
const cylindricalUV = (node, cy)=>mapUV(node, (x, y, z)=>[
            Math.atan2(z, -(y - cy)) / (Math.PI * 2) + .5,
            x
        ]);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/interaction.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "objectEvents",
    ()=>objectEvents
]);
function objectEvents(object, onObject) {
    return {
        onClick: (event)=>{
            event.stopPropagation();
            onObject(object);
        },
        onPointerOver: (event)=>{
            event.stopPropagation();
            document.body.style.cursor = 'pointer';
        },
        onPointerOut: ()=>{
            document.body.style.cursor = '';
        }
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/study/Studio.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Studio
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export D as useThree>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Sunken$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Sunken.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Nest$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Nest.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$character$2f$Cat$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/character/Cat.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
const FLOOR = -.2;
// Same spot and heading as the room at full width (character/composition.ts), so pair shots show
// the real spacing.
const CAT_AT = [
    1.95,
    FLOOR,
    1.2
];
const shots = {
    sunken: {
        tq: {
            target: [
                0,
                .95,
                .25
            ],
            r: 5.4,
            az: -32,
            el: 12
        },
        front: {
            target: [
                0,
                .95,
                .25
            ],
            r: 5.4,
            az: 0,
            el: 8
        },
        side: {
            target: [
                0,
                .95,
                .2
            ],
            r: 5.4,
            az: -90,
            el: 6
        },
        back: {
            target: [
                0,
                .95,
                .2
            ],
            r: 5.4,
            az: 170,
            el: 14
        },
        face: {
            target: [
                0,
                1.2,
                .45
            ],
            r: 2.4,
            az: -8,
            el: 4
        },
        low: {
            target: [
                0,
                .95,
                .25
            ],
            r: 5.4,
            az: -20,
            el: 1
        },
        top: {
            target: [
                0,
                .9,
                .2
            ],
            r: 5.2,
            az: -20,
            el: 48
        }
    },
    cat: {
        front: {
            target: [
                0,
                .18,
                0
            ],
            r: 2.6,
            az: 0,
            el: 8
        },
        tq: {
            target: [
                0,
                .18,
                0
            ],
            r: 2.6,
            az: -35,
            el: 14
        },
        tq2: {
            target: [
                0,
                .18,
                0
            ],
            r: 2.6,
            az: 40,
            el: 14
        },
        side: {
            target: [
                0,
                .18,
                0
            ],
            r: 2.6,
            az: -90,
            el: 6
        },
        back: {
            target: [
                0,
                .18,
                0
            ],
            r: 2.6,
            az: 160,
            el: 20
        },
        top: {
            target: [
                0,
                .18,
                0
            ],
            r: 2.6,
            az: -20,
            el: 70
        },
        face: {
            target: [
                -.3,
                .18,
                .45
            ],
            r: 1.1,
            az: -10,
            el: 6
        },
        ears: {
            target: [
                -.3,
                .38,
                .2
            ],
            r: 1,
            az: 30,
            el: 14
        },
        fur: {
            target: [
                .2,
                .25,
                .1
            ],
            r: .85,
            az: -25,
            el: 30
        },
        paws: {
            target: [
                -.3,
                .07,
                .5
            ],
            r: 1.15,
            az: -12,
            el: 22
        },
        hind: {
            target: [
                .3,
                .12,
                .35
            ],
            r: 1.35,
            az: -55,
            el: 20
        },
        tail: {
            target: [
                .45,
                .1,
                .35
            ],
            r: 1.6,
            az: -25,
            el: 38
        }
    }
};
shots.pair = {
    room: {
        target: [
            .85,
            .75,
            .5
        ],
        r: 7.6,
        az: -8,
        el: 14
    },
    low: {
        target: [
            .85,
            .6,
            .5
        ],
        r: 7.6,
        az: -8,
        el: 1
    }
};
function Camera({ subject }) {
    _s();
    const { camera } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Camera.useEffect": ()=>{
            const q = new URLSearchParams(location.search);
            const set = shots[subject] ?? shots.sunken;
            const base = set[q.get('cam') ?? ''] ?? Object.values(set)[0];
            const num = {
                "Camera.useEffect.num": (k, d)=>q.has(k) ? Number(q.get(k)) : d
            }["Camera.useEffect.num"];
            const az = num('az', base.az) * Math.PI / 180, el = num('el', base.el) * Math.PI / 180, r = num('r', base.r);
            let [tx, ty, tz] = base.target;
            ty -= .8;
            if (subject === 'cat') {
                tx += CAT_AT[0];
                ty += CAT_AT[1];
                tz += CAT_AT[2];
            }
            camera.position.set(tx + r * Math.cos(el) * Math.sin(az), ty + r * Math.sin(el), tz + r * Math.cos(el) * Math.cos(az));
            camera.lookAt(tx, ty, tz);
            camera.updateProjectionMatrix();
        }
    }["Camera.useEffect"], [
        camera,
        subject
    ]);
    return null;
}
_s(Camera, "5MjRHw5x8NZjku6wBgBcf+cTGfs=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"]
    ];
});
_c = Camera;
const param = (k)=>new URLSearchParams(location.search).get(k);
function Studio({ subject, eung }) {
    _s1();
    const { scene } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Studio.useEffect": ()=>{
            scene.background = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]('#d6d3d0');
            return ({
                "Studio.useEffect": ()=>{
                    scene.background = null;
                }
            })["Studio.useEffect"];
        }
    }["Studio.useEffect"], [
        scene
    ]);
    const withMascot = subject !== 'cat', withCat = subject === 'cat' || subject === 'pair';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Camera, {
                subject: subject
            }, void 0, false, {
                fileName: "[project]/components/study/Studio.tsx",
                lineNumber: 31,
                columnNumber: 11
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("hemisphereLight", {
                args: [
                    '#ffffff',
                    '#9a9590',
                    1.1
                ]
            }, void 0, false, {
                fileName: "[project]/components/study/Studio.tsx",
                lineNumber: 31,
                columnNumber: 38
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("directionalLight", {
                position: [
                    3,
                    6,
                    5
                ],
                intensity: 1.9,
                castShadow: true,
                "shadow-mapSize": [
                    2048,
                    2048
                ],
                "shadow-camera-left": -4,
                "shadow-camera-right": 4,
                "shadow-camera-top": 4,
                "shadow-camera-bottom": -4,
                "shadow-bias": -.0003,
                "shadow-normalBias": .03
            }, void 0, false, {
                fileName: "[project]/components/study/Studio.tsx",
                lineNumber: 31,
                columnNumber: 89
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("directionalLight", {
                position: [
                    -5,
                    2,
                    3
                ],
                intensity: .55
            }, void 0, false, {
                fileName: "[project]/components/study/Studio.tsx",
                lineNumber: 31,
                columnNumber: 324
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("directionalLight", {
                position: [
                    0,
                    3,
                    -6
                ],
                intensity: .7
            }, void 0, false, {
                fileName: "[project]/components/study/Studio.tsx",
                lineNumber: 31,
                columnNumber: 379
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                rotation: [
                    -Math.PI / 2,
                    0,
                    0
                ],
                position: [
                    0,
                    FLOOR,
                    0
                ],
                receiveShadow: true,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circleGeometry", {
                        args: [
                            14,
                            64
                        ]
                    }, void 0, false, {
                        fileName: "[project]/components/study/Studio.tsx",
                        lineNumber: 32,
                        columnNumber: 73
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                        color: "#cbc7c3",
                        roughness: 1
                    }, void 0, false, {
                        fileName: "[project]/components/study/Studio.tsx",
                        lineNumber: 32,
                        columnNumber: 105
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/study/Studio.tsx",
                lineNumber: 32,
                columnNumber: 2
            }, this),
            withMascot && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Sunken$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        ...eung,
                        mood: param('mood') ?? eung.mood,
                        phase: param('phase') ?? eung.phase,
                        clicks: Number(param('clicks') ?? 0),
                        pinnedLift: param('lift') !== null ? Number(param('lift')) : undefined
                    }, void 0, false, {
                        fileName: "[project]/components/study/Studio.tsx",
                        lineNumber: 33,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Nest$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                        fileName: "[project]/components/study/Studio.tsx",
                        lineNumber: 33,
                        columnNumber: 250
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/study/Studio.tsx",
                lineNumber: 33,
                columnNumber: 15
            }, this),
            withCat && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$character$2f$Cat$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                position: CAT_AT,
                rotation: [
                    0,
                    subject === 'pair' ? -.2 : 0,
                    0
                ],
                awake: param('awake') === '1'
            }, void 0, false, {
                fileName: "[project]/components/study/Studio.tsx",
                lineNumber: 34,
                columnNumber: 12
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/study/Studio.tsx",
        lineNumber: 31,
        columnNumber: 9
    }, this);
}
_s1(Studio, "zovNHdI2W0juSYifrX24IXYBARA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"]
    ];
});
_c1 = Studio;
var _c, _c1;
__turbopack_context__.k.register(_c, "Camera");
__turbopack_context__.k.register(_c1, "Studio");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_0a7yxaawu15av._.js.map