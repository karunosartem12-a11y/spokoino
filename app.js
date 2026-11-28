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
const FEEDBACK_ENDPOINT = "https://spokoino-feedback.karunosartem12.workers.dev";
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
