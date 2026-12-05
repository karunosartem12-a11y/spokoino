const situations = [
 {id:"fire",category:"fire",title:"Пожар в помещении",icon:"♨",tone:"red",tag:"Пожар",desc:"Как выйти из здания и не подвергать себя опасности.",time:"Действуй немедленно",alert:"Если есть огонь или дым, немедленно предупреди окружающих, выйди безопасным путём и вызови местную пожарно-спасательную службу. Не возвращайся внутрь.",steps:[["Предупреди и уходи","Сообщи людям рядом и направляйся к ближайшему безопасному выходу. Не трать время на вещи."],["Держись подальше от дыма","Дым опасен. Если путь задымлён или горяч, не входи туда — ищи другой безопасный выход либо следуй указаниям спасателей."],["Не пользуйся лифтом","Используй лестницу, если она безопасна. Закрой за собой двери, если это можно сделать без задержки."],["Вызови помощь с безопасного места","Сообщи адрес, место пожара и есть ли люди внутри. Не возвращайся за вещами или питомцами."]],dont:["Не пытайся тушить большой или быстро распространяющийся пожар.","Не открывай горячую дверь и не входи в густой дым.","Не прыгай с высоты; сообщи диспетчеру, если выход заблокирован."]},
 {id:"burn",category:"medical",title:"Ожог",icon:"✳",tone:"orange",tag:"Здоровье",desc:"Первая помощь при термическом ожоге.",time:"Сразу после происшествия",alert:"При серьёзном ожоге, ожоге лица или дыхательных путей, большой площади, глубоком повреждении или ухудшении состояния срочно обращайся за медицинской помощью.",steps:[["Прекрати воздействие тепла","Отойди от источника ожога. Если одежда загорелась, не беги: остановись, опустись на землю и перекатывайся, если это безопасно."],["Охлаждай прохладной проточной водой","Охлаждай ожог около 20 минут. Не используй лёд. Не задерживай вызов помощи ради охлаждения при тяжёлом состоянии."],["Сними украшения рядом с ожогом","Сделай это до появления отёка, если предметы не прилипли к коже. Не отрывай прилипшую одежду."],["Накрой свободно чистой неприлипающей повязкой","Не вскрывай пузыри и не наноси масло, зубную пасту или кремы на свежий ожог."]],dont:["Не прикладывай лёд и не используй очень холодную воду.","Не отрывай прилипшие материалы и не вскрывай пузыри.","Не откладывай медицинскую помощь при серьёзном ожоге."]},
 {id:"unconscious",category:"medical",title:"Человек без сознания",icon:"＋",tone:"blue",tag:"Первая помощь",desc:"Как безопасно проверить состояние и позвать помощь.",time:"Экстренная ситуация",alert:"Если человек не реагирует, немедленно вызови экстренную помощь или попроси конкретного человека сделать это. Следуй инструкциям диспетчера.",steps:[["Убедись, что место безопасно","Не приближайся к огню, электрическим проводам, движению транспорта или другим опасностям."],["Проверь реакцию и дыхание","Громко обратись к человеку, осторожно коснись плеча. Открой дыхательные пути и не дольше 10 секунд оцени, дышит ли он нормально."],["Позови помощь и действуй по указаниям диспетчера","Если нормального дыхания нет или есть сомнения, начинай сердечно-лёгочную реанимацию по инструкциям диспетчера. Используй AED, если доступен, и следуй его подсказкам."],["Если человек дышит нормально","При отсутствии подозрения на травму позвоночника помести его в устойчивое боковое положение и наблюдай за дыханием. При возможной травме избегай лишних движений, если нет непосредственной опасности."]],dont:["Не оставляй человека одного без необходимости.","Не давай еду, воду или лекарства человеку без сознания.","Не считай редкие судорожные вздохи нормальным дыханием."]},
 {id:"flood",category:"nature",title:"Наводнение",icon:"≈",tone:"teal",tag:"Природа",desc:"Как действовать при подъёме воды и предупреждении об эвакуации.",time:"Следи за официальными предупреждениями",alert:"Следуй распоряжениям местных властей. Если объявлена эвакуация, уходи по указанному маршруту как можно раньше.",steps:[["Проверь официальные сообщения","Узнай инструкции местных властей и безопасный маршрут. Предупреди близких, если это не задерживает уход."],["Перейди на безопасную возвышенность","Избегай подвалов, тоннелей, подземных переходов и участков с быстрым потоком воды."],["Не ходи и не езди через воду","Даже кажущаяся неглубокой вода может скрывать ямы, ток или сильное течение."],["Если выбраться нельзя — вызывай помощь","Сообщи точное местоположение и следуй указаниям спасателей. Держись подальше от линий электропередачи."]],dont:["Не пытайся пересечь затопленную дорогу пешком или на автомобиле.","Не трогай мокрое электрооборудование и упавшие провода.","Не возвращайся в район бедствия без разрешения властей."]},
 {id:"lost",category:"nature",title:"Потерялся в лесу",icon:"⌁",tone:"green",tag:"На природе",desc:"Как сохранить силы и помочь спасателям тебя найти.",time:"Остановись и оцени обстановку",alert:"Если тебе грозит непосредственная опасность, ты травмирован или не можешь найти безопасный путь, звони в местную экстренную службу, если есть связь.",steps:[["Остановись и успокойся","Не продолжай идти наугад. Проверь, знаешь ли ты своё местоположение и безопасен ли участок."],["Свяжись со спасателями или близкими","Сообщи последнюю известную точку, ориентиры, состояние и число людей. Если телефон может передавать координаты, отправь их."],["Оставайся на месте, если оно безопасно","Так тебя легче обнаружить. Если место опасно, переместись только в ближайшую безопасную точку и сообщи об этом."],["Сохраняй заряд и тепло","Уменьши использование телефона, надень дополнительный слой одежды, укройся от ветра и дождя. Отвечай на звонки спасателей."]],dont:["Не разделяйся с группой без необходимости.","Не пытайся сокращать путь через неизвестные овраги, болота или водоёмы.","Не отключай телефон полностью, если ожидаешь звонок спасателей."]},
 {id:"gas",category:"safety",title:"Запах газа в помещении",icon:"⌁",tone:"orange",tag:"Опасная утечка",desc:"Как покинуть зону и не создать источник воспламенения.",time:"Немедленно покинь помещение",alert:"При сильном запахе газа или подозрении на утечку выйди наружу и вызови аварийную газовую службу или экстренные службы с безопасного расстояния.",steps:[["Не создавай искр","Не включай и не выключай свет, электроприборы и вытяжку. Не используй огонь и не кури."],["Предупреди людей и выйди","Покинь зону по безопасному пути. Не задерживайся ради вещей."],["Позвони снаружи","Сообщи адрес и подозрение на утечку. Держись подальше от здания и следуй указаниям специалистов."],["Не возвращайся до разрешения","Пусть специалисты проверят помещение и устранят опасность."]],dont:["Не пытайся искать утечку с помощью пламени.","Не пользуйся выключателями и электроникой внутри подозрительной зоны.","Не возвращайся самостоятельно, чтобы перекрыть вентиль, если это требует входа в опасную зону."]},
 {id:"attack",category:"safety",title:"Угроза нападения",icon:"!",tone:"purple",tag:"Личная безопасность",desc:"Как увеличить дистанцию и обратиться за помощью.",time:"Приоритет — безопасно уйти",alert:"Если угроза непосредственная, уходи в безопасное людное или защищённое место и звони в местную экстренную службу.",steps:[["Увеличь дистанцию","Если можешь сделать это безопасно, направляйся к людям, охране, открытому общественному месту или за запираемую дверь."],["Привлеки внимание","Громко попроси конкретного человека вызвать помощь. Не вступай в спор и не рискуй ради имущества."],["Вызови экстренные службы","Назови местоположение, опиши угрозу и сообщи, если у человека есть оружие или кто-то ранен."],["Оставайся в безопасности","Не возвращайся к угрожающему человеку. Следуй указаниям диспетчера и полиции."]],dont:["Не преследуй человека и не пытайся самостоятельно задержать его.","Не подвергай себя риску ради телефона или других вещей.","Не публикуй своё местоположение в открытом доступе, если это увеличивает опасность."]},
 {id:"storm",category:"nature",title:"Гроза на улице",icon:"ϟ",tone:"blue",tag:"Погода",desc:"Как уменьшить риск удара молнии и переждать грозу.",time:"Найди укрытие",alert:"Самое безопасное место — капитальное здание или автомобиль с жёсткой крышей и закрытыми окнами.",steps:[["Направляйся в надёжное укрытие","Не прячься под отдельным деревом, навесом на открытом месте или рядом с водой."],["Отойди от воды и открытых возвышенностей","Прекрати плавание и рыбалку. Не оставайся на вершине холма или открытом поле."],["Внутри здания избегай проводных систем","Не используй подключённые к розетке устройства и не стой у окон во время сильной грозы."],["Подожди после последнего грома","Оставайся в укрытии не менее 30 минут после последнего грома."]],dont:["Не ложись на мокрую землю рядом с водой.","Не считай небольшое дерево надёжной защитой.","Не выходи сразу после того, как дождь ослаб."]}
];
const quizQuestions=[
 {q:"Ты заметил дым в коридоре многоквартирного дома. Что важнее всего?",a:["Сначала собрать документы и ценные вещи","Выбрать безопасный выход и покинуть здание, не входя в дым","Открыть все окна и проверить источник дыма","Воспользоваться лифтом, чтобы быстрее спуститься"],correct:1,why:"Люди важнее вещей. Не входи в задымлённую зону и не пользуйся лифтом при пожаре."},
 {q:"Человек без сознания не дышит нормально. Что следует сделать?",a:["Дать ему воды","Оставить его одного и искать аптечку","Вызвать экстренную помощь и начать СЛР по указаниям диспетчера","Подождать несколько минут"],correct:2,why:"Нужны срочный вызов помощи и действия по указаниям диспетчера; AED применяют, если он доступен."},
 {q:"Ты чувствуешь запах газа в квартире. Как поступить?",a:["Включить свет, чтобы осмотреть кухню","Проверить утечку зажигалкой","Включить вытяжку","Не трогать выключатели, выйти и позвонить снаружи"],correct:3,why:"Электрические выключатели и открытый огонь могут стать источником воспламенения."},
 {q:"Как правильно действовать при наводнении?",a:["Не пересекать поток воды пешком или на машине","Проверить глубину воды ногой","Спуститься в подвал за вещами","Перейти через затопленный тоннель"],correct:0,why:"Вода может скрывать опасности и иметь сильное течение даже там, где глубина кажется небольшой."},
 {q:"Что полезнее всего сообщить диспетчеру экстренной службы?",a:["Только своё имя","Точный адрес или местоположение, что произошло и есть ли пострадавшие","Предположения о виновнике","Сначала подробную историю происшествия"],correct:1,why:"Местоположение и краткое описание происшествия помогают направить нужную помощь. Отвечай на вопросы диспетчера."}
];
const cardsEl=document.querySelector("#cards"), searchInput=document.querySelector("#searchInput"), filters=document.querySelector("#filters"), emptyState=document.querySelector("#emptyState");
const searchStatus=document.querySelector("#searchStatus");
let activeCategory="all", query="";
const categoryNames={fire:"Пожар",medical:"Здоровье",nature:"Природа",safety:"Личная безопасность"};
// Разговорные формулировки и синонимы, которыми люди могут описывать ситуацию.
const searchAliases={
 fire:"дым задымление горит горение возгорание огонь загорелось горит дом квартира квартире комнате эвакуация",
 burn:"обжегся обжог кипяток горячая вода пламя кожа волдырь термическая травма болит больно ошпарился ошпарилась",
 unconscious:"упал не отвечает не реагирует отключился потерял сознание обморок дыхание реанимация",
 flood:"затопило потоп вода прибывает разлив подтопление паводок",
 lost:"заблудился заблудилась не знаю где нахожусь потерялся потерялась ориентирование",
 gas:"утечка утечка газа пахнет газом газовый запах одорант",
 attack:"нападают преследуют угрожают агрессия опасный человек конфликт угроза",
 storm:"молния гром молнии гроза раскаты грома шторм"
};
function normalizeSearch(value){
 return value.toLocaleLowerCase("ru").replace(/ё/g,"е").replace(/[ёЁ]/g,"е").replace(/[^\p{L}\p{N}]+/gu," ").trim().replace(/\s+/g," ");
}
function matchesSituation(s, rawQuery){
 const q=normalizeSearch(rawQuery);
 if(!q)return true;
 const corpus=normalizeSearch([s.title,s.desc,s.tag,categoryNames[s.category],searchAliases[s.id]||""].join(" "));
 if(corpus.includes(q))return true;
 const words=q.split(" ").filter(word=>word.length>1);
 return words.length>0 && words.every(word=>corpus.includes(word));
}
function renderCards(){
 const shown=situations.filter(s=>(activeCategory==="all"||s.category===activeCategory)&&matchesSituation(s,query));
 cardsEl.innerHTML=shown.map(s=>`<article class="situation-card"><div class="card-topline"><span class="card-icon tone-${s.tone}">${s.icon}</span><span class="tag">${s.tag}</span></div><h3>${s.title}</h3><p>${s.desc}</p><button class="card-action" data-open="${s.id}" aria-label="Открыть инструкцию: ${s.title}"><span>Открыть инструкцию</span><span>↗</span></button></article>`).join("");
 document.querySelector("#resultCount").textContent=`${shown.length} ${plural(shown.length,"инструкция","инструкции","инструкций")}`;
 emptyState.hidden=shown.length!==0;
 if(searchStatus){
   searchStatus.hidden=!query;
   searchStatus.textContent=query ? (shown.length ? `Найдено: ${shown.length}. Инструкции показаны ниже.` : "Совпадений нет. Попробуй другое описание ситуации.") : "";
 }
}
function plural(n,a,b,c){const x=n%10,y=n%100;return y>=11&&y<=14?c:x===1?a:x>=2&&x<=4?b:c}
filters.addEventListener("click",e=>{const btn=e.target.closest("[data-category]");if(!btn)return;activeCategory=btn.dataset.category;filters.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b===btn));renderCards()});
searchInput.addEventListener("input",()=>{
 query=searchInput.value;
 if(activeCategory!=="all"){
   activeCategory="all";
   filters.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.category==="all"));
 }
 renderCards();
});
searchInput.addEventListener("keydown",event=>{
 if(event.key==="Enter"){
   event.preventDefault();
   document.querySelector("#catalog").scrollIntoView({behavior:"smooth",block:"start"});
 }
});
document.querySelector("#resetSearch").addEventListener("click",()=>{query="";activeCategory="all";searchInput.value="";filters.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.category==="all"));renderCards()});
document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();searchInput.focus()}});
const dialog=document.querySelector("#detailDialog"), detailContent=document.querySelector("#detailContent");
function openDetail(id){const s=situations.find(x=>x.id===id);if(!s)return;detailContent.innerHTML=`<div class="detail-header"><span class="eyebrow">${s.tag.toUpperCase()} · ${s.time.toUpperCase()}</span><h2>${s.title}</h2><p>${s.desc}</p></div><div class="safety-alert"><b>Важно:</b> ${s.alert}</div><h3>Действуй по шагам</h3><ol class="detail-steps">${s.steps.map(([t,d])=>`<li><div><b>${t}</b><p>${d}</p></div></li>`).join("")}</ol><h3>Чего не следует делать</h3><ul class="dont-list">${s.dont.map(x=>`<li>${x}</li>`).join("")}</ul><div class="detail-footer">Общие рекомендации для обучения. В реальном происшествии следуй указаниям экстренных служб и официальным местным рекомендациям.</div>`;dialog.showModal()}
cardsEl.addEventListener("click",e=>{const btn=e.target.closest("[data-open]");if(btn)openDetail(btn.dataset.open)});
document.querySelector("#closeDialog").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
let quizIndex=0,score=0,answered=false;
function renderQuiz(){const panel=document.querySelector("#quizPanel"),q=quizQuestions[quizIndex];answered=false;document.querySelector("#progressBar").style.width=`${quizIndex/quizQuestions.length*100}%`;document.querySelector("#progressText").textContent=`Вопрос ${quizIndex+1} из ${quizQuestions.length}`;panel.innerHTML=`<span class="quiz-count">ВОПРОС ${String(quizIndex+1).padStart(2,"0")}</span><h3>${q.q}</h3><div class="quiz-options">${q.a.map((a,i)=>`<button class="quiz-option" data-answer="${i}"><span class="option-letter">${String.fromCharCode(65+i)}</span><span>${a}</span></button>`).join("")}</div><p class="quiz-feedback" id="quizFeedback" aria-live="polite"></p><button class="button quiz-next" id="quizNext" hidden>${quizIndex===quizQuestions.length-1?"Посмотреть результат":"Следующий вопрос"} →</button>`;panel.querySelectorAll("[data-answer]").forEach(btn=>btn.addEventListener("click",()=>answerQuiz(Number(btn.dataset.answer))));panel.querySelector("#quizNext").addEventListener("click",()=>{if(quizIndex<quizQuestions.length-1){quizIndex++;renderQuiz()}else renderQuizResult()})}
function answerQuiz(index){if(answered)return;answered=true;const q=quizQuestions[quizIndex];if(index===q.correct)score++;document.querySelectorAll(".quiz-option").forEach((b,i)=>{b.disabled=true;if(i===q.correct)b.classList.add("correct");else if(i===index)b.classList.add("wrong")});document.querySelector("#quizFeedback").textContent=(index===q.correct?"Верно. ":"Не совсем. ")+q.why;document.querySelector("#quizNext").hidden=false}
function renderQuizResult(){document.querySelector("#progressBar").style.width="100%";document.querySelector("#progressText").textContent="Тест завершён";document.querySelector("#quizPanel").innerHTML=`<span class="quiz-count">РЕЗУЛЬТАТ</span><h3>Ты ответил правильно на ${score} из ${quizQuestions.length} вопросов.</h3><p style="color:var(--muted);font-size:13px">${score===quizQuestions.length?"Отлично! Повтори инструкции время от времени, чтобы знания оставались свежими.":score>=3?"Хорошая основа. Посмотри разборы ответов и попробуй ещё раз.":"Это возможность научиться. Повтори инструкции и пройди тест снова."}</p><button class="button quiz-next" id="restartQuiz">Пройти ещё раз ↻</button>`;document.querySelector("#restartQuiz").addEventListener("click",()=>{quizIndex=0;score=0;renderQuiz()})}
renderCards();renderQuiz();document.documentElement.dataset.theme="dark";


// Compact navigation menu on small screens
const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
  menuToggle.textContent = isOpen ? "×" : "☰";
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Открыть меню");
  menuToggle.textContent = "☰";
}));


// Feedback delivery: set this to your deployed Cloudflare Worker URL.
const FEEDBACK_ENDPOINT = "https://spokoino-feedback.karunosartem12.workers.dev/";
const feedbackForm = document.querySelector("#feedbackForm");
if (feedbackForm) {
  feedbackForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const status = document.querySelector("#feedbackStatus");
    const submit = document.querySelector("#feedbackSubmit");
    const message = document.querySelector("#feedbackMessage").value.trim();
    const website = document.querySelector("#feedbackWebsite").value;
    if (website) return; // quiet honeypot for basic bot filtering
    if (message.length < 5 || message.length > 1500) {
      status.textContent = "Сообщение должно содержать от 5 до 1500 символов.";
      status.className = "feedback-status error";
      return;
    }
    if (FEEDBACK_ENDPOINT === "PASTE_YOUR_CLOUDFLARE_WORKER_URL_HERE") {
      status.textContent = "Форма готова, но отправка ещё не подключена. Сначала настрой Cloudflare Worker — инструкция в README.";
      status.className = "feedback-status error";
      return;
    }
    submit.disabled = true;
    submit.textContent = "Отправляем…";
    status.textContent = "";
    status.className = "feedback-status";
    try {
      const response = await fetch(FEEDBACK_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: document.querySelector("#feedbackType").value,
          rating: document.querySelector("#feedbackRating").value,
          message
        })
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) throw new Error(result.error || "Не удалось отправить сообщение.");
      status.textContent = "Спасибо! Отзыв отправлен автору сайта.";
      status.className = "feedback-status success";
      feedbackForm.reset();
    } catch (error) {
      status.textContent = error.message || "Не получилось отправить отзыв. Попробуй позже.";
      status.className = "feedback-status error";
    } finally {
      submit.disabled = false;
      submit.textContent = "Отправить отзыв ↗";
    }
  });
}

// Детские подсказки: отдельное окошко с иллюстрацией и понятными шагами для каждой карточки.
const kidsHints = {
  store: {
    title: "Потерялся в магазине?",
    lead: "Не пугайся. Остановись — взрослые помогут тебя найти.",
    artLabel: "Ребёнок обращается за помощью к сотруднику магазина",
    art: `<svg viewBox="0 0 520 220" role="img" aria-label="Ребёнок обращается за помощью к сотруднику магазина"><rect width="520" height="220" rx="18" fill="#E8F2FF"/><rect x="34" y="35" width="452" height="155" rx="15" fill="#fff"/><rect x="55" y="57" width="115" height="112" rx="8" fill="#F8DFA8"/><path d="M55 91h115" stroke="#E8C77F" stroke-width="7"/><circle cx="270" cy="82" r="23" fill="#E9B58D"/><path d="M247 80q2-32 27-29 23 3 21 32-12-12-24-12-11 11-24 9" fill="#5B4B45"/><path d="M237 180q0-67 33-67t33 67" fill="#69A98A"/><circle cx="390" cy="82" r="22" fill="#F0C39E"/><path d="M368 80q2-29 25-27 20 2 19 29-10-9-21-9-10 9-23 7" fill="#654B40"/><path d="M358 180q0-62 32-62t32 62" fill="#7197DB"/><rect x="346" y="28" width="100" height="30" rx="8" fill="#5B8BD6"/><text x="396" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">ПОМОЩЬ</text><path d="M302 131q25-18 46 0" fill="none" stroke="#F0BD4D" stroke-width="5" stroke-linecap="round"/></svg>`,
    steps: [
      ["Остановись в безопасном месте","Не выбегай на улицу и не ищи выход самостоятельно. Оставайся внутри магазина там, где есть люди."],
      ["Обратись к сотруднику или охраннику","Подойди к кассе или стойке информации. Скажи: «Я потерялся. Помогите найти моего взрослого»."],
      ["Попроси связаться с близкими","Попроси сотрудника позвонить родителю или взрослому, с которым ты пришёл."],
      ["Дождись близких рядом с сотрудником","Оставайся в людном месте магазина и следуй помощи сотрудника."]
    ],
    warning: "Не уходи из магазина с незнакомым человеком и не выходи искать близких самостоятельно."
  },
  home: {
    title: "Дома одному",
    lead: "Главное — оставайся в безопасности и держи связь с близким взрослым.",
    artLabel: "Дом с закрытой дверью и телефоном для связи",
    art: `<svg viewBox="0 0 520 220" role="img" aria-label="Дом с закрытой дверью и телефоном для связи"><rect width="520" height="220" rx="18" fill="#FFF2DE"/><circle cx="425" cy="45" r="23" fill="#F5C85D"/><path d="M88 102l126-78 126 78" fill="none" stroke="#C47D4A" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><rect x="112" y="98" width="204" height="95" rx="10" fill="#F4A66B"/><rect x="193" y="129" width="48" height="64" rx="5" fill="#94634F"/><circle cx="230" cy="162" r="3" fill="#F9D56E"/><rect x="130" y="119" width="42" height="36" rx="5" fill="#D8F1FF"/><path d="M151 119v36m-21-18h42" stroke="#fff" stroke-width="3"/><rect x="365" y="87" width="72" height="112" rx="13" fill="#6C8FD5" stroke="#fff" stroke-width="5"/><rect x="374" y="101" width="54" height="78" rx="5" fill="#E8F4FF"/><path d="M388 141q13-15 26 0" fill="none" stroke="#6C8FD5" stroke-width="5" stroke-linecap="round"/><circle cx="401" cy="188" r="4" fill="#fff"/></svg>`,
    steps: [
      ["Закрой дверь на замок","Не открывай дверь, если кто-то звонит или стучит. Даже если человек говорит, что он знакомый."],
      ["Не сообщай незнакомым, что ты один","По телефону или в домофон можно сказать: «Сейчас позвать взрослого не могу. Перезвоните позже»."],
      ["Свяжись с близким взрослым","Позвони родителю, опекуну или другому взрослому, которому доверяешь, и следуй его советам."],
      ["Если стало опасно — позови помощь","Если кто-то пытается попасть внутрь или случилась другая срочная опасность, позвони в местную экстренную службу."]
    ],
    warning: "Не открывай дверь незнакомым людям, не выходи из дома к ним и не трогай опасные приборы."
  },
  walk: {
    title: "Потерялся на прогулке",
    lead: "Если отстал от взрослых или группы, не уходи искать их наугад.",
    artLabel: "Ребёнок на прогулке рядом с безопасным местом и телефоном",
    art: `<svg viewBox="0 0 520 220" role="img" aria-label="Иллюстрация прогулки с деревьями, дорожкой и ребёнком"><rect width="520" height="220" rx="18" fill="#E8F7EA"/><circle cx="440" cy="42" r="25" fill="#F5C85D"/><path d="M0 164q100-42 200 0t320 0v56H0z" fill="#83C89B"/><path d="M212 220q-20-62 42-112 52 50 38 112" fill="#E9D1A5"/><rect x="80" y="82" width="18" height="96" rx="7" fill="#94684E"/><circle cx="89" cy="66" r="42" fill="#63AF83"/><rect x="370" y="90" width="16" height="88" rx="7" fill="#94684E"/><circle cx="378" cy="72" r="38" fill="#72BE8D"/><circle cx="255" cy="91" r="17" fill="#E9B58D"/><path d="M239 90q2-23 20-21 17 2 17 23-10-8-19-7-8 7-18 5" fill="#624B43"/><path d="M231 157q0-48 24-48t24 48" fill="#6C92D8"/><path d="M243 155l-13 30m38-30 13 30" stroke="#526D9A" stroke-width="9" stroke-linecap="round"/></svg>`,
    steps: [
      ["Остановись в безопасном месте","Не переходи дорогу и не уходи в незнакомое место. Останься там, где тебя могут заметить."],
      ["Позови сопровождающего","Громко позови взрослого, с которым гуляешь. Если рядом есть сотрудник парка или охрана, обратись к ним."],
      ["Попроси помощи у надёжного взрослого","Можно обратиться к сотруднику в форме, охраннику или взрослому с детьми. Попроси помочь позвонить близким."],
      ["Жди в безопасном людном месте","Не уходи с незнакомцем. Если рядом нет надёжного взрослого или тебе страшно, позвони близкому или в экстренную службу."]
    ],
    warning: "Не пытайся догнать группу через дорогу, парковку или незнакомые дворы. Не уходи с человеком, которого не знаешь."
  },
  help: {
    title: "Нужна помощь?",
    lead: "Ты можешь попросить о помощи. Не нужно справляться с трудной ситуацией в одиночку.",
    artLabel: "Телефон, сердце и символ помощи",
    art: `<svg viewBox="0 0 520 220" role="img" aria-label="Телефон и большое сердце как символ просьбы о помощи"><rect width="520" height="220" rx="18" fill="#FCEBF0"/><path d="M175 165S66 105 91 55q23-39 84 11 61-50 84-11 25 50-84 110" fill="#F08E9C"/><rect x="320" y="37" width="94" height="151" rx="17" fill="#6C8FD5" stroke="#fff" stroke-width="6"/><rect x="332" y="52" width="70" height="112" rx="7" fill="#E8F4FF"/><circle cx="367" cy="176" r="5" fill="#fff"/><path d="M350 102q17-21 34 0-17 24-34 0" fill="none" stroke="#6C8FD5" stroke-width="5" stroke-linecap="round"/><path d="M55 35l7 14 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z" fill="#F2C34D"/></svg>`,
    steps: [
      ["Найди взрослого, которому доверяешь","Обратись к родителю, учителю, опекуну, сотруднику школы или другому знакомому взрослому."],
      ["Скажи прямо, что произошло","Расскажи, где ты находишься, что случилось и какая помощь нужна. Можно сказать: «Мне нужна помощь»."],
      ["Если опасность срочная — звони в экстренную службу","Позвони по местному номеру экстренной помощи (например, 112 там, где он действует) или попроси взрослого сделать это."],
      ["Оставайся в безопасном месте","Следуй указаниям надёжного взрослого или диспетчера. Не возвращайся туда, где тебе угрожает опасность."]
    ],
    warning: "Если один взрослый не помог или не услышал тебя, обратись к другому надёжному взрослому или в экстренную службу при непосредственной опасности."
  }
};
const kidsHintDialog = document.querySelector("#kidsHintDialog");
const kidsHintContent = document.querySelector("#kidsHintContent");
const closeKidsHint = document.querySelector("#closeKidsHint");
function openKidsHint(key) {
  const hint = kidsHints[key];
  if (!hint || !kidsHintDialog || !kidsHintContent) return;
  kidsHintContent.innerHTML = `
    <span class="kids-label">ПАМЯТКА ДЛЯ ДЕТЕЙ</span>
    <h2 id="kidsHintTitle">${hint.title}</h2>
    <p class="kids-dialog-lead">${hint.lead}</p>
    <div class="lost-store-illustration">${hint.art}</div>
    <h3 class="kids-steps-heading">Что делать?</h3>
    <ol class="kids-action-steps">${hint.steps.map(([title, text], i) => `<li><span>${i + 1}</span><div><b>${title}</b><p>${text}</p></div></li>`).join("")}</ol>
    <div class="kids-dialog-warning"><b>Запомни:</b> ${hint.warning}</div>
    <p class="kids-dialog-foot">Обсуди эту памятку с родителем, опекуном или учителем заранее.</p>`;
  kidsHintDialog.showModal();
}
document.querySelectorAll(".kids-card").forEach((card, index) => {
  const keys = ["store", "home", "walk", "help"];
  const key = keys[index];
  if (!key) return;
  const button = document.createElement("button");
  button.className = "kids-open-button";
  button.type = "button";
  button.innerHTML = `Посмотреть, что делать <span aria-hidden="true">→</span>`;
  button.addEventListener("click", () => openKidsHint(key));
  card.appendChild(button);
});
if (closeKidsHint && kidsHintDialog) {
  closeKidsHint.addEventListener("click", () => kidsHintDialog.close());
  kidsHintDialog.addEventListener("click", event => {
    if (event.target === kidsHintDialog) kidsHintDialog.close();
  });
}