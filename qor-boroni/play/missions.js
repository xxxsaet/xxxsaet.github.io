// Qor bo'roni: 10 bob, har birida 10 missiya. Qator: tur|nom|topshiriq
const CH=[
{n:"Qishloq",d:"Birinchi qor tushdi",top:"#5fa3d0",fog:"#cfe4ee",snow:"#ffffff",shade:"#a9cbe0",sun:"#fff2d8",si:.62,hi:.62,amp:.8,trees:90,rocks:10,den:.010,storm:.28,houses:5,wolves:0,m:`
clear|Birinchi o‘q|Robotlar qishloqqa bostirib kirdi. Hammasini yo‘q qiling.
hide|Qor ostida|Qurolingiz muzlab qoldi. Izquvarlar ketguncha butalar ichida yashirining.
survive|Birinchi kecha|Hujumlar to‘xtaguncha omon qoling. Gulxan yonida isining.
rescue|Muz qafas|Robotlar qo‘shnilarni muzga qamadi. Ozod qilib, uyga olib keling.
steal|Jimgina|Robotlar xaritasini o‘g‘irlang. Bo‘ron kuchayganda ular yomon ko‘radi.
wolves|Uvillash|Bo‘rilar to‘dasi qon hidini sezdi. Ularni qaytaring.
search|Buvining siri|Qor ostida eski sandiq bor. Signal kuchaygan tomonga yuring.
race|Qor motosikli|Vaqt tugaguncha hamma darvozadan o‘ting.
sabotage|Birinchi portlash|Bo‘ron generatorlariga bomba qo‘ying va uzoqlashing.
boss|Izlar egasi|Qishloq chetida ulkan izlar bor. Ularni kim qoldirgan?`},
{n:"Archazor",d:"Qalin o‘rmon, tor so‘qmoqlar",top:"#3f86a8",fog:"#bcd9dd",snow:"#f7fdff",shade:"#8fbcc8",sun:"#fff6e0",si:.55,hi:.6,amp:1.3,trees:230,rocks:14,den:.013,storm:.36,houses:1,wolves:1,m:`
wolves|To‘da izidan|Bo‘rilar o‘rmonni egalladi. Orqangizga ham qarab turing.
steal|Archalar soyasi|Aloqa kodlarini oling. Archalar sizni yashiradi.
clear|O‘rmon janggi|Robotlar qarorgoh qurmoqda. Qurib bo‘lguncha yo‘q qiling.
search|Ovchining xaltasi|Ovchi g‘alati narsa topib, qorga ko‘mib ketgan.
hide|Shox qirsilladi|Sizni butun o‘rmon qidiryapti. Bir joyda uzoq turmang.
rescue|O‘rmonchilar|O‘rmonchilar asirga tushdi. Qorovullarni yengib, ularni qutqaring.
race|Archalar orasida|Daraxtga urilmasdan hamma darvozadan o‘ting.
sabotage|Uzilgan simlar|Generatorlar bo‘ronni kuchaytiryapti. Portlatib tashlang.
survive|O‘rmondagi tun|To‘lqin ortidan to‘lqin keladi. Tonggacha chidang.
boss|Temir archa|O‘rmonda yangi daraxt paydo bo‘ldi. U esa yuradi.`},
{n:"Muz ko‘l",d:"Oyoq ostida sirpanchiq muz",top:"#4fb0cf",fog:"#c8edf2",snow:"#f4ffff",shade:"#8fd0de",sun:"#ffffff",si:.6,hi:.62,amp:1,trees:80,rocks:16,den:.013,storm:.42,houses:2,wolves:1,lake:30,m:`
race|Muz ustida poyga|Muzda burilish qiyin. Tezlikni oldindan kamaytiring.
clear|Muzdagi jang|Ochiq ko‘lda pana kam. Harakatda bo‘ling.
rescue|Baliqchilar|Baliqchilar muz qafasda. Ular uzoq chidamaydi.
hide|Oq sukunat|Ko‘l bo‘yida izquvarlar yuribdi. Nafasingizni ichingizga yuting.
search|Ko‘l siri|Qirg‘oqqa sandiqlar ko‘milgan. Bittasi tuzoq bo‘lishi mumkin.
survive|Sovuq shabada|Shamol suyakdan o‘tadi. Gulxandan uzoqlashmang.
steal|Muz ombori|Ombordan energiya yadrolarini olib chiqing.
wolves|Sirpanchiq ov|Bo‘rilar ham sirpanadi. Uzoqdan nishonga oling.
sabotage|Muz ostidagi shovqin|Generatorlar ko‘lni muzlatyapti. Ularni portlating.
boss|Muz yetisi|Ko‘lning haqiqiy egasi uyg‘ondi.`},
{n:"Bo‘rilar vodiysi",d:"Shom tushganda uvillash eshitiladi",top:"#5b5f96",fog:"#d8b9c0",snow:"#fff4f2",shade:"#a798bd",sun:"#ffc9a0",si:.6,hi:.52,amp:1.7,trees:130,rocks:18,den:.014,storm:.46,houses:1,wolves:3,m:`
wolves|Vodiy darvozasi|Yo‘lni bo‘rilar to‘sib oldi. O‘tish uchun jang qiling.
rescue|Cho‘pon oilasi|Oila asirda. Ularni eson-omon olib keling.
steal|Shom qo‘ng‘irog‘i|Qorovullar almashyapti. Rejani hozir o‘g‘irlang.
survive|Qo‘rg‘onda|Robotlar ham, bo‘rilar ham sizni o‘rab oldi.
clear|Qizil shafaq|Quyosh botguncha vodiyni tozalang.
hide|Ov boshlandi|Bu safar o‘lja sizsiz. Yashirining.
search|Bo‘ri ini|In yaqinida nimadir signal beryapti.
race|Quvg‘in|To‘xtash mumkin emas. Darvozalardan o‘ting.
sabotage|So‘nggi chiroq|Generatorlar vodiyni qorong‘ilatyapti. Yo‘q qiling.
boss|Temir ovchi|U sizning har bir qadamingizni o‘rgangan.`},
{n:"Dovon",d:"Tik yo‘l va kuchli shamol",top:"#6d93b5",fog:"#dfe8ec",snow:"#ffffff",shade:"#9fb4c4",sun:"#fffaf0",si:.55,hi:.62,amp:2.6,trees:55,rocks:46,den:.016,storm:.62,houses:1,wolves:2,m:`
clear|Dovon janggi|Merganlar toshlar ortida. Qizil nurdan qoching.
search|Eski lager|Ekspeditsiya nima topganini bilib oling.
hide|Shamol ovozi|Dronlar dovonni kuzatyapti. Butalardan panoh toping.
sabotage|Shamol tegirmoni|Robotlar shamolni qurolga aylantirgan. Portlating.
rescue|Alpinistlar|Alpinistlar tutqunlikda. Toshlar panasidan yaqinlashing.
race|Ilon izi|Dovon yo‘li burilishlarga to‘la. Vaqtga ulguring.
wolves|Tor yo‘lda|Bo‘rilar toshlar orasidan chiqadi.
steal|Tuman ichida|Tumandan foydalaning. Sizni hech kim ko‘rmasin.
survive|Shamol darvozasi|Dovonni ushlab turing. Yordam kelmaydi.
boss|Dovon posboni|U tepadan muz otadi. Bir joyda turmang.`},
{n:"Qorong‘i tun",d:"Faqat fonar yo‘lni yoritadi",top:"#0b1a33",fog:"#1d3a55",snow:"#a9c8e8",shade:"#4c749c",sun:"#9fc4ff",si:.34,hi:.4,amp:1.4,trees:150,rocks:18,den:.017,storm:.5,houses:3,wolves:3,night:1,m:`
steal|Zulmatda|Qorong‘ilik do‘stingiz. Kodlarni jimgina oling.
wolves|Porlagan ko‘zlar|Qorong‘ida ko‘zlar yaltiraydi. Sanab ulgurasizmi?
search|Zulmatdagi signal|Hech narsa ko‘rinmaydi. Faqat signalga ishoning.
clear|Tungi reyd|Qizil ko‘zlarga qarab oting.
rescue|Qorga botgan avtobus|Yo‘lovchilar asirda. Ularni zulmatdan olib chiqing.
hide|Fonar o‘chdi|Ular sizni qidiryapti. Tong otguncha topilmang.
sabotage|Qorong‘i energiya|Generatorlar shahar nurini so‘rib olyapti.
race|Tungi poyga|Chiroq yorug‘ida darvozalarni toping.
survive|Eng uzun tun|Yilning eng uzun tuni. Tonggacha yashang.
boss|Tun mashinasi|Uni ko‘rishdan oldin qadamini eshitasiz.`},
{n:"Tashlandiq stansiya",d:"Bu yerda oxirgi marta kim bo‘lgan?",top:"#2f6b72",fog:"#a9c6c2",snow:"#eefaf5",shade:"#7fa9a6",sun:"#e8fff4",si:.48,hi:.56,amp:1.2,trees:45,rocks:24,den:.018,storm:.62,houses:1,station:1,wolves:3,m:`
search|Qora quti|Stansiyada oxirgi kuni nima bo‘lgan? Yozuvni toping.
clear|Bo‘sh yo‘laklar|Stansiya bo‘sh emas ekan. Hududni tozalang.
steal|Maxfiy fayl|“Ayoz” loyihasi hujjatlarini oling.
sabotage|Reaktor|Stansiya generatorlarini ishdan chiqaring.
hide|Kuzatuv ostida|Hamma dronlar sizni qidiryapti.
rescue|Olimlar|Olimlar tirik! Ularni muzdan ozod qiling.
race|Poligon|Stansiya poligonidan rekord vaqtda o‘ting.
survive|Aloqani kuting|Signal yuborildi. Javob kelguncha turing.
wolves|Tajriba bo‘rilari|Ular endi oddiy bo‘rilar emas.
boss|Yettinchi tajriba|Olimlar uni qulflab qo‘ygan edi. Eshik ochiq.`},
{n:"Ko‘chki yonbag‘ri",d:"Tepadan ulkan qor sharlari dumalaydi",top:"#7fa6cf",fog:"#e6edf5",snow:"#ffffff",shade:"#a6b9d6",sun:"#fff0d8",si:.6,hi:.6,amp:2.2,trees:60,rocks:34,den:.018,storm:.66,houses:1,wolves:2,roll:1,m:`
rescue|Ko‘chkidan keyin|Omon qolganlarni toping. Qor sharlaridan qoching.
clear|Yonbag‘irdagi jang|Robotlar ham, ko‘chki ham sizga qarshi.
race|Ko‘chkidan tez|Ko‘chki kutmaydi. Tezlikni oshiring.
search|Ko‘milgan yuk|Yuk mashinasi qor ostida. Ichida nima bor?
wolves|Och to‘da|Bo‘rilar ko‘chkidan qochib, sizga duch keldi.
steal|Boshqaruv kaliti|Ko‘chkilarni kimdir boshqaryapti. Kalitni oling.
hide|Jim turing|Bitta qattiq ovoz ko‘chki boshlashi mumkin.
sabotage|Zilzila mashinasi|Tog‘ni silkitayotgan generatorlarni portlating.
survive|Panada|Sharlar uchib o‘tmoqda. Hushyor turing.
boss|Ko‘chki egasi|Endi ko‘chkilar kimniki ekani ma’lum.`},
{n:"Qutb shafag‘i",d:"Osmon yonadi, sovuq kuchayadi",top:"#071a2c",fog:"#1f4a58",snow:"#bfeee6",shade:"#4f8e9c",sun:"#a8ffe0",si:.36,hi:.46,amp:1.6,trees:70,rocks:26,den:.018,storm:.7,houses:1,wolves:4,night:1,aurora:1,lake:22,m:`
hide|Shafaq ostida|Shafaq hamma yoqni yoritdi. Yashirinish qiyinlashdi.
clear|Qutb qo‘shini|Eng kuchli robotlar shu yerda.
search|Meteorit|Osmondan tushgan toshlar signal bermoqda. Bular tosh emas.
survive|Minus ellik|Olovsiz bir daqiqa ham chidab bo‘lmaydi.
wolves|Oq bo‘rilar|Qutb bo‘rilari tez va chidamli.
race|Yashil nur|Shafaq so‘nmasidan yo‘lni bosib o‘ting.
steal|Teleskop|Teleskop osmonga emas, sizga qaratilgan. Yadrosini oling.
rescue|Ekspeditsiya|Tadqiqotchilar yillar davomida muzda yotgan.
sabotage|Sun’iy shafaq|Shafaqni generatorlar yoqayotgan ekan.
boss|Shafaq mashinasi|Yadrosi ochilganda oting.`},
{n:"Bo‘ron yuragi",d:"Hammasi shu yerdan boshlangan",top:"#33475c",fog:"#93a9ba",snow:"#e9f3fa",shade:"#6f8ba3",sun:"#dce9f5",si:.42,hi:.52,amp:2.2,trees:70,rocks:40,den:.022,storm:1,houses:1,wolves:4,roll:1,m:`
survive|Bo‘ronga kirish|Bo‘ron devori yopildi. Avval omon qoling.
steal|“Ayoz” kodi|Mashinani o‘chiradigan kod shu yerda.
clear|So‘nggi qo‘shin|Oldinda eng katta qo‘shin. Orqaga yo‘l yo‘q.
hide|Bo‘ron ko‘zi|Bo‘ronning o‘zi sizni qidiryapti.
rescue|Hech kim qolmaydi|So‘nggi asirlarni uyga olib keling.
wolves|Qor qo‘shini|Eng katta to‘da yo‘lda.
search|Bo‘ron kaliti|Kalit bo‘laklarini toping. Hammasi ko‘ringandek emas.
sabotage|Qalqonni sindir|“Ayoz” qalqonini generatorlar ushlab turibdi.
race|Bo‘rondan qochish|Hammasi qulayapti. Orqaga qaramang.
boss|“Ayoz”|So‘nggi jang. Yengdim deb shoshilmang.`}
];
const MS=[];CH.forEach((c,ci)=>c.m.trim().split("\n").forEach((l,k)=>{const[t,n,b]=l.split("|");MS.push({id:MS.length,c:ci,k,t,n,b})}));

const DIARY=[
"Kundalik, 1-kun: Robotlar yordam uchun yasalgan edi. Kecha ular eshikni ichkaridan qulfladi.",
"3-kun: Bo‘ri bolasi bizga ergashib yuribdi. U robotlardan qo‘rqmaydi. Uni asrab qolishim kerak.",
"7-kun: Ko‘l bir soatda muzladi. Bu ob-havo emas. Buni kimdir boshqaryapti.",
"12-kun: Yetilar yovuz emas. “Ayoz” ularning uyini muzlatgan, ular g‘azabda.",
"19-kun: Dovonda o‘zimga o‘xshagan odamni ko‘rdim. Uning ham sharfi qizil edi.",
"26-kun: Tunda radio mening ovozim bilan gapirdi. Men esa jim edim.",
"33-kun: Yettinchi tajriba qochib ketdi. Eshikni men ochgan bo‘lsam-chi?",
"41-kun: Ko‘chkilar jadval bo‘yicha tushyapti. “Ayoz” bizni bir joyga haydayapti.",
"58-kun: Shafaq ortida eshik bor. Undan bahor hidi keladi.",
"Oxirgi kun: Buni o‘qiyotgan bo‘lsangiz, qizil sharfni sizga men qoldirganman. Bo‘ronni tugating."
];
