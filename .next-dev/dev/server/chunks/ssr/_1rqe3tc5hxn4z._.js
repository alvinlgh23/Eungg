module.exports = [
"[project]/character/dialogue.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "languages",
    ()=>languages
]);
const languages = {
    EN: 'English',
    'zh-CN': '简体中文',
    'zh-TW': '繁體中文',
    JA: '日本語',
    KO: '한국어'
};
}),
"[project]/character/library.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "library",
    ()=>library
]);
const moods = {
    arrival: 'secretlyHappy',
    tap: 'curious',
    repeat: 'side-eye',
    excessive: 'resting',
    wake: 'confused',
    sleep: 'sleepy',
    pull: 'confused',
    hold: 'side-eye',
    inactive: 'sleepy',
    fallback: 'resting',
    cat: 'side-eye',
    laptopShut: 'secretlyHappy',
    laptopOpen: 'annoyed',
    lamp: 'sleepy',
    fan: 'confused',
    phone: 'side-eye',
    mug: 'resting'
};
// Authored lines. Columns: event, Korean reflex, EN, zh-CN, zh-TW, JA, KO.
// `pull` answers being dragged out of the nest, `hold` being kept up there (components/Sunken.tsx).
// They replace the beanie/headphone entries, which had nothing left to react to once the
// half-submerged mascot moved into the room without accessories.
const rows = `arrival|왔어?|oh. you’re here.|哦，你来啦。|喔，你來啦。|あ、来たんだ。|아, 왔구나.
arrival|어, 안녕.|there’s room. probably.|坐得下。应该吧。|坐得下。應該吧。|座れるよ。たぶん。|자리 있어. 아마도.
arrival|응, 들어와.|no plans here. good timing.|这里没安排。来得正好。|這裡沒安排。來得正好。|予定はないよ。ちょうどいいね。|아무 계획 없어. 잘 왔네.
arrival|왔네.|you can leave the hurry outside.|着急的事，先放门外吧。|著急的事，先放門外吧。|急ぐ気持ちは、外に置いてきて。|급한 마음은 밖에 두고 와.
tap|응?|need something, or just checking?|有事，还是看看我醒着没？|有事，還是看看我醒著沒？|用事？起きてるか確認？|뭐 필요해? 그냥 확인한 거야?
tap|어?|yes. still here.|嗯，还在这儿。|嗯，還在這兒。|うん。まだいるよ。|응. 아직 여기 있어.
tap|왜?|i was almost doing something.|差一点就开始干活了。|差一點就開始做事了。|もう少しで何かするところだった。|거의 뭔가 하려던 참이야.
tap|잠깐.|let me finish that thought.|等我把思路理顺。|等我把思路理順。|ちょっと考えをまとめさせて。|생각 좀 정리할게.
repeat|또?|yes, i noticed you.|嗯，注意到你了。|嗯，注意到你了。|うん、気づいてるよ。|응, 너 있는 거 알아.
repeat|응, 응.|still the same robot.|还是刚才那个机器人。|還是剛才那個機器人。|さっきと同じロボットだよ。|아직 같은 로봇이야.
repeat|또 눌렀네.|is this a rhythm thing?|这是在打节拍吗？|這是在打節拍嗎？|これ、リズムの練習？|이거 박자 맞추는 거야?
repeat|알았어.|your persistence is noted.|你的坚持，我收到了。|你的堅持，我收到了。|粘り強さは伝わった。|끈기는 인정할게.
excessive|그래.|still not a doorbell.|我真不是门铃。|我真的不是門鈴。|呼び鈴じゃないんだけど。|나 초인종은 아닌데.
excessive|음.|we could try doing nothing.|要不试试什么都不做？|要不要試試什麼都不做？|何もしないのも試してみる？|아무것도 안 해보는 건 어때?
excessive|쉬자.|your finger deserves a break.|手指也该休息了。|手指也該休息了。|指も休ませてあげて。|손가락도 좀 쉬게 해줘.
excessive|응, 있어.|i haven’t gone anywhere.|我又没跑掉。|我又沒跑掉。|どこにも行ってないよ。|나 어디 안 갔어.
wake|벌써?|was that a whole nap?|这就算睡完了？|這就算睡完了？|今ので昼寝は終わり？|이게 낮잠 끝이야?
wake|몇 시야?|my thoughts are still loading.|脑子还在慢慢启动。|腦袋還在慢慢啟動。|頭はまだ起動中。|생각은 아직 켜지는 중이야.
wake|일어났어.|awake is a generous word.|说醒了，有点勉强。|說醒了，有點勉強。|起きたって言うには微妙。|깼다고 하긴 좀 애매해.
wake|어디까지 했지?|did we have a plan?|刚才有计划吗？|剛才有計畫嗎？|何か予定あったっけ？|우리 계획이 있었나?
sleep|잘게.|keep the room for me.|帮我看一会儿房间。|幫我看一會兒房間。|部屋、ちょっと頼むね。|방 좀 부탁해.
sleep|잠깐만 잘게.|a short nap. no promises.|小睡一下。不保证多久。|小睡一下。不保證多久。|少し寝る。長さは約束しない。|조금만 잘게. 약속은 못 해.
sleep|졸려.|the beanbag has a point.|懒人沙发说得有道理。|懶骨頭說得有道理。|このクッションの言う通りだ。|빈백 말이 맞는 것 같아.
sleep|나중에.|tomorrow can wait too.|明天的事也可以等等。|明天的事也可以等等。|明日のことも、あとでいい。|내일 일도 좀 기다려도 돼.
pull|놔.|put me back. please.|放回去。拜托。|放回去。拜託。|戻して。おねがい。|다시 놔줘. 부탁이야.
pull|어어.|whoa. gravity.|哇。重力。|哇。重力。|うわ。重力。|우와. 중력.
pull|왜 이래.|i was fine down there.|我在下面好好的。|我在下面好好的。|下にいて平気だったのに。|밑에 있어도 괜찮았는데.
pull|춥다.|it’s colder up here.|上面比较冷。|上面比較冷。|上のほうが寒い。|위가 더 춥네.
pull|됐어?|seen enough?|看够了吗？|看夠了嗎？|もう満足？|이제 됐어?
pull|응...|and now what.|然后呢。|然後呢。|で、どうするの。|그래서 뭐.
hold|아직?|you’re still holding.|你还举着呢。|你還舉著呢。|まだ持ってる。|아직 들고 있네.
hold|무거워.|i am heavier than i look.|我比看起来重。|我比看起來重。|見た目より重いよ。|보기보다 무거워.
hold|음...|this is a lot of commitment.|你还挺执着。|你還挺執著。|ずいぶん粘るね。|꽤 끈질기네.
hold|내려줘.|whenever you’re ready.|你什么时候放手都行。|你什麼時候放手都行。|いつでもいいよ、下ろして。|언제든 내려놔도 돼.
inactive|아직 있어?|this is a good kind of quiet.|这样的安静挺好。|這樣的安靜挺好。|こういう静けさ、いいね。|이런 조용함은 좋네.
inactive|음.|we’re getting good at this.|我们越来越会发呆了。|我們越來越會發呆了。|何もしないの、上達してるね。|우리 이거 잘하게 됐네.
inactive|편하다.|nothing urgent has happened.|没什么急事发生。|沒什麼急事發生。|急ぎのことは何も起きてない。|급한 일은 안 생겼어.
inactive|괜찮네.|you can stay. obviously.|可以继续待着。当然。|可以繼續待著。當然。|まだいていいよ。もちろん。|계속 있어도 돼. 당연히.`;
const library = rows.split('\n').map((row, index)=>{
    const [category, korean, EN, cn, tw, JA, KO] = row.split('|');
    const event = category;
    return {
        id: `${event}-${index + 1}`,
        category: event,
        korean,
        followup: {
            EN,
            'zh-CN': cn,
            'zh-TW': tw,
            JA,
            KO
        },
        expression: moods[event],
        cooldownMs: event === 'inactive' ? 180000 : 45000,
        intensity: event === 'repeat' ? 3 : event === 'excessive' ? 6 : 1,
        cue: event === 'sleep' ? 'settle' : 'notice'
    };
});
library.push({
    id: 'fallback-45',
    category: 'fallback',
    korean: '응.',
    followup: {
        EN: 'still here. just out of words.',
        'zh-CN': '还在。只是暂时没话了。',
        'zh-TW': '還在。只是暫時沒話了。',
        JA: 'いるよ。言葉はちょっと休憩。',
        KO: '여기 있어. 말은 좀 쉬는 중이야.'
    },
    expression: 'resting',
    cooldownMs: 60000
});
library.push({
    id: 'cat-46',
    category: 'cat',
    korean: '쉬게 둬.',
    followup: {
        EN: 'the cat had a very full schedule.',
        'zh-CN': '猫今天的日程很满。',
        'zh-TW': '貓今天的行程很滿。',
        JA: '猫は今日、忙しかったから。',
        KO: '고양이 오늘 일정 꽉 찼었어.'
    },
    expression: 'side-eye',
    cooldownMs: 60000
}, // Shutting the laptop is the correct thing to do with a laptop, so it gets the closest thing to
// approval this character has. Opening one is a threat to do work, and is answered accordingly.
{
    id: 'laptopShut-47',
    category: 'laptopShut',
    korean: '어, 잘했어.',
    followup: {
        EN: 'good. that stays shut.',
        'zh-CN': '很好。就这么关着。',
        'zh-TW': '很好。就這麼關著。',
        JA: 'よし。閉じたままで。',
        KO: '잘했어. 그대로 닫아둬.'
    },
    expression: 'secretlyHappy',
    cooldownMs: 60000
}, {
    id: 'laptopShut-55',
    category: 'laptopShut',
    korean: '그래.',
    followup: {
        EN: 'nothing in there was urgent.',
        'zh-CN': '里面没什么急事。',
        'zh-TW': '裡面沒什麼急事。',
        JA: '中に急ぎはなかった。',
        KO: '안에 급한 건 없었어.'
    },
    expression: 'secretlyHappy',
    cooldownMs: 60000
}, {
    id: 'laptopOpen-56',
    category: 'laptopOpen',
    korean: '왜 열어.',
    followup: {
        EN: 'why would you open that.',
        'zh-CN': '你干嘛要打开它。',
        'zh-TW': '你幹嘛要打開它。',
        JA: 'なんで開けるの。',
        KO: '그걸 왜 열어.'
    },
    expression: 'annoyed',
    cooldownMs: 60000
}, {
    id: 'laptopOpen-57',
    category: 'laptopOpen',
    korean: '하지 마.',
    followup: {
        EN: 'close it. it was better closed.',
        'zh-CN': '关上吧。关着的时候好多了。',
        'zh-TW': '關上吧。關著的時候好多了。',
        JA: '閉じて。閉じてたほうがよかった。',
        KO: '닫아. 닫혀 있는 게 나았어.'
    },
    expression: 'annoyed',
    cooldownMs: 60000
}, // Every entry sits on a 60 s cooldown, so a two-line pool is dry after two uses and the third
// falls through to the fallback. Toggles reach that fastest — flipping something on and off twice
// is an ordinary thing to do — so the categories a visitor can flip carry three or four lines.
{
    id: 'cat-58',
    category: 'cat',
    korean: '자잖아.',
    followup: {
        EN: 'it’s asleep. obviously.',
        'zh-CN': '它睡着呢。当然了。',
        'zh-TW': '牠睡著呢。當然了。',
        JA: '寝てるよ。当然。',
        KO: '자고 있잖아. 당연히.'
    },
    expression: 'side-eye',
    cooldownMs: 60000
}, {
    id: 'cat-59',
    category: 'cat',
    korean: '부럽다.',
    followup: {
        EN: 'now that’s commitment.',
        'zh-CN': '这才叫专业。',
        'zh-TW': '這才叫專業。',
        JA: 'あれこそ本気。',
        KO: '저게 진짜 프로지.'
    },
    expression: 'side-eye',
    cooldownMs: 60000
}, {
    id: 'lamp-60',
    category: 'lamp',
    korean: '밝다.',
    followup: {
        EN: 'it was fine before.',
        'zh-CN': '刚才就挺好的。',
        'zh-TW': '剛才就挺好的。',
        JA: 'さっきので十分だった。',
        KO: '아까 그대로도 괜찮았어.'
    },
    expression: 'sleepy',
    cooldownMs: 60000
}, {
    id: 'lamp-61',
    category: 'lamp',
    korean: '어두워.',
    followup: {
        EN: 'now nobody can see anything. good.',
        'zh-CN': '现在谁都看不见了。很好。',
        'zh-TW': '現在誰都看不見了。很好。',
        JA: 'もう何も見えない。いいね。',
        KO: '이제 아무것도 안 보여. 좋네.'
    },
    expression: 'sleepy',
    cooldownMs: 60000
}, {
    id: 'lamp-62',
    category: 'lamp',
    korean: '계속?',
    followup: {
        EN: 'you can keep doing that.',
        'zh-CN': '你可以一直按。',
        'zh-TW': '你可以一直按。',
        JA: 'ずっとやってていいよ。',
        KO: '계속 그래도 돼.'
    },
    expression: 'sleepy',
    cooldownMs: 60000
}, {
    id: 'fan-63',
    category: 'fan',
    korean: '또.',
    followup: {
        EN: 'on. off. on.',
        'zh-CN': '开。关。开。',
        'zh-TW': '開。關。開。',
        JA: 'オン。オフ。オン。',
        KO: '켰다. 껐다. 켰다.'
    },
    expression: 'confused',
    cooldownMs: 60000
}, {
    id: 'fan-64',
    category: 'fan',
    korean: '시끄러.',
    followup: {
        EN: 'it was quieter without.',
        'zh-CN': '没开的时候安静点。',
        'zh-TW': '沒開的時候安靜點。',
        JA: 'つけてないほうが静かだった。',
        KO: '안 켰을 때가 더 조용했어.'
    },
    expression: 'confused',
    cooldownMs: 60000
}, {
    id: 'laptopShut-65',
    category: 'laptopShut',
    korean: '닫혔다.',
    followup: {
        EN: 'and it stays that way.',
        'zh-CN': '就这样别动了。',
        'zh-TW': '就這樣別動了。',
        JA: 'このままにしておいて。',
        KO: '그대로 두자.'
    },
    expression: 'secretlyHappy',
    cooldownMs: 60000
}, {
    id: 'laptopOpen-66',
    category: 'laptopOpen',
    korean: '또 열었어.',
    followup: {
        EN: 'there is nothing in there.',
        'zh-CN': '里面什么都没有。',
        'zh-TW': '裡面什麼都沒有。',
        JA: '中には何もないよ。',
        KO: '안에 아무것도 없어.'
    },
    expression: 'annoyed',
    cooldownMs: 60000
}, {
    id: 'phone-67',
    category: 'phone',
    korean: '놔둬.',
    followup: {
        EN: 'it will still be there later.',
        'zh-CN': '它等会儿还在那儿。',
        'zh-TW': '它等會兒還在那兒。',
        JA: 'あとでもそこにあるよ。',
        KO: '나중에도 거기 있어.'
    },
    expression: 'side-eye',
    cooldownMs: 60000
}, {
    id: 'mug-68',
    category: 'mug',
    korean: '안 마실 거야?',
    followup: {
        EN: 'neither of us is drinking that.',
        'zh-CN': '我们俩都不会喝的。',
        'zh-TW': '我們倆都不會喝的。',
        JA: 'どっちも飲まないでしょ。',
        KO: '우리 둘 다 안 마실 거잖아.'
    },
    expression: 'resting',
    cooldownMs: 60000
}, {
    id: 'lamp-48',
    category: 'lamp',
    korean: '음.',
    followup: {
        EN: 'a change of atmosphere. ambitious.',
        'zh-CN': '换个气氛。挺有行动力。',
        'zh-TW': '換個氣氛。挺有行動力。',
        JA: '模様替え気分？やる気あるね。',
        KO: '분위기 바꾸게? 의욕 있네.'
    },
    expression: 'sleepy',
    cooldownMs: 60000
}, // The fan blows at it, the phone is face down for a reason, and the mug has been there since
// yesterday. Two lines each, so they do not repeat the moment a visitor tries them twice.
{
    id: 'fan-49',
    category: 'fan',
    korean: '바람.',
    followup: {
        EN: 'oh. weather.',
        'zh-CN': '哦，天气。',
        'zh-TW': '喔，天氣。',
        JA: 'あ、天気。',
        KO: '아, 날씨.'
    },
    expression: 'confused',
    cooldownMs: 60000
}, {
    id: 'fan-50',
    category: 'fan',
    korean: '됐어.',
    followup: {
        EN: 'that’s enough climate.',
        'zh-CN': '气候够了。',
        'zh-TW': '氣候夠了。',
        JA: '気候はもう十分。',
        KO: '기후는 이제 충분해.'
    },
    expression: 'confused',
    cooldownMs: 60000
}, {
    id: 'phone-51',
    category: 'phone',
    korean: '어.',
    followup: {
        EN: 'leave it face down.',
        'zh-CN': '让它扣着吧。',
        'zh-TW': '讓它扣著吧。',
        JA: '伏せたままでいいよ。',
        KO: '그냥 엎어둬.'
    },
    expression: 'side-eye',
    cooldownMs: 60000
}, {
    id: 'phone-52',
    category: 'phone',
    korean: '또 뭐래.',
    followup: {
        EN: 'whatever that is, it can wait.',
        'zh-CN': '不管那是什么，都能等。',
        'zh-TW': '不管那是什麼，都能等。',
        JA: 'それが何であれ、後でいい。',
        KO: '그게 뭐든 나중에 돼.'
    },
    expression: 'side-eye',
    cooldownMs: 60000
}, {
    id: 'mug-53',
    category: 'mug',
    korean: '식었어.',
    followup: {
        EN: 'that went cold a while ago.',
        'zh-CN': '那早就凉了。',
        'zh-TW': '那早就涼了。',
        JA: 'それ、とっくに冷めてる。',
        KO: '그거 식은 지 한참 됐어.'
    },
    expression: 'resting',
    cooldownMs: 60000
}, {
    id: 'mug-54',
    category: 'mug',
    korean: '그대로 둬.',
    followup: {
        EN: 'it’s been there since yesterday.',
        'zh-CN': '从昨天就放那儿了。',
        'zh-TW': '從昨天就放那兒了。',
        JA: '昨日からそこにある。',
        KO: '어제부터 거기 있어.'
    },
    expression: 'resting',
    cooldownMs: 60000
});
}),
"[project]/character/personality.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "chooseEntry",
    ()=>chooseEntry,
    "clickIntensity",
    ()=>clickIntensity,
    "intensityAt",
    ()=>intensityAt,
    "personalityInitial",
    ()=>personalityInitial,
    "personalityMood",
    ()=>personalityMood,
    "personalityReducer",
    ()=>personalityReducer,
    "phaseDelay",
    ()=>phaseDelay,
    "speechFor",
    ()=>speechFor,
    "speechWithdrawal",
    ()=>speechWithdrawal,
    "withdrawal",
    ()=>withdrawal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$library$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/character/library.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$state$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/character/state.ts [app-ssr] (ecmascript)");
;
;
const personalityInitial = {
    phase: 'rest',
    revision: 0,
    clicks: 0,
    lastInput: 0,
    lastAccepted: -Infinity,
    history: [],
    entry: __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$library$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["library"][0],
    destination: 'idle',
    language: 'EN'
};
function clickIntensity(previous, elapsed) {
    return Math.max(0, previous - Math.floor(Math.max(0, elapsed) / 8000)) + 1;
}
function intensityAt(clicks, sinceInput) {
    return Math.max(0, clicks - Math.floor(Math.max(0, sinceInput) / 8000));
}
function withdrawal(intensity) {
    return intensity >= 10 ? 3 : intensity >= 6 ? 2 : intensity >= 3 ? 1 : 0;
}
/** Only being poked makes it withdraw. The cat, the laptop, the lamp and sleep always get their line. */ const poked = new Set([
    'tap',
    'repeat',
    'excessive',
    'fallback',
    'pull',
    'hold'
]);
function speechWithdrawal(s) {
    return s.entry && poked.has(s.entry.category) ? withdrawal(s.clicks) : 0;
}
function chooseEntry(category, history, now, mood, language) {
    const recent = new Set(history.filter((h)=>now - h.at < 60000).slice(-6).map((h)=>h.id));
    const allowed = (e)=>!!e.followup[language] && !recent.has(e.id) && !history.some((h)=>h.id === e.id && now - h.at < e.cooldownMs);
    const eligible = __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$library$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["library"].filter((e)=>e.category === category && allowed(e));
    // Stable author order with a preference for emotional continuity, never render-time randomness.
    return eligible.find((e)=>e.expression === mood) ?? eligible[0] ?? __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$library$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["library"].find((e)=>e.category === 'fallback' && allowed(e)) ?? null;
}
function personalityMood(s) {
    if (s.phase === 'sleep') return 'deepSleep';
    if ([
        'rest',
        'doze',
        'one-eye',
        'drowsy'
    ].includes(s.phase)) return s.entry?.category === 'wake' ? 'confused' : 'sleepy';
    // Fully withdrawn: the lids come down and stay down. Not angry — just done.
    if (withdrawal(s.clicks) === 3) return 'sleepy';
    if (s.phase === 'look') return 'curious';
    if ([
        'hello',
        'followup'
    ].includes(s.phase)) return s.entry?.category === 'repeat' && s.clicks >= 3 ? 'annoyed' : s.entry?.expression ?? 'resting';
    return 'resting';
}
function personalityReducer(s, e) {
    if (e.type === 'resume') return {
        ...s,
        phase: 'idle',
        entry: null,
        revision: s.revision + 1,
        lastInput: Date.now()
    };
    if (e.type === 'ambient') return s.phase === 'idle' && e.now - s.lastInput >= 90000 ? {
        ...s,
        phase: 'drowsy',
        entry: null,
        revision: s.revision + 1
    } : s;
    if (e.type === 'language') return {
        ...s,
        language: e.language
    };
    if (e.type === 'advance') {
        if (e.revision !== s.revision) return s;
        const next = s.phase === 'recover' ? s.destination : __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$state$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["sequence"][s.phase]?.next ?? s.phase;
        return {
            ...s,
            phase: next,
            revision: s.revision + 1
        };
    }
    const elapsed = e.now - s.lastInput;
    // A drag disturbs it as much as a poke does, so it feeds the same intensity. A hold belongs to the
    // drag that is already counted, so it does not add another rung.
    const clicks = e.event === 'tap' || e.event === 'pull' ? clickIntensity(s.clicks, elapsed) : s.clicks;
    // Idle speech never interrupts a sequence or sleep. Rapid taps update intensity, not timers.
    if (e.event === 'arrival' && e.now - s.lastAccepted < 650) return s;
    if (e.event === 'inactive' && s.phase !== 'idle') return s;
    if ((e.event === 'tap' || e.event === 'pull') && e.now - s.lastAccepted < 650) return {
        ...s,
        clicks,
        lastInput: e.now
    };
    const category = e.event === 'tap' ? s.phase === 'sleep' || s.phase === 'drowsy' || s.destination === 'sleep' ? 'wake' : clicks >= 6 ? 'excessive' : clicks >= 2 ? 'repeat' : 'tap' : e.event;
    if (e.event === 'inactive' && elapsed < 90000) return s;
    if (category === 'sleep' && s.phase === 'sleep') return s;
    const entry = chooseEntry(category, s.history, e.now, personalityMood(s), e.language);
    // Exhausted pools fall back to quiet acknowledgement; an active line is allowed to finish.
    if (!entry) {
        if (category === 'sleep' || category === 'wake') return {
            ...s,
            clicks,
            lastInput: e.now,
            entry: null,
            destination: category === 'sleep' ? 'sleep' : 'idle',
            phase: category === 'sleep' ? 'doze' : 'waking',
            revision: s.revision + 1
        };
        return {
            ...s,
            clicks,
            lastInput: e.now
        };
    }
    const history = [
        ...s.history.filter((h)=>e.now - h.at < 180000),
        {
            id: entry.id,
            at: e.now
        }
    ].slice(-44);
    return {
        ...s,
        phase: category === 'arrival' ? 'rest' : category === 'wake' ? 'one-eye' : 'hello',
        revision: s.revision + 1,
        clicks,
        lastInput: e.now,
        lastAccepted: e.now,
        entry,
        history,
        destination: category === 'sleep' ? 'sleep' : 'idle',
        language: e.language
    };
}
function speechFor(s) {
    const w = speechWithdrawal(s);
    if (s.phase === 'hello') return {
        text: w === 3 ? '' : w === 2 ? '…' : s.entry?.korean ?? '',
        side: 'left'
    };
    if (s.phase === 'followup') return {
        text: w >= 1 ? '' : s.entry?.followup[s.language] ?? '',
        side: 'right'
    };
    return {
        text: '',
        side: null
    };
}
function phaseDelay(s) {
    if (s.phase === 'hello' || s.phase === 'followup') {
        const { text } = speechFor(s);
        if (!text) return 420;
        return s.phase === 'hello' ? __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$state$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["sequence"].hello?.delay ?? 1500 : Math.max(2200, Math.min(4800, text.length * 65));
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$state$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["sequence"][s.phase]?.delay;
}
}),
"[project]/character/state.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * The phase vocabulary and stage timings the live character uses. The reducer itself lives in
 * character/personality.ts; the Phase 1.0 `controller` that used to live here was retired on
 * 2026-11-15 (docs/retired-eung-20261115/).
 */ __turbopack_context__.s([
    "sequence",
    ()=>sequence
]);
const sequence = {
    drowsy: {
        next: 'sleep',
        delay: 90000
    },
    rest: {
        next: 'one-eye',
        delay: 1000
    },
    'one-eye': {
        next: 'hello',
        delay: 1100
    },
    hello: {
        next: 'look',
        delay: 1500
    },
    look: {
        next: 'followup',
        delay: 700
    },
    followup: {
        next: 'recover',
        delay: 2600
    },
    recover: {
        next: 'idle',
        delay: 1000
    },
    doze: {
        next: 'sleep',
        delay: 900
    },
    waking: {
        next: 'recover',
        delay: 800
    },
    wake: {
        next: 'waking',
        delay: 800
    },
    react: {
        next: 'idle',
        delay: 2200
    }
};
}),
"[project]/components/LivingRoom.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>LivingRoom
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/shared/lib/app-dynamic.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$personality$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/character/personality.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$dialogue$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/character/dialogue.ts [app-ssr] (ecmascript)");
;
'use client';
;
;
;
;
;
;
const Scene = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])(async ()=>{}, {
    loadableGenerated: {
        modules: [
            "[project]/components/Scene.tsx [app-client] (ecmascript, next/dynamic entry)"
        ]
    },
    ssr: false,
    loading: ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "scene-loading",
            children: "settling in…"
        }, void 0, false, {
            fileName: "[project]/components/LivingRoom.tsx",
            lineNumber: 8,
            columnNumber: 67
        }, ("TURBOPACK compile-time value", void 0))
});
function LivingRoom() {
    const speechTarget = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null), languageRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])('EN'), booted = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(false);
    const [state, send] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useReducer"])(__TURBOPACK__imported__module__$5b$project$5d2f$character$2f$personality$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["personalityReducer"], __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$personality$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["personalityInitial"]);
    const { phase, language: lang } = state;
    languageRef.current = lang;
    const [ready, setReady] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false), [lampOn, setLampOn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const [catPulse, setCatPulse] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0), [laptopOpen, setLaptopOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true), [pullPulse, setPullPulse] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0), [noteStage, setNoteStage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0), [fanOn, setFanOn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false), [phoneUp, setPhoneUp] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false), [systemReduced, setSystemReduced] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false), [quiet, setQuiet] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false), [hint, setHint] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const interact = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((event)=>send({
            type: 'interact',
            event,
            now: Date.now(),
            language: languageRef.current
        }), []);
    const onReady = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        if (booted.current) return;
        booted.current = true;
        setReady(true);
        let seen = false;
        try {
            seen = sessionStorage.getItem('eungg-visited') === 'yes';
            sessionStorage.setItem('eungg-visited', 'yes');
        } catch  {}
        if (seen) send({
            type: 'resume'
        });
        else interact('arrival');
    }, [
        interact
    ]);
    const laptopState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(true);
    laptopState.current = laptopOpen;
    const onPull = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((kind)=>interact(kind), [
        interact
    ]);
    const onObject = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((object)=>{
        switch(object){
            case 'eung':
                interact('tap');
                break;
            case 'cat':
                setCatPulse((n)=>n + 1);
                interact('cat');
                break;
            case 'laptop':
                {
                    const open = laptopState.current;
                    laptopState.current = !open;
                    setLaptopOpen(!open);
                    interact(open ? 'laptopShut' : 'laptopOpen');
                    break;
                }
            case 'fan':
                setFanOn((on)=>!on);
                interact('fan');
                break;
            case 'phone':
                setPhoneUp(true);
                interact('phone');
                break;
            case 'mug':
                interact('mug');
                break;
            case 'lamp':
                setLampOn((on)=>!on);
                interact('lamp');
        }
    }, [
        interact
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        try {
            const saved = localStorage.getItem('eungg-language');
            if (saved && saved in __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$dialogue$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["languages"]) {
                languageRef.current = saved;
                send({
                    type: 'language',
                    language: saved
                });
            }
            setQuiet(localStorage.getItem('eungg-still') === 'yes');
            setHint(localStorage.getItem('eungg-hint-dismissed') !== 'yes');
        } catch  {}
        const media = matchMedia('(prefers-reduced-motion: reduce)');
        const update = ()=>setSystemReduced(media.matches);
        update();
        media.addEventListener('change', update);
        return ()=>{
            media.removeEventListener('change', update);
            document.body.style.cursor = '';
        };
    }, []);
    // A phone turned face up does not stay that way.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!phoneUp) return;
        const timer = setTimeout(()=>setPhoneUp(false), 4200);
        return ()=>clearTimeout(timer);
    }, [
        phoneUp
    ]);
    // The note only ever gets worse within a visit: you do not un-write it by leaving it alone.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        setNoteStage((stage)=>Math.max(stage, (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$personality$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["withdrawal"])(state.clicks)));
    }, [
        state.clicks
    ]);
    const stageDelay = (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$personality$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["phaseDelay"])(state);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!ready || stageDelay === undefined) return;
        const timer = setTimeout(()=>send({
                type: 'advance',
                revision: state.revision
            }), stageDelay);
        return ()=>clearTimeout(timer);
    }, [
        ready,
        stageDelay,
        state.revision
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (phase !== 'idle' || quiet || systemReduced || !ready) return;
        const timer = setTimeout(()=>send({
                type: 'ambient',
                now: Date.now()
            }), 90000);
        return ()=>clearTimeout(timer);
    }, [
        phase,
        state.revision,
        state.lastInput,
        quiet,
        systemReduced,
        ready
    ]);
    const reduced = systemReduced || quiet;
    const { text: line, side } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$personality$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["speechFor"])(state);
    const speech = {
        phase,
        text: line,
        side,
        language: phase === 'hello' ? 'ko' : lang === 'EN' ? 'en' : lang === 'JA' ? 'ja' : lang === 'KO' ? 'ko' : lang,
        revision: state.revision,
        duration: (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$personality$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["phaseDelay"])(state) ?? 2200
    };
    const openMenu = (event)=>{
        const current = event.currentTarget;
        if (current.open) document.querySelectorAll('.settings[open],.explore[open]').forEach((menu)=>{
            if (menu !== current) menu.open = false;
        });
    };
    const asleep = phase === 'sleep' || phase === 'drowsy' || state.destination === 'sleep';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        onKeyDown: (event)=>{
            if (event.key === 'Escape') {
                const menu = event.target.closest('details');
                if (menu) {
                    menu.open = false;
                    menu.querySelector('summary')?.focus();
                }
            }
        },
        className: `living-room ${lampOn ? 'lamplit' : 'moonlit'}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "brand-lockup",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                className: "brand",
                                href: "/",
                                "aria-label": "eungg home",
                                children: [
                                    "eungg",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "."
                                    }, void 0, false, {
                                        fileName: "[project]/components/LivingRoom.tsx",
                                        lineNumber: 32,
                                        columnNumber: 344
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/LivingRoom.tsx",
                                lineNumber: 32,
                                columnNumber: 282
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "slogan",
                                children: "응. whatever."
                            }, void 0, false, {
                                fileName: "[project]/components/LivingRoom.tsx",
                                lineNumber: 32,
                                columnNumber: 365
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/LivingRoom.tsx",
                        lineNumber: 32,
                        columnNumber: 252
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "header-tools",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "language",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "sr-only",
                                        children: "Language"
                                    }, void 0, false, {
                                        fileName: "[project]/components/LivingRoom.tsx",
                                        lineNumber: 32,
                                        columnNumber: 467
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                        value: lang,
                                        onChange: (e)=>{
                                            const value = e.target.value;
                                            send({
                                                type: 'language',
                                                language: value
                                            });
                                            try {
                                                localStorage.setItem('eungg-language', value);
                                            } catch  {}
                                        },
                                        children: Object.entries(__TURBOPACK__imported__module__$5b$project$5d2f$character$2f$dialogue$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["languages"]).map(([key, label])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: key,
                                                children: label
                                            }, key, false, {
                                                fileName: "[project]/components/LivingRoom.tsx",
                                                lineNumber: 32,
                                                columnNumber: 727
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/components/LivingRoom.tsx",
                                        lineNumber: 32,
                                        columnNumber: 508
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/LivingRoom.tsx",
                                lineNumber: 32,
                                columnNumber: 439
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                                className: "settings",
                                onToggle: openMenu,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                                        "aria-label": "Room settings",
                                        children: [
                                            "☷",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "sr-only",
                                                children: " Settings"
                                            }, void 0, false, {
                                                fileName: "[project]/components/LivingRoom.tsx",
                                                lineNumber: 32,
                                                columnNumber: 879
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/LivingRoom.tsx",
                                        lineNumber: 32,
                                        columnNumber: 842
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "popover",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                children: "Make yourself comfortable."
                                            }, void 0, false, {
                                                fileName: "[project]/components/LivingRoom.tsx",
                                                lineNumber: 32,
                                                columnNumber: 956
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "setting-row",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "checkbox",
                                                        checked: reduced,
                                                        disabled: systemReduced,
                                                        onChange: (e)=>{
                                                            setQuiet(e.target.checked);
                                                            try {
                                                                localStorage.setItem('eungg-still', e.target.checked ? 'yes' : 'no');
                                                            } catch  {}
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/LivingRoom.tsx",
                                                        lineNumber: 32,
                                                        columnNumber: 1022
                                                    }, this),
                                                    "Still mode"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/LivingRoom.tsx",
                                                lineNumber: 32,
                                                columnNumber: 991
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                children: systemReduced ? 'Your device prefers reduced motion.' : 'Less movement. Same company.'
                                            }, void 0, false, {
                                                fileName: "[project]/components/LivingRoom.tsx",
                                                lineNumber: 32,
                                                columnNumber: 1227
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/LivingRoom.tsx",
                                        lineNumber: 32,
                                        columnNumber: 931
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/LivingRoom.tsx",
                                lineNumber: 32,
                                columnNumber: 792
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/LivingRoom.tsx",
                        lineNumber: 32,
                        columnNumber: 409
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/LivingRoom.tsx",
                lineNumber: 32,
                columnNumber: 244
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "room-layout",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "sr-only",
                        children: "Eungi’s living room. Somewhere to do nothing."
                    }, void 0, false, {
                        fileName: "[project]/components/LivingRoom.tsx",
                        lineNumber: 33,
                        columnNumber: 31
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "scene",
                        "aria-label": "Interactive living room with Eungi, a cat, a laptop and a lamp",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Scene, {
                                speechTarget: speechTarget,
                                mood: (0, __TURBOPACK__imported__module__$5b$project$5d2f$character$2f$personality$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["personalityMood"])(state),
                                speech: speech,
                                phase: phase,
                                reduced: reduced,
                                onPull: onPull,
                                pullPulse: pullPulse,
                                onObject: onObject,
                                activity: state.lastInput,
                                clicks: state.clicks,
                                attention: [
                                    'hello',
                                    'look',
                                    'followup'
                                ].includes(phase) ? state.entry?.category === 'cat' ? .24 : state.entry?.category.startsWith('laptop') ? -.12 : 0 : 0,
                                lampOn: lampOn,
                                catPulse: catPulse,
                                laptopOpen: laptopOpen,
                                noteStage: noteStage,
                                fanOn: fanOn,
                                phoneUp: phoneUp,
                                onReady: onReady
                            }, void 0, false, {
                                fileName: "[project]/components/LivingRoom.tsx",
                                lineNumber: 33,
                                columnNumber: 204
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                ref: speechTarget,
                                className: `spatial-speech ${reduced ? 'is-still' : ''}`,
                                "data-phase": phase,
                                "data-entry": state.entry?.id,
                                "data-intensity": state.clicks,
                                "data-side": side,
                                style: {
                                    visibility: 'hidden',
                                    textAlign: side === 'left' ? 'right' : 'left'
                                },
                                "aria-hidden": "true",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    lang: speech.language,
                                    style: {
                                        animationDuration: `${speech.duration}ms`
                                    },
                                    children: line
                                }, speech.revision, false, {
                                    fileName: "[project]/components/LivingRoom.tsx",
                                    lineNumber: 33,
                                    columnNumber: 960
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/LivingRoom.tsx",
                                lineNumber: 33,
                                columnNumber: 699
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/LivingRoom.tsx",
                        lineNumber: 33,
                        columnNumber: 105
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/LivingRoom.tsx",
                lineNumber: 33,
                columnNumber: 2
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "sr-only",
                "aria-live": "polite",
                "aria-atomic": "true",
                lang: speech.language,
                children: line
            }, void 0, false, {
                fileName: "[project]/components/LivingRoom.tsx",
                lineNumber: 34,
                columnNumber: 2
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "room-bottom",
                children: [
                    hint ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "interaction-hint",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "Tap something. Or just stay."
                            }, void 0, false, {
                                fileName: "[project]/components/LivingRoom.tsx",
                                lineNumber: 35,
                                columnNumber: 71
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                "aria-label": "Dismiss interaction hint",
                                onClick: ()=>{
                                    setHint(false);
                                    try {
                                        localStorage.setItem('eungg-hint-dismissed', 'yes');
                                    } catch  {}
                                },
                                children: "×"
                            }, void 0, false, {
                                fileName: "[project]/components/LivingRoom.tsx",
                                lineNumber: 35,
                                columnNumber: 106
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/LivingRoom.tsx",
                        lineNumber: 35,
                        columnNumber: 37
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "quiet-note",
                        children: "stay a little."
                    }, void 0, false, {
                        fileName: "[project]/components/LivingRoom.tsx",
                        lineNumber: 35,
                        columnNumber: 264
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                        className: "explore",
                        onToggle: openMenu,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                                children: [
                                    "Explore the room ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        "aria-hidden": "true",
                                        children: "↗"
                                    }, void 0, false, {
                                        fileName: "[project]/components/LivingRoom.tsx",
                                        lineNumber: 35,
                                        columnNumber: 384
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/LivingRoom.tsx",
                                lineNumber: 35,
                                columnNumber: 358
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "popover",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        children: "A little curious?"
                                    }, void 0, false, {
                                        fileName: "[project]/components/LivingRoom.tsx",
                                        lineNumber: 35,
                                        columnNumber: 452
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: "Use these controls, or touch things in the room."
                                    }, void 0, false, {
                                        fileName: "[project]/components/LivingRoom.tsx",
                                        lineNumber: 35,
                                        columnNumber: 478
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>onObject('eung'),
                                        children: "Greet Eungi"
                                    }, void 0, false, {
                                        fileName: "[project]/components/LivingRoom.tsx",
                                        lineNumber: 35,
                                        columnNumber: 533
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>{
                                            setPullPulse((n)=>n + 1);
                                            interact('pull');
                                        },
                                        children: "Pull Eungi out of the nest"
                                    }, void 0, false, {
                                        fileName: "[project]/components/LivingRoom.tsx",
                                        lineNumber: 35,
                                        columnNumber: 592
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>interact(asleep ? 'wake' : 'sleep'),
                                        children: asleep ? 'Wake Eungi gently' : 'Let Eungi rest'
                                    }, void 0, false, {
                                        fileName: "[project]/components/LivingRoom.tsx",
                                        lineNumber: 35,
                                        columnNumber: 690
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>onObject('cat'),
                                        children: "Pet the cat"
                                    }, void 0, false, {
                                        fileName: "[project]/components/LivingRoom.tsx",
                                        lineNumber: 35,
                                        columnNumber: 798
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        "aria-pressed": !laptopOpen,
                                        onClick: ()=>onObject('laptop'),
                                        children: laptopOpen ? 'Close the laptop' : 'Open the laptop'
                                    }, void 0, false, {
                                        fileName: "[project]/components/LivingRoom.tsx",
                                        lineNumber: 35,
                                        columnNumber: 856
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        "aria-pressed": fanOn,
                                        onClick: ()=>onObject('fan'),
                                        children: fanOn ? 'Turn the fan off' : 'Turn the fan on'
                                    }, void 0, false, {
                                        fileName: "[project]/components/LivingRoom.tsx",
                                        lineNumber: 35,
                                        columnNumber: 982
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>onObject('phone'),
                                        children: "Turn the phone over"
                                    }, void 0, false, {
                                        fileName: "[project]/components/LivingRoom.tsx",
                                        lineNumber: 35,
                                        columnNumber: 1094
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>onObject('mug'),
                                        children: "Pick up the mug"
                                    }, void 0, false, {
                                        fileName: "[project]/components/LivingRoom.tsx",
                                        lineNumber: 35,
                                        columnNumber: 1162
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        "aria-pressed": lampOn,
                                        onClick: ()=>onObject('lamp'),
                                        children: lampOn ? 'Dim the lamp' : 'Light the lamp'
                                    }, void 0, false, {
                                        fileName: "[project]/components/LivingRoom.tsx",
                                        lineNumber: 35,
                                        columnNumber: 1224
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/LivingRoom.tsx",
                                lineNumber: 35,
                                columnNumber: 427
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/LivingRoom.tsx",
                        lineNumber: 35,
                        columnNumber: 309
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/LivingRoom.tsx",
                lineNumber: 35,
                columnNumber: 2
            }, this),
            ("TURBOPACK compile-time value", "development") === 'development' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                className: "debug-controls",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                        children: "Developer controls"
                    }, void 0, false, {
                        fileName: "[project]/components/LivingRoom.tsx",
                        lineNumber: 36,
                        columnNumber: 77
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "controls",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>interact('arrival'),
                                children: "Replay greeting"
                            }, void 0, false, {
                                fileName: "[project]/components/LivingRoom.tsx",
                                lineNumber: 36,
                                columnNumber: 140
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>interact('tap'),
                                children: "Say hi"
                            }, void 0, false, {
                                fileName: "[project]/components/LivingRoom.tsx",
                                lineNumber: 36,
                                columnNumber: 206
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>interact('sleep'),
                                children: "Sleep"
                            }, void 0, false, {
                                fileName: "[project]/components/LivingRoom.tsx",
                                lineNumber: 36,
                                columnNumber: 259
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>interact('wake'),
                                children: "Wake"
                            }, void 0, false, {
                                fileName: "[project]/components/LivingRoom.tsx",
                                lineNumber: 36,
                                columnNumber: 313
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("output", {
                                children: [
                                    phase,
                                    " · ",
                                    state.entry?.id
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/LivingRoom.tsx",
                                lineNumber: 36,
                                columnNumber: 365
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/LivingRoom.tsx",
                        lineNumber: 36,
                        columnNumber: 114
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/LivingRoom.tsx",
                lineNumber: 36,
                columnNumber: 41
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/LivingRoom.tsx",
        lineNumber: 32,
        columnNumber: 9
    }, this);
}
}),
];

//# sourceMappingURL=_1rqe3tc5hxn4z._.js.map