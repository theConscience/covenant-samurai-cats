const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./main-BamhQGE4.js","./knightManifest-BXacFYHd.js","./spells-D9pBO_uA.js","./knightManifest-D1EuHPAU.css","./skin-Cn-qh5k2.js","./skin-DbvN57JO.css"])))=>i.map(i=>d[i]);
import{S as L}from"./spells-D9pBO_uA.js";import{i as T}from"./skin-Cn-qh5k2.js";const z="modulepreload",E=function(t,e){return new URL(t,e).href},x={},B=function(e,o,n){let s=Promise.resolve();if(o&&o.length>0){let r=function(i){return Promise.all(i.map(b=>Promise.resolve(b).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const d=document.getElementsByTagName("link"),f=document.querySelector("meta[property=csp-nonce]"),c=(f==null?void 0:f.nonce)||(f==null?void 0:f.getAttribute("nonce"));s=r(o.map(i=>{if(i=E(i,n),i in x)return;x[i]=!0;const b=i.endsWith(".css"),h=b?'[rel="stylesheet"]':"";if(!!n)for(let p=d.length-1;p>=0;p--){const u=d[p];if(u.href===i&&(!b||u.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${i}"]${h}`))return;const a=document.createElement("link");if(a.rel=b?"stylesheet":z,b||(a.as="script"),a.crossOrigin="",a.href=i,c&&a.setAttribute("nonce",c),document.head.appendChild(a),b)return new Promise((p,u)=>{a.addEventListener("load",p),a.addEventListener("error",()=>u(new Error(`Unable to preload CSS for ${i}`)))})}))}function l(r){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=r,window.dispatchEvent(d),!d.defaultPrevented)throw r}return s.then(r=>{for(const d of r||[])d.status==="rejected"&&l(d.reason);return e().catch(l)})},O=`<!doctype html>
<html lang="ru">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Ритм дуэли · Covenant Fighters</title>
    <link rel="icon" href="data:," />
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <main>
      <header>
        <svg
          width="40"
          height="48"
          viewBox="0 0 42 48"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          aria-hidden="true"
        >
          <path d="M21 2 39 12V28L21 45 3 28V12Z M6 16l15 19 15-19 M10 24H32" />
          <path fill="currentColor" d="M21 6l3 6-3 15-3-15zM20 25h2v12h-2Z" />
        </svg>
        <div class="wordmark">Covenant Fighters<small>Лаборатория ритма · 2.0</small></div>
        <div class="spacer"></div>
        <a class="versions" id="skin"></a><a class="versions" href="../rhythm-hub/">Все стенды</a>
        <button id="hint" aria-pressed="false" title="Ориентир по последнему публичному ритму">
          ♢ Доли выкл.
        </button>
        <button id="audio" aria-pressed="true">♪ Звук вкл.</button>
        <button id="guideBtn" aria-label="Как играть">?</button>
      </header>
      <div id="bench">
        <div class="switch"><button id="static">На месте</button><button id="line">На линии</button></div>
        <label class="speed"
          >Скорость <input id="speed" type="range" min="25" max="300" step="25" value="100" /><output
            id="rate"
            >×1</output
          ></label
        >
        <button id="tune" aria-expanded="false">☷ Настроить бой</button>
      </div>
      <section id="sliders" hidden></section>
      <nav id="modes" aria-label="Ритм боя"></nav>
      <section id="arena" aria-label="Арена">
        <canvas width="1120" height="376" aria-label="Два рыцаря на каменном мосту"></canvas>
        <div id="hud"></div>
        <div id="clock"></div>
        <div id="banner"></div>
        <div id="progress"></div>
      </section>
      <section class="bar">
        <button class="primary" id="start">▶ Играть</button>
        <button id="restart">↻ Заново</button>
        <button id="swap">⇄ Сменить стороны</button>
        <button id="repeat" title="Тот же сценарий, те же броски при тех же действиях">
          Те же условия
        </button>
        <button id="review">Разбор ↓</button><button id="leave" hidden>Выйти из боя</button>
      </section>
      <section id="stepper" hidden class="bar">
        <strong id="stepTime"></strong><button id="to900">До 900</button><button id="to1200">До 1200</button
        ><button id="tick">+50 мс →</button><button id="resolve">До конца</button>
      </section>
      <div id="keys"></div>
      <div id="deck" hidden></div>
      <section id="settings">
        <label
          >Раунд<select id="scenario">
            <option value="practice">Учебный бой · 8 с</option>
            <option value="habit">Привычка и подмена</option>
            <option value="learn">Обмани соперника</option>
            <option value="drill">Пауза по шагам</option>
            <optgroup label="Свободная дуэль">
              <option value="free">Дуэль · 24 с</option>
              <option value="minute">Дуэль · 1 мин</option>
              <option value="five">Дуэль · 5 мин</option>
            </optgroup>
          </select></label
        >
        <label
          >Соперник<select id="opponent">
            <option value="bot">Бот · тактик</option>
            <option value="basic">Бот · новичок</option>
            <option value="expert">Бот · мастер</option>
            <option value="human">Второй игрок</option>
          </select></label
        >
        <label
          >Моя сторона<select id="player">
            <option>A</option>
            <option>B</option>
          </select></label
        >
        <label id="supplyLabel" hidden
          >Запас на бой<select id="supply">
            <option value="extended">2500 HP · 20 + 20</option>
            <option value="classic">500 HP · 4 + 4</option>
          </select></label
        ><label id="entryLabel"
          >Вступление<select id="entry">
            <option value="auto">Вместе</option>
            <option value="manual">Вручную</option>
          </select></label
        >
        <label id="firstLabel" hidden
          >Первый удар<select id="first">
            <option>A</option>
            <option>B</option>
          </select></label
        >
        <label id="guessLabel" hidden
          >Мой прогноз<select id="guess">
            <option value="">Без прогноза</option>
            <option value="bless2">После двух ударов</option>
            <option value="bless3">После трёх</option>
            <option value="sword">Только меч</option>
          </select></label
        >
        <label
          >Расходники<select id="ammo">
            <option value="standard">Стандарт</option>
            <option value="custom">Свой запас</option>
            <option value="endless">Бесконечные</option>
          </select></label
        >
        <button id="newSeries">Новая серия</button>
      </section>
      <p id="info"></p>
      <section class="panel" id="report" hidden>
        <div class="bar">
          <h2 id="outcome"></h2>
          <button id="download">Скачать JSON ↓</button>
        </div>
        <p id="verdict"></p>
        <details id="reasoning" hidden>
          <summary>Решения соперника</summary>
          <div id="decisions" class="scroll"></div>
        </details>
        <div id="trackNav" class="bar" hidden>
          <button id="backPage">← Раньше</button><span id="segment"></span
          ><button id="nextPage">Позже →</button>
        </div>
        <div id="tracks"></div>
        <div class="bar playhead">
          <button id="prev">−50</button><button id="watch">▶ ×¼</button
          ><input id="seek" type="range" min="0" step="50" aria-label="Время повтора" /><button id="next">
            +50</button
          ><output id="time"></output>
        </div>
        <div id="moment"></div>
        <p id="detail"></p>
        <details open>
          <summary>Цена решения</summary>
          <div id="compare"></div>
        </details>
        <details>
          <summary>Журнал действий</summary>
          <div id="log" class="scroll"></div>
        </details>
        <div class="bar">
          <div id="ratings" class="bar"></div>
          <label><input id="again" type="checkbox" /> Хочу реванш</label>
          <input
            id="note"
            placeholder="Что решило этот размен?"
            maxlength="150"
            aria-label="Фраза о размене"
          />
          <label
            >Хочу ещё<select id="rating">
              <option>—</option>
              <option>1</option>
              <option>2</option>
              <option>3</option>
              <option>4</option>
              <option>5</option>
            </select></label
          >
        </div>
      </section>
      <section class="panel" id="history" hidden>
        <h2>Сравнение раундов</h2>
        <p>
          Оценки по пяти шкалам идут отдельно. Звёздочка означает, что пауза, пошаговый режим или задержка
          кадров помешали измерить реакцию.
        </p>
        <div class="scroll" id="results"></div>
      </section>
      <footer>Клавиатура · Пробел для старта и паузы · Данные остаются в этой вкладке</footer>
    </main>
    <dialog id="guide">
      <form method="dialog"><button style="float: right">Закрыть</button></form>
      <h2>Как играть</h2>
      <p>
        Оставь первый бой без команд. Посмотри, когда рыцарь поднимает меч и как меняется урон. Цель —
        потерять меньше здоровья за раунд.
      </p>
      <p>
        Меч бьёт сам. Благословение даёт максимум урона мечом, проклятие соперника снижает его удар до
        минимума. Каждое заклинание заменяет удар. У каждого по четыре свитка каждого вида. В пятиминутном
        бою можно выбрать по двадцать и 2500 HP обоим. Дуэль завершается по времени или при гибели рыцаря.
        Противоположные знаки гасят друг друга.
      </p>
      <p>
        Бот-тактик следит за видимыми усилениями, тратит свитки с учётом времени до конца и запоминает,
        через сколько ударов ты снова благословляешься. После боя нажми «Решения соперника». Для выхода из
        длинного боя нажми паузу.
      </p>
      <p>
        Выбери «Привычка и подмена». Присмотрись к двум первым боям. В третьем попробуй проклясть противника
        заранее или дождись розового кольца. В разборе нажми на событие, сравни цену отказа от удара и
        сыграй тот же эпизод с другим ритмом.
      </p>
      <p>
        На линии A и ; включают сближение или отступление домой. Обычный удар происходит автоматически в
        упор. Стоп прерывает маршрут. Нажми на плиту моста, чтобы идти. Кнопки «Телепорт», «Камень», «Огонь»
        включают выбор клетки. Для прицела с клавиатуры у A клавиши 6 и T / F / G, у B клавиши / и P / [ /
        L. Нажми 6 или /, чтобы передвинуть метку, затем нужное заклинание. Без метки действуют обычные
        быстрые команды дуэли. Esc сбрасывает прицел.
      </p>
      <p>
        Удерживай Z / X у A или &#92; / ] у B для выбора себя или противника перед заклинанием на персонажа.
        На общем экране невидимый боец остаётся полупрозрачным, заклинание по нему недоступно. Видимость для
        бота рассчитывается отдельно.
      </p>
      <p>
        VI · Счётчики. Подготовка и восстановление зависят от параметров в настройках. Восстановление
        учитывает вес, реакцию и случайный разброс. Каждый этап округляется вверх к 50 мс. «Доли» здесь
        показывают приблизительный ориентир.
      </p>
      <p>
        Короткая пауза сдвигает свободную долю на четверть цикла, длинная на половину. В I и II обе отнимают
        полный цикл. Удержание задерживает действие дальше. Пауза не отменяет заклинание. Во время удержания
        свитки недоступны.
      </p>
      <p>
        «Доли» показывают ориентир по публичным действиям. Перенос станет заметен только после действия. В
        III, V и VI можно выбрать ручное вступление. В упражнении по шагам стрелка вправо продвигает бой на
        один тик.
      </p>
      <p>
        «Заново» и «Те же условия» повторяют расклад. «Играть» после боя создаёт свежий раунд. При игре
        вдвоём соперник может слышать физические нажатия.
      </p>
    </dialog>
    <dialog id="pick">
      <form method="dialog"><button style="float: right">Закрыть</button></form>
      <h2>Те же условия</h2>
      <p>Сохраняются стороны, броски и выбор бота. Ручной вход сравнивается только в III, V и VI.</p>
      <div id="choices"></div>
    </dialog>
    <script type="module" src="./main.ts"><\/script>
  </body>
</html>
`,Z={"ash-stamps":["8a2dc2328d13",1],backflip:["37d808e10a8e",.75],burnedWood:["65e32ce1fcac",.6],coffer:["697d5b215b85",.375],"court-floor":["d6c08f820620",1],dashblades:["0d3e7c16ccab",.6],dashbladesOpp:["a6b33c15ac83",.6],dashbladesPass:["9ede68d767ff",.6],dashclaws:["2de19154c3cf",.6],dashclawsOpp:["d7a0cce03f5f",.6],dashclawsPass:["1b4f416df25f",.6],defeat:["515fa0cd9979",.6],fire:["129b10b31494",.5],garden:["a1eb4c322ec4",1],"garden-floor":["87754ae95de2",1],jodan:["f7d2f813b085",.6875],kindling:["0b413da2baf7",1],"lane-10-11-10-8":["fa2cd97cef36",1],"lane-10-11-10-9":["ad0051c953d8",1],"lane-10-12-10-7":["4412468b0093",1],"lane-10-12-10-8":["1eb567bc30e2",1],"lane-10-13-10-6":["3e0941a38c17",1],"lane-10-13-10-7":["5556cedc7eb1",1],"lane-10-14-10-5":["30a68e9eb06a",1],"lane-10-14-10-6":["012038a0dba0",1],"lane-6-14-14-6":["7159154f366d",1],"lane-6-14-15-5":["87089ca96dd5",1],"lane-6-6-14-14":["412170277cba",1],"lane-6-6-15-15":["29b52c18a85e",1],"lane-7-13-13-7":["6bf333de84ad",1],"lane-7-13-14-6":["81d8a8173364",1],"lane-7-7-13-13":["7da5c7615540",1],"lane-7-7-14-14":["303513d9df27",1],"lane-8-12-12-8":["64a8cc0c6c13",1],"lane-8-12-13-7":["d0d57bb11ee0",1],"lane-8-8-12-12":["2e143baf661c",1],"lane-8-8-13-13":["d086b7832c00",1],"lane-9-11-11-9":["ad0051c953d8",1],"lane-9-11-12-8":["d57cc0febb3d",1],"lane-9-9-11-11":["ad0051c953d8",1],"lane-9-9-12-12":["2e143baf661c",1],"lane-floor":["ad0051c953d8",1],"leaf-fall":["2cd014da612a",.5],portraits:["a65ae7351134",.25],shinobi:["b109a9c7cbe2",.75],strikeblades:["d984ff556cb2",.6],strikeclaws:["66609b027b79",.6],strikeclawsHigh:["1ad21b99f3fd",.6],turnblades:["0067ee041686",.6875],turnclaws:["d92e557e8776",.6875],turnclawsHigh:["4ae734373ad0",.6875],walls:["e2312f94cae7",.5],yariHigh:["c6e10d6f5866",.6875],yariLow:["7d0d9ace3a0e",.6875],yariStride:["072894c588b3",.6],yariThrust:["f2fcb549b0f6",.6]},R=new Map(Object.entries(Z).map(([t,[e]])=>[e,t]));function j(t,e=!1){const o="../cats/",[n]=Z[t];return o+"assets/play/"+R.get(n)+".webp?v="+n}function V(t){return Z[t][1]}function M(t,e,o,n,s){const l=V(t),r=Math.round(e*l),d=Math.round(o*l);return[r,d,Math.round((e+n)*l)-r,Math.round((o+s)*l)-d]}const Q={stone_wall_front_opponent:"stone_wall",stone_wall_on_opponent:"stone_wall",fire_wall_opponent:"fire_wall"},W={smoke:"Дым",astral:"Астрал",earth:"Земля",water:"Вода",air:"Воздух",fire:"Огонь",poison:"Яд"},C=`<g transform="rotate(-27 24 24)">
  <path fill="#ecc785" d="M10 6h27v34H10z"/>
  <path fill="#fff1c8" d="M10 11h22l-2 23H10z"/>
  <path d="M12 6h24a4 4 0 0 1 0 8H12a4 4 0 0 1 0-8Zm0 26h24a4 4 0 0 1 0 8H12a4 4 0 0 1 0-8Z" fill="#dfa156" stroke="#573025" stroke-width="1.6"/>
  <path d="M12 8h24M12 34h24" stroke="#fff1c4" stroke-width="2"/>
  <path d="M24 13v20" stroke="#b53f38" stroke-width="4"/>
  <path fill="#a4332a" d="m22 22-6 10 5-1 1 5 3-10 4 9 2-4 4 1-7-11Z"/>
  <circle cx="24" cy="22" r="6" fill="#c74431" stroke="#9e4624"/>
  <path fill="#ffe397" d="m24 18 3 4-3 4-3-4z"/></g>`,S=`<path fill="#ac6032" stroke="#f8c685" stroke-width="1.5" d="M18 5h12l-2 8h-8z"/>
  <path fill="#391c27" stroke="#ffdbaa" stroke-width="2" d="M18 11h12v8c17 10 9 24-6 24S1 29 18 19Z"/>
  <path fill="#e52b43" d="M12 27q6-5 12-2t12 0C44 45 4 46 12 27Z"/>
  <path d="M12 30q-2 7 11 10t14-12q-6 8-25 2Z" fill="#861b37"/>
  <path d="M17 11h14" stroke="#ffdfa1" stroke-width="4" stroke-linecap="round"/>
  <path d="M18 21q-5 2-5 6" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
  <path d="M24 26v9m-4.5-4.5h9" stroke="#ffefdc" stroke-width="3"/>`,w=`<path d="M6 17v-6h9v5h5v-5h9v5h5v-5h9v11H6Z"/>
  <path d="M7 24h7v7H7zm9 0h16v7H16zm18 0h8v7h-8zM7 33h16v7H7zm18 0h17v7H25Z"/>
  <path d="M6 21h37M7 30h35M7 39h35" stroke="#381c10" stroke-opacity=".44" stroke-width="2"/>
  <path d="M7 12h7m7 0h7m7 0h7M17 25h14M8 34h14" stroke="#ffedc5" stroke-width="1.5"/>`,v={short_teleport_scroll:C,medium_teleport_scroll:C,long_teleport_scroll:C,teleport_away:C,healing_potion_small:S,healing_potion_medium:S,healing_potion_large:S,stone_wall:w,stone_wall_long:w,stone_wall_front_opponent:w+'<path d="M16 7h17" stroke="white" stroke-width="3"/>',stone_wall_on_opponent:w+'<circle cx="24" cy="25" r="8" fill="#912c22" stroke="white" stroke-width="2"/><circle cx="24" cy="25" r="3" fill="white"/>',smoke_bomb:'<path d="M17 16h13v6c12 6 8 21-6 21S5 28 17 22Z" fill="#7893ac" stroke="#d7efff" stroke-width="2"/><path d="M19 30q4-6 10-2m-5-13C21 3 35 17 36 6M16 19h15" stroke="#fff0d0" stroke-width="3" fill="none" stroke-linecap="round"/>',fireball:`<path d="M37 39C26 49 9 39 5 7l12 10L13 3l14 11-2-9C42 14 48 30 37 39Z"/>
    <path d="M21 34Q14 24 16 21l8 5-2-11q8 6 10 12l2-7q11 13-2 19-7 2-11-5" fill="#ffae32"/>
    <circle cx="30" cy="31" r="6.8" fill="#fff5be"/>`,poison_cloud:`<path d="M10 36A8 8 0 0 1 7 21a9 9 0 0 1 9-10A11 11 0 0 1 36 16a10 10 0 0 1 1 20z"/>
    <path d="M17 29a10 9 0 1 1 14 0v5H17z" fill="#233028"/>
    <path d="M17 21l6 2q-2 6-6 2m14-4-6 2q2 6 6 2" fill="#dcff9d"/>
    <path d="M22 32v3m4-3v3" stroke="#dcff9d" stroke-width="2"/><circle cx="15" cy="41" r="2"/><circle cx="36" cy="40" r="2.5"/>`,fire_wall:`<path d="M21 43C6 42 3 29 10 15q1 7 6 8C14 14 26 12 23 3q13 6 10 22 5-2 6-10c6 15 0 27-9 28Z"/>
    <path d="M22 42q-10-4-7-14l5 4c0-8 7-11 7-18 6 11 0 15 3 19l5-6q1 12-7 15Z" fill="#ffc14a"/>
    <path d="M25 42q-6-2 0-12 8 10 0 12Z" fill="#fff3b8"/>`,blessing:`<ellipse cx="24" cy="11" rx="14" ry="5" fill="none" stroke="currentColor" stroke-width="3.4"/>
    <path d="M24 41C12 41 6 32 4 22q10 3 13 7 1-7 7-11 6 4 7 11 4-5 13-7-3 17-20 19Z"/>
    <path d="M24 19Q13 30 24 41q11-11 0-22" fill="#ffebfa"/>
    <path d="M18 29q3 10 6 12 4-5 6-12" fill="none" stroke="#71368c" stroke-width="2"/>`,curse:`<path d="M9 35Q3 28 8 18L4 7q8 2 12 8Q24 9 32 15q5-6 12-8L40 18q5 10-1 17l-7 1-2 6H18l-2-6Z"/>
    <path d="M12 24l10 4q-3 6-8 3-3-2-2-7m24 0-10 4q3 6 8 3 3-2 2-7M21 35l3-4 3 4zm0 3h2v5h-2zm5 0h2v5h-2z" fill="#251632"/>
    <path d="M16 19q8-6 16 0M8 12l5 5m27-5-5 5" fill="none" stroke="#ffe8ff" stroke-width="2"/>`,haste:`<path d="M6 31c16-16 5-19 38-25C37 21 24 11 19 36L9 40Zm17-3c1-10 11-7 18-11-3 9-11 6-18 11m-2 7c1-9 9-6 16-10-4 9-9 5-16 10Z"/>
    <path d="M12 34Q18 19 30 14" stroke="#e5fffa" stroke-width="2" fill="none"/>`,invisibility:`<path d="M4 24Q24 1 44 24 24 47 4 24Z" fill="none" stroke="currentColor" stroke-width="3.4"/>
    <circle cx="24" cy="24" r="8"/><path d="M8 40 40 8" stroke="#0d282d" stroke-width="9"/>
    <path d="M8 40 40 8" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>`,slow:`<path d="M11 7h26M11 41h26" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
    <path d="M14 11Q14 20 24 24 14 28 14 37h20q0-9-10-13 10-5 10-13Z" stroke="currentColor" stroke-width="2.6" fill="none"/>
    <path d="M17 16h14l-7 7zm0 20 7-5 7 5z" fill="#d9f5ff"/>`,darkness:`<path d="M32 6a18 18 0 1 0 10 25A16 16 0 0 1 32 6Z"/>
    <path d="m35 11 2.5 7 6 2-6 2-2.5 7-2.5-7-6-2 6-2Z" fill="#fff2fe"/>`,vampirism:`<path d="M7 9q17 7 34 0l-7 21-4-13H18l-4 13Z"/>
    <path fill="#ff6c91" stroke="currentColor" stroke-width="1.8" d="M24 20C21 27 16 31 16 35a8 8 0 0 0 16 0c0-4-5-8-8-15Z"/>
    <path d="M20 33q-2 4 2 5" fill="none" stroke="#fff" stroke-width="2"/>`,move_targeting:'<path d="M5 22 43 5 26 43l-4-17Z"/><path fill="#47796f" d="M23 23 39 9 27 35Z"/>',attack_targeting:`<path d="M6 5l8 3 21 22-5 5L8 13ZM42 5l-8 3-21 22 5 5 22-22Z"/>
    <path stroke="currentColor" stroke-width="4" d="m8 26 14 14M26 40l14-14M7 41l9-10m16 0 9 10"/>`,stop:'<path fill="none" stroke="currentColor" stroke-width="4" d="m16 5h16l11 11v16L32 43H16L5 32V16Z"/><rect x="15" y="15" width="18" height="18" rx="2"/>',hold_position:'<path d="M24 4 41 10v12q-1 13-17 22Q8 35 7 22V10Z"/><path fill="#553814" d="M24 10v27q11-7 11-16v-7Z"/>'},y='<path d="M24 4 41 10v12q-1 13-17 22Q8 35 7 22V10Z" fill="none" stroke="currentColor" stroke-width="3"/>';v.protection_fire=y+'<path d="M21 33C9 26 21 21 19 18l4 4c3-4 3-8 1-10 14 9 10 20 2 21l-1-8Z"/>';v.protection_water=y+'<path d="M24 12C21 19 16 21 16 26a8 8 0 0 0 16 0c0-5-5-7-8-14Z"/>';v.protection_earth=y+'<path d="m12 28 9-14 7 11 4-6 5 9Z"/>';v.protection_air=y+'<path d="M13 21h15a3 3 0 1 0-3-3m-10 8h13a3 3 0 1 1-3 3" fill="none" stroke="currentColor" stroke-width="3"/>';v.protection_poison=y+'<path d="M19 30v-3a9 9 0 1 1 10 0v3Z"/><path d="M19 21h4m2 0h4" stroke="#142514" stroke-width="4"/>';v.stone_wall_short=w;v.fire_wall_short=v.fire_wall;v.fire_wall_long=v.fire_wall;const $={short_teleport_scroll:1,medium_teleport_scroll:2,long_teleport_scroll:3,healing_potion_small:1,healing_potion_medium:2,healing_potion_large:3,stone_wall_short:1,stone_wall:2,stone_wall_long:3,fire_wall_short:1,fire_wall:2,fire_wall_long:3};function F(t){const e=Q[t]??t,o=Object.prototype.hasOwnProperty.call(L,e)?L[e].element:void 0,n=t==="smoke_bomb"?"smoke":o??(t.startsWith("healing_")?"potion":t.includes("teleport")?"scroll":"order");return{kind:n,school:W[n],graphic:v[t]??v[e],grade:$[t]}}const A={turnblades:[768,1158,404,400,.56,.91],dashblades:[771,1167,404,400,.59,.91],dashbladesPass:[771,1158,404,400,.59,.91],dashbladesOpp:[756,1169,404,400,.59,.91],strikeblades:[726,1182,404,400,.5,.91],jodan:[779,1178,397,396,.56,.98]},G=["walls","fire","defeat",...Object.keys(A)],k={},U=Promise.all(G.map(t=>{const e=k[t]=new Image;return e.src=j(t,!0),e.decode()})),_=Math.PI*2,g=matchMedia("(prefers-reduced-motion: reduce)");function I(t,e,o,n){const[s,l,r,d,f,c]=A[o],i=(l-s)*n/d;t.drawImage(k[o],...M(o,s,e*r,l-s,d),-f*i,-c*n,i,n)}function P(t,e,o,n,s,l){t.beginPath(),t.ellipse(e,o,n,s,0,0,_),t.fillStyle=l,t.fill()}function D(t,e,o){const n=e?"#ffd775":"#bb9eff";t.save(),t.scale(1,.31),t.strokeStyle=n,t.lineWidth=3,t.beginPath(),t.arc(0,0,71,0,_),t.stroke();for(let s=0;s<6;s++){const l=o*(e?.007:-.001)+s*_/6;t.save(),t.rotate(l),t.beginPath(),t.moveTo(64,-8),t.lineTo(72,7),t.lineTo(80,-8),t.lineWidth=4,t.stroke(),t.restore()}t.restore()}const N=["dashblades","dashbladesPass","dashbladesOpp","dashbladesPass"];function J(t,e){const o=e.s==="A"?0:1,n=g.matches?0:e.now,s=e.hit,l=e.cast;if(t.save(),t.translate(e.x,e.base),t.scale(e.dir,1),e.fallen){const a=[0,394,770,1196,1630],p=g.matches?3:Math.min(3,Math.floor(e.fallAge/150)),u=a[p+1]-a[p];t.drawImage(k.defeat,...M("defeat",a[p],o*390,u,390),-u*.2,-141,u*.4,155),t.restore();return}(e.fast||e.slow)&&D(t,e.fast,n);const r=e.moving?Math.sin(e.t*_/300):0,f=168+Math.sin(n/490+o*2)*1.6-Math.abs(r)*4,c=s!==null&&s<=150,i=l!==null&&l<290,b=s!==null?Math.pow(1-Math.min(1,s/320),2):0,h=i?1-l/290:0,m=c?"strikeblades":i&&h>.42?"jodan":e.moving?N[Math.floor(e.t/75)%4]:"turnblades";if(e.fast&&e.moving&&!g.matches)for(const a of[2,1])t.save(),t.translate(-a*18,0),t.globalAlpha*=.39/a,I(t,o,m,f),t.restore();if(t.translate(g.matches?0:b*24-(e.impact?5:0),-Math.abs(r)*4),g.matches||t.rotate(r*.031+b*.065-h*.045),t.shadowColor=e.impact?"#fff":i?e.magic:"#030910",t.shadowBlur=e.impact?17:i?13:5,I(t,o,m,f+(m==="jodan"?14:0)),t.shadowBlur=0,c&&!g.matches){t.save(),t.globalAlpha*=Math.max(0,1-s/175);const a=t.createLinearGradient(10,-148,93,-10);a.addColorStop(0,"#edfaff00"),a.addColorStop(.7,o?"#ffd796":"#a7ffff"),a.addColorStop(1,"#ffffff00"),t.fillStyle=a,t.beginPath(),t.moveTo(3,-156),t.quadraticCurveTo(134,-129,93,-21),t.quadraticCurveTo(117,-127,3,-156),t.fill(),t.restore()}if(i){t.save(),t.shadowColor=e.magic,t.shadowBlur=9;for(let a=0;a<13;a++){const p=a*_/13+n*.005,u=42+(1-h)*35;P(t,Math.cos(p)*u,-70+Math.sin(p)*u*.39-l*.14,2.4,2.4,a%3?e.magic:"#fffceb")}t.restore()}t.restore()}function X(t,e,o,n,s,l){const r=g.matches?0:s,d=(l?59:105)*Math.min(1,n/129);t.save();const f=t.createRadialGradient(e,o-16,1,e,o-16,n*.64);f.addColorStop(0,"#ffb43276"),f.addColorStop(1,"#fa4c0700"),t.fillStyle=f,t.fillRect(e-n,o-n,n*2,n*1.6);for(const c of l?[2]:[0,1]){const i=r*.008+c*1.53,b=Math.floor(i)%4,h=d*(1+.1*Math.sin(i)),m=n*(c===1?1.12:.9);t.save(),t.translate(e+Math.sin(i)*5,o+(l?3:16)),t.beginPath(),t.moveTo(-m/2,-h-1),t.lineTo(m/2,-h-1),t.lineTo(m/2,-18),t.quadraticCurveTo(0,10,-m/2,-18),t.clip(),t.scale(c%2?-1:1,1),t.globalAlpha*=c===0?.73:.97,t.drawImage(k.fire,...M("fire",b%2*627+4,Math.floor(b/2)*627+96,618,403),-m*.5,-h,m,h),t.restore()}if(!l)for(let c=0;c<11;c++){const i=(c*.417+r*.0015)%1;P(t,e+Math.sin(7*c+i*2)*n*.36,o-i*117,1.35,1.9,c%2?"#ff8b38":"#ffffa8")}t.restore()}function K(t,e,o,n,s,l,r){const d=s%4,[f,c]=[[58,267],[328,276],[85,919],[835,907]][d],[i,b]=[[91,74],[258,85],[749,75],[794,703]][d],h=l?-n/2:-n*.46,m=r?n/2:n*.46,a=m-h;t.save(),t.translate(e,o),P(t,0,-1,n*.54,14,"#071219be"),t.drawImage(k.walls,...M("walls",f,c,245,285),h,-81,a+.5,82);const p=t.createLinearGradient(0,-81,0,0);p.addColorStop(0,"#101e2ab6"),p.addColorStop(.25,"#c7cdcf26"),p.addColorStop(1,"#060f1cc4"),t.fillStyle=p,t.fillRect(h,-81,a,82),t.save(),t.transform(1,0,-.15,1,h,-81),t.drawImage(k.walls,...M("walls",i,b,230,120),0,-31,a+.6,31),t.fillStyle="#b8c5c849",t.fillRect(0,-31,a,31),t.strokeStyle="#e7e4caa9",t.lineWidth=2,t.beginPath(),t.moveTo(0,-1),t.lineTo(a,-1),t.stroke(),t.restore();for(let u=0;u<a;u+=5){const q=Math.sin(u*2.3+d);q>.15&&(t.fillStyle=q>.6?"#65723a":"#414b28",t.fillRect(h+u,-82,4,3+q*10))}t.restore()}const Y={teleport:"long_teleport_scroll",walk:"move_targeting",hold:"hold_position",approach:"attack_targeting"};function tt(t){var e;for(const o of t.querySelectorAll("button[data-key]")){const n=o.dataset.key,{kind:s,graphic:l}=F(Y[n]??n);if(!l)continue;const r=document.createElementNS("http://www.w3.org/2000/svg","svg");r.setAttribute("viewBox","0 0 48 48"),r.setAttribute("aria-hidden","true"),r.dataset.school=s,r.innerHTML=l,o.insertBefore(r,((e=o.querySelector("kbd"))==null?void 0:e.nextSibling)??o.firstChild)}}const et={fighter:J,loaded:U,wall:K,fire:X,deck:tt},H=new DOMParser().parseFromString(O,"text/html");H.querySelectorAll("script").forEach(t=>t.remove());document.body.replaceChildren(...H.body.children);document.querySelector(".wordmark small").textContent="Лаборатория ритма · коты";document.querySelector("canvas").setAttribute("aria-label","Два кота-самурая на мосту");T(et);B(()=>import("./main-BamhQGE4.js"),__vite__mapDeps([0,1,2,3,4,5]),import.meta.url);
