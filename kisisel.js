// "Kim bilir?" modunun soruları. {} ad, {ın} {a} {ı} ada gelen ek. Cevabı oyuncu yazar.
const KISISEL = `
{ın} telefonunda en son arattığı şey ne?
{} ıssız adaya düşse ilk neyi özler?
{} piyangoyu kazansa ilk ne alır?
{ın} en gizli yeteneği ne?
{} hangi yemeği asla yemez?
{ın} çocukken en büyük hayali neydi?
{ın} en saçma korkusu ne?
{} sabah uyanınca ilk ne yapar?
{} görünmez olsa ilk ne yapar?
{ın} duşta söylediği şarkı hangisi?
{ın} buzdolabından gece gizlice aldığı şey ne?
{} bir hayvan olsa hangisi olurdu?
{ın} en çok kullandığı kelime ne?
{} hangi konuda saatlerce konuşabilir?
{ın} en sevdiği bahane ne?
{} bir günlüğüne cumhurbaşkanı olsa ilk ne yapar?
{ın} çantasında ya da cebinde hep bulunan şey ne?
{ı} en çabuk ne sinirlendirir?
{ı} en çabuk ne mutlu eder?
{ın} hayatında yediği en kötü yemek neydi?
{} hangi ünlüyle bir gün geçirmek ister?
{ın} ilk aşkının adı ne?
{ın} kimseye söylemediği alışkanlığı ne?
{} zaman makinesi olsa hangi zamana gider?
{ın} en utandığı an hangisiydi?
{} hangi işi asla yapamaz?
{ın} en sevdiği atıştırmalık ne?
{} ilk maaşıyla ne aldı ya da ne alacak?
{ın} evde en sevmediği iş ne?
{} tatilde nereye gitmek ister?
{ın} telefonunda en çok kullandığı uygulama ne?
{} süper kahraman olsa gücü ne olurdu?
{ın} en uzun süre uykusuz kalma sebebi neydi?
{ın} çocukken yaptığı en büyük yaramazlık ne?
{} bir restoran açsa adı ne olurdu?
{ın} arkadaşlarından en son istediği şey ne?
{ı} en kolay ne ağlatır?
{} hangi filmi defalarca izleyebilir?
{ın} en sevdiği çizgi film ne?
{ın} en kötü alışverişi neydi?
{} hangi yaşta takılıp kalmak ister?
{ın} ailesinin ona taktığı lakap ne?
{} bir şarkıcı olsa sahne adı ne olurdu?
{ın} hayalindeki araba hangisi?
{} bir hafta telefonsuz kalsa ne yapar?
{ın} kahvaltıda vazgeçemediği şey ne?
{ın} en iyi yaptığı yemek ne?
{ın} en sevdiği mevsim hangisi?
{} kavga edince ne yapar?
{ın} rüyasında en çok gördüğü şey ne?
{} bir kitap yazsa adı ne olurdu?
{ın} okuldaki en kötü dersi hangisiydi?
{ın} okulda en son ceza alma sebebi neydi?
{} gece yarısı acıkınca ne yer?
{ın} en sevdiği koku ne?
{ın} en nefret ettiği ses ne?
{} asansörde tanımadığı biriyle kalsa ne yapar?
{ın} en son güldüğü şey neydi?
{} evinde bir hayvan beslese adını ne koyardı?
{ın} hâlâ sakladığı çocukluk eşyası ne?
{ın} en sevdiği tatlı ne?
{} hangi sporda en kötüdür?
{} evlenirse düğününde ne çalsın ister?
{ın} bozuk para bulunca yaptığı şey ne?
{} yağmurda kalınca ne yapar?
{ın} en çok taklit ettiği kişi kim?
{ın} en çok geç kaldığı yer neresi?
{} bir müzik aleti çalsa hangisi olurdu?
{ın} en eski anısı ne?
{} bugün şehirden kaçsa nereye gider?
{ın} hayatta en çok gurur duyduğu şey ne?
{ın} en gereksiz bilgisi ne?
{} pazar gününü nasıl geçirmeyi sever?
{ın} en son kırdığı şey ne?
{ın} en son kaybettiği şey ne?
{} hangi yemeği her gün yiyebilir?
{ın} pizzada asla istemediği şey ne?
{ın} en komik düşme hikayesi nerede geçti?
{} bir iş kursa ne satardı?
{ın} telefonunun duvar kağıdı ne?
{ın} en son ağladığı film hangisi?
{} uzaylılarla karşılaşsa ilk ne der?
{ın} uyurken yaptığı garip şey ne?
{ın} en sevdiği çay ya da kahve nasıl olur?
{ın} hiç bitiremediği şey ne?
{} hangi dili bir gecede öğrenmek ister?
{ın} şu an bağımlı olduğu şey ne?
{} doğum gününde ne hediye gelse sevinir?
{ın} aldığı en tuhaf hediye neydi?
{} arkadaş grubunun neyidir?
{} evden çıkarken neyi hep unutur?
{ın} aynaya bakınca ilk düzelttiği şey ne?
{} bir reklamda oynasa neyin reklamı olurdu?
{ın} arabada en sevdiği yer neresi?
{ın} uzun yolda yaptığı ilk şey ne?
{} hangi dizinin içine girmek ister?
{ın} en sevmediği renk giysi hangisi?
{ın} dolabında en çok olan şey ne?
{} bir dilek hakkı olsa ne ister?
{ın} batıl inancı ne?
{ın} en iyi yalanı neydi?
{} hangi konuda kendine çok güvenir?
{ın} dans ederken en çok yaptığı hareket ne?
{} karaokede hangi şarkıyı seçer?
{ın} telefonda konuşurken yaptığı şey ne?
{} mahsur kaldığı bir evde neyle hayatta kalır?
{ın} marketten her zaman aldığı şey ne?
{ın} ilk telefonu hangisiydi?
{ın} oynadığı ilk bilgisayar oyunu hangisi?
{ın} çocukken sokakta en sevdiği oyun hangisi?
{} kendini üç kelimeyle anlatsa ilki ne olur?
{ın} annesinin ona en çok söylediği söz ne?
{ın} babasının ona en çok söylediği söz ne?
{} çok parası olsa bile neye para vermez?
{ın} parasını en çok harcadığı şey ne?
{} sinirlenince ne yapar?
{} sıkılınca ne yapar?
{ın} en rahat ettiği yer neresi?
{} hangi tarihi kişiyle tanışmak ister?
{} bir gün boyunca kiminle yer değiştirmek ister?
{ın} emekli olunca hayali ne?
{ın} kendinde değiştirmek istediği huyu ne?
{ın} arkadaşlarında en sevdiği özellik ne?
{} çocuğu olsa ona hangi ismi koyar?
{} kimden özür dilemek ister?
{ın} en çok pişman olduğu saç modeli ne?
{ın} en son izlediği video neydi?
{} dünyada bir şeyi yok edebilse neyi seçer?
{} hangi mesleği bir gün denemek ister?
{} evde yalnız kalınca ne yapar?
{ın} kapı çalınca yaptığı ilk şey ne?
{ın} misafirlikte en sevmediği şey ne?
{ın} düğünlerde en sevdiği an hangisi?
{ın} bayramda en sevdiği şey ne?
{} kışın en çok neyi sever?
{} yazın en çok neyi sever?
{ın} dondurmada seçimi ne?
{} kahveciye gidince ne söyler?
{ın} dönerciye verdiği sipariş ne?
{ın} makarnayla yediği tuhaf şey ne?
{ın} başkalarının garip bulduğu yemek zevki ne?
{} sinemada en çok ne yapar?
{} grup fotoğrafında ne yapar?
{ın} en sevdiği emoji neye benziyor?
{ın} mesajlara geç cevap verme sebebi ne?
{ın} grup sohbetindeki görevi ne?
{ın} sesli mesajlarının ortalama konusu ne?
{} haritada kaybolsa ne yapar?
{} otelden çıkarken yanına ne alır?
{ın} bavuluna ilk koyduğu şey ne?
{} uçakta ne yapar?
{ın} en unutamadığı tatil neresiydi?
{} çadırda kalsa en çok neden şikayet eder?
{ın} denizde ilk yaptığı şey ne?
{ın} spor yapmama bahanesi ne?
{ın} yeni yıl kararı genelde ne olur?
{} diyete başlasa ilk neyi özler?
{ın} doktora gitmeme bahanesi ne?
{} hasta olunca ne yapar?
{ın} alarmı çalınca söylediği ilk söz ne?
{ın} uyuyabildiği en garip yer neresi?
{ın} yastığının altında ne vardır?
{ın} odasındaki en gereksiz eşya ne?
{ın} yatağının altında ne bulunur?
{} evde yangın çıksa ilk neyi kurtarır?
{} hırsızla karşılaşsa ne yapar?
{} hayaletli evde ilk ne yapar?
{} zombi saldırısında nereye saklanır?
{} zombi saldırısında yanına ilk kimi alır?
{ın} bir korku filminde ölme sebebi ne olur?
{} yarışma programına katılsa hangisi olurdu?
{ın} survivor adasında elenme sebebi ne olur?
{} hapse düşse sebebi ne olurdu?
{ın} evcil hayvanı konuşsa onun için ne derdi?
{ın} öğretmenlerinin onun için söylediği şey neydi?
{ın} okulda en sevdiği yer neresiydi?
{ın} okul kantininden hep aldığı şey neydi?
{} sınavda bilmediği soruya ne yapar?
{ın} en sevdiği öğretmeni hangi dersindendi?
{ın} hayatındaki en cesur hareketi neydi?
{ın} asla cesaret edemeyeceği şey ne?
{} hangi oyunda hile yapar?
{} kaybedince ne yapar?
{} kazanınca ne yapar?
{ın} en sevdiği türkü ya da eski şarkı hangisi?
{ın} gizlice sevdiği ama söylemeye utandığı şey ne?
{} evinin bir odasını neye çevirmek ister?
{} bir anahtarlık alsa üstünde ne yazardı?
{ın} tişörtüne yazdıracağı söz ne?
{ın} hayat felsefesi ne?
{} yüz yaşına girse sırrını ne diye anlatır?
{a} göre mükemmel gün nasıl biter?
{a} göre dünyanın en güzel yemeği ne?
{a} göre en abartılan şey ne?
{a} göre bu odadaki en komik kişi kim?
{a} rüşvet verilse ne işe yarar?
{ı} evden çıkmaya ne ikna eder?
{ı} bir konsere götürecek olsan kimin konseri olmalı?
{ı} en iyi anlatan hava durumu hangisi?
{} bir yiyecek olsa hangisi olurdu?
`;
