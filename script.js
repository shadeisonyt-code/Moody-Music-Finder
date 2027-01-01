const Q=[
["How old are you?",["Under 18","18–24","25–34","35 or older"]],
["How are you feeling right now?",["Happy","Sad","Calm","Stressed or angry","In love","Full of energy"]],
["What should the music do?",["Match my mood","Cheer me up","Calm me down","Pump me up"]],
["What are you doing?",["Relaxing","Studying or working","Exercising","Travelling","Partying"]],
["How much energy do you want?",["Very low","Low","Medium","High","Very high"]],
["Which style do you like most?",["Pop","Hip-hop","Rock","R&B","Indie","Electronic","Surprise me"]],
["Which language?",["Any","English","Hindi or Punjabi","Spanish","Korean","No words, instrumental"]],
["Which era?",["Before 2000","2000–2015","2016 to now","Any era"]],
["What time of day is it for you?",["Morning","Afternoon","Evening","Late night"]],
["Pick the weather that feels like you",["Sunshine","Rain","Clear night sky","Thunderstorm"]]];

// Title|Artist|language|style|year|energy 1-5|moods: h happy, s sad, c calm, a angry, r romantic, e energetic
const S=`Happy|Pharrell Williams|e|pop|2013|4|he
Blinding Lights|The Weeknd|e|pop|2019|4|he
Levitating|Dua Lipa|e|pop|2020|4|he
Someone Like You|Adele|e|pop|2011|2|sr
Perfect|Ed Sheeran|e|pop|2017|2|rc
Dancing Queen|ABBA|e|pop|1976|4|h
Billie Jean|Michael Jackson|e|pop|1982|4|e
Lose Yourself|Eminem|e|hiphop|2002|5|ea
HUMBLE.|Kendrick Lamar|e|hiphop|2017|4|ea
Sunflower|Post Malone|e|hiphop|2018|3|hc
Good Days|SZA|e|rnb|2020|2|cs
Best Part|Daniel Caesar|e|rnb|2017|1|rc
No Scrubs|TLC|e|rnb|1999|3|h
Bohemian Rhapsody|Queen|e|rock|1975|4|sa
Numb|Linkin Park|e|rock|2003|4|as
Mr. Brightside|The Killers|e|rock|2003|5|eha
Fix You|Coldplay|e|rock|2005|2|sc
Sweater Weather|The Neighbourhood|e|indie|2012|3|cr
Heat Waves|Glass Animals|e|indie|2020|3|sc
Electric Feel|MGMT|e|indie|2007|4|h
Wake Me Up|Avicii|e|electronic|2013|4|he
One More Time|Daft Punk|e|electronic|2000|5|he
Tum Hi Ho|Arijit Singh|h|pop|2013|2|sr
Kesariya|Arijit Singh|h|pop|2022|3|rh
Kun Faya Kun|A.R. Rahman|h|indie|2011|1|c
Ilahi|Arijit Singh|h|indie|2013|4|he
Brown Munde|AP Dhillon|h|hiphop|2020|4|e
Apna Time Aayega|Ranveer Singh|h|hiphop|2019|5|ea
Badtameez Dil|Benny Dayal|h|pop|2013|5|he
Despacito|Luis Fonsi|s|pop|2017|4|hr
Vivir Mi Vida|Marc Anthony|s|pop|2013|4|he
Bailando|Enrique Iglesias|s|pop|2014|4|hr
Gasolina|Daddy Yankee|s|hiphop|2004|5|e
Eres|Café Tacvba|s|rock|2003|2|rc
La Camisa Negra|Juanes|s|rock|2004|3|as
Dynamite|BTS|k|pop|2020|4|he
Spring Day|BTS|k|pop|2017|2|sc
How You Like That|BLACKPINK|k|hiphop|2020|5|ea
Ditto|NewJeans|k|pop|2022|3|cr
Through the Night|IU|k|indie|2017|1|cr
Weightless|Marconi Union|i|electronic|2011|1|c
Clair de Lune|Debussy|i|classical|1905|1|crs
Gymnopédie No. 1|Erik Satie|i|classical|1888|1|cs
Experience|Ludovico Einaudi|i|classical|2013|3|sc
Time|Hans Zimmer|i|classical|2010|3|es
Strobe|deadmau5|i|electronic|2009|3|ec
Sandstorm|Darude|i|electronic|1999|5|ea
Chaiyya Chaiyya|Sukhwinder Singh|h|pop|1998|5|he
Tujhe Dekha To|Kumar Sanu|h|pop|1995|2|r
Kal Ho Naa Ho|Sonu Nigam|h|pop|2003|2|sr
Kabira|Tochi Raina|h|indie|2013|2|cs
Gallan Goodiyaan|Shankar Mahadevan|h|pop|2015|5|he
Kala Chashma|Badshah|h|hiphop|2016|5|he
London Thumakda|Labh Janjua|h|pop|2014|5|h
Excuses|AP Dhillon|h|rnb|2020|3|sr
Lover|Diljit Dosanjh|h|pop|2021|4|hr
G.O.A.T.|Diljit Dosanjh|h|hiphop|2020|4|e
Mundian To Bach Ke|Panjabi MC|h|hiphop|1998|5|he
Zinda|Siddharth Mahadevan|h|rock|2013|5|ea
Sadda Haq|Mohit Chauhan|h|rock|2011|5|ae
Raabta|Arijit Singh|h|pop|2012|2|rc
Channa Mereya|Arijit Singh|h|pop|2016|2|s
La Bicicleta|Carlos Vives|s|pop|2016|4|h
Danza Kuduro|Don Omar|s|electronic|2010|5|he
Mi Gente|J Balvin|s|hiphop|2017|5|he
La Tortura|Shakira|s|pop|2005|4|ar
Antología|Shakira|s|pop|1995|2|rs
Rayando el Sol|Maná|s|rock|1990|3|rs
Oye Mi Amor|Maná|s|rock|1992|4|he
De Música Ligera|Soda Stereo|s|rock|1990|4|ea
Lamento Boliviano|Enanitos Verdes|s|rock|1994|4|sa
Tití Me Preguntó|Bad Bunny|s|hiphop|2022|5|e
Dákiti|Bad Bunny|s|hiphop|2020|3|cr
Con Altura|Rosalía|s|rnb|2019|4|e
Hawái|Maluma|s|rnb|2020|3|s
Todo Cambió|Camila|s|pop|2006|2|rc
Suavemente|Elvis Crespo|s|pop|1998|5|hr
Gangnam Style|PSY|k|electronic|2012|5|he
Gee|Girls' Generation|k|pop|2009|5|h
Fantastic Baby|BIGBANG|k|hiphop|2012|5|ea
Love Scenario|iKON|k|pop|2018|3|sc
Cheer Up|TWICE|k|pop|2016|4|h
TT|TWICE|k|pop|2016|4|hr
Hype Boy|NewJeans|k|pop|2022|4|hr
Love Dive|IVE|k|pop|2022|4|er
God's Menu|Stray Kids|k|hiphop|2020|5|ea
Psycho|Red Velvet|k|rnb|2019|3|cr
Palette|IU|k|rnb|2017|2|ch
Any Song|ZICO|k|hiphop|2020|4|h
Beautiful|Crush|k|rnb|2016|2|rs
Eight|IU|k|rock|2020|4|sh
Tomboy|(G)I-DLE|k|rock|2022|5|ae
Very Nice|SEVENTEEN|k|pop|2016|5|he
River Flows in You|Yiruma|i|classical|2001|2|rc
Nuvole Bianche|Ludovico Einaudi|i|classical|2004|2|cs
Comptine d'un autre été|Yann Tiersen|i|classical|2001|2|cs
Canon in D|Pachelbel|i|classical|1680|2|cr
Spring|Vivaldi|i|classical|1725|4|h
Moonlight Sonata|Beethoven|i|classical|1801|1|sc
Nocturne|Chopin|i|classical|1832|1|cr
Cornfield Chase|Hans Zimmer|i|classical|2014|3|ce
An Ending (Ascent)|Brian Eno|i|electronic|1983|1|c
Animals|Martin Garrix|i|electronic|2013|5|e
Flight of the Bumblebee|Rimsky-Korsakov|i|classical|1900|5|ae
YYZ|Rush|i|rock|1981|5|ea
Misirlou|Dick Dale|i|rock|1962|5|he
Chariots of Fire|Vangelis|i|electronic|1981|3|eh
Children|Robert Miles|i|electronic|1995|4|ch`.split("\n").map(l=>{const[t,a,l2,g,y,e,m]=l.split("|");return{t,a,l:l2,g,y:+y,e:+e,m}});

let ans=[],i=0;
const ART={"faces": ["images/faces.webp", 88, 44, 409, 84], "cat": ["images/cat.webp", 1125, 20, 305, 330], "beaver": ["images/beaver.webp", 1034, 400, 386, 330], "q0": ["images/q0.webp", 1072, 18, 360, 312], "q1": ["images/q1.webp", 1075, 0, 366, 206], "q2": ["images/q2.webp", 1133, 0, 322, 285], "q3": ["images/q3.webp", 1130, 0, 325, 374], "q4": ["images/q4.webp", 1183, 0, 270, 276], "q5": ["images/q5.webp", 1190, 0, 212, 265], "q6": ["images/q6.webp", 1228, 0, 227, 252], "q7": ["images/q7.webp", 1070, 0, 385, 330], "q8": ["images/q8.webp", 1212, 0, 220, 258]};
// page: [background, answer color, columns, rows, width, height, label x,y, title x,y,width,size,font, back x,y, answer text, back color]
const P=[
["#1d437f","#8de0c0",[103,728],[421,600],594,152,82,190,106,317,692,66,0,0,0],
["#8a4d88","#cecb69",[115,665],[280,427,574],462,116,111,82,68,182,992,58,0,148,770],
["#ae7a36","#4bc33a",[117,610],[352,540],445,133,117,150,117,255,860,56,0,157,745],
["#a9d8f6","#ff8fe0",[171,685],[332,465,598],448,115,205,115,170,250,665,56,0,263,765],
["#dfb0dd","#8a4d88",[168,716],[309,465,621],502,133,168,112,170,248,990,66,1,170,790,"#fff","#000"],
["#fbd696","#1d437f",[57,565,1054],[284,446,607],468,136,72,98,57,205,900,64,1,84,783,"#fff"],
["#cecb69","#abdcc8",[155,728],[249,428,607],531,160,168,53,155,167,542,62,1,31,762],
["linear-gradient(90deg,#86d653,#c6e265)","#fbd696",[175,728],[341,530],504,152,175,153,165,265,338,58,0,163,746],
["#5ce1e6","#8c52ff",[120,689],[301,498],535,163,120,126,120,230,922,62,1,160,740,"#fff"],
["linear-gradient(90deg,#ff3131,#ff914d)","#d1ebdf",[201,728],[365,523],497,125,145,145,125,258,1077,56,0,168,723]];
const app=document.getElementById("app");
const at=(x,y,w,h)=>`--x:${x};--y:${y}`+(w?`;--w:${w}`:"")+(h?`;--h:${h}`:"");
const pic=(k,c="pic")=>{if(!ART[k])return"";const[src,x,y,w,h]=ART[k];return`<img class="p ${c}" style="${at(x,y,w,h)}" src="${src}" alt="">`};
const title=(t,x,y,w,size,bold)=>`<svg class="t" viewBox="0 0 1455 818" aria-hidden="true"><text x="${x}" y="${y+size*.35}" textLength="${w}" lengthAdjust="spacingAndGlyphs" font-family="${bold?"Jost":"League Spartan"}" font-weight="700" font-size="${size}">${bold?t:t.toUpperCase()}</text></svg><h1 class="m">${t}</h1>`;
function show(bg,html){document.body.style.background=bg;app.innerHTML=html;scrollTo(0,0)}
function home(){ans=[];i=0;show("#be4130",pic("faces","faces")+pic("cat")+pic("beaver","beaver")+title("Find your music!!",92,205,988,118,0)+`<p class="p intro" style="${at(70,290,892)}">Answer 10 quick questions about you and your mood. We’ll find <br>five songs and send you to Spotify or YouTube to listen</p><button class="p pill" style="${at(126,468,364,105)}" onclick="ask()">Start the question</button>`)}
function ask(){const[q,o]=Q[i],[bg,col,xs,ys,w,h,lx,ly,tx,ty,tw,size,bold,bx,by,text,back]=P[i];
const head=i==1?"How are you feeling right now":i==9?"Pick the weather that feels like you":q;
show(bg,pic("q"+i)+`<div class="p label" style="${at(lx,ly)}">Question ${i+1}-10</div>`+title(head,tx,ty,tw,size,bold)+o.map((x,n)=>{const c=n<ys.length*2?n%2:2,r=n<ys.length*2?Math.floor(n/2):0;return`<button class="p o" style="${at(xs[c],ys[r],c==2?390:w,h)};background:${col}${text?";color:"+text:""}" onclick="pick(${n})">${x}</button>`}).join("")+(i?`<button class="p back" style="${at(bx,by)}${back?";color:"+back:""}" onclick="i--;ask()">Back</button>`:""))}
function pick(n){ans[i]=n;i++;i<10?ask():results()}
function results(){const list=choose();
show("linear-gradient(90deg,#5170ff,#ff66c4)",title("Your five songs",175,97,560,58,0)+list.map((s,n)=>{const q=encodeURIComponent(s.t+" "+s.a);
return`<article class="p" style="${at(323,150+n*125,847,113)}"><div class="art" id="art${n}" style="background:hsl(${n*67+230} 60% 55%)">♪</div><div class="info"><b>${s.t}</b><span>${s.a}</span></div><div class="links"><a target="_blank" rel="noopener" href="https://open.spotify.com/search/${q}">Spotify</a><a target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${q}">YouTube</a></div></article>`}).join("")+`<button class="p pill" style="${at(13,712,283,81)}" onclick="home()">Start again</button>`);
list.forEach(cover)}
function choose(){
const[age,mood,goal,act,en,style,lang,era,time,sky]=ans;
const want=["hscare"[mood],"h","c","e"][goal];
let target=(2*(en+1)+[2,2,5,3,5][act]+[3,3,3,2][time])/4;
if(goal==2)target=Math.min(target,2);
if(goal==3)target=Math.max(target,4);
const code=[null,"e","h","s","k","i"][lang];
const styleName=["pop","hiphop","rock","rnb","indie","electronic"][style];
const ranked=S.filter(s=>!code||s.l==code).map(s=>{
let p=Math.random()*1.5-Math.abs(s.e-target)*1.5;
if(s.m.includes(want))p+=4;
if(s.m.includes("hsca"[sky]))p+=1;
if(s.g==styleName)p+=4;
if(era<3){if((s.y<2000?0:s.y<=2015?1:2)==era)p+=3}
else if((age<2&&s.y>=2015)||(age==3&&s.y<2010))p+=1;
return{...s,p}}).sort((a,b)=>b.p-a.p);
const out=[],seen=new Set;
for(const s of ranked)if(out.length<5&&!seen.has(s.a)){out.push(s);seen.add(s.a)}
for(const s of ranked)if(out.length<5&&!out.includes(s))out.push(s);
return out}
// Gets cover pictures from Apple's iTunes Search, then Deezer if that fails
function jsonp(url,done){
const cb="cv"+Math.random().toString(36).slice(2),js=document.createElement("script");
let finished=false;
const end=d=>{if(finished)return;finished=true;clearTimeout(timer);window[cb]=()=>{};js.remove();done(d)};
const timer=setTimeout(()=>end(null),7000);
window[cb]=end;js.onerror=()=>end(null);
js.src=url+"&callback="+cb;document.body.appendChild(js)}
const clean=x=>(x||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]/g,"");
function match(s,track,artist,album){
if(s.g=="classical")return clean(track).includes(clean(s.t.split(" ")[0]))&&clean(artist+track+album).includes(clean(s.a.split(" ").pop()));
return clean(track).includes(clean(s.t.split(" (")[0]))&&clean(artist).includes(clean(s.a.split(" ")[0]))}
function cover(s,n){
const box=document.getElementById("art"+n),term=encodeURIComponent(s.t+" "+s.a);
let reached=false;
const sources=[
[`https://itunes.apple.com/search?media=music&entity=song&limit=25&term=${term}`,d=>{const r=(d.results||[]).find(r=>match(s,r.trackName,r.artistName,r.collectionName));return r&&r.artworkUrl100.replace("100x100","300x300")}],
[`https://api.deezer.com/search?output=jsonp&limit=25&q=${term}`,d=>{const r=(d.data||[]).find(r=>match(s,r.title,r.artist.name,r.album.title));return r&&r.album.cover_medium}]];
(function next(k){
if(k==sources.length){const note=document.createElement("small");note.textContent=reached?"No matching photo found":"Photo services are blocked or offline here";box.parentNode.querySelector(".info").appendChild(note);return}
const[url,pick]=sources[k];
jsonp(url,d=>{if(d)reached=true;const src=d&&pick(d);if(!src)return next(k+1);
const img=new Image;img.alt="Cover of "+s.t;img.onload=()=>box.replaceChildren(img);img.onerror=()=>next(k+1);img.src=src})})(0)}

home();
