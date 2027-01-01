const Q=[
["how old are you?",["under 18","18-24","25-34","35 or older"]]
["How are feeling right now?",["happy","sad","calm","stressed or angry","in love","full of energy"]],
["What should the music do?",["Match my mood","cheer me up","calm me down","pump me"]],
["what are you doing?",["relaxing","studying or working","exercising","Travlling","partying"]],
["How much energy do you want?",["wery low","low","medium","high","very high"]],
["Which style do you like most?",["pop","hip-hop","Rock","R&B","indie","Electronic","suprise me"]],
["Which language?",["any","english","hindi or punjabi","spanish","korean","no words","suprise me"]],
["which era?",["before 2000","2000-2015","2016 to now","Any era"]]
["what time of day is it for you?",["morning","Afternoon","evening","late night"]],
["pick the wether that feels like you",["sunshine","rain","clear night sky","Thunderstorm"]]];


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

const p=[
["#1d437f","#8de0c0",[103,728],[421,600],594,152,82,190,106,317,692,66,0,0,0],
["#8a4d88","#cecb69",[115,665],[280,421,574],462,116,111,82,68,182,992,58,0,148,770],
["#ae7a36","#4bc33a",[117,610],[352,540],445,133,117,150,117,255,860,56,0,157,745],
["#a9d8f6","#ff8fe0",[171,685],[332,465,598],448,115,205,115,170,250,665,56,0,263,765],
