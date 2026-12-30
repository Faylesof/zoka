// "Kim bilir?" modunun soruları. {} ad, {ın} {a} {ı} ada gelen ek. Cevabı oyuncu yazar.
const KISISEL = `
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
{} zaman makinesi olsa hangi zamana gider?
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
{ın} en sevdiği çizgi film hangisi?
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
{ın} arkadaşlarında en sevdiği özellik ne?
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
{} hangi hayvanı evde beslemek isterdi?
{} hangi hayvanla konuşabilmek ister?
{} hangi hayvanın sesini en iyi taklit eder?
{} hangi çizgi filmin içinde yaşamak ister?
{} hangi filmin başrolünde oynamak ister?
{} hangi kitabın kahramanıyla çay içmek ister?
{} hangi masalın sonunu değiştirmek ister?
{} hangi spor dalında olimpiyata katılmak ister?
{} hangi yarışmayı kesin kazanır?
{} hangi yarışmada sonuncu olur?
{} hangi rekoru kırabilir?
{} hangi dünya mutfağını sonsuza kadar yiyebilir?
{} hangi yiyeceği ilk kez tadınca şaşırdı?
{} hangi yemeği pişirmeyi bir türlü öğrenemedi?
{} hangi yemeğin kokusunu uzaktan tanır?
{} hangi yemeği herkesten iyi yaptığını düşünür?
{} hangi ev işini severek yapar?
{} hangi ev işini başkasına yıkar?
{} hangi eşyasını kimseye ödünç vermez?
{} hangi eşyayı almak için aylarca para biriktirir?
{} hangi eşyayla konuşur?
{} hangi eski alışkanlığını özlüyor?
{} hangi modanın geri gelmesini ister?
{} hangi modayı hiç anlamadı?
{} hangi şarkıyı duyunca hemen kanalı değiştirir?
{} hangi şarkıda yerinde duramaz?
{} hangi şarkının sözlerini hep yanlış söyler?
{} hangi sesi alarm yapsa hemen uyanır?
{} hangi saatte en enerjik olur?
{} hangi saatte acıkır?
{} hangi mesleği asla seçmez?
{} hangi mesleğin kıyafetini giymek ister?
{} hangi sokak yemeğine hayır diyemez?
{} hangi tatlıyı kimseyle paylaşmaz?
{} hangi şehirde bir yıl yaşamak ister?
{} hangi ülkenin yemeklerini denemek ister?
{} hangi tarihi olayı kendi gözüyle görmek ister?
{} hangi mucitle tanışmak ister?
{} hangi oyunda kimseye yenilmez?
{} hangi oyunun kurallarını bir türlü anlamadı?
{} hangi derste en çok uyukladı?
{} hangi derste yıldız öğrenciydi?
{} hangi okul gezisini unutamıyor?
{} hangi sporu sadece televizyondan izler?
{} hangi kıyafetin içinde kendini kral gibi hisseder?
{} hangi kıyafeti yıllardır atamıyor?
{} hangi kokuyu duyunca çocukluğunu hatırlar?
{} hangi konuda herkese öğüt verir?
{} hangi konuda ikna edilmesi imkansızdır?
{} hangi konuda çabuk pes eder?
{} hangi böcekten en çok kaçar?
{} hangi uygulamayı silse hayatı kolaylaşır?
{} hangi emojiyi hiç kullanmaz?
{} hangi çocuk oyununu hâlâ oynamak ister?
{} hangi iki yemeği birlikte yer de herkes şaşırır?
{} sabahları kaçta kalkmak ister?
{} bir oturuşta kaç dilim pizza yiyebilir?
{} bir günde en çok kaç bardak çay içmiştir?
{} kaç saat telefonsuz durabilir?
{} evden çıkmak için kaç dakikada hazırlanır?
{} geç kalınca kaç dakika kaldığını söyler?
{} kaç yaşında ehliyet almak istedi ya da aldı?
{ın} kaç çift ayakkabısı var?
{ın} telefonunda yaklaşık kaç fotoğraf var?
{ın} en uzun uykusu kaç saat sürdü?
{ın} şanslı sayısı kaç?
{ın} ayakkabı numarası kaç?
{} mutfakta nasıl biridir?
{} tatilde nasıl biridir?
{} uykudan yeni uyanınca nasıl biridir?
{} oyunda kaybederken nasıl biridir?
{} alışverişte nasıl biridir?
{} direksiyon başında nasıl biridir?
{} kalabalıkta nasıl biridir?
{} yumurtayı nasıl sever?
{} makarnayı nasıl sever?
{} çayını kaç şekerli içer?
{} patatesi en çok nasıl sever?
{} ekmeğin en çok neresini sever?
{} karpuzu neyle yer?
{} simidin yanında ne ister?
{} köftenin yanında ne ister?
{} balığın yanında ne ister?
{} dürümünde neyi istemez?
{} hamburgerinden neyi çıkarttırır?
{} patates kızartmasını neye batırır?
{} patlamış mısırın üstüne ne koyar?
{} film gecesinde ne hazırlar?
{} kışın eve gelince ilk ne içer?
{} yazın serinlemek için ne yapar?
{} pikniğe geç kalsa ne bahane bulur?
{} spor salonuna yazılsa kaç gün dayanır?
{} dağ başında kalsa ateşi nasıl yakar?
{} balık tutmaya gitse ne yakalar?
{} tarlada çalışsa hangi işi seçer?
{} bir çiftliği olsa kaç hayvan besler?
{} bir çiftliği olsa ilk hangi hayvanı alır?
{} kendi müzesini açsa içinde ne sergiler?
{} bir kursa öğretmen olsa ne öğretir?
{} radyoda program yapsa konusu ne olur?
{} video kanalı açsa ne çeker?
{} bir gün gazeteci olsa kiminle röportaj yapar?
{} bir oyuncakçıda bir saat kilitli kalsa neyle oynar?
{} bir markette gece kilitli kalsa ilk hangi reyona gider?
{} bir müzede gece kalsa neyi inceler?
{} bir kütüphanede kilitli kalsa ne okur?
{} bir mutfakta tek malzemeyle yaşasa neyi seçer?
{} ömür boyu tek içecek seçse ne olur?
{} ömür boyu tek renk giyse hangisini seçer?
{} ömür boyu tek film izlese hangisini seçer?
{} ömür boyu tek şarkı dinlese hangisini seçer?
{} ömür boyu tek mevsim yaşasa hangisini seçer?
{} bir günü tekrar yaşayacak olsa hangi günü seçer?
{} bir haftalığına bir hayvana dönüşse hangisini seçer?
{} bir duvarı boyasa ne resmi yapar?
{} kumdan kale yarışmasında ne yapar?
{} kardan adamının burnuna ne koyar?
{} karnavala hangi kostümle katılır?
{} kostüm partisine ne giyip gelir?
{} bir ünlünün evine misafir olsa ilk neye bakar?
{} bir gemide kaptan olsa rotayı nereye çevirir?
{} bir helikopteri olsa ilk nereye iner?
{} bir zaman makinesinde düğmeye yanlış bassa nereye gider?
{} aya gitse oradan ne getirir?
{} mars'ta ev kursa neyi özler?
{} uzayda ilk ne yemek ister?
{} denizin dibinde ne bulmak ister?
{} hazine haritası bulsa kime gösterir?
{} define bulsa ilk kime haber verir?
{} lambadan çıkan cine ilk ne sorar?
{} kristal kürede neyi görmek ister?
{} fal baktırsa ne duymak ister?
{} bir robotla arkadaş olsa ona ne öğretir?
{} evdeki eşyalar konuşsa ona ilk hangisi kızar?
{ın} yatağı konuşsa ona ne derdi?
{ın} telefonu konuşsa ona ne derdi?
{ın} buzdolabı konuşsa ona ne derdi?
{ın} ayakkabıları konuşsa ona ne derdi?
{ın} aynası konuşsa ona ne derdi?
{ın} çalar saati konuşsa ona ne derdi?
{} televizyon kumandasını ele geçirince ne açar?
{} yolculukta müziği seçerse ne çalar?
{} toplu fotoğrafta nerede durur?
{} oyun gecesinde hangi oyunu önerir?
{} takım kurulurken kaçıncı seçilir?
{} saklambaçta nereye saklanır?
{} sessiz sinemada en zor neyi anlatır?
{} isim şehir oyununda hangi harfte tıkanır?
{} bilmece sorulunca ne yapar?
{} fıkra anlatırken ne yapar?
{} şaka yapılınca ne yapar?
{} gıdıklanınca ne yapar?
{} övülünce ne yapar?
{} heyecanlanınca ne yapar?
{} çok gülünce ne yapar?
{} acelesi olunca ne yapar?
{} karar veremeyince ne yapar?
{} yeni biriyle tanışınca ilk ne sorar?
{} bir konuyu bilmeyince ne yapar?
{} sır saklaması istenince ne yapar?
{} yardım istenince ne der?
{} özlediği birini görünce ne yapar?
{} yabancı bir ülkede ilk hangi kelimeyi öğrenir?
{} turistlere şehrinde ilk nereyi gezdirir?
{} misafirine hangi yemeği yapar?
{} köyde bir ay kalsa en çok neyi sever?
{} çok eski bir devirde yaşasa ne iş yapar?
{} osmanlı döneminde yaşasa ne iş yapar?
{} mağara adamı olsa duvara ne çizer?
{} şövalye olsa kalkanına ne çizdirir?
{} korsan gemisinde hangi görevi alır?
{} bir masalda hangi rolü oynar?
{} bir dizide hangi rolü oynar?
{} bir çizgi filmde hangi sesi seslendirir?
{} filminin afişinde nasıl poz verir?
{} oscar alsa ilk kime teşekkür eder?
{} sahneye çıksa hangi yeteneğini gösterir?
{} yemek yarışmasına katılsa ne pişirir?
{} bilgi yarışmasında hangi konuda takılır?
{} koşu yarışında nasıl bitirir?
{} yetenek yarışmasında jüri ona ne der?
{ı} sabah yataktan ne kaldırır?
{ı} en kolay kim güldürür?
{ı} en çok hangi haber sevindirir?
{ı} en çok hangi soru sıkar?
{ı} en çok hangi işi yaparken görürsün?
{ı} kışın en çok nerede bulursun?
{ı} yazın en çok nerede bulursun?
{ı} bir partide nerede bulursun?
{ı} bir kitapçıda hangi rafta bulursun?
{ı} bir alışveriş merkezinde hangi dükkanda bulursun?
{ı} hangi yemek kokusu eve koşturur?
{ı} hangi hayvan en çok korkutur?
{ı} hangi hediye hayal kırıklığına uğratır?
{ı} hangi şaka her seferinde güldürür?
{ı} hangi spor en çok yorar?
{a} doğum gününde nasıl bir pasta alınmalı?
{a} bir günlüğüne hangi iş verilmeli?
{a} hangi ödül verilmeli?
{a} hangi konuda soru sorulmaz?
{a} hangi konuda güvenilir?
{a} hangi görev asla verilmemeli?
{a} bir madalya verilse üstünde ne yazar?
{a} en çok hangi renk yakışır?
{a} en çok hangi şapka yakışır?
{a} hangi süper güç yakışır?
{a} yeni bir lakap takılsa ne olur?
{a} en çok sorulan soru ne?
{a} bir çuval patates verilse ne yapar?
{a} sınırsız dondurma verilse kaç top yer?
{a} bir boya kutusu verilse ilk neyi boyar?
{a} bir megafon verilse ne diye bağırır?
{a} bir gün boyunca trafik polisliği verilse ilk kimi durdurur?
{a} bir reklam panosu verilse üstüne ne yazar?
{a} boş bir oda verilse içine ilk ne koyar?
{a} bir bilet verilse hangi maça gider?
{a} bir teleskop verilse ilk neye bakar?
{a} çekiç verilse ilk neyi tamir eder?
{a} bir saatlik radyo yayını verilse ilk hangi şarkıyı çalar?
{ı} ormanda bir ayı kovalasa ne yapar?
{ı} bir kaz kovalasa nereye kaçar?
{ı} uzaylılar kaçırsa gemide ilk neyi sorar?
{ı} televizyona çıkarsalar ne anlatır?
{ı} bir arı kovalasa ne yapar?
{ı} heykel yapsalar hangi pozda dururdu?
{ı} çizgi film yapsalar en belirgin özelliği ne olurdu?
{ı} bir kelimeyle tarif etsen ne dersin?
{ı} bir sesle tarif etsen hangi ses olur?
{ı} hangi böreğin kokusu mutfağa çeker?
{ı} hangi oyunda yenmek imkansız?
{} pijamayla en uzak nereye kadar gitti?
{} gece mutfağa inince ışığı açmadan ne arar?
{} üç dilek hakkının sonuncusunu neye harcar?
{} bir gün boyunca konuşmama oyununu kaç dakikada kaybeder?
{} yürüyen merdivende ne yapar?
{} asansörde aynaya bakınca ne yapar?
{} döner kapıya girince ne yapar?
{} kaydırak görünce ne yapar?
{} salıncakta ne kadar yükseğe çıkar?
{} trambolinde ne yapar?
{} su savaşında kimi hedef alır?
{} kar topu savaşında nereye saklanır?
{} yastık savaşında nasıl bir taktik uygular?
{} uçurtmasının şeklini ne yapar?
{} balondan hayvan yapsa hangisini yapar?
{} oyun hamurundan ne yapar?
{} kağıt katlayınca ortaya ne çıkar?
{} yapboz yaparken nereden başlar?
{} legolardan ne inşa eder?
{} bir ağaç ev yapsa içine ne koyar?
{} bir tünel kazsa nereye çıkmak ister?
{} bir köprüye isim verse ne der?
{} bir sokağa isim verse ne der?
{} bir yıldıza kimin adını verir?
{} bir günlüğüne heykel gibi donsa nerede durur?
{} bir masanın altına neden girer?
{} bir şapkadan tavşan yerine ne çıkarır?
{} sihirbaz olsa ilk neyi yok eder?
{} palyaço olsa hangi numarayı yapar?
{} cambaz olsa ipte ne taşır?
{} aşçı olsa menünün ilk yemeği ne olur?
{} garson olsa ilk ne döker?
{} berber olsa ilk müşterisine ne yapar?
{} terzi olsa ne diker?
{} fırıncı olsa hangi ekmeği çıkarır?
{} manav olsa en çok ne satar?
{} kütüphaneci olsa gürültü yapana ne der?
{} bekçi olsa gece ne yapar?
{} postacı olsa hangi mektubu merak eder?
{} makinist olsa treni nereye sürer?
{} arkeolog olsa ne bulmak ister?
{} ressam olsa neyi çizer?
{} şair olsa ne hakkında şiir yazar?
{} besteci olsa şarkısının konusu ne olur?
{} moda tasarımcısı olsa ne tasarlar?
{} mimar olsa nasıl bir ev çizer?
{} çiftçi olsa ne eker?
{} arıcı olsa balını kime verir?
{} çoban olsa koyunlarına ne anlatır?
{} balıkçı olsa teknede ne yer?
{} spiker olsa hangi haberi verirken güler?
{} yorumcu olsa maçta en çok ne der?
{} öğretmen olsa ödev yapmayana ne der?
{} kaptan olsa anonsta ne söyler?
{} otobüs şoförü olsa hangi müziği açar?
{} taksici olsa müşteriye ne anlatır?
{} rehber olsa turistlere ne uydurur?
{} çevirmen olsa hangi kelimeyi çeviremez?
{} hayatında bir şarkı çalsa sabahları hangisi olur?
{} odaya girince hangi müzik çalsın ister?
{} evin hangi köşesine kimseyi oturtmaz?
{} balkonda oturunca ne izler?
{} pencereden bakınca ilk neyi kontrol eder?
{} çay demlerken ne yapar?
{} yemek beklerken ne yapar?
{} otobüs beklerken ne yapar?
{} doktor sırası beklerken ne yapar?
{} film başlamadan önce ne yapar?
{} yemekten sonra hemen ne ister?
{} bayram sabahı ilk ne yer?
{} iftar sofrasında ilk neye uzanır?
{} açık büfede tabağına ilk ne koyar?
{} açık büfede kaç kez sıraya girer?
{} düğün yemeğinde ilk neyi arar?
{} pastanın en çok hangi yerini ister?
{} tavuğun hangi parçasını kapar?
{} tencerenin dibinde ne kalınca kaşıklar?
{} dolapta ne görünce kimseye haber vermez?
{} acı yiyince ne yapar?
{} ekşi yiyince ne yapar?
{} limonlu bir şey yiyince yüzü neye benzer?
{} yemek yaparken mutfağı neye çevirir?
{} tarifte yazanı unutunca yerine ne koyar?
{} bulmaca çözerken nerede takılır?
{} satrançta en çok hangi taşı kaybeder?
{} okeyde beklediği taş gelmeyince ne der?
{} tavlada kötü zar atınca ne der?
{} bowlingde topu nereye atar?
{} bilardoda ne yapar?
{} dart atınca nereyi vurur?
{} penaltı atsa top nereye gider?
{} kaleci olsa ne yapar?
{} buz pateninde kaç dakika ayakta kalır?
{} kayak yapmaya kalksa nerede durur?
{} ata binse atı ona ne der?
{} deveye binse ne der?
{} yogada en çok hangi harekette zorlanır?
{} maratonun kaçıncı kilometresinde durur?
{} yüzme yarışında kıyıya nasıl çıkar?
{} dans yarışmasında jüriden kaç puan alır?
{} fotoğraf yarışmasına neyin fotoğrafını yollar?
{} arkadaşlarına not bıraksa ne yazar?
{} evin duvarına tek bir söz assa ne yazar?
{} okul panosuna ne yazardı?
{} günlüğünün ilk sayfasına ne yazar?
{} hayvanlara oy hakkı verse hangisini başkan yapar?
{} dünyadaki herkese aynı anda tek cümle söylese ne der?
{} bir günü yirmi beş saat yapsa fazladan saatte ne yapar?
{} haftaya sekizinci bir gün eklese adını ne koyar?
{} gökyüzünün rengini değiştirse ne yapar?
{} yağmur yerine gökten ne yağsın ister?
{} musluktan su yerine ne aksın ister?
{ın} en sevdiği çorba hangisi?
{ın} en sevdiği meyve hangisi?
{ın} en sevdiği sebze hangisi?
{ın} en sevdiği salata hangisi?
{ın} en sevdiği peynir çeşidi hangisi?
{ın} en sevdiği sandviç hangisi?
{ın} en sevdiği kebap hangisi?
{ın} en sevdiği hamburger sosu hangisi?
{ın} en sevdiği çikolata hangisi?
{ın} en sevdiği cips çeşidi hangisi?
{ın} en sevdiği kuruyemiş hangisi?
{ın} en sevdiği reçel hangisi?
{ın} en sevdiği pasta hangisi?
{ın} en sevdiği soğuk içecek hangisi?
{ın} en sevdiği baharat hangisi?
{ın} en sevdiği sokak lezzeti hangisi?
{ın} en sevdiği börek çeşidi hangisi?
{ın} en sevdiği şekerleme hangisi?
{ın} en sevdiği kurabiye hangisi?
{ın} en sevdiği dolma çeşidi hangisi?
{ın} en sevdiği meze hangisi?
{ın} en sevdiği renk hangisi?
{ın} en sevdiği sayı hangisi?
{ın} en sevdiği harf hangisi?
{ın} en sevdiği ay hangisi?
{ın} en sevdiği haftanın günü hangisi?
{ın} en sevdiği çiçek hangisi?
{ın} en sevdiği ağaç hangisi?
{ın} en sevdiği şehir hangisi?
{ın} en sevdiği film türü hangisi?
{ın} en sevdiği film karakteri hangisi?
{ın} en sevdiği masal hangisi?
{ın} en sevdiği kitap hangisi?
{ın} en sevdiği müzik türü hangisi?
{ın} en sevdiği müzik grubu hangisi?
{ın} en sevdiği komedyen kim?
{ın} en sevdiği spor dalı hangisi?
{ın} en sevdiği futbolcu kim?
{ın} en sevdiği masa oyunu hangisi?
{ın} en sevdiği kart oyunu hangisi?
{ın} en sevdiği telefon oyunu hangisi?
{ın} en sevdiği tarihi yer hangisi?
{ın} en sevdiği ayakkabısı hangisi?
{ın} en sevdiği oyuncağı hangisi?
{ın} en sevdiği gezegen hangisi?
{ın} en sevdiği süper kahraman hangisi?
{ın} en sevdiği kötü film karakteri hangisi?
{ın} en sevdiği atasözü hangisi?
{ın} en sevdiği tekerleme hangisi?
{ın} en sevdiği dondurma üstü sosu hangisi?
{ın} en sevdiği tost malzemesi hangisi?
{ın} en sevdiği pijama hangisi?
{ın} en sevdiği koltuk hangisi?
{ın} en sevdiği bardak hangisi?
{ın} en sevdiği reklam müziği hangisi?
{ın} en sevdiği dizi karakteri hangisi?
{ın} en sevdiği ders saati hangisi?
{ın} en sevdiği lunapark aleti hangisi?
{ın} en sevdiği park hangisi?
{} bir içecek olsa hangisi olurdu?
{} bir şarkı olsa hangisi olurdu?
{} bir çizgi film karakteri olsa hangisi olurdu?
{} bir film olsa hangisi olurdu?
{} bir araç olsa hangisi olurdu?
{} bir mobilya olsa hangisi olurdu?
{} bir mutfak aleti olsa hangisi olurdu?
{} bir hava olayı olsa hangisi olurdu?
{} bir müzik aleti olsa hangisi olurdu?
{} bir masal kahramanı olsa hangisi olurdu?
{} bir telefon uygulaması olsa hangisi olurdu?
{} bir bina olsa hangisi olurdu?
{} bir ders olsa hangisi olurdu?
{} bir kuş olsa hangisi olurdu?
{} bir böcek olsa hangisi olurdu?
{} elektrikler kesilince ilk ne yapar?
{} otobüsü kaçırınca ilk ne yapar?
{} yemeği yakınca ilk ne yapar?
{} interneti kesilince ilk ne yapar?
{} şarjı yüzde bire düşünce ilk ne yapar?
{} eve hırsız girdiğini sanınca ilk ne yapar?
{} maaşını alınca ilk ne yapar?
{} tatil sabahı uyanınca ilk ne yapar?
{} yanlış otobüse binince ilk ne yapar?
{} anahtarını evde unutunca ilk ne yapar?
{} komşusu gürültü yapınca ilk ne yapar?
{} odasında örümcek görünce ilk ne yapar?
{} suyu kesilince ilk ne yapar?
{} sürpriz misafir gelince ilk ne yapar?
{} yolda para bulunca ilk ne yapar?
{} telefonunu bulamayınca ilk ne yapar?
{} uçağı rötar yapınca ilk ne yapar?
{} saçı istediği gibi olmayınca ilk ne yapar?
{} restoranda yanlış yemek gelince ilk ne yapar?
{} asansör bozulunca ilk ne yapar?
{} çok acıkınca ilk ne yapar?
{} uykusu kaçınca ilk ne yapar?
{} kabus görünce ilk ne yapar?
{} otele girince ilk ne yapar?
{} yeni bir şehre varınca ilk ne yapar?
{} denizi görünce ilk ne yapar?
{} kar yağınca ilk ne yapar?
{} sıcaktan bunalınca ilk ne yapar?
{} ayağını sehpaya çarpınca ilk ne yapar?
{} hapşırınca ilk ne yapar?
{} hıçkırık tutunca ilk ne yapar?
{} ağzı yanınca ilk ne yapar?
{} ütü yaparken sıkılınca ilk ne yapar?
{} trafikte sıkışınca ilk ne yapar?
{} yarışma kazanınca ilk ne yapar?
{} bir ünlüyle karşılaşınca ilk ne yapar?
{} kameranın kendisini çektiğini fark edince ilk ne yapar?
{} adını unuttuğu biriyle karşılaşınca ilk ne yapar?
{} el salladığı kişi yabancı çıkınca ilk ne yapar?
{} bilmediği numara arayınca ilk ne yapar?
{} toplantıda uykusu gelince ilk ne yapar?
{} marketin indirim günü gelince ilk ne yapar?
{} kasada cüzdanını bulamayınca ilk ne yapar?
{} fotoğrafta kötü çıkınca ilk ne yapar?
{} bir şakaya kimse gülmeyince ilk ne yapar?
{} çorabının delik olduğunu fark edince ilk ne yapar?
{} ayakkabısı ıslanınca ilk ne yapar?
{} saçına kuş pisleyince ilk ne yapar?
{} dondurması yere düşünce ilk ne yapar?
{} çayı soğuyunca ilk ne yapar?
{} son dilim pizzayı görünce ilk ne yapar?
{} tuttuğu takım gol atınca ilk ne yapar?
{} tuttuğu takım yenilince ilk ne yapar?
{} dizinin sonu kötü bitince ilk ne yapar?
{} kitabın son sayfasına gelince ilk ne yapar?
{} bir bebek ağlamaya başlayınca ilk ne yapar?
{} sokak köpeği peşine takılınca ilk ne yapar?
{} evde fare görünce ilk ne yapar?
{} gece garip bir ses duyunca ilk ne yapar?
{} lunaparka girince ilk ne yapar?
{} bisikletin zinciri atınca ilk ne yapar?
{} arabası çalışmayınca ilk ne yapar?
{} benzin bitince ilk ne yapar?
{} yolda kaybolunca ilk ne yapar?
{} sınav sonucunu öğrenince ilk ne yapar?
{} iş görüşmesine girince ilk ne yapar?
{} sahneye çağrılınca ilk ne yapar?
{} doğum günü sürprizi yapılınca ilk ne yapar?
{} hediye paketini açınca ilk ne yapar?
{} hediyeyi beğenmeyince ilk ne yapar?
{} bilgisayarı donunca ilk ne yapar?
{} şifresini unutunca ilk ne yapar?
{} yanlış gruba mesaj atınca ilk ne yapar?
{} üstüne kahve dökülünce ilk ne yapar?
{} pantolonunun fermuarını açık bulunca ilk ne yapar?
{} hava bir anda soğuyunca ilk ne yapar?
{} akşam yemeğinde sevmediği yemek çıkınca ilk ne yapar?
{} tatlı tabağı ortaya gelince ilk ne yapar?
{} kuyrukta önüne geçilince ilk ne yapar?
{} berberden çıkınca ilk ne yapar?
{} yeni telefon alınca ilk ne yapar?
{} evini toplaması gerekince ilk ne yapar?
{} pazartesi sabahı uyanınca ilk ne yapar?
{} cuma akşamı gelince ilk ne yapar?
{} bir bardak kırınca ilk ne yapar?
{} bir çiçek hediye gelince ilk ne yapar?
{} oyunda sona kalınca ilk ne yapar?
{} dans pistine çekilince ilk ne yapar?
{} mikrofonu eline alınca ilk ne yapar?
{} kedi kucağına oturunca ilk ne yapar?
{} kral olsa ilk ne yapar?
{} belediye başkanı olsa ilk ne yapar?
{} okul müdürü olsa ilk ne yapar?
{} hakem olsa ilk ne yapar?
{} doktor olsa ilk ne yapar?
{} pilot olsa ilk ne yapar?
{} uzay gemisi kaptanı olsa ilk ne yapar?
{} televizyon sunucusu olsa ilk ne yapar?
{} dizi yönetmeni olsa ilk ne yapar?
{} büyücü olsa ilk ne yapar?
{} korsan olsa ilk ne yapar?
{} dev olsa ilk ne yapar?
{} karınca kadar küçük olsa ilk ne yapar?
{} kedi olsa ilk ne yapar?
{} balık olsa ilk ne yapar?
{} çok zengin olsa ilk ne yapar?
{} hava durumu sunucusu olsa ilk ne yapar?
{} hayvanat bahçesi müdürü olsa ilk ne yapar?
{} çikolata fabrikasının sahibi olsa ilk ne yapar?
{} dondurma arabasının sahibi olsa ilk ne yapar?
{} milli takım teknik direktörü olsa ilk ne yapar?
{} dedektif olsa ilk ne yapar?
{} astronot olsa ilk ne yapar?
{} robot olsa ilk ne yapar?
{} kardan adam olsa ilk ne yapar?
{} beş yaşında olsa ilk ne yapar?
{} yüz yaşında olsa ilk ne yapar?
{} dünyanın en uzun insanı olsa ilk ne yapar?
{} dünyadaki son insan olsa ilk ne yapar?
{} tek boynuzlu at olsa ilk ne yapar?
{} ninja olsa ilk ne yapar?
{} vampir olsa ilk ne yapar?
{} padişah olsa ilk ne yapar?
{} çöle giderken yanına mutlaka ne alır?
{} uzaya giderken yanına mutlaka ne alır?
{} kampa giderken yanına mutlaka ne alır?
{} pikniğe giderken yanına mutlaka ne alır?
{} plaja giderken yanına mutlaka ne alır?
{} maça giderken yanına mutlaka ne alır?
{} uzun bir tren yolculuğunda yanına mutlaka ne alır?
{} dağa tırmanırken yanına mutlaka ne alır?
{} uçakta yanına mutlaka ne alır?
{} kar tatiline giderken yanına mutlaka ne alır?
{} köye giderken yanına mutlaka ne alır?
{} sinemaya giderken yanına mutlaka ne alır?
{} hazine aramaya giderken yanına mutlaka ne alır?
{} ormanda kaybolacağını bilse yanına mutlaka ne alır?
{} bir hafta su altında yaşayacak olsa yanına mutlaka ne alır?
{} bir teknesi olsa adını ne koyar?
{} bir kahve dükkanı açsa adını ne koyar?
{} bir müzik grubu kursa adını ne koyar?
{} bir papağanı olsa adını ne koyar?
{} bir gezegen keşfetse adını ne koyar?
{} kendi parfümünü çıkarsa adını ne koyar?
{} bir futbol takımı kursa adını ne koyar?
{} yeni bir yemek icat etse adını ne koyar?
{} bir ada satın alsa adını ne koyar?
{} bir atı olsa adını ne koyar?
{} robotunun adını ne koyar?
{} bir dergi çıkarsa adını ne koyar?
{} kendi televizyon kanalını kursa adını ne koyar?
{} bir lunapark açsa adını ne koyar?
{} yeni bir dondurma çeşidinin adını ne koyar?
{} arabasının adını ne koyar?
{} bir dinozoru olsa adını ne koyar?
{} bir kasırganın adını ne koyar?
{} uzay gemisinin adını ne koyar?
{} bir çiçek türü bulsa adını ne koyar?
{a} göre en gereksiz ev eşyası ne?
{a} göre en zor ev işi ne?
{a} göre en sıkıcı spor hangisi?
{a} göre en güzel ses ne?
{a} göre en kötü koku ne?
{a} göre en iyi film atıştırmalığı ne?
{a} göre en rahat giysi ne?
{a} göre en komik kelime ne?
{a} göre en zor meslek hangisi?
{a} göre en eğlenceli meslek hangisi?
{a} göre en iyi hediye ne?
{a} göre en kötü hediye ne?
{a} göre en gereksiz icat ne?
{a} göre en önemli icat ne?
{a} göre en lezzetli kahvaltılık ne?
{a} göre en garip hayvan hangisi?
{a} göre en tatlı hayvan hangisi?
{a} göre en korkunç hayvan hangisi?
{a} göre en iyi yolculuk yemeği ne?
{a} göre en sinir bozucu ses ne?
{a} göre en güzel çocuk oyunu ne?
{a} göre en iyi uyku pozisyonu ne?
{a} göre en kötü pizza malzemesi ne?
{a} göre en çabuk biten şey ne?
{a} göre en uzun süren şey ne?
{a} göre en güzel mevsim meyvesi hangisi?
{a} göre iyi bir arkadaşın ilk özelliği ne?
{a} göre iyi bir şakanın sırrı ne?
{a} göre iyi bir tatilin olmazsa olmazı ne?
{a} göre başarılı olmanın sırrı ne?
{a} göre mutlu bir evin sırrı ne?
{a} göre çayın yanına en çok yakışan şey ne?
{a} göre pilavın yanına en çok yakışan şey ne?
{a} göre yağmurlu günde yapılacak en iyi şey ne?
{a} göre karlı günde yapılacak en iyi şey ne?
{a} göre pazartesinin en kötü yanı ne?
{a} göre büyümenin en kötü yanı ne?
{a} göre çocuk olmanın en güzel yanı ne?
{a} göre köyde yaşamanın en güzel yanı ne?
{a} göre şehirde yaşamanın en kötü yanı ne?
{a} göre en iyi süper güç ne?
{a} göre en işe yaramaz süper güç ne?
{a} göre dünyanın en güzel manzarası ne?
{ın} sabahları ilk içtiği şey ne?
{ın} yatmadan önce yaptığı son şey ne?
{ın} ders çalışırken vazgeçemediği şey ne?
{ın} arabada en çok dinlediği şarkı hangisi?
{ın} temizlik yaparken dinlediği müzik ne?
{ın} en çok izlediği video türü ne?
{ın} en uzun süre taktığı aksesuar ne?
{ın} en eski kıyafeti ne?
{ın} en çok giydiği renk ne?
{ın} en pahalı eşyası ne?
{ın} en değerli eşyası ne?
{ın} masasında hep duran şey ne?
{ın} en çok kaybettiği eşya ne?
{ın} en çok kırdığı eşya ne?
{ın} en çok biriktirdiği şey ne?
{ın} çocukken biriktirdiği şey ne?
{ın} çocukken en çok korktuğu şey ne?
{ın} çocukken en sevdiği oyuncak ne?
{ın} çocukken yemediği yemek ne?
{ın} çocukken en çok izlediği program ne?
{ın} çocukken harçlığıyla aldığı ilk şey ne?
{ın} çocukken kendine taktığı isim ne?
{ın} çocukken uydurduğu en komik hikaye ne?
{ın} çocukken inandığı en saçma şey ne?
{ın} ilkokulda en sevdiği etkinlik ne?
{ın} okul çantasında hep unuttuğu şey ne?
{ın} ilk öğrendiği yemek ne?
{ın} ilk gittiği konser hangisi?
{ın} ilk gittiği sinema filmi hangisi?
{ın} ilk uçak yolculuğunun durağı neresi?
{ın} ilk evcil hayvanı ne?
{ın} ilk bisikletinin rengi ne?
{ın} ilk kazandığı ödül ne?
{ın} ilk yaptığı iş ne?
{ın} en iyi yaptığı taklit ne?
{ın} en iyi yaptığı spor hangisi?
{ın} en iyi bildiği oyun hangisi?
{ın} en iyi ezberlediği şarkı hangisi?
{ın} en kötü yaptığı yemek ne?
{ın} en kötü çizdiği şey ne?
{ın} en kolay çizdiği şey ne?
{ın} en çok güldüğü film hangisi?
{ın} en çok korktuğu film hangisi?
{ın} en sıkıcı bulduğu film hangisi?
{ın} en son bitirdiği dizi hangisi?
{ın} en son okuduğu kitap hangisi?
{ın} en son aldığı kıyafet ne?
{ın} en son yaptığı spor hangisi?
{ın} en son gittiği restoranda yediği şey ne?
{ın} en son öğrendiği bilgi ne?
{ın} en son fotoğrafını çektiği şey ne?
{ın} en son tamir ettiği şey ne?
{ın} en son hediye ettiği şey ne?
{ın} en son attığı eski eşya ne?
{ın} öğle yemeğindeki vazgeçilmezi ne?
{ın} gece atıştırması ne?
{ın} piknikteki görevi ne?
{ın} mangaldaki görevi ne?
{ın} bayram temizliğindeki görevi ne?
{ın} kampta üstleneceği görev ne?
{ın} soygun filminde üstleneceği görev ne?
{ın} bir orkestrada çalacağı alet ne?
{ın} sirkte yapacağı gösteri ne?
{ın} yetenek yarışmasında yapacağı gösteri ne?
{ın} bir heykeli dikilse elinde tutacağı şey ne?
{ın} pul üzerindeki resminin altında yazacak söz ne?
{ın} bir günlük gazetede manşeti ne?
{ın} hayatını anlatan filmin adı ne?
{ın} hayatını anlatan filmin türü ne?
{ın} hayatını anlatan filmin müziği ne?
{ın} kendi şampuanının kokusu ne?
{ın} kendi dondurmasının tadı ne?
{ın} kendi burgerinin gizli malzemesi ne?
{ın} tarihte yazılacak buluşu ne?
{ın} icat etmek istediği alet ne?
{ın} evine kurmak istediği makine ne?
{ın} robotuna yaptıracağı ilk iş ne?
{ın} hayalindeki evin en önemli odası ne?
{ın} hayalindeki evin manzarası ne?
{ın} bahçesine dikeceği ilk ağaç ne?
{ın} balkonunda yetiştirmek istediği şey ne?
{ın} odasının duvarına asmak istediği poster ne?
{ın} hayalindeki tatilin ilk etkinliği ne?
{ın} gemiyle gitmek istediği ilk liman neresi?
{ın} trenle geçmek istediği yer neresi?
{ın} en merak ettiği ülke hangisi?
{ın} en merak ettiği hayvan hangisi?
{ın} en merak ettiği bilimsel konu ne?
{ın} en merak ettiği meslek hangisi?
{ın} öğrenmek istediği müzik aleti hangisi?
{ın} öğrenmek istediği dans hangisi?
{ın} öğrenmek istediği el işi ne?
{ın} öğrenmek istediği spor hangisi?
{ın} en sabırsız olduğu konu ne?
{ın} en sabırlı olduğu konu ne?
{ın} en titiz olduğu konu ne?
{ın} en dağınık olduğu yer neresi?
{ın} en çok ertelediği iş ne?
{ın} en çabuk bitirdiği iş ne?
{ın} en hızlı yediği yemek ne?
{ın} en yavaş yediği yemek ne?
{ın} bir oturuşta en çok yediği şey ne?
{ın} yemeğe eklediği gizli malzeme ne?
{ın} ekmeğin üstüne en çok sürdüğü şey ne?
{ın} salataya asla koymadığı şey ne?
{ın} çorbaya eklediği şey ne?
{ın} en tuhaf çorap deseni ne?
{ın} en komik şapkası ne?
{ın} en garip rüyası ne?
{ın} en komik telefon konuşması ne?
{ın} en komik yanlış anladığı söz ne?
{ın} en çok yanlış söylediği kelime ne?
{ın} en çok karıştırdığı iki şey ne?
{ın} en zor ezberlediği şey ne?
{ın} en kolay unuttuğu şey ne?
{ın} asla unutmadığı şey ne?
{ın} arkadaşlarına en çok sorduğu soru ne?
{ın} telefonu açınca söylediği ilk söz ne?
{ın} vedalaşırken en çok söylediği söz ne?
{ın} şaşırınca söylediği söz ne?
{ın} sevinince çıkardığı ses ne?
{ın} acelesi varken unuttuğu şey ne?
{ın} misafire ilk ikram ettiği şey ne?
{ın} misafirliğe giderken götürdüğü şey ne?
{ın} alışveriş listesinin ilk maddesi ne?
{ın} buzdolabında hiç eksik olmayan şey ne?
{ın} buzdolabında unutulup bozulan şey ne?
{ın} dolabının en arkasındaki şey ne?
{ın} çekmecesindeki en garip eşya ne?
{ın} cüzdanındaki en gereksiz kart ne?
{ın} anahtarlığındaki süs ne?
{ın} bilgisayarının masaüstünde duran dosyanın adı ne?
{ın} telefonunun zil sesi ne?
{ın} en çok kullandığı kısaltma ne?
{ın} en sevdiği selamlaşma şekli ne?
{ın} fotoğraf çekilirken yaptığı poz ne?
{ın} en sevdiği oturma şekli ne?
{ın} televizyon izlerken yaptığı ikinci iş ne?
{ın} kitap okurken yediği şey ne?
{ın} sinemada en sevdiği koltuk neresi?
{ın} konserde durduğu yer neresi?
{ın} maçta en çok bağırdığı söz ne?
{ın} oyun oynarken en çok söylediği söz ne?
`;
