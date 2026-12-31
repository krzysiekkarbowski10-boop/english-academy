const STAGES=["Etap 1: łatwy (A1)","Etap 2: średni (A2)","Etap 3: trudniejszy (B1)"];
// rozmowy: kwestia|tłumaczenie|dobra odpowiedź|zła|zła
const TALKS=[
[0,"Poznajemy się",`Hi! What's your name?|Cześć! Jak masz na imię?|My name is Adam.|I am fine.|It's Monday.
Where are you from?|Skąd jesteś?|I'm from Poland.|I'm twenty.|Yes, I do.
Nice to meet you!|Miło cię poznać!|Nice to meet you too.|Goodbye yesterday.|No, thank you.`],
[0,"W kawiarni",`Hello! Can I help you?|Dzień dobry! W czym pomóc?|A coffee, please.|I am a coffee.|He is here.
With milk?|Z mlekiem?|Yes, please.|At five o'clock.|I'm from milk.
That's three pounds.|Trzy funty.|Here you are.|How are you?|I like Fridays.`],
[1,"Pytanie o drogę",`You look lost. Can I help?|Wyglądasz na zagubionego. Pomóc?|Yes, where is the station?|Yes, I can help.|The station is me.
Go straight and turn left.|Idź prosto i skręć w lewo.|Is it far from here?|I turned yesterday.|What's your job?
About ten minutes on foot.|Około dziesięć minut pieszo.|Great, thanks a lot.|I have ten feet.|No, it's blue.`],
[1,"Mój weekend",`What did you do last weekend?|Co robiłeś w weekend?|I visited my family.|I visit my family tomorrow.|I am visit.
Did you have a good time?|Dobrze się bawiłeś?|Yes, it was great.|Yes, I do.|Yes, it is great tomorrow.
What are you doing next Saturday?|Co robisz w sobotę?|I'm going to play football.|I played football.|I'm play.`],
[2,"Rozmowa o pracę",`Tell me about your experience.|Opowiedz o doświadczeniu.|I've worked on the railway for three years.|I work there since three years.|I am working yesterday.
Why do you want this job?|Dlaczego chcesz tę pracę?|Because I'd like to develop my skills.|Because of I like.|For to earn.
When could you start?|Kiedy możesz zacząć?|I could start next month.|I started next month.|I can to start soon.`],
[2,"Problem w hotelu",`Good evening. Is everything all right?|Wszystko w porządku?|I'm afraid the heating doesn't work.|I afraid heating not work.|Everything are broken.
I'm sorry. Would you like another room?|Przepraszam. Chce pan inny pokój?|If it's possible, that would be great.|If it will be possible, great.|I would liked.
I'll move you right away.|Zaraz pana przeniosę.|Thank you, I appreciate it.|You're welcome to me.|I am appreciate.`]];
// lekcje: angielski=polski
const COURSE=[
[0,"Przedstawiam się",`My name is Ola.=Mam na imię Ola.;I am a student.=Jestem studentem.;I live in Kraków.=Mieszkam w Krakowie.;I like music.=Lubię muzykę.`],
[0,"Moja rodzina",`I have a sister.=Mam siostrę.;Her name is Anna.=Ona ma na imię Anna.;My parents are at home.=Rodzice są w domu.;We have a cat.=Mamy kota.`],
[0,"Potrzebuję",`I need help.=Potrzebuję pomocy.;Where is the toilet?=Gdzie jest toaleta?;How much is this?=Ile to kosztuje?;I don't understand.=Nie rozumiem.`],
[1,"Mój dzień",`I usually get up at six.=Zwykle wstaję o szóstej.;She doesn't eat meat.=Ona nie je mięsa.;I'm waiting for the bus.=Czekam na autobus.;Can you give me a hand?=Pomożesz mi?`],
[1,"Wczoraj",`I went to bed late.=Poszedłem spać późno.;We didn't have time.=Nie mieliśmy czasu.;Did you call him?=Dzwoniłeś do niego?;It was colder than today.=Było zimniej niż dziś.`],
[1,"Plany",`I'm going to learn every day.=Będę się uczyć codziennie.;I'll send you a message.=Wyślę ci wiadomość.;You should take a break.=Powinieneś zrobić przerwę.;We have to leave now.=Musimy już iść.`],
[2,"Doświadczenia",`I've never been abroad.=Nigdy nie byłem za granicą.;I've lived here since 2020.=Mieszkam tu od 2020.;Have you finished yet?=Skończyłeś już?;I've just arrived.=Właśnie przyjechałem.`],
[2,"Warunki",`If I have time, I'll help you.=Jeśli będę mieć czas, pomogę.;If I were you, I'd wait.=Na twoim miejscu bym poczekał.;I'd travel if I had money.=Podróżowałbym, gdybym miał pieniądze.;Call me when you get there.=Zadzwoń, gdy dotrzesz.`],
[2,"W pracy",`The track was repaired yesterday.=Tor naprawiono wczoraj.;He said he was tired.=Powiedział, że jest zmęczony.;I'm used to getting up early.=Przywykłem do wczesnego wstawania.;Make sure the area is safe.=Upewnij się, że teren jest bezpieczny.`]];
function showList(kind){const c=$("#viewContent"),list=kind==="talk"?TALKS:COURSE,done=state[kind];
c.innerHTML=STAGES.map((s,n)=>`<h3>${s}</h3>`+list.map((x,i)=>x[0]!==n?"":`<button class="lesson ${done.includes(i)?"done":""}" data-i="${i}"><span class="lesson-num">${done.includes(i)?"✓":i+1}</span><b>${x[1]}</b></button>`).join("")).join("");
c.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>kind==="talk"?runTalk(+b.dataset.i):runCourse(+b.dataset.i))}
function finish(kind,i){if(!state[kind].includes(i)){state[kind].push(i);addMinutes(5)}}
function runCourse(i){const c=$("#viewContent");window.scrollTo(0,0);
c.innerHTML=`<button class="action" id="back">← Lista</button><div class="panel"><h3>${COURSE[i][1]}</h3><p>Posłuchaj i powtórz każde zdanie 3 razy.</p>${COURSE[i][2].split(";").map(p=>{const [en,pl]=p.split("=");return `<div class="word"><span><strong>${en}</strong><small>${pl}</small></span><button class="action" data-say="${en}">🔊</button></div>`}).join("")}<button class="primary" id="ok">Ukończ lekcję</button></div>`;
$("#back").onclick=()=>showList("course");
c.querySelectorAll("[data-say]").forEach(b=>b.onclick=()=>speak(b.dataset.say));
$("#ok").onclick=()=>{finish("course",i);showList("course")}}
function runTalk(i){const c=$("#viewContent"),turns=TALKS[i][2].split("\n").map(l=>l.split("|"));let n=0,log="";window.scrollTo(0,0);step();
function step(){const t=turns[n];
c.innerHTML=`<button class="action" id="back">← Lista</button><div class="panel"><h3>${TALKS[i][1]}</h3>${log}`+(t?`<p>🧑 <b>${t[0]}</b> <button class="action" id="say">🔊</button></p><details><summary>Tłumaczenie</summary>${t[1]}</details><p>Twoja odpowiedź:</p>${mix(t.slice(2)).map(o=>`<button class="answer">${o}</button>`).join("")}`:`<p><b>Koniec rozmowy!</b> Przeczytaj ją całą na głos jeszcze raz.</p>`)+`</div>`;
$("#back").onclick=()=>showList("talk");
if(!t){finish("talk",i);return}
$("#say").onclick=()=>speak(t[0]);
c.querySelectorAll(".answer").forEach(b=>b.onclick=()=>{if(b.textContent!==t[2]){b.classList.add("wrong");return}
speak(t[2]);log+=`<p>🧑 ${t[0]}<br>🙂 <b>${t[2]}</b></p>`;n++;step()})}}
