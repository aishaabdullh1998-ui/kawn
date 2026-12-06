/* كون: تحدّي القبل والبعد — يظهر لطالب المدرسة فقط (حسب بطاقة الدخول)
   قبلي: عند مغادرة الغلاف أوّل مرّة، بلا تصحيح · بعدي: عند بلوغ شريحة الختام أوّل مرّة، مع التصحيح وسببه
   كل سؤال: [الجملة، الصحيح، الخطأ، (خطأ ثانٍ)] والبعدي يضيف السبب في آخره */
(function(){
if(window.top!==window.self)return;
if(/[?&#]noentry/.test(location.href)&&!/[?&#]chk-test/.test(location.href))return;
var URL='https://script.google.com/macros/s/AKfycbz9M4-ihTpd_cCUi-FOr3g3GgKncdBlqFMSyG65vay2L269g1WUcGNjJT2ix-921JXG/exec';/* رابط جدول نتائج التحدّي (Apps Script) — يُضاف بعد إنشائه */
var CLASS_ON=false;/* تحدّي الصف للمعلم: جاهز ومُعطَّل حاليًّا */
var page=(location.pathname.split('/').pop()||'').replace(/\.html?$/,'');

var B={
'birkat-alasrar':{pre:[['…… القاربُ على سطحِ الماء.','طفا','طفى'],['…… الوقتُ سريعًا في الرحلة.','مضى','مضا'],['…… أخي الصغيرُ نحوَ أمّي.','حبا','حبى']],
 post:[['…… القاربُ قربَ الشاطئ.','رسا','رسى','مضارعه «يرسو» بالواو، فالألف قائمة كالنخلة.'],['…… الماءُ جميعَ النخيل.','كفى','كفا','مضارعه «يكفي» بالياء، فالألف مقصورة كالقارب.'],['…… القطُّ تحتَ الشجرة.','غفا','غفى','مضارعه «يغفو» بالواو، فالألف قائمة.']]},
'daftar-jaddi':{pre:[['…… يسكنُ جدّك؟','أين','متى','من'],['…… كتبَ هذه الرسالة؟','من','كم','أين'],['…… لونُ سيارتِكم؟','ما','كم','متى']],
 post:[['…… عمرُ أختِك؟','كم','من','أين','«كم» للسؤال عن العدد.'],['…… حالُك اليوم؟','كيف','متى','من','«كيف» للسؤال عن الحال.'],['…… يبدأُ العيد؟','متى','من','ما','«متى» للسؤال عن الزمان.']]},
'qaranqashooh':{pre:[['…… حقيبةٌ جديدة.','هذه','هذا'],['…… قلمٌ أزرق.','هذا','هذه'],['الطالبُ مجتهدٌ، والطالبةُ ……','مجتهدةٌ','مجتهدٌ']],
 post:[['…… شجرةٌ عالية.','هذه','هذا','«شجرة» مؤنّثة، علامتها التاء المربوطة.'],['…… بابٌ خشبيّ.','هذا','هذه','«باب» مذكّر لا علامة تأنيث فيه.'],['المعلّمُ نشيطٌ، والمعلّمةُ ……','نشيطةٌ','نشيطٌ','الصفة تتبع المؤنّث فتأخذ التاء المربوطة.']]},
'mughanit-mutrah':{pre:[['اشتريتُ …… أقلامٍ.','ثلاثة','ثلاث'],['في الصفِّ …… طالباتٍ.','خمس','خمسة'],['قرأتُ …… قصصٍ.','أربع','أربعة']],
 post:[['في الحديقةِ …… أشجارٍ.','سبع','سبعة','مفردها «شجرة» مؤنّث، فيأتي العدد مذكّرًا: سبع.'],['زرتُ …… مدنٍ.','ست','ستة','مفردها «مدينة» مؤنّث، فالعدد يخالفه: ست.'],['رأيتُ …… جمالٍ.','عشرة','عشر','مفردها «جمل» مذكّر، فالعدد يخالفه: عشرة.']]},
'bayt-alsawt':{pre:[['في …… يشتدُّ الحرّ.','الصيف','السيف'],['…… الطفلُ حين رأى المهرّج.','ضحك','دحك'],['…… الحمامُ فوق القلعة.','حلّق','هلّق']],
 post:[['قطفتُ …… من الحديقة.','زهرةً','ذهرةً','الزاي صوتها صفير، والذال يخرج طرف اللسان معها.'],['شربتُ كوبَ …… دافئًا.','حليبٍ','هليبٍ','الحاء من وسط الحلق، والهاء من أقصاه.'],['سمعتُ …… العصفور.','صوتَ','سوتَ','الصاد صوت مفخّم، والسين مرقّق.']]},
'zajil-aljumla-alismiyya':{pre:[['أيُّ الجملتين اسميّة؟','البحرُ واسعٌ','سبحَ الولدُ'],['…… مفيدٌ للعظام.','الحليبُ','شربَ'],['الطائرةُ ……','سريعةٌ','على']],
 post:[['أيُّ الجملتين اسميّة؟','أبي مسافرٌ','سافرَ أبي','الجملة الاسمية تبدأ باسم.'],['…… كبيرةٌ وقديمة.','القلعةُ','زرتُ','المبتدأ اسم تبدأ به الجملة.'],['النخلةُ ……','عاليةٌ','من','الخبر يكمل معنى المبتدأ.']]},
'rasail-alzujajat':{pre:[['أنا …… رسالةً لجدّتي.','كتبتُ','كتبتَ'],['نحن …… الدرسَ جيّدًا.','فهمْنا','فهموا'],['أنتِ …… الحديقةَ.','سقيتِ','سقيتُ']],
 post:[['أنتَ …… الكرةَ بعيدًا.','رميتَ','رميتُ','مع «أنتَ» نكتب التاء المفتوحة: رميتَ.'],['هم …… الطعامَ كلَّه.','أكلوا','أكلْنا','مع «هم» تتّصل واو الجماعة.'],['أنا …… جدّي أمس.','زرتُ','زارتْ','مع «أنا» نكتب التاء المضمومة: زرتُ.']]},
'shaheen-asmaa-alishara':{pre:[['…… طالبان مجتهدان.','هذان','هذه'],['…… بنتان صغيرتان.','هاتان','هذان'],['…… أطفالٌ سعداء.','هؤلاء','هذا']],
 post:[['…… كتابان جديدان.','هذان','هاتان','«هذان» للمثنّى المذكّر.'],['…… معلّماتٌ ماهرات.','هؤلاء','هذه','«هؤلاء» للجمع.'],['…… نجمةٌ بعيدةٌ في السماء.','تلك','ذلك','«تلك» للمؤنّث البعيد.']]},
'naqqusha-adawat-alrabt':{pre:[['لبستُ حذائي …… خرجتُ.','ثمّ','لكنّ'],['هل تشربُ شايًا …… حليبًا؟','أم','لكنّ'],['أخي صغيرٌ …… هو قويّ.','لكنّ','ثمّ']],
 post:[['نامَ الطفلُ …… استيقظَ صباحًا.','ثمّ','أو','«ثمّ» للترتيب مع مهلة.'],['اخترْ قلمًا …… مسطرة.','أو','ثمّ','«أو» للتخيير بين شيئين.'],['الجبلُ عالٍ …… صعدناه.','لكنّنا','أو','«لكنّ» لاستدراك أمر مخالف لما قبله.']]},
'lughz-qubbaat-alalif':{pre:[['…… محمدٌ الكتابَ من الرفّ.','أخذ','اخذ'],['…… إلى القصّةِ بانتباه.','استمعْ','إستمعْ'],['وصلتُ …… الطلاب.','آخرَ','أاخرَ']],
 post:[['…… الطالبُ واجبَه.','أنهى','انهى','همزة قطع: تُنطق دائمًا فتُكتب.'],['…… الأطفالُ في الساحة.','اجتمعَ','إجتمعَ','همزة وصل: لا تُنطق في وسط الكلام فلا تُكتب.'],['قرأتُ …… من القرآن.','آيةً','أايةً','الهمزة والألف معًا تُكتبان مدّة: آ.']]},
'hammooza-alhamza-almutawassita':{pre:[['شربتُ الماءَ من ……','كأسٍ','كئسٍ'],['هربَ …… من القطّ.','الفأرُ','الفئرُ'],['صعدَ المؤذّنُ إلى ……','المئذنة','المأذنة']],
 post:[['وجدَ الغوّاصُ ……','لؤلؤةً','لئلئةً','ما قبل الهمزة مضموم فتُكتب على واو.'],['قطعَ الحطّابُ الخشبَ بـ……','الفأسِ','الفئسِ','الهمزة ساكنة وما قبلها مفتوح فتُكتب على ألف.'],['مسحَ المعلّمُ على …… الطلاب.','رؤوسِ','رئوسِ','الهمزة مضمومة وما قبلها مفتوح فتُكتب على واو.']]},
'alhamza-almutatarrifa':{pre:[['ظهرَ …… على الحديد.','الصدأُ','الصدءُ'],['الجوُّ …… اليوم.','دافئٌ','دافءٌ'],['أكلتُ …… من الكعكة.','جزءًا','جزأً']],
 post:[['يحبُّ الطفلُ ……','الهدوءَ','الهدوأَ','قبلها واو ساكنة فتُكتب على السطر.'],['…… المعلّمُ الدرسَ.','بدأ','بدء','قبلها فتحة فتُكتب على ألف.'],['جلسنا على ……','الشاطئِ','الشاطأِ','قبلها كسرة فتُكتب على ياء.']]},
'saeeda-alamat-altarqeem':{pre:[['ما اسمُك ……','؟','.'],['ما أجملَ البحرَ ……','!','؟'],['اشتريتُ تفّاحًا …… وموزًا.','،','؟']],
 post:[['أين تسكنُ ……','؟','!','علامة الاستفهام بعد السؤال.'],['ذهبتُ إلى المدرسة ……','.','؟','النقطة في نهاية الجملة الخبرية.'],['يا لجمالِ الوردة ……','!','؟','علامة التعجّب بعد التعجّب.']]},
'qitar-aljumla':{pre:[['أيُّ الجملتين فعليّة؟','شربَ الولدُ الحليبَ','الولدُ نشيطٌ'],['في «قرأتْ مريمُ القصّةَ» الفاعل:','مريمُ','القصّةَ','قرأتْ'],['…… الطفلُ الكرةَ.','ركلَ','في','جميلٌ']],
 post:[['أيُّ الجملتين فعليّة؟','طارَ الطائرُ','الطائرُ صغيرٌ','الجملة الفعلية تبدأ بفعل.'],['في «زرعَ الفلّاحُ النخلةَ» المفعول به:','النخلةَ','الفلّاحُ','زرعَ','النخلة وقع عليها فعل الزرع.'],['كتبَ …… الدرسَ.','الطالبُ','في','سريعٌ','الفاعل اسم قام بالفعل.']]},
'jihaz-altahakkum':{pre:[['«يلعبُ» فعلٌ:','مضارع','ماضٍ','أمر'],['«اكتبْ» فعلٌ:','أمر','مضارع','ماضٍ'],['أمسِ …… أخي إلى المدرسة.','ذهبَ','يذهبُ','اذهبْ']],
 post:[['«سافرَ» فعلٌ:','ماضٍ','أمر','مضارع','حدث وانتهى.'],['غدًا …… جدّي.','يزورُنا','زارَنا','زُرْنا','«غدًا» زمن قادم فنستعمل المضارع.'],['يا خالد، …… البابَ.','افتحْ','فتحَ','يفتحُ','نطلب الفعل فنستعمل الأمر.']]},
'robo-alamr-walnahy':{pre:[['لا …… في الصفّ.','تركضْ','تركضُ'],['يا مريم، …… واجبَكِ.','اكتبي','اكتبْ'],['يا أحمد، …… النافذة.','أغلقِ','يغلقُ']],
 post:[['لا …… الأشجار.','تقطعْ','تقطعُ','بعد «لا» الناهية يُسكَّن آخر الفعل.'],['يا فاطمة، …… القصّة.','اقرئي','اقرأْ','نخاطب المؤنّث فنضيف الياء.'],['يا ولد، …… يديك.','اغسلْ','يغسلُ','الأمر يطلب الفعل مباشرة.']]},
'laylat-alfaqs':{pre:[['الطالبان …… الدرسَ.','فهما','فهموا'],['الأولادُ …… في الحديقة.','لعبوا','لعبا'],['أنتِ …… جيّدًا.','تكتبين','تكتبون']],
 post:[['البنتان …… القصّة.','قرأتا','قرأوا','للاثنين نضيف ألف الاثنين.'],['المعلّمون …… الصفَّ.','دخلوا','دخلا','للجماعة نضيف واو الجماعة.'],['هل …… يا هند؟','تسمعين','تسمعون','للمؤنّث المخاطب نضيف ياء المخاطبة.']]},
'albalun-walbab':{pre:[['قرأتُ …… جميلة.','قصّةً','قصّتً'],['…… البنتُ إلى السوق.','خرجتْ','خرجةْ'],['في الحديقةِ …… كبيرة.','شجرةٌ','شجرتٌ']],
 post:[['ذهبنا إلى ……','المدرسة','المدرست','تاء مربوطة: نقف عليها هاءً.'],['…… الأمُّ الطعامَ.','طبختْ','طبخةْ','تاء التأنيث في الفعل مفتوحة.'],['في الصفِّ …… مجتهدات.','بنات','بناة','تاء الجمع المؤنّث مفتوحة.']]},
'marid-alfanus':{pre:[['عندي قلمٌ وقلمٌ، أي عندي ……','قلمان','أقلام'],['جاءَ ثلاثةُ ……','أولادٍ','ولدين'],['رأيتُ بنتًا وبنتًا، أي ……','بنتين','بنات']],
 post:[['في المزرعة بقرةٌ وبقرةٌ، أي ……','بقرتان','بقرات','اثنتان = مثنّى.'],['زرنا خمسَ ……','مدنٍ','مدينتين','أكثر من اثنين = جمع.'],['الطالباتُ ……','مجتهداتٌ','مجتهدتان','الجمع يتبعه جمع.']]},
'kamirat-salim':{pre:[['كلمة «بحر»:','اسم','فعل','حرف'],['كلمة «في»:','حرف','اسم','فعل'],['كلمة «سبحَ»:','فعل','اسم','حرف']],
 post:[['كلمة «نخلة»:','اسم','فعل','حرف','تدلّ على شيء.'],['كلمة «على»:','حرف','اسم','فعل','لا معنى لها إلا مع غيرها.'],['كلمة «يكتبُ»:','فعل','اسم','حرف','تدلّ على حدث وزمن.']]},
'dhill-alwafi':{pre:[['عندي كتابٌ ……','واحدٌ','واحدةٌ'],['رأيتُ نجمتين ……','اثنتين','اثنين'],['في الصفِّ معلّمةٌ ……','واحدةٌ','واحدٌ']],
 post:[['اشتريتُ قلمين ……','اثنين','اثنتين','العددان 1 و2 يوافقان المعدود: قلم مذكّر.'],['زرعتُ شجرةً ……','واحدةً','واحدًا','شجرة مؤنّثة فنقول: واحدة.'],['في البيتِ بابان ……','اثنان','اثنتان','باب مذكّر فنقول: اثنان.']]},
'zill-wadi-shab':{pre:[['رأيتُ …… في الحديقة.','قطًّا','قطّن'],['هذا …… كبير.','بيتٌ','بيتن'],['شربتُ …… باردًا.','عصيرًا','عصيرن']],
 post:[['قرأتُ ……','كتابًا','كتابن','التنوين يُنطق نونًا ولا يُكتب.'],['في السماءِ ……','قمرٌ','قمرن','التنوين علامة فوق الحرف الأخير.'],['عند أخي …… أبيض.','حصانٌ','حصانن','نون «حصان» أصلية فتُكتب، والتنوين لا يُكتب.']]},
'marsad-jabal-shams':{pre:[['أيُّ كلمةٍ لامُها شمسيّة (لا تُنطق)؟','الشجرة','القمر'],['أيُّ كلمةٍ لامُها قمريّة (تُنطق)؟','الباب','الدار'],['نظرتُ إلى ……','النجوم','انجوم']],
 post:[['أيُّ كلمةٍ لامُها شمسيّة؟','السمكة','البحر','اللام لا تُنطق ونشدّد السين.'],['أيُّ كلمةٍ لامُها قمريّة؟','الكتاب','الطاولة','اللام تُنطق بوضوح.'],['ركبنا ……','الطائرة','اطّائرة','اللام تُكتب دائمًا وإن لم تُنطق.']]},
'kabbasat-alhaj-saeed':{pre:[['…… الولدُ الحبلَ بقوّة.','شدَّ','شدد'],['زرتُ …… في العيد.','جدّتي','جددتي'],['…… العصفورُ فوق الغصن.','غرّد','غررد']],
 post:[['…… أمّي الطعامَ.','حضّرتْ','حضضرتْ','الحرفان المتشابهان يُكتبان حرفًا واحدًا عليه شدّة.'],['…… القطارُ سريعًا.','مرَّ','مرر','الشدّة تغني عن كتابة الحرف مرّتين.'],['أكلتُ ……','الرزَّ','الرزز','الشدّة على الزاي.']]},
'akhawat-saghirat':{pre:[['…… الولدُ إلى البيت.','عاد','عد'],['…… الطفلُ مبكّرًا.','نام','نم'],['…… المعلّمُ: أحسنتم.','قال','قل']],
 post:[['…… جدّي بيتَنا.','زار','زر','الصوت طويل فنكتب الألف.'],['…… الطالبُ للصلاة.','قام','قم','الفتحة الطويلة ألف مدّ.'],['يحبّ أخي أكلَ ……','الموز','المز','الضمّة الطويلة واو مدّ.']]},
'ayna-bassbousa':{pre:[['خرجَ الطالبُ …… الصفّ.','من','إلى'],['وصلنا …… صلالة.','إلى','عن'],['كتبتُ ……','بالقلم','في القلم']],
 post:[['وضعتُ الكتابَ …… الطاولة.','على','عن','«على» للاستعلاء: فوق.'],['شربتُ الماءَ …… الكأس.','من','على','«من» لبداية الشيء ومصدره.'],['تحدّثَ المعلّمُ …… عُمان.','عن','على','«عن» للمجاوزة: الحديث حول الشيء.']]},
'idhaat-alsabah':{pre:[['…… طالبٌ مجتهد.','أنا','نحن'],['…… معلّماتٌ نشيطات.','هنّ','هو'],['…… ذهبتِ إلى البحر.','أنتِ','أنتَ']],
 post:[['…… لاعبون ماهرون.','هم','هي','«هم» لجمع الغائبين.'],['…… طبيبةٌ ماهرة.','هي','هو','«هي» للمفردة الغائبة.'],['…… نحبُّ عُمان.','نحن','أنا','«نحن» للمتكلّمين.']]},
'babbo-souq-nizwa':{pre:[['رأيتُ قطّةً ……','صغيرةً','صغيرًا'],['هذا بيتٌ ……','كبيرٌ','كبيرةٌ'],['في البحرِ سفينةٌ ……','جميلةٌ','جميلٌ']],
 post:[['قرأتُ قصّةً ……','ممتعةً','ممتعًا','الصفة تتبع الموصوف في التأنيث.'],['هذا ولدٌ ……','نشيطٌ','نشيطةٌ','الصفة تتبع الموصوف في التذكير.'],['زرنا قلعةً ……','قديمةً','قديمًا','قلعة مؤنّثة فصفتها مؤنّثة.']]}
};
var W=B[page];if(!W)return;

var ls;try{ls=window.localStorage}catch(e){return}
function role(){var v='';try{v=ls.getItem('kawn-entry')||''}catch(e){}if(!v){var m=document.cookie.match(/(?:^|; )kawn_entry=([^;]*)/);v=m?decodeURIComponent(m[1]):''}
 try{return JSON.parse(v)}catch(e){return null}}
var KEY='kawn-chk:'+page;
var TM={};/* وضع التجربة (#chk-test): لا يُحفظ شيء، فيظهر التحدّي في كل مرّة */
function st(){if(/[?&#]chk-test/.test(location.href))return TM;try{return JSON.parse(ls.getItem(KEY))||{}}catch(e){return {}}}
function put(o){if(/[?&#]chk-test/.test(location.href)){TM=o;return}try{ls.setItem(KEY,JSON.stringify(o))}catch(e){}}
function sid(){var s='';try{s=ls.getItem('kawn-sid')}catch(e){}if(!s){s=Math.random().toString(36).slice(2,10);try{ls.setItem('kawn-sid',s)}catch(e){}}return s}
var test=/[?&#]chk-test/.test(location.href);
/* يظهر التحدّي الفردي للجميع (قد يدخل الطالب من جهاز أبيه أو معلّمه)، وتُسجَّل فئة الجهاز في الجدول */
var RL={st:'طالب مدرسة',te:'معلم',pa:'ولي أمر',un:'طالب جامعي',ot:'غير ذلك'};
function mode(){var m=location.href.match(/[?&#]chk-test=?(\w*)/);if(m)return m[1]==='te'?'te':'st';var r=role();if(CLASS_ON&&r&&r.r==='te')return 'te';return 'st'}

function toast(t){var d=document.createElement('div');d.textContent=t;d.style.cssText='position:fixed;bottom:18px;left:50%;transform:translateX(-50%);z-index:2147483000;background:#26324A;color:#fff;font:700 16px "Baloo Bhaijaan 2",Tahoma,sans-serif;padding:8px 18px;border-radius:20px;direction:rtl';document.documentElement.appendChild(d);setTimeout(function(){d.remove()},4000)}
/* الإرسال بطلب صورة: يعمل في كل المتصفّحات ويتبع تحويل جوجل دون قيود */
/* الإرسال إلى جدول بطاقة الدخول نفسه (يعمل من كل الأجهزة منذ أسابيع)، في ورقة «بطاقة الدخول»:
   الفئة والمحافظة كما في البطاقة · الصفحة = تحدي قبلي/بعدي | العالم | الدرجة/من | الإجابات | رمز الربط | عدد الطلاب · الإصدار = chk1 */
var EURL='https://script.google.com/macros/s/AKfycbyX2Nu7fZINPi3YrVYYgZy1h7zOOqd8holMfapeB-h9pi2ojtJNi5-Eeyp9LC0RbeHw/exec';
function send(d){var q=new URLSearchParams();
 var rr=(role()||{});q.set('kind','دخول');q.set('role',RL[rr.r]||'غير ذلك');q.set('gov',d.gov||rr.g||'');
 var an=String(d.ans).indexOf('-')>-1?String(d.ans).split('-').join(' و '):String(d.ans).split('').map(function(c){return c==='1'?'ص':'خ'}).join(' ');
 q.set('page',['تحدي '+d.phase,(document.title||d.page).split(':')[0].trim(),d.score+' من '+d.total,an,'رمز '+d.sid,(d.n||1)+' طالب'].join(' | '));q.set('v','chk1');q.set('r',Date.now().toString(36));
 var u=EURL+'?'+q.toString(),dbg=/[?&#]chk-test/.test(location.href);
 try{var im=new Image();window.__kchkImg=(window.__kchkImg||[]).concat(im);im.onload=im.onerror=function(){if(dbg)toast('وصل الطلب إلى الجدول: '+d.phase)};im.src=u}catch(e){if(dbg)toast('تعذّر الإرسال')}}

var css=document.createElement('style');css.textContent=
'#kchk{position:fixed;inset:0;z-index:2147482000;background:rgba(20,40,52,.55);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:14px;font-family:"Baloo Bhaijaan 2","Noto Naskh Arabic",Tahoma,sans-serif;direction:rtl;animation:kchkIn .35s}'+
'@keyframes kchkIn{from{opacity:0}}'+
'#kchk .bx{width:100%;max-width:640px;max-height:94vh;overflow:auto;background:#FFF9EE;color:#26324A;border-radius:30px;padding:22px 26px 20px;box-shadow:0 20px 60px rgba(0,0,0,.35);border:3px solid #F2D9A6;text-align:center}'+
'#kchk .tg{display:inline-block;color:#fff;font-weight:800;font-size:clamp(14px,1.8vw,18px);border-radius:30px;padding:3px 18px;margin-bottom:8px}'+
'#kchk h2{margin:0 0 4px;font-size:clamp(20px,2.8vw,28px);line-height:1.4}'+
'#kchk .sb{margin:0 0 14px;font-size:clamp(14px,1.7vw,17px);color:#5B6679}'+
'#kchk .q{font-family:"Noto Naskh Arabic","Baloo Bhaijaan 2",serif;font-size:clamp(22px,3.2vw,34px);line-height:1.7;margin:4px 0 16px}'+
'#kchk .op{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin-bottom:12px}'+
'#kchk button{font-family:inherit;cursor:pointer}'+
'#kchk .o{min-width:120px;border:3px solid #E3D6BD;background:#fff;border-radius:999px;padding:6px 22px;font-family:"Noto Naskh Arabic","Baloo Bhaijaan 2",serif;font-size:clamp(22px,3vw,32px);font-weight:700;color:#26324A;transition:transform .15s,border-color .15s}'+
'#kchk .o:focus{outline:none}#kchk .o:focus-visible{box-shadow:0 0 0 4px rgba(14,124,134,.25)}'+
'#kchk .o:hover{border-color:#8BB8C4;transform:translateY(-2px)}'+
'#kchk .o.ok{border-color:#3E9B5A;background:#E3F4E7}#kchk .o.no{border-color:#D97A5F;background:#FDECE6}#kchk .o.dim{opacity:.4}'+
'#kchk .fb{min-height:1.6em;font-size:clamp(15px,1.9vw,19px);font-weight:700;margin-bottom:8px}'+
'#kchk .fb.ok{color:#2D7A45}#kchk .fb.no{color:#B4432A}'+
'#kchk .dt{display:flex;gap:8px;justify-content:center;margin:6px 0 0}#kchk .dt i{width:12px;height:12px;border-radius:50%;background:#E3D6BD}#kchk .dt i.on{background:#0E7C86}'+
'#kchk .nx{border:0;border-radius:999px;background:#0E7C86;color:#fff;font-size:clamp(16px,2vw,20px);font-weight:800;padding:8px 30px;margin-top:6px}'+
'#kchk .nt{font-size:13px;color:#8A93A6;margin-top:10px}'+
'#kchk.cls .bx{max-width:980px}'+
'#kchk .cnt{display:flex;flex-wrap:wrap;gap:14px;justify-content:center;margin:4px 0 12px}'+
'#kchk .cc{background:#fff;border:3px solid #E3D6BD;border-radius:22px;padding:8px 12px 10px;min-width:210px}'+
'#kchk .cc.ok{border-color:#3E9B5A;background:#E3F4E7}#kchk .cc.dim{opacity:.5}'+
'#kchk .cc .w{font-family:"Noto Naskh Arabic","Baloo Bhaijaan 2",serif;font-size:clamp(24px,3.2vw,36px);font-weight:700;line-height:1.5}'+
'#kchk .stp{display:flex;align-items:center;justify-content:center;gap:6px;direction:ltr}'+
'#kchk .stp button{width:44px;height:44px;border-radius:50%;border:0;background:#E9F2F1;color:#0E5E66;font-size:22px;font-weight:800}'+
'#kchk .stp button.s5{width:auto;padding:0 10px;border-radius:22px;font-size:16px}'+
'#kchk .stp b{min-width:58px;font-size:30px;font-weight:800;color:#26324A}'+
'#kchk .hl{font-size:clamp(14px,1.7vw,17px);color:#5B6679;margin:-4px 0 10px}'+
'#kchk .rw{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}'+
'#kchk .sk{border:0;background:none;color:#7A849C;font-size:16px;font-weight:700;padding:8px 14px}'+
'#kchk .er{color:#B4432A;font-size:15px;font-weight:700;min-height:1.4em}';

var open=false;
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function run(phase,done){
 var Q=W[phase],post=phase==='post',i=0,score=0,ans=[];open=true;
 var box=document.createElement('div');box.id='kchk';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.innerHTML='<div class="bx"></div>';
 if(!css.parentNode)document.head.appendChild(css);document.documentElement.appendChild(box);
 var bx=box.firstChild;
 function draw(){var q=Q[i],n=post?q.length-1:q.length,opts=shuffle(q.slice(1,n));
  var dots='';for(var k=0;k<Q.length;k++)dots+='<i class="'+(k<=i?'on':'')+'"></i>';
  bx.innerHTML=(post?'<div class="tg" style="background:#D9822B">تحدّي الختام</div><h2>الآن تعرف السرّ! اختر الصحيح</h2><p class="sb">كلماتٌ جديدةٌ لم تمرّ بك في الدرس</p>'
   :'<div class="tg" style="background:#0E7C86">تحدٍّ قبل أن نبدأ</div><h2>اختر ما تراه صحيحًا</h2><p class="sb">لا بأس إن لم تعرف بعد! ستكتشف السرّ بنفسك في الدرس</p>')+
   '<div class="q">'+q[0]+'</div><div class="op">'+opts.map(function(o){return '<button class="o" data-v="'+o+'">'+o+'</button>'}).join('')+'</div><div class="fb"></div><div class="dt">'+dots+'</div>';
}
 function finish(){box.style.transition='opacity .3s';box.style.opacity='0';setTimeout(function(){box.remove();open=false},300);done(score,ans.join(''))}
 bx.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
  if(b.classList.contains('nx')){i++;if(i<Q.length)draw();else finish();return}
  if(bx.querySelector('.o.ok,.o.no,.o.pick'))return;
  var q=Q[i],ok=b.dataset.v===q[1];if(ok)score++;ans.push(ok?'1':'0');
  if(!post){b.classList.add('pick');b.style.borderColor='#0E7C86';setTimeout(function(){i++;if(i<Q.length)draw();else finish()},350);return}
  bx.querySelectorAll('.o').forEach(function(o){if(o.dataset.v===q[1])o.classList.add('ok');else if(o===b)o.classList.add('no');else o.classList.add('dim')});
  var fb=bx.querySelector('.fb');fb.className='fb '+(ok?'ok':'no');fb.textContent=(ok?'أحسنت! ':'الصحيح: «'+q[1]+'». ')+q[q.length-1];
  var nx=document.createElement('button');nx.className='nx';nx.textContent=i<Q.length-1?'التالي':'أكمل رحلتك';bx.querySelector('.dt').before(nx);try{nx.focus({preventScroll:true})}catch(e){}});
 draw();
}
/* لا تتحرّك الشرائح خلف التحدّي */
window.addEventListener('keydown',function(e){if(!open)return;var b=document.getElementById('kchk');if(e.key==='Tab')return;if(b&&b.contains(e.target)&&(e.key==='Enter'||e.key===' '))return;e.preventDefault();e.stopImmediatePropagation()},true);

function rec(phase,score,ans){var o=st();o[phase]=score;o[phase+'T']=Date.now();put(o);var r=role()||{};
 send({kind:'تحدي',mode:(RL[(role()||{}).r]||'لم يحدد'),n:1,phase:phase==='pre'?'قبلي':'بعدي',world:(document.title||page).split(/[|·—-]/)[0].trim(),page:page,score:score,total:W[phase].length,ans:ans,sid:sid(),gov:r.g||'',v:'1'})}


/* ===== تحدّي الصف: للمعلم على السبورة ===== */
/* حالة الحصّة في الذاكرة فقط: كل فتح للدرس = صفّ جديد */
var MEM={};try{MEM.n=+ls.getItem('kawn-chk-n')||0}catch(e){}
function sget(){return MEM}
function sput(o){MEM=o;try{if(o.n)ls.setItem('kawn-chk-n',o.n)}catch(e){}}
function stepper(v,id){return '<div class="stp" data-id="'+id+'"><button class="s5" data-d="-5">−٥</button><button data-d="-1">−</button><b>'+nAr(v)+'</b><button data-d="1">+</button><button class="s5" data-d="5">+٥</button></div>'}
function nAr(n){return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
function runClass(phase,done){
 var Q=W[phase],post=phase==='post',i=-1,cnt=[],res=[],n=sget().n||25;open=true;
 var box=document.createElement('div');box.id='kchk';box.className='cls';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.innerHTML='<div class="bx"></div>';
 if(!css.parentNode)document.head.appendChild(css);document.documentElement.appendChild(box);var bx=box.firstChild;
 var tag=post?'<div class="tg" style="background:#D9822B">تحدّي الصف · بعد الرحلة</div>':'<div class="tg" style="background:#0E7C86">تحدّي الصف · قبل أن نبدأ</div>';
 var opts=[];
 function close(){box.style.transition='opacity .3s';box.style.opacity='0';setTimeout(function(){box.remove();open=false},300)}
 function draw(){
  if(i<0){bx.innerHTML=tag+(post?'<h2>لنرَ ماذا تعلّم الصف!</h2><p class="hl">ثلاثة أسئلة بكلمات جديدة · يجيب الطلاب برفع الأيدي، ويُدخل المعلّم عدد كل خيار</p>'
    :'<h2>كم طالبًا في الصف اليوم؟</h2><p class="hl">ثلاثة أسئلة سريعة قبل الدرس · يجيب الطلاب برفع الأيدي، ويُدخل المعلّم عدد كل خيار · لا تظهر الإجابة الآن</p>')+
   stepper(n,'n')+'<div class="rw" style="margin-top:16px"><button class="nx" data-go="1">ابدأ</button><button class="sk" data-skip="1">تخطَّ هذه المرّة</button></div>';return}
  var q=Q[i],m=post?q.length-1:q.length;opts=shuffle(q.slice(1,m));cnt=opts.map(function(){return 0});
  var dots='';for(var k=0;k<Q.length;k++)dots+='<i class="'+(k<=i?'on':'')+'"></i>';
  bx.innerHTML=tag+'<div class="q">'+q[0]+'</div><p class="hl">من يختار هذا؟ ارفعوا أيديكم · أدخِل العدد تحت كل خيار (من '+nAr(n)+')</p><div class="cnt">'+
   opts.map(function(o,j){return '<div class="cc" data-j="'+j+'"><div class="w">'+o+'</div>'+stepper(0,'c'+j)+'</div>'}).join('')+'</div><div class="er"></div>'+
   '<div class="rw">'+(post?'<button class="nx" data-show="1">أظهر الإجابة</button>':'<button class="nx" data-next="1">التالي</button>')+'</div><div class="fb"></div><div class="dt">'+dots+'</div>'}
 function upd(id,d){var el=bx.querySelector('.stp[data-id="'+id+'"] b');var v=(id==='n'?n:cnt[+id.slice(1)])+d;
  if(id==='n'){v=Math.max(1,Math.min(60,v));n=v}else{var j=+id.slice(1),other=0;cnt.forEach(function(c,k){if(k!==j)other+=c});v=Math.max(0,Math.min(n-other,v));cnt[j]=v}
  el.textContent=nAr(v)}
 function record(){var q=Q[i],j=opts.indexOf(q[1]);res.push(cnt[j]||0)}
 function next(){i++;if(i<Q.length)draw();else{close();done(res,n)}}
 bx.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var d=b.dataset;
  if(d.d){upd(b.parentNode.dataset.id,+d.d);return}
  if(d.skip){close();done(null,n);return}
  if(d.go){var o=sget();o.n=n;sput(o);next();return}
  if(d.next){record();next();return}
  if(d.show){var q=Q[i];record();bx.querySelectorAll('.cc').forEach(function(c){var j=+c.dataset.j;c.classList.add(opts[j]===q[1]?'ok':'dim')});
   bx.querySelectorAll('.stp button').forEach(function(x){x.disabled=true});
   var fb=bx.querySelector('.fb');fb.className='fb ok';fb.textContent='الصحيح: «'+q[1]+'». '+q[q.length-1];
   b.textContent=i<Q.length-1?'التالي':'أكملوا الرحلة';b.removeAttribute('data-show');b.dataset.after='1';return}
  if(d.after){next();return}});
 draw();
}
function recClass(phase,res,n){var o=sget();o[phase]=res?res:'skip';sput(o);if(!res)return;var r=role()||{};var sum=res.reduce(function(a,b){return a+b},0);
 send({kind:'تحدي',mode:'صف',phase:phase==='pre'?'قبلي':'بعدي',world:(document.title||page),page:page,n:n,score:sum,total:n*res.length,ans:res.join('-'),sid:sid()+'-'+(o.c||(o.c=Date.now().toString(36))),gov:r.g||'',v:'1'});sput(o)}

function watch(){var S=[].slice.call(document.querySelectorAll('.slide'));if(S.length<3)return;
 function idx(){for(var k=0;k<S.length;k++)if(S[k].classList.contains('active'))return k;return -1}
 var mo=new MutationObserver(function(){if(open)return;var md=mode();if(!md)return;var k=idx();
  if(md==='te'){if(!CLASS_ON)return;var c=sget();
   if(k>=1&&k<=2&&c.pre==null&&c.post==null)runClass('pre',function(r,n){recClass('pre',r,n)});
   else if(k===S.length-1&&c.post==null&&c.pre&&c.pre!=='skip')runClass('post',function(r,n){recClass('post',r,n)});return}
  var o=st();
  if(k>=1&&k<=2&&o.pre==null&&o.post==null)run('pre',function(s,a){rec('pre',s,a)});
  else if(o.post==null&&o.pre!=null&&o.pre!=='skip'&&(k>=S.length-2||(k>=1&&o.preT&&Date.now()-o.preT>20*60*1000)))run('post',function(s,a){rec('post',s,a)})});
 S.forEach(function(s){mo.observe(s,{attributes:true,attributeFilter:['class']})})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',watch);else watch();
})();
