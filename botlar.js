// Yalnızca deneme botlarının yazacağı cevaplar. Gerçek oyuncuların oyununda şık olarak çıkmaz.
const BOTCEVAP = Object.fromEntries(`
{} ıssız adaya düşse ilk neyi özler?|telefonunu|annesinin yemeklerini|yatağını|sıcak duşu
{} piyangoyu kazansa ilk ne alır?|son model araba|deniz gören bir ev|yeni telefon|dünya turu bileti
{ın} en gizli yeteneği ne?|ıslıkla şarkı çalmak|kulaklarını oynatmak|herkesi taklit etmek|her yerde uyuyabilmek
{} hangi yemeği asla yemez?|kereviz|işkembe çorbası|bamya|kokoreç
{ın} çocukken en büyük hayali neydi?|astronot olmak|futbolcu olmak|dondurmacı dükkanı açmak|uçabilmek
{ın} en saçma korkusu ne?|kelebekler|palyaçolar|asansörde kalmak|tavuklar
{} sabah uyanınca ilk ne yapar?|telefonuna bakar|alarmı erteler|su içer|tavana boş boş bakar
{} görünmez olsa ilk ne yapar?|arkadaşlarını korkutur|sinemaya bedava girer|uçağa biner|dedikoduları dinler
{ın} duşta söylediği şarkı hangisi?|gülümse|kuzu kuzu|dönence|cevapsız çınlama
{ın} buzdolabından gece gizlice aldığı şey ne?|soğuk pizza|peynir|çikolata|turşu
{} bir hayvan olsa hangisi olurdu?|kedi|tembel hayvan|papağan|yunus
{ın} en çok kullandığı kelime ne?|aynen|yani|bence|tamam
{} hangi konuda saatlerce konuşabilir?|futbol|diziler|eski sevgililer|arabalar
{ın} en sevdiği bahane ne?|trafik vardı|şarjım bitti|uyuyakalmışım|mesajını görmedim
{} bir günlüğüne cumhurbaşkanı olsa ilk ne yapar?|pazartesiyi tatil eder|vergileri kaldırır|bedava dondurma dağıtır|okulları kapatır
{ın} çantasında ya da cebinde hep bulunan şey ne?|kulaklık|eski fişler|sakız|şarj aleti
{ı} en çabuk ne sinirlendirir?|ağzını şapırdatanlar|yavaş yürüyenler|yavaş internet|sırada önüne geçilmesi
{ı} en çabuk ne mutlu eder?|bedava yemek|iptal olan planlar|yeni ayakkabı|güzel bir uyku
{ın} hayatında yediği en kötü yemek neydi?|okul makarnası|yanmış pilav|tuzlu kek|uçakta verilen tavuk
{} hangi ünlüyle bir gün geçirmek ister?|cem yılmaz|tarkan|lionel messi|haluk bilginer
{} zaman makinesi olsa hangi zamana gider?|çocukluğuna|dinozorlar çağına|osmanlı dönemine|yüz yıl sonrasına
{} hangi işi asla yapamaz?|cerrahlık|muhasebecilik|öğretmenlik|gece bekçiliği
{ın} en sevdiği atıştırmalık ne?|cips|çekirdek|kuru incir|bisküvi
{} ilk maaşıyla ne aldı ya da ne alacak?|ayakkabı|annesine hediye|telefon|oyun konsolu
{ın} evde en sevmediği iş ne?|bulaşık yıkamak|ütü|çöp çıkarmak|cam silmek
{} tatilde nereye gitmek ister?|japonya|maldivler|karadeniz yaylaları|italya
{ın} telefonunda en çok kullandığı uygulama ne?|instagram|whatsapp|youtube|hesap makinesi
{} süper kahraman olsa gücü ne olurdu?|ışınlanmak|zihin okumak|uçmak|zamanı durdurmak
{ın} en uzun süre uykusuz kalma sebebi neydi?|dizi bitirmek|sınav|diş ağrısı|bilgisayar oyunu
{ın} çocukken yaptığı en büyük yaramazlık ne?|komşunun camını kırmak|duvarı boyamak|kardeşinin saçını kesmek|evden kaçmak
{} bir restoran açsa adı ne olurdu?|doyduk mu|bizim mutfak|lokma|tabağını bitir
{ın} arkadaşlarından en son istediği şey ne?|şarj aleti|borç para|not|bir dilim pizza
{ı} en kolay ne ağlatır?|köpekli filmler|soğan|eski fotoğraflar|düğünler
{} hangi filmi defalarca izleyebilir?|hababam sınıfı|yüzüklerin efendisi|titanik|gora
{ın} en sevdiği çizgi film ne?|şirinler|tom ve jerry|sünger bob|heidi
{ın} en kötü alışverişi neydi?|hiç giymediği ayakkabı|bozuk kulaklık|dev bir pelüş ayı|spor aleti
{} hangi yaşta takılıp kalmak ister?|yirmi beş|on sekiz|yedi|otuz
{ın} ailesinin ona taktığı lakap ne?|fıstık|paşa|cimcime|profesör
{} bir şarkıcı olsa sahne adı ne olurdu?|fırtına|gece mavisi|küçük dev|yıldız tozu
{ın} hayalindeki araba hangisi?|kırmızı bir ferrari|eski bir vosvos|karavan|dağ cipi
{} bir hafta telefonsuz kalsa ne yapar?|ağlar|kitap okur|köye gider|televizyonla konuşur
{ın} kahvaltıda vazgeçemediği şey ne?|zeytin|menemen|simit|bal kaymak
{ın} en iyi yaptığı yemek ne?|yumurta|makarna|mantı|tost
{ın} en sevdiği mevsim hangisi?|yaz|kış|ilkbahar|sonbahar
{} kavga edince ne yapar?|surat asar|hemen barışır|odasına kapanır|yemek yer
{ın} rüyasında en çok gördüğü şey ne?|düşmek|sınava geç kalmak|eski okulu|uçmak
{} bir kitap yazsa adı ne olurdu?|beni uyandırmayın|ben demiştim|yarın başlarım|her şey yolunda
{ın} okuldaki en kötü dersi hangisiydi?|matematik|kimya|beden eğitimi|resim
{ın} okulda en son ceza alma sebebi neydi?|derste konuşmak|geç kalmak|kopya çekmek|ödev yapmamak
{} gece yarısı acıkınca ne yer?|ekmek arası peynir|cips|dünden kalan pilav|mısır gevreği
{ın} en sevdiği koku ne?|yeni biçilmiş çim|taze ekmek|benzin|kahve
{ın} en nefret ettiği ses ne?|alarm sesi|tahtaya sürtülen tırnak|matkap|sivrisinek vızıltısı
{} asansörde tanımadığı biriyle kalsa ne yapar?|telefonuna bakıyormuş gibi yapar|havadan konuşur|tavanı izler|selam verip susar
{ın} en son güldüğü şey neydi?|kedi videosu|bir arkadaşının düşmesi|eski bir fotoğraf|kendi şakası
{} evinde bir hayvan beslese adını ne koyardı?|pamuk|zeytin|şerif|köfte
{ın} hâlâ sakladığı çocukluk eşyası ne?|pelüş ayısı|misketleri|ilkokul defteri|battaniyesi
{ın} en sevdiği tatlı ne?|künefe|sütlaç|tiramisu|baklava
{} hangi sporda en kötüdür?|basketbol|yüzme|voleybol|koşu
{ın} bozuk para bulunca yaptığı şey ne?|cebine atar|sakız alır|kumbaraya koyar|dilek tutar
{} yağmurda kalınca ne yapar?|koşar|bir kafeye girer|keyfini çıkarır|söylenir
{ın} en çok taklit ettiği kişi kim?|matematik öğretmeni|babası|bir haber spikeri|komşu teyze
{ın} en çok geç kaldığı yer neresi?|okul|iş|arkadaş buluşması|düğün
{} bir müzik aleti çalsa hangisi olurdu?|gitar|davul|bağlama|piyano
{ın} en eski anısı ne?|bisikletten düşmek|ilk okul günü|denizi ilk görmek|doğum günü pastası
{} bugün şehirden kaçsa nereye gider?|köye|deniz kenarına|dağ evine|istanbula
{ın} hayatta en çok gurur duyduğu şey ne?|okulu bitirmek|ailesi|araba kullanmayı öğrenmek|arkadaşları
{ın} en gereksiz bilgisi ne?|ahtapotun üç kalbi olması|bütün plaka kodları|eski reklam müzikleri|dizi oyuncularının burçları
{} pazar gününü nasıl geçirmeyi sever?|bütün gün pijamayla|uzun kahvaltıyla|film izleyerek|gezerek
{ın} en son kırdığı şey ne?|bardak|telefon ekranı|gözlük|tabak
{ın} en son kaybettiği şey ne?|anahtar|kulaklığın teki|şemsiye|çorabın teki
{} hangi yemeği her gün yiyebilir?|makarna|lahmacun|pilav|hamburger
{ın} pizzada asla istemediği şey ne?|ananas|mantar|zeytin|mısır
{ın} en komik düşme hikayesi nerede geçti?|okul merdiveninde|buzlu yolda|düğünde|otobüste
{} bir iş kursa ne satardı?|kahve|ikinci el oyuncak|ev yemeği|telefon kılıfı
{ın} telefonunun duvar kağıdı ne?|bir manzara|kendi fotoğrafı|hazır gelen resim|bir kedi
{ın} en son ağladığı film hangisi?|babam ve oğlum|yedinci koğuştaki mucize|hachiko|aslan kral
{} uzaylılarla karşılaşsa ilk ne der?|hoş geldiniz|çay içer misiniz|beni de götürün|wifi şifreniz ne
{ın} uyurken yaptığı garip şey ne?|konuşmak|horlamak|yorganı tekmelemek|gülmek
{ın} en sevdiği çay ya da kahve nasıl olur?|demli çay|sütlü kahve|orta şekerli türk kahvesi|buzlu latte
{ın} hiç bitiremediği şey ne?|yabancı dil kursu|spor salonu üyeliği|kalın bir roman|diyet
{} hangi dili bir gecede öğrenmek ister?|japonca|ispanyolca|korece|italyanca
{ın} şu an bağımlı olduğu şey ne?|çikolata|telefon|çay|dizi izlemek
{} doğum gününde ne hediye gelse sevinir?|parfüm|saat|para|sürpriz bir gezi
{ın} aldığı en tuhaf hediye neydi?|tek çorap|duvar saati|nazar boncuklu tabak|kendi resmi
{} arkadaş grubunun neyidir?|soytarısı|annesi|şoförü|dert ortağı
{} evden çıkarken neyi hep unutur?|anahtarını|şarj aletini|şemsiyesini|ışığı kapatmayı
{ın} aynaya bakınca ilk düzelttiği şey ne?|saçı|kaşı|yakası|dişleri
{} bir reklamda oynasa neyin reklamı olurdu?|şampuan|yatak|cips|diş macunu
{ın} arabada en sevdiği yer neresi?|ön koltuk|cam kenarı|direksiyon başı|arkada uyumak
{ın} uzun yolda yaptığı ilk şey ne?|uyumak|müzik açmak|acıkmak|ne kadar kaldı diye sormak
{} hangi dizinin içine girmek ister?|avrupa yakası|leyla ile mecnun|çocuklar duymasın|game of thrones
{ın} en sevmediği renk giysi hangisi?|sarı pantolon|pembe gömlek|kahverengi kazak|turuncu mont
{ın} dolabında en çok olan şey ne?|siyah tişört|kot pantolon|hırka|eşi olmayan çorap
{} bir dilek hakkı olsa ne ister?|sonsuz para|sağlık|sonsuz dilek|hiç yaşlanmamak
{ın} batıl inancı ne?|merdiven altından geçmemek|tahtaya vurmak|gece tırnak kesmemek|kara kediden kaçmak
{} hangi konuda kendine çok güvenir?|araba kullanmak|yemek yapmak|dans etmek|yön bulmak
{ın} dans ederken en çok yaptığı hareket ne?|omuz titretmek|iki yana sallanmak|parmak şıklatmak|kenarda alkış tutmak
{} karaokede hangi şarkıyı seçer?|ikinci bahar|senden daha güzel|şımarık|islak islak
{ın} telefonda konuşurken yaptığı şey ne?|evde tur atmak|kağıda bir şeyler çizmek|bağırmak|tırnağına bakmak
{} mahsur kaldığı bir evde neyle hayatta kalır?|makarna|konserve|çekirdek|bisküvi
{ın} marketten her zaman aldığı şey ne?|çikolata|süt|cips|yoğurt
{ın} ilk telefonu hangisiydi?|nokia 3310|samsung tuşlu telefon|iphone 4|babasının eskisi
{ın} oynadığı ilk bilgisayar oyunu hangisi?|counter strike|gta|mayın tarlası|mario
{ın} çocukken sokakta en sevdiği oyun hangisi?|saklambaç|yakan top|misket|seksek
{} kendini üç kelimeyle anlatsa ilki ne olur?|inatçı|komik|sakin|yorgun
{ın} annesinin ona en çok söylediği söz ne?|odanı topla|üstüne bir şey al|telefonu bırak|yemeğini ye
{ın} babasının ona en çok söylediği söz ne?|ışıkları kapat|para ağaçta yetişmiyor|dikkatli ol|erken kalk
{} çok parası olsa bile neye para vermez?|marka çanta|şişe suya|kuaföre|taksiye
{ın} parasını en çok harcadığı şey ne?|yemek|kıyafet|oyun|kahve
{} sinirlenince ne yapar?|susar|kapıyı çarpar|yürüyüşe çıkar|bağırır
{} sıkılınca ne yapar?|telefonunu karıştırır|buzdolabını açar|uyur|birini arar
{ın} en rahat ettiği yer neresi?|yatağı|mutfak|deniz kenarı|dayısının evi
{} hangi tarihi kişiyle tanışmak ister?|atatürk|fatih sultan mehmet|leonardo da vinci|kleopatra
{} bir gün boyunca kiminle yer değiştirmek ister?|cristiano ronaldo|patronuyla|kedisiyle|bir pilotla
{ın} emekli olunca hayali ne?|sahil kasabasına yerleşmek|bahçeyle uğraşmak|dünyayı gezmek|balık tutmak
{ın} arkadaşlarında en sevdiği özellik ne?|dürüstlük|komik olmaları|cömertlik|sır tutmaları
{ın} en çok pişman olduğu saç modeli ne?|kısacık kesim|sarı saç|küt kahkül|jöleli dik saç
{ın} en son izlediği video neydi?|yemek tarifi|kedi videosu|maç özeti|telefon incelemesi
{} dünyada bir şeyi yok edebilse neyi seçer?|sivrisinekleri|pazartesileri|sınavları|trafiği
{} hangi mesleği bir gün denemek ister?|pilotluk|itfaiyecilik|aşçılık|dedektiflik
{} evde yalnız kalınca ne yapar?|müziği sonuna kadar açar|dans eder|bütün ışıkları yakar|uyur
{ın} kapı çalınca yaptığı ilk şey ne?|evde yokmuş gibi yapmak|delikten bakmak|başkasına seslenmek|koşup açmak
{ın} misafirlikte en sevmediği şey ne?|zorla yemek yedirilmesi|uzun vedalar|terlik giymek|ne zaman evleneceksin sorusu
{ın} düğünlerde en sevdiği an hangisi?|pasta|halay|takı töreni|eve dönüş
{ın} bayramda en sevdiği şey ne?|harçlık|baklava|tatil|kalabalık sofra
{} kışın en çok neyi sever?|sıcak çikolata|kar tatili|battaniye altında film|kestane
{} yazın en çok neyi sever?|deniz|karpuz peynir|geç batan güneş|dondurma
{ın} dondurmada seçimi ne?|limon|çikolata|antep fıstığı|vişne
{} kahveciye gidince ne söyler?|filtre kahve|latte|sıcak çikolata|sadece su
{ın} dönerciye verdiği sipariş ne?|soğansız dürüm|bol acılı yarım ekmek|iskender|ayranla tavuk döner
{ın} makarnayla yediği tuhaf şey ne?|yoğurt ve şeker|ketçap ve mayonez|ekmek|turşu
{ın} başkalarının garip bulduğu yemek zevki ne?|patatesi dondurmaya batırmak|karpuzla ekmek|pilava ketçap|peynirle reçel
{} sinemada en çok ne yapar?|filmi yorumlar|mısırı ilk on dakikada bitirir|uyuyakalır|sonunu tahmin eder
{} grup fotoğrafında ne yapar?|gözünü kapatır|arkaya saklanır|komik surat yapar|fotoğrafı çeken olur
{ın} en sevdiği emoji neye benziyor?|gülen yüz|kırmızı kalp|göz deviren yüz|alkışlayan eller
{ın} mesajlara geç cevap verme sebebi ne?|okuyup unutmak|üşenmek|telefonun sessizde olması|ne yazacağını bilememek
{ın} grup sohbetindeki görevi ne?|sadece okumak|sesli mesaj atmak|komik resim paylaşmak|plan yapıp iptal etmek
{ın} sesli mesajlarının ortalama konusu ne?|dedikodu|yol tarifi|günün özeti|şikayet
{} haritada kaybolsa ne yapar?|birine sorar|inatla yürür|annesini arar|taksiye biner
{} otelden çıkarken yanına ne alır?|şampuan|terlik|çay poşeti|hiçbir şey
{ın} bavuluna ilk koyduğu şey ne?|şarj aleti|iç çamaşırı|terlik|diş fırçası
{} uçakta ne yapar?|hemen uyur|camdan bakar|ikramı bekler|korkudan koltuğu sıkar
{ın} en unutamadığı tatil neresiydi?|bodrum|kapadokya|antalya|dedesinin köyü
{} çadırda kalsa en çok neden şikayet eder?|böceklerden|sert zeminden|tuvaletten|soğuktan
{ın} denizde ilk yaptığı şey ne?|suyun soğuk olduğunu söylemek|hemen dalmak|ayağını sokup beklemek|arkadaşını itmek
{ın} spor yapmama bahanesi ne?|vaktim yok|dizim ağrıyor|yarın başlayacağım|hava kötü
{ın} yeni yıl kararı genelde ne olur?|kilo vermek|kitap okumak|para biriktirmek|erken kalkmak
{} diyete başlasa ilk neyi özler?|ekmek|çikolata|kola|hamur işi
{ın} doktora gitmeme bahanesi ne?|geçer|randevu bulamadım|iğneden korkuyorum|internetten baktım
{} hasta olunca ne yapar?|bütün gün inler|kimseye söylemez|çorba ister|vasiyetini yazar
{ın} alarmı çalınca söylediği ilk söz ne?|beş dakika daha|yine mi|bugün cumartesi mi|kapatın şunu
{ın} uyuyabildiği en garip yer neresi?|otobüs|ders sırası|düğün salonu|sandalye üstü
{ın} yastığının altında ne vardır?|telefon|hiçbir şey|kitap|toka
{ın} odasındaki en gereksiz eşya ne?|koşu bandı|kırık lamba|boş parfüm şişeleri|eski dergiler
{ın} yatağının altında ne bulunur?|toz|eski ayakkabılar|kayıp çoraplar|valiz
{} evde yangın çıksa ilk neyi kurtarır?|telefonunu|kedisini|fotoğraf albümünü|cüzdanını
{} hırsızla karşılaşsa ne yapar?|çığlık atar|uyuyor numarası yapar|terlik fırlatır|çay ikram eder
{} hayaletli evde ilk ne yapar?|kaçar|video çeker|arkadaşını öne iter|dua eder
{} zombi saldırısında nereye saklanır?|markete|çatıya|bodruma|köye
{} zombi saldırısında yanına ilk kimi alır?|annesini|en hızlı koşan arkadaşını|bir doktoru|komşusunun köpeğini
{ın} bir korku filminde ölme sebebi ne olur?|merak|yavaş koşmak|telefonuna bakmak|gürültü yapmak
{} yarışma programına katılsa hangisi olurdu?|kim milyoner olmak ister|survivor|masterchef|o ses türkiye
{ın} survivor adasında elenme sebebi ne olur?|açlık|kavga|uyuyakalmak|sivrisinekler
{} hapse düşse sebebi ne olurdu?|fazla gülmek|trafik cezaları|yemek çalmak|arkadaşının suçu
{ın} evcil hayvanı konuşsa onun için ne derdi?|çok uyuyor|mamam geç geldi|çok konuşuyor|evin sahibi benim
{ın} öğretmenlerinin onun için söylediği şey neydi?|zeki ama çalışmıyor|çok konuşuyor|çok terbiyeli|arka sıradan gelmesin
{ın} okulda en sevdiği yer neresiydi?|kantin|bahçe|arka sıra|kütüphane
{ın} okul kantininden hep aldığı şey neydi?|tost|gofret|ayran|simit
{} sınavda bilmediği soruya ne yapar?|sallar|boş bırakır|yandakine bakar|hikaye yazar
{ın} en sevdiği öğretmeni hangi dersindendi?|türkçe|tarih|beden eğitimi|ingilizce
{ın} hayatındaki en cesur hareketi neydi?|yamaç paraşütü|açılmak|yalnız seyahat etmek|sahneye çıkmak
{ın} asla cesaret edemeyeceği şey ne?|bungee jumping|yılan tutmak|sahnede şarkı söylemek|mağaraya girmek
{} hangi oyunda hile yapar?|okey|monopoly|tabu|uno
{} kaybedince ne yapar?|rövanş ister|hile var der|masadan kalkar|gülüp geçer
{} kazanınca ne yapar?|dans eder|herkese hatırlatır|alçak gönüllü davranır|fotoğraf çeker
{ın} en sevdiği türkü ya da eski şarkı hangisi?|gesi bağları|sarı gelin|hatıran yeter|uzun ince bir yoldayım
{} evinin bir odasını neye çevirmek ister?|sinemaya|oyun odasına|giyinme odasına|spor salonuna
{} bir anahtarlık alsa üstünde ne yazardı?|dokunma|yine mi sen|evin direği|kaybolursam arayın
{ın} tişörtüne yazdıracağı söz ne?|uykum var|sormayın|ben haklıydım|önce kahve
{ın} hayat felsefesi ne?|boş ver|her şey olacağına varır|önce yemek|yarına bırak
{} yüz yaşına girse sırrını ne diye anlatır?|hiçbir şeyi takmadım|bol uyudum|her gün yoğurt yedim|hiç evlenmedim
{a} göre mükemmel gün nasıl biter?|güzel bir yemekle|arkadaşlarla sohbetle|erken uyuyarak|deniz kenarında
{a} göre dünyanın en güzel yemeği ne?|mantı|kebap|yaprak sarma|makarna
{a} göre en abartılan şey ne?|sushi|yılbaşı|pahalı telefonlar|sevgililer günü
{a} göre bu odadaki en komik kişi kim?|kendisi|en sessiz olan|hiçbiri|hepsi
{a} rüşvet verilse ne işe yarar?|çikolata|para|bir tabak mantı|övgü
{ı} evden çıkmaya ne ikna eder?|bedava yemek|güzel hava|ısrar|konser bileti
{ı} bir konsere götürecek olsan kimin konseri olmalı?|sezen aksu|duman|mor ve ötesi|coldplay
{ı} en iyi anlatan hava durumu hangisi?|parçalı bulutlu|güneşli|ani sağanak|sisli
{} bir yiyecek olsa hangisi olurdu?|acı biber|lokum|turşu|karışık pizza
`.trim().split('\n').map(l => { const p = l.split('|'); return [p[0], p.slice(1)]; }));
