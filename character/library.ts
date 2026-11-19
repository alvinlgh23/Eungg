import type {Language} from './dialogue';
import type {Expression} from './expressions';
export type Category='arrival'|'tap'|'repeat'|'excessive'|'wake'|'sleep'|'pull'|'hold'|'inactive'|'fallback'|'cat'|'laptopShut'|'laptopOpen'|'lamp'|'fan'|'phone'|'mug'|'again'|'missed'|'forgive'|'nightWake'|'fond';
export interface Entry {id:string;category:Category;korean:string;followup:Record<Language,string>;expression:Expression;cooldownMs:number;intensity?:number;cue?:'settle'|'notice'}
const moods:Record<Category,Expression>={arrival:'secretlyHappy',tap:'curious',repeat:'side-eye',excessive:'resting',wake:'confused',sleep:'sleepy',pull:'confused',hold:'side-eye',inactive:'sleepy',fallback:'resting',cat:'side-eye',laptopShut:'secretlyHappy',laptopOpen:'annoyed',lamp:'sleepy',fan:'confused',phone:'side-eye',mug:'resting',again:'side-eye',missed:'side-eye',forgive:'secretlyHappy',nightWake:'sleepy',fond:'secretlyHappy'};
// Authored lines. Columns: event, Korean reflex, EN, zh-CN, zh-TW, JA, KO.
// `pull` answers being dragged out of the nest, `hold` being kept up there (components/Sunken.tsx).
// They replace the beanie/headphone entries, which had nothing left to react to once the
// half-submerged mascot moved into the room without accessories.
const rows=`arrival|왔어?|oh. you’re here.|哦，你来啦。|喔，你來啦。|あ、来たんだ。|아, 왔구나.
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
export const library:Entry[]=rows.split('\n').map((row,index)=>{const [category,korean,EN,cn,tw,JA,KO]=row.split('|');const event=category as Category;return {id:`${event}-${index+1}`,category:event,korean,followup:{EN,'zh-CN':cn,'zh-TW':tw,JA,KO},expression:moods[event],cooldownMs:event==='inactive'?180000:45000,intensity:event==='repeat'?3:event==='excessive'?6:1,cue:event==='sleep'?'settle':'notice'};});

library.push({id:'fallback-45',category:'fallback',korean:'응.',followup:{EN:'still here. just out of words.','zh-CN':'还在。只是暂时没话了。','zh-TW':'還在。只是暫時沒話了。',JA:'いるよ。言葉はちょっと休憩。',KO:'여기 있어. 말은 좀 쉬는 중이야.'},expression:'resting',cooldownMs:60000});

library.push(
 {id:'cat-46',category:'cat',korean:'쉬게 둬.',followup:{EN:'the cat had a very full schedule.','zh-CN':'猫今天的日程很满。','zh-TW':'貓今天的行程很滿。',JA:'猫は今日、忙しかったから。',KO:'고양이 오늘 일정 꽉 찼었어.'},expression:'side-eye',cooldownMs:60000},
 // Shutting the laptop is the correct thing to do with a laptop, so it gets the closest thing to
 // approval this character has. Opening one is a threat to do work, and is answered accordingly.
 {id:'laptopShut-47',category:'laptopShut',korean:'어, 잘했어.',followup:{EN:'good. that stays shut.','zh-CN':'很好。就这么关着。','zh-TW':'很好。就這麼關著。',JA:'よし。閉じたままで。',KO:'잘했어. 그대로 닫아둬.'},expression:'secretlyHappy',cooldownMs:60000},
 {id:'laptopShut-55',category:'laptopShut',korean:'그래.',followup:{EN:'nothing in there was urgent.','zh-CN':'里面没什么急事。','zh-TW':'裡面沒什麼急事。',JA:'中に急ぎはなかった。',KO:'안에 급한 건 없었어.'},expression:'secretlyHappy',cooldownMs:60000},
 {id:'laptopOpen-56',category:'laptopOpen',korean:'왜 열어.',followup:{EN:'why would you open that.','zh-CN':'你干嘛要打开它。','zh-TW':'你幹嘛要打開它。',JA:'なんで開けるの。',KO:'그걸 왜 열어.'},expression:'annoyed',cooldownMs:60000},
 {id:'laptopOpen-57',category:'laptopOpen',korean:'하지 마.',followup:{EN:'close it. it was better closed.','zh-CN':'关上吧。关着的时候好多了。','zh-TW':'關上吧。關著的時候好多了。',JA:'閉じて。閉じてたほうがよかった。',KO:'닫아. 닫혀 있는 게 나았어.'},expression:'annoyed',cooldownMs:60000},
 // Every entry sits on a 60 s cooldown, so a two-line pool is dry after two uses and the third
 // falls through to the fallback. Toggles reach that fastest — flipping something on and off twice
 // is an ordinary thing to do — so the categories a visitor can flip carry three or four lines.
 {id:'cat-58',category:'cat',korean:'자잖아.',followup:{EN:'it’s asleep. obviously.','zh-CN':'它睡着呢。当然了。','zh-TW':'牠睡著呢。當然了。',JA:'寝てるよ。当然。',KO:'자고 있잖아. 당연히.'},expression:'side-eye',cooldownMs:60000},
 {id:'cat-59',category:'cat',korean:'부럽다.',followup:{EN:'now that’s commitment.','zh-CN':'这才叫专业。','zh-TW':'這才叫專業。',JA:'あれこそ本気。',KO:'저게 진짜 프로지.'},expression:'side-eye',cooldownMs:60000},
 {id:'lamp-60',category:'lamp',korean:'밝다.',followup:{EN:'it was fine before.','zh-CN':'刚才就挺好的。','zh-TW':'剛才就挺好的。',JA:'さっきので十分だった。',KO:'아까 그대로도 괜찮았어.'},expression:'sleepy',cooldownMs:60000},
 {id:'lamp-61',category:'lamp',korean:'어두워.',followup:{EN:'now nobody can see anything. good.','zh-CN':'现在谁都看不见了。很好。','zh-TW':'現在誰都看不見了。很好。',JA:'もう何も見えない。いいね。',KO:'이제 아무것도 안 보여. 좋네.'},expression:'sleepy',cooldownMs:60000},
 {id:'lamp-62',category:'lamp',korean:'계속?',followup:{EN:'you can keep doing that.','zh-CN':'你可以一直按。','zh-TW':'你可以一直按。',JA:'ずっとやってていいよ。',KO:'계속 그래도 돼.'},expression:'sleepy',cooldownMs:60000},
 {id:'fan-63',category:'fan',korean:'또.',followup:{EN:'on. off. on.','zh-CN':'开。关。开。','zh-TW':'開。關。開。',JA:'オン。オフ。オン。',KO:'켰다. 껐다. 켰다.'},expression:'confused',cooldownMs:60000},
 {id:'fan-64',category:'fan',korean:'시끄러.',followup:{EN:'it was quieter without.','zh-CN':'没开的时候安静点。','zh-TW':'沒開的時候安靜點。',JA:'つけてないほうが静かだった。',KO:'안 켰을 때가 더 조용했어.'},expression:'confused',cooldownMs:60000},
 {id:'laptopShut-65',category:'laptopShut',korean:'닫혔다.',followup:{EN:'and it stays that way.','zh-CN':'就这样别动了。','zh-TW':'就這樣別動了。',JA:'このままにしておいて。',KO:'그대로 두자.'},expression:'secretlyHappy',cooldownMs:60000},
 {id:'laptopOpen-66',category:'laptopOpen',korean:'또 열었어.',followup:{EN:'there is nothing in there.','zh-CN':'里面什么都没有。','zh-TW':'裡面什麼都沒有。',JA:'中には何もないよ。',KO:'안에 아무것도 없어.'},expression:'annoyed',cooldownMs:60000},
 {id:'phone-67',category:'phone',korean:'놔둬.',followup:{EN:'it will still be there later.','zh-CN':'它等会儿还在那儿。','zh-TW':'它等會兒還在那兒。',JA:'あとでもそこにあるよ。',KO:'나중에도 거기 있어.'},expression:'side-eye',cooldownMs:60000},
 {id:'mug-68',category:'mug',korean:'안 마실 거야?',followup:{EN:'neither of us is drinking that.','zh-CN':'我们俩都不会喝的。','zh-TW':'我們倆都不會喝的。',JA:'どっちも飲まないでしょ。',KO:'우리 둘 다 안 마실 거잖아.'},expression:'resting',cooldownMs:60000},
 // Memory and time (character/memory.ts, character/clock.ts). Each of these is said at most once a
 // visit, and rotates across visits rather than repeating the first line every time.
 {id:'again-69',category:'again',korean:'또 왔네.',followup:{EN:'back already.','zh-CN':'又来了。','zh-TW':'又來了。',JA:'もう戻ってきた。',KO:'벌써 또 왔네.'},expression:'side-eye',cooldownMs:60000},
 {id:'again-70',category:'again',korean:'응, 어서.',followup:{EN:'the room didn’t change. neither did i.','zh-CN':'房间没变。我也没变。','zh-TW':'房間沒變。我也沒變。',JA:'部屋はそのまま。こっちも。',KO:'방은 그대로야. 나도 그대로고.'},expression:'side-eye',cooldownMs:60000},
 {id:'again-71',category:'again',korean:'어, 또.',followup:{EN:'more than once today. noted.','zh-CN':'今天不止一次了。记下了。','zh-TW':'今天不只一次了。記下了。',JA:'今日は一回じゃないね。覚えとく。',KO:'오늘 한 번이 아니네. 기억해둘게.'},expression:'side-eye',cooldownMs:60000},
 {id:'missed-72',category:'missed',korean:'어제는.',followup:{EN:'you skipped a day. not that i counted.','zh-CN':'你漏了一天。我可没在数。','zh-TW':'你漏了一天。我可沒在數。',JA:'一日抜けたね。数えてないけど。',KO:'하루 빠졌네. 센 건 아니고.'},expression:'side-eye',cooldownMs:60000},
 {id:'missed-73',category:'missed',korean:'왔어.',followup:{EN:'the cat asked about you. probably.','zh-CN':'猫问起你了。大概吧。','zh-TW':'貓問起你了。大概吧。',JA:'猫が君のこと聞いてた。たぶん。',KO:'고양이가 너 찾더라. 아마도.'},expression:'side-eye',cooldownMs:60000},
 {id:'missed-74',category:'missed',korean:'음.',followup:{EN:'took you a while.','zh-CN':'你隔了一阵子才来。','zh-TW':'你隔了一陣子才來。',JA:'ちょっと間があいたね。',KO:'좀 오래 걸렸네.'},expression:'side-eye',cooldownMs:60000},
 {id:'forgive-75',category:'forgive',korean:'...아, 너구나.',followup:{EN:'oh. it’s you. fine.','zh-CN':'哦，是你啊。行吧。','zh-TW':'喔，是你啊。好吧。',JA:'あ、君か。まあいいや。',KO:'아, 너구나. 됐어.'},expression:'secretlyHappy',cooldownMs:60000},
 {id:'forgive-76',category:'forgive',korean:'이제 왔어?',followup:{EN:'i wasn’t waiting. for the record.','zh-CN':'我没在等。先说清楚。','zh-TW':'我沒在等。先說清楚。',JA:'待ってないから。一応ね。',KO:'기다린 거 아니야. 일단 말해두는데.'},expression:'secretlyHappy',cooldownMs:60000},
 {id:'forgive-77',category:'forgive',korean:'흥.',followup:{EN:'that was a long time. even for me.','zh-CN':'这段时间有点长。连我都觉得。','zh-TW':'這段時間有點長。連我都覺得。',JA:'長かったね。こっちにしても。',KO:'꽤 오래였어. 나한테도.'},expression:'secretlyHappy',cooldownMs:60000},
 {id:'nightWake-78',category:'nightWake',korean:'...지금?',followup:{EN:'still up? yeah. same.','zh-CN':'还没睡？我也是。','zh-TW':'還沒睡？我也是。',JA:'まだ起きてるの？こっちも。',KO:'아직 안 자? 나도.'},expression:'sleepy',cooldownMs:60000},
 {id:'nightWake-79',category:'nightWake',korean:'몇 시야.',followup:{EN:'it’s late. you can stay anyway.','zh-CN':'很晚了。不过你可以待着。','zh-TW':'很晚了。不過你可以待著。',JA:'遅いね。でもいていいよ。',KO:'늦었네. 그래도 있어도 돼.'},expression:'sleepy',cooldownMs:60000},
 {id:'nightWake-80',category:'nightWake',korean:'응...',followup:{EN:'everyone’s asleep. except here.','zh-CN':'大家都睡了。除了这里。','zh-TW':'大家都睡了。除了這裡。',JA:'みんな寝てる。ここ以外は。',KO:'다들 자. 여기 빼고.'},expression:'sleepy',cooldownMs:60000},
 {id:'fond-81',category:'fond',korean:'응.',followup:{EN:'it’s nicer with you here. don’t make it weird.','zh-CN':'你在的话，挺好的。别多想。','zh-TW':'你在的話，挺好的。別多想。',JA:'君がいると悪くない。深い意味はないよ。',KO:'네가 있으면 좀 낫네. 이상하게 생각하지 마.'},expression:'secretlyHappy',cooldownMs:60000},
 {id:'fond-82',category:'fond',korean:'있어.',followup:{EN:'you can keep coming. i’ll be here. obviously.','zh-CN':'你可以一直来。我会在。当然。','zh-TW':'你可以一直來。我會在。當然。',JA:'また来ていいよ。ここにいるから。当然。',KO:'계속 와도 돼. 나는 여기 있을 거야. 당연히.'},expression:'secretlyHappy',cooldownMs:60000},
 {id:'fond-83',category:'fond',korean:'좋다.',followup:{EN:'doing nothing together still counts.','zh-CN':'一起什么都不做，也算数。','zh-TW':'一起什麼都不做，也算數。',JA:'一緒に何もしないのも、悪くない。',KO:'같이 아무것도 안 하는 것도 나쁘지 않아.'},expression:'secretlyHappy',cooldownMs:60000},
 {id:'lamp-48',category:'lamp',korean:'음.',followup:{EN:'a change of atmosphere. ambitious.','zh-CN':'换个气氛。挺有行动力。','zh-TW':'換個氣氛。挺有行動力。',JA:'模様替え気分？やる気あるね。',KO:'분위기 바꾸게? 의욕 있네.'},expression:'sleepy',cooldownMs:60000},
 // The fan blows at it, the phone is face down for a reason, and the mug has been there since
 // yesterday. Two lines each, so they do not repeat the moment a visitor tries them twice.
 {id:'fan-49',category:'fan',korean:'바람.',followup:{EN:'oh. weather.','zh-CN':'哦，天气。','zh-TW':'喔，天氣。',JA:'あ、天気。',KO:'아, 날씨.'},expression:'confused',cooldownMs:60000},
 {id:'fan-50',category:'fan',korean:'됐어.',followup:{EN:'that’s enough climate.','zh-CN':'气候够了。','zh-TW':'氣候夠了。',JA:'気候はもう十分。',KO:'기후는 이제 충분해.'},expression:'confused',cooldownMs:60000},
 {id:'phone-51',category:'phone',korean:'어.',followup:{EN:'leave it face down.','zh-CN':'让它扣着吧。','zh-TW':'讓它扣著吧。',JA:'伏せたままでいいよ。',KO:'그냥 엎어둬.'},expression:'side-eye',cooldownMs:60000},
 {id:'phone-52',category:'phone',korean:'또 뭐래.',followup:{EN:'whatever that is, it can wait.','zh-CN':'不管那是什么，都能等。','zh-TW':'不管那是什麼，都能等。',JA:'それが何であれ、後でいい。',KO:'그게 뭐든 나중에 돼.'},expression:'side-eye',cooldownMs:60000},
 {id:'mug-53',category:'mug',korean:'식었어.',followup:{EN:'that went cold a while ago.','zh-CN':'那早就凉了。','zh-TW':'那早就涼了。',JA:'それ、とっくに冷めてる。',KO:'그거 식은 지 한참 됐어.'},expression:'resting',cooldownMs:60000},
 {id:'mug-54',category:'mug',korean:'그대로 둬.',followup:{EN:'it’s been there since yesterday.','zh-CN':'从昨天就放那儿了。','zh-TW':'從昨天就放那兒了。',JA:'昨日からそこにある。',KO:'어제부터 거기 있어.'},expression:'resting',cooldownMs:60000},
);
