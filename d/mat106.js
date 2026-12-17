(window.YBS = window.YBS || []).push({
id: "mat106", code: "MAT106U", name: "Matematik II", short: "Matematik II", sem: 2, color: "#c9a7ff", mid: 4,
about: "İntegral, diferansiyel denklemler, doğrusal programlama, tüketici rantı ve Gini katsayısı, çizgeler, modüler aritmetik, şifreleme ve oyunlar kuramı.",
exam: "Sorular hesap ağırlıklı ve dengeli dağılıyor: integralle alan ve ortalama değer, büyüme/yarılanma ve başlangıç değer problemleri, doğrusal programlamada köşe noktası ile en büyük değer, tüketici-üretici rantı ve Lorenz eğrisinden Gini katsayısı, çizgelerde derece toplamı = 2 × kenar ve ağaçta n − 1 kenar, EBOB-EKOK ve kongrüanslar, RSA'da e'nin φ(n) ile aralarında asal olması, oyunlarda eyer noktası ve oyunun değeri.",
units: [
{
title: "Belirli ve Belirsiz İntegral", freq: 3,
hook: "Türev sana hızı veriyorsa, integral yol aldığın mesafeyi verir. İntegral, küçük parçaları toplayıp bütünü bulma sanatıdır.",
focus: ["Belirsiz integral: ters türev ve integral sabiti C", "Temel integral kuralları: xⁿ, 1/x, eˣ", "Değişken değiştirme yöntemi", "Belirli integral ve analizin temel teoremi: F(b) − F(a)", "Eğri altındaki alan, iki eğri arasındaki alan, ortalama değer"],
lessons: [
{h: "Türevi geri almak", t: "F'(x) = f(x) ise F, f'nin bir **ters türevidir**. Bütün ters türevler **belirsiz integral** ile gösterilir: ∫f(x)dx = F(x) + **C**. Sabit sayının türevi sıfır olduğundan sonuna mutlaka **C (integral sabiti)** eklenir.\n\nTemel kurallar: **∫xⁿ dx = xⁿ⁺¹/(n+1) + C** (n ≠ −1), **∫(1/x) dx = ln|x| + C**, **∫eˣ dx = eˣ + C**, **∫k·f(x) dx = k∫f(x) dx**, toplamın integrali integrallerin toplamıdır.",
 d: {type: "cols", sep: "vs", cols: [{h: "Türev", items: ["x³ → 3x²", "ln x → 1/x", "eˣ → eˣ"]}, {h: "İntegral", items: ["3x² → x³ + C", "1/x → ln|x| + C", "eˣ → eˣ + C"]}]},
 ex: "∫(6x² + 4x − 5) dx = 6·x³/3 + 4·x²/2 − 5x + C = **2x³ + 2x² − 5x + C**.",
 tip: "Üssü bir artır, yeni üsse böl. Sonra C'yi unutma!",
 c: ["∫4x³ dx nedir?", ["x⁴ + C", "12x² + C", "4x⁴ + C"], 0, "4·x⁴/4 = x⁴."]},
{h: "Değişken değiştirme", t: "İntegralin içinde bir fonksiyon ve onun türevi birlikte görünüyorsa **değişken değiştirme** kullanılır: u = g(x) dersen du = g'(x)dx olur ve integral basitleşir.\n\nÖrnek: ∫2x·e^(x²) dx. u = x² ⇒ du = 2x dx. İntegral ∫eᵘ du = eᵘ + C = **e^(x²) + C** olur.",
 d: {type: "flow", items: [["İçteki fonksiyonu seç", "u = x²"], ["Türevini al", "du = 2x dx"], ["Yerine koy", "∫eᵘ du"], ["Geri dön", "e^(x²) + C"]]},
 c: ["∫2x(x² + 1)³ dx için hangi değişken değiştirme uygundur?", ["u = x² + 1", "u = 2x", "u = (x² + 1)³"], 0, "du = 2x dx hazır bekliyor; sonuç (x²+1)⁴/4 + C."]},
{h: "Belirli integral ve alan", t: "**Analizin temel teoremi**: f'nin bir ters türevi F ise **∫ₐᵇ f(x) dx = F(b) − F(a)**. Belirli integralde C gerekmez; sonuç bir **sayıdır**.\n\nf(x) ≥ 0 ise belirli integral, eğri ile x ekseni arasındaki **alanı** verir. Örnek: y = x² eğrisinin [0, 3] aralığındaki alanı: ∫₀³ x² dx = x³/3 |₀³ = 27/3 − 0 = **9** birim kare.",
 d: {type: "plot", x: [0, 3.5], y: [0, 10], sx: 1, sy: 2, fns: [{f: "x*x", l: "y = x²", c: "var(--sky)", b: 3.15, at: 2.6, dx: -8, anchor: "end"}], area: [{f: "x*x", a: 0, b: 3, l: "alan = 9", c: "var(--sun)"}], xl: "x", yl: "y"},
 ex: "∫₁³ 2x dx = x² |₁³ = 9 − 1 = **8**.",
 c: ["∫₀² 3x² dx kaçtır?", ["8", "12", "6"], 0, "x³ |₀² = 8 − 0 = 8."]},
{h: "İki eğri arası alan ve ortalama değer", t: "[a, b] aralığında f(x) ≥ g(x) ise iki eğri arasındaki alan: **∫ₐᵇ [f(x) − g(x)] dx**. Üstteki eksi alttaki!\n\nf'nin [a, b] aralığındaki **ortalama değeri**: **(1 / (b − a)) · ∫ₐᵇ f(x) dx**. Alanı, aralığın genişliğine bölünce aynı alanı veren dikdörtgenin yüksekliği çıkar.",
 d: {type: "plot", x: [0, 1.1], y: [0, 1.1], sx: 0.5, sy: 0.5, fns: [{f: "x", l: "y = x", c: "var(--sky)", b: 1, at: 0.55, dx: -6, anchor: "end"}, {f: "x*x", l: "y = x²", c: "var(--pink)", b: 1, at: 0.7, dx: 8, dy: 16, anchor: "start"}], area: [{f: "x", g: "x*x", a: 0, b: 1, c: "var(--sun)"}], pts: [[1, 1, "(1, 1)", -8]], xl: "x", yl: "y"},
 ex: "y = x ile y = x² arasında [0, 1]: ∫₀¹ (x − x²) dx = 1/2 − 1/3 = **1/6**. f(x) = x²'nin [0, 3]'teki ortalama değeri: 9 / 3 = **3**.",
 c: ["f(x) = 2x fonksiyonunun [0, 4] aralığındaki ortalama değeri kaçtır?", ["4", "16", "8"], 0, "∫₀⁴ 2x dx = 16; 16 / 4 = 4."]}
],
cards: [["∫xⁿ dx", "xⁿ⁺¹/(n+1) + C, n ≠ −1"], ["∫(1/x) dx", "ln|x| + C"], ["∫eˣ dx", "eˣ + C"], ["Analizin temel teoremi", "∫ₐᵇ f(x)dx = F(b) − F(a)"], ["İki eğri arası alan", "∫ₐᵇ [üst − alt] dx"], ["Ortalama değer", "(1/(b−a)) ∫ₐᵇ f(x)dx"], ["Değişken değiştirme", "u = g(x), du = g'(x)dx ile integrali basitleştirme"], ["İntegral sabiti C", "Belirsiz integralde eklenir; belirli integralde gerekmez"]],
quiz: [
["∫(4x³ + 2x) dx aşağıdakilerden hangisidir?", ["x⁴ + x² + C", "12x² + 2 + C", "4x⁴ + 2x² + C", "x⁴ + 2x² + C", "x³ + x² + C"], 0, "4x⁴/4 + 2x²/2."],
["∫₀¹ 6x² dx kaçtır?", ["2", "6", "3", "12", "1"], 0, "2x³ |₀¹ = 2."],
["y = x² eğrisi, x ekseni ve x = 0, x = 3 doğruları arasında kalan alan kaç birim karedir?", ["9", "27", "3", "6", "18"], 0, "27/3 = 9."],
["y = x ve y = x² eğrileri arasında kalan alan kaç birim karedir?", ["1/6", "1/2", "1/3", "1", "5/6"], 0, "1/2 − 1/3 = 1/6."],
["∫(3/x) dx aşağıdakilerden hangisidir?", ["3 ln|x| + C", "3x + C", "−3/x² + C", "ln|3x| / 3 + C", "3/x² + C"], 0, "∫1/x = ln|x|."],
["Marjinal maliyeti MC(x) = 2x + 10 ve sabit maliyeti 50 TL olan firmanın 10 birim üretimdeki toplam maliyeti kaç TL'dir?", ["250", "200", "150", "300", "120"], 0, "C(x) = x² + 10x + 50; C(10) = 100 + 100 + 50."],
["f(x) = x² fonksiyonunun [0, 3] aralığındaki ortalama değeri kaçtır?", ["3", "9", "4,5", "1", "6"], 0, "9 / 3 = 3."],
["∫2x·e^(x²) dx aşağıdakilerden hangisidir?", ["e^(x²) + C", "2e^(x²) + C", "x²e^(x²) + C", "e^(2x) + C", "2x·e^(x²) + C"], 0, "u = x² ile."]
]
},
{
title: "Diferansiyel Denklemler", freq: 3,
hook: "Bir şehrin nüfusu her yıl %7 artıyorsa kaç yılda iki katına çıkar? Cevap, değişimin kendisini anlatan bir denklemde saklı.",
focus: ["Diferansiyel denklemin tanımı, mertebe ve derece", "Genel çözüm ve özel çözüm, başlangıç değer problemi", "Değişkenlerine ayrılabilir denklemler", "Üstel büyüme ve azalma: y' = ky, y = y₀eᵏᵗ", "İki katına çıkma süresi ve yarılanma ömrü: ln2 / k"],
lessons: [
{h: "Değişimi anlatan denklemler", t: "İçinde bilinmeyen fonksiyonun **türevlerini** barındıran denkleme **diferansiyel denklem** denir. Denklemdeki **en yüksek türevin mertebesi**, denklemin **mertebesidir**: y' + 2y = x birinci mertebe, y'' − y = 0 ikinci mertebedir.\n\nİntegral sabiti içeren çözüme **genel çözüm**, bir **başlangıç koşulu** (y(0) = 3 gibi) kullanılarak C'nin bulunduğu çözüme **özel çözüm** denir. Bu tür problemlere **başlangıç değer problemi** denir.",
 d: {type: "flow", items: [["Denklem", "dy/dx = 2x"], ["Genel çözüm", "y = x² + C"], ["Başlangıç koşulu", "y(0) = 3"], ["Özel çözüm", "y = x² + 3"]]},
 c: ["y''' + 4y' = sin x denkleminin mertebesi kaçtır?", ["3", "1", "4"], 0, "En yüksek türev üçüncü türev."]},
{h: "Değişkenlerine ayırma", t: "dy/dx = g(x)·h(y) biçimindeki denklemlerde y'ler bir tarafa, x'ler diğer tarafa toplanır: **dy / h(y) = g(x) dx**. Sonra iki taraf ayrı ayrı integrallenir.\n\nÖrnek: dy/dx = 3y. Ayır: dy/y = 3 dx. İntegralle: ln|y| = 3x + C. Üstel al: **y = A·e³ˣ**. y(0) = 5 ise A = 5, özel çözüm **y = 5e³ˣ**.",
 d: {type: "flow", items: [["Ayır", "dy / y = 3 dx"], ["İntegralle", "ln|y| = 3x + C"], ["Üstel al", "y = A·e³ˣ"], ["Koşulu kullan", "y(0) = 5 ⇒ A = 5"]]},
 c: ["dy/dx = 2x ve y(1) = 4 ise özel çözüm hangisidir?", ["y = x² + 3", "y = x² + 4", "y = 2x² + 2"], 0, "y = x² + C; 4 = 1 + C ⇒ C = 3."]},
{h: "Üstel büyüme ve azalma", t: "Değişim hızı miktarın kendisiyle orantılıysa: **dy/dt = k·y**. Çözüm: **y(t) = y₀·eᵏᵗ**. k > 0 ise **büyüme** (nüfus, bileşik faiz), k < 0 ise **azalma** (radyoaktif bozunma, ilaç vücuttan atılması).\n\n**İki katına çıkma süresi**: y₀eᵏᵗ = 2y₀ ⇒ **t = ln2 / k**. **Yarılanma ömrü** (k < 0): **t = ln2 / |k|**. ln2 ≈ 0,693.",
 d: {type: "plot", x: [0, 30], y: [0, 9], sx: 10, sy: 2, fns: [{f: "Math.exp(0.0693*x)", l: "y = e^(0,0693t)", c: "var(--sky)", at: 27, dx: -6}], hl: [[2, "2y₀"], [4, "4y₀"], [8, "8y₀"]], vl: [[10, "10"], [20, "20"], [30, ""]], xl: "t (yıl)", yl: "y"},
 ex: "Nüfus yılda k = 0,07 oranında sürekli büyüyor. İki katına çıkma süresi ln2 / 0,07 ≈ 0,693 / 0,07 ≈ **9,9 yıl**. Her ikiye katlanma süresinde yeniden iki katına çıkar: 3 süre sonra **8 katı**.",
 tip: "\"70 kuralı\": iki katına çıkma süresi ≈ 70 / (yüzde büyüme). %7 ⇒ ≈ 10 yıl.",
 c: ["İki katına çıkma süresi 5 yıl olan 1.000 kişilik bir topluluk 15 yıl sonra kaç kişi olur?", ["8.000", "3.000", "6.000"], 0, "3 kez ikiye katlanır: 1.000 × 2³."]}
],
cards: [["Diferansiyel denklem", "Bilinmeyen fonksiyonun türevlerini içeren denklem"], ["Mertebe", "Denklemdeki en yüksek türevin sırası"], ["Genel çözüm", "Keyfî sabit (C) içeren çözüm"], ["Özel çözüm", "Başlangıç koşuluyla C'si bulunmuş çözüm"], ["dy/dt = ky çözümü", "y = y₀eᵏᵗ"], ["İki katına çıkma süresi", "ln2 / k"], ["Yarılanma ömrü", "ln2 / |k|"], ["Değişkenlerine ayırma", "dy/h(y) = g(x)dx yapıp iki tarafı integralleme"]],
quiz: [
["y'' + 3y' − y = x² denkleminin mertebesi kaçtır?", ["2", "1", "3", "0", "4"], 0, "En yüksek türev y''."],
["dy/dx = 3y ve y(0) = 5 başlangıç değer probleminin çözümü hangisidir?", ["y = 5e³ˣ", "y = 3e⁵ˣ", "y = e³ˣ + 5", "y = 5x³", "y = 15x"], 0, "y = Ae³ˣ, A = 5."],
["dy/dx = 4x³ ve y(0) = 2 ise y(1) kaçtır?", ["3", "2", "4", "6", "1"], 0, "y = x⁴ + 2; y(1) = 3."],
["Sürekli büyüme oranı k = 0,1 olan bir yatırımın iki katına çıkma süresi yaklaşık kaç yıldır? (ln2 ≈ 0,693)", ["6,93", "10", "0,0693", "69,3", "5"], 0, "0,693 / 0,1."],
["Yarılanma ömrü 4 gün olan 80 gramlık bir maddeden 12 gün sonra kaç gram kalır?", ["10", "20", "40", "5", "60"], 0, "3 yarılanma: 80 → 40 → 20 → 10."],
["dy/dt = ky denkleminde k < 0 ise hangi durum modellenir?", ["Üstel azalma", "Üstel büyüme", "Doğrusal büyüme", "Sabit nüfus", "Periyodik salınım"], 0, "Negatif oran azalma demektir."],
["Keyfî sabit içeren çözüme ne ad verilir?", ["Genel çözüm", "Özel çözüm", "Tekil çözüm", "Başlangıç koşulu", "Sınır değeri"], 0, "Genel çözüm."]
]
},
{
title: "Doğrusal Programlamaya Giriş", freq: 3,
hook: "Bir mobilyacı masa ve sandalye yapıyor; tahtası ve işçiliği sınırlı. Kârı en büyük yapmak için kaçar tane üretmeli? Grafiğin köşelerine bakarak bulacağız.",
focus: ["Karar değişkenleri, amaç fonksiyonu, kısıtlar, negatif olmama koşulu", "Problemin modellenmesi (sözel problemden denklem)", "Grafik çözüm: uygun çözüm bölgesi", "Köşe noktası teoremi: en iyi çözüm bir köşededir", "Sınırsız ve uygun çözümü olmayan problemler"],
lessons: [
{h: "Modelin parçaları", t: "**Doğrusal programlama (DP)**, sınırlı kaynakları en iyi şekilde dağıtmak için kullanılan bir yöntemdir. Dört öğesi vardır:\n\n**Karar değişkenleri** (x, y: kaç masa, kaç sandalye?), **amaç fonksiyonu** (en büyüklenecek kâr ya da en küçüklenecek maliyet, örn. Z = 2x + 3y), **kısıtlar** (kaynak sınırları, örn. x + y ≤ 4) ve **negatif olmama koşulu** (x ≥ 0, y ≥ 0). Hepsi **doğrusaldır**: x², xy gibi terimler yoktur.",
 d: {type: "tree", root: "DP modeli", kids: [["Karar değişkenleri", "x, y"], ["Amaç fonksiyonu", "maks Z = 2x + 3y"], ["Kısıtlar", "x + y ≤ 4,  x + 3y ≤ 6"], ["Negatif olmama", "x ≥ 0, y ≥ 0"]], multi: 1},
 c: ["Aşağıdakilerden hangisi doğrusal programlama modelinde amaç fonksiyonu olamaz?", ["Z = x² + 3y", "Z = 5x + 2y", "Z = x − y"], 0, "x² doğrusal değildir."]},
{h: "Grafikle çözüm ve köşe noktaları", t: "Her kısıt bir doğrunun bir tarafını gösterir. Bütün kısıtları **aynı anda** sağlayan noktaların bölgesine **uygun çözüm bölgesi** denir.\n\n**Köşe noktası teoremi**: Uygun bölge sınırlı ve boş değilse amaç fonksiyonunun en büyük ve en küçük değerleri **köşe noktalarında** oluşur. Yani köşeleri bul, Z'yi her birinde hesapla, en iyisini seç.\n\nMaks Z = 2x + 3y; x + y ≤ 4, x + 3y ≤ 6, x, y ≥ 0. Köşeler: (0, 0) → 0; (4, 0) → 8; (0, 2) → 6; iki doğrunun kesişimi (3, 1) → **9**. En iyi çözüm **x = 3, y = 1, Z = 9**.",
 d: {type: "plot", x: [0, 6.5], y: [0, 4.5], sx: 1, sy: 1, fns: [{f: "4-x", l: "x + y = 4", c: "var(--sky)", at: 0.8, dx: 6, anchor: "start"}, {f: "(6-x)/3", l: "x + 3y = 6", c: "var(--pink)", at: 4.6, dx: 6, dy: -8, anchor: "start"}], area: [{f: "Math.max(0,Math.min(4-x,(6-x)/3))", a: 0, b: 4, c: "var(--sun)"}], pts: [[0, 2, "(0,2): 6", 8], [3, 1, "(3,1): 9 ★", 8], [4, 0, "(4,0): 8", 8], [0, 0, "", 8]], xl: "x", yl: "y"},
 tip: "Kesişim noktası için iki doğru denklemini birlikte çöz: x + y = 4 ve x + 3y = 6 ⇒ 2y = 2 ⇒ y = 1, x = 3.",
 c: ["Köşe noktası teoremine göre en iyi çözüm nerededir?", ["Uygun bölgenin köşe noktalarından birinde", "Uygun bölgenin tam ortasında", "Her zaman orijinde"], 0, "Köşeleri denemek yeterlidir."]},
{h: "Sözel problemi modele dönüştürmek", t: "Bir atölye masa (x) ve sandalye (y) üretiyor. Masa başına 40 TL, sandalye başına 30 TL kâr. Masa 2 saat, sandalye 1 saat işçilik istiyor; haftada en çok 40 saat var. Ahşap: masa 1, sandalye 1 birim; en çok 30 birim.\n\nModel: **maks Z = 40x + 30y**; **2x + y ≤ 40** (işçilik), **x + y ≤ 30** (ahşap), x, y ≥ 0. Köşeler: (0, 0) → 0; (20, 0) → 800; (0, 30) → 900; kesişim: 2x + y = 40 ve x + y = 30 ⇒ x = 10, y = 20 → **1.000 TL**. En iyi plan: **10 masa, 20 sandalye**.\n\nUygun bölge boşsa problemin **uygun çözümü yoktur**; bölge bir yönde sonsuza açılıyorsa çözüm **sınırsız** olabilir.",
 d: {type: "table", head: ["Köşe (x, y)", "Z = 40x + 30y"], rows: [["(0, 0)", "0"], ["(20, 0)", "800"], ["(0, 30)", "900"], ["<b>(10, 20)</b>", "<b>1.000 ★</b>"]]},
 c: ["Maks Z = 5x + 4y; x ≤ 3, x + y ≤ 5, x, y ≥ 0 probleminde Z'nin en büyük değeri kaçtır?", ["23", "20", "15"], 0, "Köşeler (0,0)=0, (3,0)=15, (3,2)=23, (0,5)=20."]}
],
cards: [["Karar değişkenleri", "Değeri bulunacak bilinmeyenler (x, y)"], ["Amaç fonksiyonu", "En büyüklenecek ya da en küçüklenecek doğrusal ifade"], ["Kısıt", "Kaynak sınırını gösteren doğrusal eşitsizlik"], ["Negatif olmama koşulu", "x ≥ 0, y ≥ 0"], ["Uygun çözüm bölgesi", "Tüm kısıtları aynı anda sağlayan noktalar"], ["Köşe noktası teoremi", "En iyi değer uygun bölgenin bir köşesinde oluşur"], ["Uygun çözümü olmayan problem", "Kısıtları birlikte sağlayan nokta yoktur"], ["Sınırsız çözüm", "Amaç fonksiyonu sonsuz büyüyebilir"]],
quiz: [
["Maks Z = 3x + 2y; x + y ≤ 4, x ≤ 3, x, y ≥ 0 probleminin en büyük değeri kaçtır?", ["11", "12", "9", "8", "10"], 0, "Köşeler (0,0)=0, (3,0)=9, (3,1)=11, (0,4)=8."],
["Aşağıdakilerden hangisi doğrusal programlama modelinin öğelerinden biri değildir?", ["Türev koşulu", "Karar değişkenleri", "Amaç fonksiyonu", "Kısıtlar", "Negatif olmama koşulu"], 0, "DP'de türev koşulu yoktur."],
["x + y = 6 ve x − y = 2 doğrularının kesişim noktası hangisidir?", ["(4, 2)", "(2, 4)", "(3, 3)", "(6, 0)", "(5, 1)"], 0, "Toplayınca 2x = 8."],
["Uygun çözüm bölgesi boş küme olan bir doğrusal programlama problemi için ne söylenir?", ["Uygun çözümü yoktur", "Sınırsız çözümü vardır", "Sonsuz çok en iyi çözümü vardır", "En iyi çözüm orijindedir", "Tek çözümü vardır"], 0, "Kısıtlar çelişiyor."],
["Min Z = 2x + y; x + y ≥ 4, x ≥ 1, y ≥ 0 probleminde köşeler (1, 3) ve (4, 0) ise en küçük Z kaçtır?", ["5", "8", "4", "7", "3"], 0, "(1,3): 2 + 3 = 5; (4,0): 8."],
["Bir firmanın amacı kârı en büyüklemek ise amaç fonksiyonu hangi biçimdedir?", ["Maks Z", "Min Z", "Z = 0", "Z ≥ 0", "Z ≤ 0"], 0, "Maksimizasyon."],
["Maks Z = x + 4y; x + 2y ≤ 8, x, y ≥ 0 probleminin en büyük değeri kaçtır?", ["16", "8", "32", "12", "4"], 0, "Köşeler (0,0)=0, (8,0)=8, (0,4)=16."]
]
},
{
title: "İktisadi Uygulamalar", freq: 3,
hook: "Bir konsere 1.000 TL ödemeye razıydın ama bilet 600 TL'ye satıldı. Cebinde kalan 400 TL'lik mutluluğun matematikteki adı: tüketici rantı.",
focus: ["Marjinal fonksiyonlardan toplam fonksiyona: integralle toplam gelir ve maliyet", "Tüketici rantı: talep eğrisi ile denge fiyatı arasındaki alan", "Üretici rantı: denge fiyatı ile arz eğrisi arasındaki alan", "Lorenz eğrisi ve Gini katsayısı: G = 2∫₀¹ [x − L(x)] dx", "Gini katsayısı 0 ile 1 arasında"],
lessons: [
{h: "Tüketici ve üretici rantı", t: "Talep fonksiyonu p = D(x), arz fonksiyonu p = S(x), piyasa dengesi (x₀, p₀) olsun.\n\n**Tüketici rantı (TR)**: tüketicilerin ödemeye razı olduğu ile fiilen ödediği arasındaki fark. **TR = ∫₀^x₀ D(x) dx − p₀x₀**: talep eğrisinin altında, denge fiyatının **üstünde** kalan alan.\n\n**Üretici rantı (ÜR)**: üreticilerin eline geçen ile satmaya razı oldukları fiyat arasındaki fark. **ÜR = p₀x₀ − ∫₀^x₀ S(x) dx**: denge fiyatının **altında**, arz eğrisinin üstünde kalan alan.",
 d: {type: "plot", x: [0, 20], y: [0, 20], sx: 5, sy: 5, fns: [{f: "20-x", l: "talep p = 20 − x", c: "var(--sky)", at: 3, dx: 6, dy: -8, anchor: "start"}, {f: "x", l: "arz p = x", c: "var(--pink)", at: 17, dx: -6}], area: [{f: "20-x", g: "10", a: 0, b: 10, l: "TR = 50", c: "var(--sky)"}, {f: "10", g: "x", a: 0, b: 10, l: "ÜR = 50", c: "var(--pink)"}], hl: [[10, "p₀ = 10"]], pts: [[10, 10, "denge (10, 10)", 8]], xl: "miktar", yl: "fiyat"},
 ex: "Talep p = 20 − x, arz p = x. Denge: 20 − x = x ⇒ x₀ = 10, p₀ = 10. TR = ∫₀¹⁰ (20 − x) dx − 100 = (200 − 50) − 100 = **50**. ÜR = 100 − ∫₀¹⁰ x dx = 100 − 50 = **50**.",
 tip: "Doğrusal eğrilerde rant bir üçgendir: ½ × taban × yükseklik ile kontrol et.",
 c: ["Tüketici rantı grafikte hangi alandır?", ["Talep eğrisinin altında, denge fiyatının üstünde kalan alan", "Arz eğrisinin üstünde, denge fiyatının altında kalan alan", "Denge noktasının sağında kalan alan"], 0, "Ödemeye razı olunan ile ödenen arasındaki fark."]},
{h: "Marjinalden toplama", t: "Marjinal gelir MR(x), toplam gelirin türevidir. Bu yüzden **toplam gelir = ∫ MR(x) dx** ve hiç satış yoksa gelir sıfır olduğundan R(0) = 0 koşuluyla C bulunur. Benzer biçimde **toplam maliyet = ∫ MC(x) dx + sabit maliyet**.\n\nÜretimin a'dan b'ye çıkarılmasının gelire katkısı: **∫ₐᵇ MR(x) dx**.",
 d: {type: "flow", items: [["Marjinal gelir", "MR = 100 − 2x"], ["İntegralle", "R = 100x − x² + C"], ["R(0) = 0", "C = 0"], ["Toplam gelir", "R(10) = 900"]]},
 c: ["MR(x) = 50 − 4x ise üretimin 0'dan 5 birime çıkmasıyla toplam gelir kaç TL artar?", ["200", "250", "150"], 0, "∫₀⁵ (50 − 4x) dx = 250 − 50 = 200."]},
{h: "Lorenz eğrisi ve Gini katsayısı", t: "**Lorenz eğrisi** L(x), nüfusun en yoksul x oranının toplam gelirin ne kadarını aldığını gösterir. Tam eşitlikte L(x) = x (45° doğrusu). Eğri doğrudan ne kadar uzaksa **eşitsizlik** o kadar büyüktür.\n\n**Gini katsayısı** = eşitlik doğrusu ile Lorenz eğrisi arasındaki alanın, eşitlik doğrusunun altındaki üçgenin alanına (1/2) oranı: **G = 2∫₀¹ [x − L(x)] dx**. **0 ≤ G ≤ 1**: 0 tam eşitlik, 1 tam eşitsizlik.",
 d: {type: "plot", x: [0, 1], y: [0, 1], sx: 0.25, sy: 0.25, fns: [{f: "x", l: "tam eşitlik", c: "var(--sky)", at: 0.55, dy: -10, anchor: "end"}, {f: "x*x", l: "L(x) = x²", c: "var(--pink)", at: 0.75, dx: 6, dy: 16, anchor: "start"}], area: [{f: "x", g: "x*x", a: 0, b: 1, c: "var(--sun)"}], xl: "nüfus oranı", yl: "gelir oranı"},
 ex: "L(x) = x² için G = 2∫₀¹ (x − x²) dx = 2(1/2 − 1/3) = 2 · 1/6 = **1/3**. L(x) = x³ için G = 2(1/2 − 1/4) = **1/2**: daha eşitsiz.",
 c: ["Gini katsayısı 0 ise gelir dağılımı nasıldır?", ["Tam eşit", "Tam eşitsiz", "Yarı yarıya eşit"], 0, "Lorenz eğrisi eşitlik doğrusuyla çakışır."]}
],
cards: [["Tüketici rantı", "∫₀^x₀ D(x)dx − p₀x₀"], ["Üretici rantı", "p₀x₀ − ∫₀^x₀ S(x)dx"], ["Piyasa dengesi", "Talep = arz olduğu (x₀, p₀) noktası"], ["Toplam gelir", "∫ MR(x) dx, R(0) = 0"], ["Lorenz eğrisi", "Nüfusun en yoksul x oranının aldığı gelir payı L(x)"], ["Gini katsayısı", "G = 2∫₀¹ [x − L(x)] dx"], ["Gini aralığı", "0 (tam eşitlik) ile 1 (tam eşitsizlik) arası"]],
quiz: [
["Talep fonksiyonu p = 30 − 2x ve denge miktarı x₀ = 5 ise tüketici rantı kaçtır?", ["25", "50", "100", "125", "20"], 0, "p₀ = 20; ∫₀⁵(30 − 2x)dx = 125; 125 − 100 = 25."],
["Arz fonksiyonu p = 2x, denge noktası (4, 8) ise üretici rantı kaçtır?", ["16", "32", "8", "24", "64"], 0, "32 − ∫₀⁴ 2x dx = 32 − 16 = 16."],
["Lorenz eğrisi L(x) = x⁴ olan bir ülkenin Gini katsayısı kaçtır?", ["0,6", "0,4", "0,8", "0,25", "0,5"], 0, "2(1/2 − 1/5) = 2 · 0,3 = 0,6."],
["Gini katsayısı hangi aralıkta değer alır?", ["0 ile 1", "−1 ile 1", "0 ile 100", "1 ile ∞", "−∞ ile ∞"], 0, "0 ≤ G ≤ 1."],
["Lorenz eğrisi L(x) = x² ise Gini katsayısı kaçtır?", ["1/3", "1/6", "2/3", "1/2", "1/4"], 0, "2(1/2 − 1/3)."],
["Marjinal gelir MR(x) = 100 − 2x ise 10 birim satışta toplam gelir kaçtır?", ["900", "800", "1.000", "80", "100"], 0, "R = 100x − x²; R(10) = 1.000 − 100."],
["Aşağıdakilerden hangisi Lorenz eğrisi için doğrudur?", ["Eşitlik doğrusundan uzaklaştıkça eşitsizlik artar", "Her zaman eşitlik doğrusunun üstündedir", "Gini katsayısı negatif olabilir", "Tam eşitlikte L(x) = x² olur", "L(1) = 0'dır"], 0, "Uzaklık eşitsizliği gösterir."]
]
},
{
title: "Çizge Kuramına Giriş", freq: 2,
hook: "Königsberg'in yedi köprüsünün her birinden yalnızca bir kez geçerek şehri dolaşabilir misin? Euler 1736'da \"hayır\" dedi ve çizge kuramı doğdu.",
focus: ["Çizge: düğüm (köşe) ve kenar; yönlü/yönsüz, basit çizge", "Düğüm derecesi ve el sıkışma teoremi: derecelerin toplamı = 2 × kenar sayısı", "Derece dizisi geçerliliği", "Tam çizge Kₙ: n(n−1)/2 kenar", "Ağaç: bağlantılı, döngüsüz; n düğüm ⇒ n − 1 kenar", "Euler yolu/devresi ve Hamilton yolu"],
lessons: [
{h: "Düğümler ve kenarlar", t: "**Çizge (graf)** G = (V, E), **düğümler (köşeler)** kümesi V ve bu düğümleri birleştiren **kenarlar** kümesi E'den oluşur. Sosyal ağdaki arkadaşlıklar, şehirler arası yollar, bilgisayar ağları birer çizgedir.\n\nBir düğümün **derecesi**, ona bağlı kenar sayısıdır. **El sıkışma teoremi**: tüm derecelerin toplamı **kenar sayısının iki katıdır**, çünkü her kenar iki düğüme katkı yapar. Sonuç: **tek dereceli düğümlerin sayısı her zaman çifttir**.",
 d: {type: "net", h: 40, r: 20, nodes: [{id: "A", x: 10, y: 20, s: "der 3"}, {id: "B", x: 40, y: 4, s: "der 2"}, {id: "C", x: 40, y: 36, s: "der 2"}, {id: "D", x: 72, y: 20, s: "der 2"}, {id: "E", x: 96, y: 20, s: "der 1"}], edges: [["A", "B"], ["A", "C"], ["A", "D"], ["B", "C"], ["D", "E"]], label: "5 kenar; derece toplamı 3+2+2+2+1 = 10 = 2 × 5"},
 c: ["Derecelerinin toplamı 18 olan bir çizgede kaç kenar vardır?", ["9", "18", "36"], 0, "18 / 2 = 9."]},
{h: "Derece dizisi ve tam çizge", t: "Bir çizgenin tüm düğüm derecelerinin listesine **derece dizisi** denir. Bir dizinin bir basit çizgeye ait olabilmesi için en az şu şartlar gerekir: derece toplamı **çift** olmalı ve hiçbir derece **n − 1**'den büyük olmamalı (n düğüm sayısı).\n\nÖrnek: (3, 3, 2, 2, 1): toplam 11, tek ⇒ **geçersiz**. (3, 2, 2, 1, 0): toplam 8 ⇒ çizilebilir.\n\nHer düğüm çiftinin bir kenarla bağlı olduğu çizgeye **tam çizge Kₙ** denir. Kₙ'de her düğümün derecesi n − 1, kenar sayısı **n(n − 1)/2**'dir.",
 d: {type: "net", h: 40, r: 18, nodes: [{id: "1", x: 50, y: 2}, {id: "2", x: 88, y: 16}, {id: "3", x: 74, y: 38}, {id: "4", x: 26, y: 38}, {id: "5", x: 12, y: 16}], edges: [["1", "2"], ["1", "3"], ["1", "4"], ["1", "5"], ["2", "3"], ["2", "4"], ["2", "5"], ["3", "4"], ["3", "5"], ["4", "5"]], label: "K₅: 5 · 4 / 2 = 10 kenar"},
 c: ["K₆ tam çizgesinde kaç kenar vardır?", ["15", "30", "12"], 0, "6 · 5 / 2 = 15."]},
{h: "Ağaçlar", t: "**Ağaç**, **bağlantılı** ve **döngü (devre) içermeyen** çizgedir. Ağaçların temel özellikleri: **n düğümlü bir ağaçta tam olarak n − 1 kenar** vardır; herhangi iki düğüm arasında **tek bir yol** vardır; bir kenar silinirse bağlantı kopar, bir kenar eklenirse döngü oluşur. Derecesi 1 olan düğümlere **yaprak** denir.\n\nDosya klasörleri, şirket örgüt şeması, aile soy ağacı birer ağaçtır.",
 d: {type: "net", h: 40, r: 18, nodes: [{id: "K", x: 50, y: 2, hl: 1}, {id: "a", x: 24, y: 20}, {id: "b", x: 76, y: 20}, {id: "c", x: 8, y: 38}, {id: "d", x: 36, y: 38}, {id: "e", x: 64, y: 38}, {id: "f", x: 92, y: 38}], edges: [["K", "a"], ["K", "b"], ["a", "c"], ["a", "d"], ["b", "e"], ["b", "f"]], label: "7 düğüm, 6 kenar; 4 yaprak"},
 c: ["12 düğümlü bir ağaçta kaç kenar vardır?", ["11", "12", "66"], 0, "n − 1 = 11."]},
{h: "Euler ve Hamilton", t: "**Euler yolu**: her **kenardan** tam bir kez geçen yol. **Euler devresi**: aynı noktada başlayıp biten Euler yolu.\n\nBağlantılı bir çizgede: **tüm düğümlerin derecesi çift** ise Euler devresi vardır; **tam iki düğümün derecesi tek** ise Euler yolu vardır (bu iki düğümden birinde başlar, diğerinde biter); ikiden fazla tek dereceli düğüm varsa ikisi de yoktur. Königsberg'de 4 düğümün hepsi tek dereceli olduğu için yürüyüş imkânsızdır.\n\n**Hamilton yolu** ise her **düğümden** tam bir kez geçer.",
 d: {type: "cols", sep: "vs", cols: [{h: "Euler", items: ["her KENAR bir kez", "0 tek düğüm ⇒ devre", "2 tek düğüm ⇒ yol"]}, {h: "Hamilton", items: ["her DÜĞÜM bir kez", "basit bir kural yok"]}]},
 tip: "Euler = Edge (kenar). Hamilton = Hane (düğüm).",
 c: ["Derece dizisi (2, 2, 3, 3, 4) olan bağlantılı çizge için hangisi doğrudur?", ["Euler yolu vardır, Euler devresi yoktur", "Euler devresi vardır", "Hiçbir Euler yolu yoktur"], 0, "Tam iki tek dereceli düğüm var."]}
],
cards: [["Çizge", "Düğümler ve onları birleştiren kenarlar"], ["Derece", "Düğüme bağlı kenar sayısı"], ["El sıkışma teoremi", "Derece toplamı = 2 × kenar sayısı"], ["Tek dereceli düğüm sayısı", "Her zaman çifttir"], ["Tam çizge Kₙ", "n(n−1)/2 kenar, her düğüm derecesi n−1"], ["Ağaç", "Bağlantılı, döngüsüz çizge; n düğüm, n−1 kenar"], ["Euler devresi koşulu", "Bağlantılı ve tüm dereceler çift"], ["Hamilton yolu", "Her düğümden tam bir kez geçen yol"]],
quiz: [
["Derece dizisi (4, 3, 3, 2, 2) olan bir çizgede kaç kenar vardır?", ["7", "14", "5", "10", "6"], 0, "14 / 2 = 7."],
["Aşağıdaki derece dizilerinden hangisi bir çizgeye ait olamaz?", ["(3, 3, 2, 2, 1)", "(2, 2, 2, 2)", "(1, 1)", "(3, 2, 2, 1, 0)", "(2, 2, 1, 1)"], 0, "Toplam 11 tektir."],
["20 düğümlü bir ağaçta kaç kenar vardır?", ["19", "20", "21", "190", "40"], 0, "n − 1."],
["K₈ tam çizgesinin kenar sayısı kaçtır?", ["28", "56", "16", "64", "8"], 0, "8 · 7 / 2."],
["Bağlantılı bir çizgede Euler devresi olması için gerekli ve yeterli koşul hangisidir?", ["Tüm düğümlerin derecesinin çift olması", "Tam iki düğümün tek dereceli olması", "Döngü içermemesi", "Tam çizge olması", "Düğüm sayısının çift olması"], 0, "Tüm dereceler çift."],
["Bir ağaca bir kenar eklenirse ne olur?", ["Bir döngü oluşur", "Bağlantı kopar", "Düğüm sayısı artar", "Ağaç olarak kalır", "Yaprak sayısı sıfırlanır"], 0, "Ağaç n − 1 kenarla doymuştur."],
["Her düğümden tam bir kez geçen yola ne ad verilir?", ["Hamilton yolu", "Euler yolu", "Euler devresi", "Kapalı yürüyüş", "Ağaç"], 0, "Hamilton."],
["10 kenarlı bir çizgede düğüm derecelerinin toplamı kaçtır?", ["20", "10", "5", "100", "45"], 0, "2 × 10."]
]
},
{
title: "Asal Sayılar ve Modüler Aritmetik", freq: 2,
hook: "Bugün çarşamba. 100 gün sonra hangi gün? Takvim saymadan, tek bir bölme işlemiyle bulacağız.",
focus: ["Asal sayı, aritmetiğin temel teoremi (asal çarpanlara ayırma)", "EBOB, EKOK ve EBOB × EKOK = a × b", "Öklid algoritması", "Kongrüans: a ≡ b (mod n) ⇔ n | (a − b)", "Modüler üs alma, Fermat'ın küçük teoremi, Euler φ fonksiyonu"],
lessons: [
{h: "Asallar: sayıların atomları", t: "1'den büyük olup yalnızca 1'e ve kendisine bölünebilen doğal sayılara **asal sayı** denir: 2, 3, 5, 7, 11, 13, ... **2 tek çift asaldır**. 1 asal değildir.\n\n**Aritmetiğin temel teoremi**: 1'den büyük her doğal sayı, asal sayıların çarpımı olarak **tek bir şekilde** yazılır: 360 = **2³ · 3² · 5**.\n\nBir sayının asal olup olmadığını anlamak için **√n'e kadar** olan asallara bölmek yeter. 97 için √97 < 10: 2, 3, 5, 7'ye bölünmüyor ⇒ asal.",
 d: {type: "flow", items: [["360 ÷ 2", "= 180"], ["180 ÷ 2", "= 90"], ["90 ÷ 2", "= 45"], ["45 ÷ 3", "= 15"], ["15 ÷ 3", "= 5"], ["5 ÷ 5", "= 1"]], label: "360 = 2³ · 3² · 5"},
 c: ["30'dan küçük kaç asal sayı vardır?", ["10", "9", "11"], 0, "2, 3, 5, 7, 11, 13, 17, 19, 23, 29."]},
{h: "EBOB, EKOK ve Öklid", t: "**EBOB** (en büyük ortak bölen): ortak asal çarpanların **en küçük** üsleri. **EKOK** (en küçük ortak kat): tüm asal çarpanların **en büyük** üsleri. 12 = 2²·3, 18 = 2·3² ⇒ EBOB = 2·3 = **6**, EKOK = 2²·3² = **36**. Kural: **EBOB · EKOK = a · b** (6 · 36 = 216 = 12 · 18).\n\n**Öklid algoritması** büyük sayılarda EBOB'u hızlıca bulur: büyüğü küçüğe böl, kalanla devam et; kalan 0 olduğunda son bölen EBOB'dur. EBOB(84, 36): 84 = 2·36 + 12; 36 = 3·12 + **0** ⇒ EBOB = **12**. EBOB(a, b) = 1 ise a ve b **aralarında asaldır**.",
 d: {type: "flow", items: [["84 = 2·36 + 12", "kalan 12"], ["36 = 3·12 + 0", "kalan 0"], ["EBOB = 12", "son bölen"]]},
 c: ["EBOB(a, b) = 4 ve a · b = 96 ise EKOK(a, b) kaçtır?", ["24", "48", "384"], 0, "96 / 4 = 24."]},
{h: "Saat aritmetiği: kongrüans", t: "a ile b'nin n'ye bölümünden kalanlar aynıysa **a ≡ b (mod n)** yazılır; bu, **n'nin (a − b)'yi bölmesi** demektir. 17 ≡ 2 (mod 5), çünkü 17 − 2 = 15, 5'e bölünür. Saat 10'dan 5 saat sonra 3: **15 ≡ 3 (mod 12)**.\n\nKongrüanslarda toplama ve çarpma yapılabilir; büyük üsleri hesaplarken **1'e denk gelen bir kuvvet** aramak işi kolaylaştırır.",
 d: {type: "cycle", center: "mod 7", items: [["0", "çarşamba"], ["1", "perşembe"], ["2", "cuma"], ["3", "cumartesi"], ["4", "pazar"], ["5", "pazartesi"], ["6", "salı"]]},
 ex: "Bugün çarşamba. 100 = 14·7 + 2 ⇒ 100 ≡ 2 (mod 7). 100 gün sonra **cuma**.\n\n2¹⁰ mod 7: 2³ = 8 ≡ 1 ⇒ 2¹⁰ = (2³)³ · 2 ≡ 1 · 2 = **2** (mod 7).",
 c: ["3¹⁰⁰ sayısının 4'e bölümünden kalan kaçtır?", ["1", "3", "0"], 0, "3 ≡ −1 (mod 4); (−1)¹⁰⁰ = 1."]},
{h: "Fermat ve Euler", t: "**Fermat'ın küçük teoremi**: p asal ve p, a'yı bölmüyorsa **aᵖ⁻¹ ≡ 1 (mod p)**. Örnek: 3⁶ ≡ 1 (mod 7).\n\n**Euler φ fonksiyonu** φ(n): 1'den n'ye kadar n ile **aralarında asal** olan sayıların adedi. p asal ise **φ(p) = p − 1**; p ve q farklı asallar ise **φ(p·q) = (p − 1)(q − 1)**. φ(12) = 4 (1, 5, 7, 11). Bu fonksiyon RSA şifrelemenin temelidir.",
 d: {type: "table", head: ["n", "n ile aralarında asal olanlar", "φ(n)"], rows: [["7", "1, 2, 3, 4, 5, 6", "6"], ["10", "1, 3, 7, 9", "4"], ["12", "1, 5, 7, 11", "4"], ["15 = 3·5", "(3−1)(5−1)", "8"]]},
 c: ["φ(21) kaçtır?", ["12", "20", "10"], 0, "21 = 3 · 7 ⇒ 2 · 6 = 12."]}
],
cards: [["Asal sayı", "1'den büyük, yalnızca 1'e ve kendisine bölünen sayı"], ["Aritmetiğin temel teoremi", "Her sayı asal çarpanlarına tek şekilde ayrılır"], ["EBOB · EKOK", "= a · b"], ["Aralarında asal", "EBOB(a, b) = 1"], ["a ≡ b (mod n)", "n, (a − b)'yi böler; kalanlar eşit"], ["Fermat'ın küçük teoremi", "aᵖ⁻¹ ≡ 1 (mod p), p asal, p ∤ a"], ["φ(p)", "p − 1 (p asal)"], ["φ(p·q)", "(p − 1)(q − 1)"]],
quiz: [
["EKOK(8, 12) kaçtır?", ["24", "48", "4", "96", "12"], 0, "2³ · 3 = 24."],
["EBOB(84, 36) kaçtır?", ["12", "6", "4", "18", "36"], 0, "Öklid: 84 = 2·36 + 12; 36 = 3·12."],
["Aşağıdakilerden hangisi 23 ≡ x (mod 6) kongrüansını sağlar?", ["5", "3", "4", "2", "1"], 0, "23 = 3·6 + 5."],
["Bugün salı ise 45 gün sonra hangi gündür?", ["Cuma", "Salı", "Cumartesi", "Pazartesi", "Çarşamba"], 0, "45 = 6·7 + 3; salıdan 3 gün sonra cuma."],
["5⁶ sayısının 7'ye bölümünden kalan kaçtır?", ["1", "5", "6", "0", "2"], 0, "Fermat: 5⁶ ≡ 1 (mod 7)."],
["φ(35) kaçtır?", ["24", "34", "12", "30", "20"], 0, "(5 − 1)(7 − 1) = 24."],
["Aşağıdaki sayı çiftlerinden hangisi aralarında asaldır?", ["(9, 16)", "(12, 18)", "(15, 25)", "(14, 21)", "(6, 10)"], 0, "EBOB(9, 16) = 1."],
["2¹⁰ sayısının 7'ye bölümünden kalan kaçtır?", ["2", "1", "4", "3", "0"], 0, "2³ ≡ 1 ⇒ 2¹⁰ ≡ 2."]
]
},
{
title: "Şifreleme Kuramına Giriş", freq: 2,
hook: "Her gün internet bankacılığına girerken, şifren yolda kimse tarafından okunamıyor. Bunu sağlayan şey iki büyük asal sayının çarpımı.",
focus: ["Kriptoloji kavramları: açık metin, şifreli metin, anahtar", "Kaydırma (Sezar) şifresi", "Doğrusal (afin) şifreleme: E(x) = (ax + b) mod 26, a ile 26 aralarında asal", "Simetrik ve asimetrik (açık anahtarlı) şifreleme", "RSA: n = pq, φ(n), e ile φ(n) aralarında asal, e·d ≡ 1 (mod φ(n))"],
lessons: [
{h: "Kaydırma şifresi", t: "**Şifreleme**, okunabilir **açık metni** bir **anahtar** yardımıyla anlaşılmaz **şifreli metne** dönüştürmektir; geri çevirmeye **deşifreleme** denir.\n\nEn eski yöntemlerden biri **Sezar (kaydırma) şifresidir**: her harf alfabede k adım kaydırılır. Harflere sayı verelim (bu ünitede **26 harfli İngiliz alfabesi**: A = 0, B = 1, ..., Z = 25): **E(x) = (x + k) mod 26**, **D(y) = (y − k) mod 26**. k = 3 ile \"ABC\" → \"DEF\", \"XYZ\" → \"ABC\".\n\nZayıflığı: yalnızca 25 anahtar vardır, hepsi denenerek kırılabilir.",
 d: {type: "table", head: ["Açık", "A", "B", "C", "...", "X", "Y", "Z"], rows: [["Sayı", "0", "1", "2", "", "23", "24", "25"], ["+3 mod 26", "3", "4", "5", "", "0", "1", "2"], ["Şifreli", "D", "E", "F", "", "A", "B", "C"]]},
 c: ["k = 3 olan Sezar şifresinde \"Y\" harfi neye dönüşür?", ["B", "Z", "A"], 0, "24 + 3 = 27 ≡ 1 ⇒ B."]},
{h: "Afin şifreleme", t: "**Afin (doğrusal) şifreleme**: **E(x) = (a·x + b) mod 26**. Deşifrenin mümkün olması için **a ile 26 aralarında asal** olmalıdır (EBOB(a, 26) = 1); yani a tek olmalı ve 13 olmamalı: 1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23, 25.\n\nDeşifre: **D(y) = a⁻¹·(y − b) mod 26**; a⁻¹, a·a⁻¹ ≡ 1 (mod 26) olan sayıdır. a = 5 için a⁻¹ = 21 (5·21 = 105 = 4·26 + 1).",
 d: {type: "flow", items: [["C harfi", "x = 2"], ["a = 5, b = 8", "5·2 + 8 = 18"], ["mod 26", "18"], ["Şifreli", "S"]]},
 ex: "E(x) = (5x + 8) mod 26 ile \"C\" (2) → 5·2 + 8 = 18 → **S**. Geri dönüş: D(18) = 21·(18 − 8) = 210 = 8·26 + 2 → 2 → **C**.",
 c: ["Afin şifrede a için hangisi kullanılamaz?", ["a = 4", "a = 7", "a = 11"], 0, "EBOB(4, 26) = 2 ≠ 1."]},
{h: "Açık anahtar ve RSA", t: "**Simetrik şifrelemede** şifreleme ve deşifre için **aynı gizli anahtar** kullanılır (Sezar, afin, AES); sorun anahtarın güvenle paylaşılmasıdır. **Asimetrik (açık anahtarlı)** şifrelemede herkesin bildiği bir **açık anahtar** ile şifrelenir, yalnızca alıcının bildiği **gizli anahtar** ile çözülür.\n\n**RSA adımları**: 1) İki asal seç: p, q. 2) **n = p·q**. 3) **φ(n) = (p − 1)(q − 1)**. 4) φ(n) ile **aralarında asal** bir e seç. 5) **e·d ≡ 1 (mod φ(n))** olan d'yi bul. Açık anahtar **(n, e)**, gizli anahtar **d**. Şifrele: **c = mᵉ mod n**. Çöz: **m = cᵈ mod n**.",
 d: {type: "flow", items: [["p = 3, q = 11", "iki asal"], ["n = 33", "φ(n) = 2·10 = 20"], ["e = 3", "EBOB(3, 20) = 1"], ["d = 7", "3·7 = 21 ≡ 1 (mod 20)"], ["m = 4", "c = 4³ mod 33 = 31"]]},
 ex: "64 = 1·33 + 31 olduğundan 4³ mod 33 = **31**. Alıcı gizli d = 7 ile 31⁷ mod 33 hesaplar ve **4**'ü geri bulur. Güvenlik, büyük n'yi p ve q'ya ayırmanın çok zor olmasına dayanır.",
 tip: "RSA sırası: p, q → n → φ → e (φ ile aralarında asal) → d (e'nin tersi).",
 c: ["p = 5, q = 11 için φ(n) kaçtır?", ["40", "55", "16"], 0, "(5 − 1)(11 − 1) = 40."]}
],
cards: [["Açık metin", "Şifrelenmemiş, okunabilir mesaj"], ["Sezar şifresi", "E(x) = (x + k) mod 26"], ["Afin şifre", "E(x) = (ax + b) mod 26; EBOB(a, 26) = 1"], ["Simetrik şifreleme", "Şifreleme ve çözme için aynı gizli anahtar"], ["Asimetrik şifreleme", "Açık anahtarla şifrele, gizli anahtarla çöz"], ["RSA'da n", "n = p · q"], ["RSA'da e", "φ(n) ile aralarında asal seçilir"], ["RSA'da d", "e · d ≡ 1 (mod φ(n))"], ["RSA şifreleme / çözme", "c = mᵉ mod n; m = cᵈ mod n"]],
quiz: [
["RSA'da p = 5 ve q = 11 seçilirse aşağıdakilerden hangisi açık anahtar e olarak kullanılabilir?", ["3", "5", "4", "10", "8"], 0, "φ = 40; EBOB(3, 40) = 1."],
["RSA'da φ(n) = 40 ve e = 3 ise gizli anahtar d kaçtır?", ["27", "13", "7", "37", "17"], 0, "3 · 27 = 81 = 2·40 + 1."],
["k = 5 olan kaydırma şifresinde (A = 0, ..., Z = 25) \"W\" harfi hangi harfe dönüşür?", ["B", "A", "C", "Z", "V"], 0, "22 + 5 = 27 ≡ 1 ⇒ B."],
["E(x) = (ax + b) mod 26 afin şifresinde a hangisi olabilir?", ["9", "2", "13", "26", "8"], 0, "EBOB(9, 26) = 1."],
["Şifreleme ve deşifreleme için aynı gizli anahtarın kullanıldığı yönteme ne ad verilir?", ["Simetrik şifreleme", "Asimetrik şifreleme", "Açık anahtarlı şifreleme", "RSA", "Dijital imza"], 0, "Simetrik."],
["RSA'da n = 33, e = 3 ve açık mesaj m = 2 ise şifreli mesaj c kaçtır?", ["8", "6", "9", "2", "27"], 0, "2³ = 8 < 33."],
["RSA algoritmasının güvenliği hangi zorluğa dayanır?", ["Büyük bir sayıyı asal çarpanlarına ayırmanın zorluğu", "Alfabedeki harf sayısının çokluğu", "Sezar şifresinin gizliliği", "Toplama işleminin zorluğu", "Asal sayıların az olması"], 0, "Çarpanlara ayırma problemi."]
]
},
{
title: "Oyunlar Kuramına Giriş", freq: 2,
hook: "Rakibin de senin kadar akıllı olduğunu varsayarak en iyi hamleni seçmek: satranç, fiyat savaşları ve seçim kampanyalarının ortak matematiği.",
focus: ["Oyunun öğeleri: oyuncular, stratejiler, ödemeler; ödeme matrisi", "İki kişili sıfır toplamlı oyun", "Maksimin ve minimaks; eyer noktası ve oyunun değeri", "Baskın (üstün) strateji ile matris küçültme", "Karma strateji (2×2) ve Nash dengesi / mahkûm ikilemi"],
lessons: [
{h: "Ödeme matrisi", t: "Bir oyunda **oyuncular**, her oyuncunun **stratejileri** ve strateji çiftlerinin sonuçları olan **ödemeler** vardır. **İki kişili sıfır toplamlı oyunda** birinin kazancı diğerinin kaybıdır; toplam her zaman sıfırdır.\n\nÖdemeler bir **ödeme matrisinde** gösterilir: **satırlar A oyuncusunun** stratejileri, **sütunlar B oyuncusunun** stratejileridir; hücredeki sayı **A'nın kazancı** (B'nin kaybı) dır. Negatif sayı A'nın kaybettiğini gösterir.",
 d: {type: "table", head: ["A \\ B", "B1", "B2", "B3", "<b>satır min</b>"], rows: [["A1", "3", "5", "4", "3"], ["A2", "2", "1", "6", "1"], ["A3", "<b>4</b>", "6", "5", "<b>4</b> ← maksimin"], ["<b>sütun maks</b>", "<b>4</b> ← minimaks", "6", "6", ""]]},
 c: ["Ödeme matrisindeki hücre değeri neyi gösterir?", ["Satır oyuncusunun kazancını", "Sütun oyuncusunun kazancını", "İki oyuncunun toplam kazancını"], 0, "Sıfır toplamlıda B'nin kaybı aynı sayıdır."]},
{h: "Eyer noktası", t: "A (satır oyuncusu) en kötü durumu düşünür: her satırın **minimumunu** alır, bunların **en büyüğünü** seçer: **maksimin**. B (sütun oyuncusu) her sütunun **maksimumunu** alır, bunların **en küçüğünü** seçer: **minimaks**.\n\n**Maksimin = minimaks** ise oyunun **eyer noktası** vardır; bu ortak değer **oyunun değeridir** ve iki oyuncu da **saf stratejiyle** oynar. Eyer noktası, **satırının en küçüğü ve sütununun en büyüğü** olan hücredir.\n\nYukarıdaki matriste maksimin = 4, minimaks = 4 ⇒ eyer noktası (A3, B1), **oyunun değeri 4**. Değer pozitif olduğu için oyun A lehinedir.",
 d: {type: "flow", items: [["Satır minimumları", "3, 1, 4"], ["Maksimin", "4"], ["Sütun maksimumları", "4, 6, 6"], ["Minimaks", "4"], ["Eşit!", "eyer noktası, değer = 4"]]},
 tip: "Eyer noktası: satırında en küçük, sütununda en büyük. At eyeri gibi: bir yönde çukur, öbür yönde tepe.",
 c: ["[[2, 3], [1, 4]] ödeme matrisinde oyunun değeri kaçtır?", ["2", "3", "1"], 0, "Satır min: 2, 1 ⇒ maksimin 2. Sütun maks: 2, 4 ⇒ minimaks 2."]},
{h: "Baskın strateji ve karma strateji", t: "Bir satırın tüm değerleri başka bir satırın karşılık gelen değerlerinden **büyük ya da eşitse**, o satır **baskındır**; küçük olan satır A tarafından asla seçilmez ve silinir. Sütunlar için tersi geçerlidir: B için **daha küçük** değerli sütun baskındır.\n\nEyer noktası yoksa oyuncular **karma strateji** kullanır: stratejilerini belli olasılıklarla seçerler. 2×2 matris [[4, 1], [2, 3]]: maksimin 2, minimaks 3, eyer noktası yok. A, birinci satırı p olasılıkla oynasın: 4p + 2(1 − p) = 1p + 3(1 − p) ⇒ 2p + 2 = 3 − 2p ⇒ **p = 1/4**. Oyunun değeri: 4·(1/4) + 2·(3/4) = **2,5**.",
 d: {type: "plot", x: [0, 1], y: [0, 4.5], sx: 0.25, sy: 1, fns: [{f: "2+2*x", l: "B1 oynarsa: 2 + 2p", c: "var(--sky)", at: 0.98, dy: -8}, {f: "3-2*x", l: "B2 oynarsa: 3 − 2p", c: "var(--pink)", at: 0.98, dy: 18}], pts: [[0.25, 2.5, "p = 1/4, değer 2,5", 8]], xl: "p", yl: "A'nın kazancı"},
 c: ["Bir satırın tüm değerleri başka bir satırınkinden küçükse A ne yapar?", ["O satırı hiç oynamaz, matristen siler", "Her zaman o satırı oynar", "Oyunu bırakır"], 0, "Baskın olunan strateji elenir."]},
{h: "Sıfır toplamlı olmayan oyunlar", t: "Gerçek hayatta çoğu oyun sıfır toplamlı değildir: iki taraf birlikte kazanabilir ya da kaybedebilir. **Nash dengesi**, hiçbir oyuncunun **tek başına stratejisini değiştirerek** daha iyi duruma geçemediği strateji çiftidir.\n\nÜnlü örnek **mahkûm ikilemi**: iki şüpheli ayrı sorgulanır. İkisi de susarsa 1'er yıl, biri itiraf edip öteki susarsa itiraf eden serbest, susan 10 yıl; ikisi de itiraf ederse 5'er yıl. Her biri için itiraf etmek baskın stratejidir, bu yüzden denge **(itiraf, itiraf)**: ikisi için de \"birlikte susmak\"tan kötü bir sonuç. Bireysel akılcılık ortak çıkarla çatışabilir.",
 d: {type: "table", head: ["", "B susar", "B itiraf"], rows: [["<b>A susar</b>", "(−1, −1)", "(−10, 0)"], ["<b>A itiraf</b>", "(0, −10)", "<b>(−5, −5)</b> Nash"]]},
 c: ["Hiçbir oyuncunun tek başına strateji değiştirerek kazancını artıramadığı duruma ne denir?", ["Nash dengesi", "Eyer noktası yokluğu", "Baskın satır"], 0, "Nash dengesi."]}
],
cards: [["Sıfır toplamlı oyun", "Bir oyuncunun kazancı diğerinin kaybına eşit"], ["Ödeme matrisi", "Satır: A'nın stratejileri; değerler A'nın kazancı"], ["Maksimin", "Satır minimumlarının en büyüğü (A)"], ["Minimaks", "Sütun maksimumlarının en küçüğü (B)"], ["Eyer noktası", "Maksimin = minimaks; satırında en küçük, sütununda en büyük hücre"], ["Oyunun değeri", "Eyer noktasındaki değer; optimal oyunda A'nın beklenen kazancı"], ["Karma strateji", "Stratejileri olasılıklarla seçme"], ["Nash dengesi", "Kimse tek başına sapmakla kazanamaz"], ["Mahkûm ikilemi", "Bireysel akılcılığın ortak çıkarla çatıştığı oyun"]],
quiz: [
["[[3, 5, 4], [2, 1, 6], [4, 6, 5]] ödeme matrisli oyunun değeri kaçtır?", ["4", "3", "5", "6", "1"], 0, "Maksimin 4 = minimaks 4."],
["Satır oyuncusu için maksimin değeri nasıl bulunur?", ["Satır minimumlarının en büyüğü alınır", "Sütun maksimumlarının en küçüğü alınır", "Tüm değerlerin ortalaması alınır", "En büyük hücre seçilir", "Köşegen toplanır"], 0, "Maksimin."],
["[[5, 2], [3, 4]] matrisinde eyer noktası var mıdır?", ["Hayır; maksimin 3, minimaks 4", "Evet; değer 3", "Evet; değer 4", "Evet; değer 5", "Hayır; maksimin 2, minimaks 5"], 0, "Satır min: 2, 3 ⇒ 3. Sütun maks: 5, 4 ⇒ 4."],
["[[4, 1], [2, 3]] oyununda satır oyuncusunun birinci satırı oynama olasılığı kaçtır?", ["1/4", "1/2", "3/4", "1/3", "2/3"], 0, "4p + 2(1 − p) = p + 3(1 − p)."],
["İki kişili sıfır toplamlı bir oyunda değer negatif ise hangisi doğrudur?", ["Oyun sütun oyuncusunun lehinedir", "Oyun satır oyuncusunun lehinedir", "Oyun adildir", "Eyer noktası yoktur", "Karma strateji gerekmez"], 0, "A ortalamada kaybeder."],
["Ödeme matrisinde değeri 0 olan oyuna ne denir?", ["Adil oyun", "Baskın oyun", "Kararsız oyun", "Karma oyun", "Sınırsız oyun"], 0, "Kimse avantajlı değil."],
["Mahkûm ikileminde Nash dengesi hangisidir?", ["İkisinin de itiraf etmesi", "İkisinin de susması", "Yalnızca A'nın itiraf etmesi", "Yalnızca B'nin itiraf etmesi", "Denge yoktur"], 0, "İtiraf her biri için baskındır."]
]
}
]
});
