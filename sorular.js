// Biçim: soru | doğru cevap | yem 1 | yem 2 | yem 3
// Doğru cevabın başka yazılışları "/" ile eklenir; ekranda ilki görünür.
const SORULAR = {
'Tuhaf ama gerçek': `
İskoçya'nın ulusal hayvanı nedir?|Tek boynuzlu at/unicorn/tekboynuz|Kızıl geyik|Altın kartal|Yaban kedisi
Nintendo 1889'da kurulduğunda ne üretiyordu?|Oyun kartı/iskambil/iskambil kağıdı/kart|Pirinç kâğıdı|Ahşap oyuncak|Şemsiye
Samsung 1938'de işe başladığında sattığı ürünlerden biri neydi?|Kurutulmuş balık/balık|İpek kumaş|Bisiklet lastiği|Gaz lambası
Balonlu naylon ilk olarak ne olsun diye icat edildi?|Duvar kâğıdı|Yatak örtüsü|Can yeleği|Sera örtüsü
Play-Doh oyun hamuru, oyuncak olmadan önce ne için kullanılıyordu?|Duvar kâğıdı temizlemek/duvar kağıdı temizleyicisi/duvar temizliği|Diş ölçüsü almak|Pencere yalıtmak|Heykel onarmak
Lamborghini spor otomobilden önce ne üretiyordu?|Traktör|Buzdolabı|Motosiklet|Asansör
WD-40'ın adındaki 40 neyi anlatır?|40. deneme/kırkıncı deneme/deneme sayısı|40 derecede çalışmasını|İçindeki 40 maddeyi|Mucidinin yaşını
Google'ın ilk adı neydi?|BackRub|WebCrab|FindIt|PageOne
Bluetooth adını kimden alır?|Bir Danimarka kralından/Danimarka kralı/kral/Harald Bluetooth|Bir diş hekiminden|Bir balina türünden|Mucidinin köpeğinden
Barbie bebeğin soyadı nedir?|Roberts|Miller|Mattel|Anderson
Dünyada marketlerden en çok çalınan yiyecek olarak bilinen ürün nedir?|Peynir|Çikolata|Ton balığı|Sakız
Pringles kutusunu tasarlayan Fredric Baur'un küllerinin bir kısmı neye konuldu?|Pringles kutusuna/Pringles kutusu/cips kutusu|Bir golf topuna|Bir kum saatine|Bir şarap şişesine
1830'larda ABD'de domates ketçabı ne olarak satılıyordu?|İlaç|Saç boyası|Metal parlatıcı|Böcek kovucu
İngilizcede flamingo sürüsüne verilen "flamboyance" adı ne anlama gelir?|Gösteriş|Dans|Pembelik|Dedikodu
Matrix filmindeki akan yeşil kodlar aslında neyden alınmıştır?|Suşi tariflerinden/suşi tarifi/yemek tarifi/suşi|Banka fişlerinden|Bir şiir kitabından|Tren tarifesinden
Hawaii pizzası hangi ülkede icat edildi?|Kanada|Hawaii|Avustralya|Filipinler
LEGO adı Dancada hangi ifadeden gelir?|İyi oyna/iyi oyunlar|Küçük tuğla|Birlikte kur|Renkli ev`,
'Hayvanlar': `
Ahtapotun kaç kalbi vardır?|3|2|5|8
Vombatın dışkısı hangi şekildedir?|Küp/kare|Yıldız|Halka|Spiral
Su samurları uyurken sürüklenmemek için ne yapabilir?|El ele tutuşur/el ele tutuşmak/birbirinin elini tutar|Taşa sarılır|Kuma gömülür|Kuyruğunu ısırır
Karidesin kalbi nerededir?|Kafasında/baş/başında|Kuyruğunda|Bacağında|Sırtında
Kelebekler tadı vücutlarının neresiyle alabilir?|Ayaklarıyla/ayak|Kanatlarıyla|Gözleriyle|Karınlarıyla
Kutup ayısının tüylerinin altındaki derisi ne renktir?|Siyah|Pembe|Beyaz|Gri
Tembel hayvanlar tuvaletlerini yapmak için ağaçtan yaklaşık ne sıklıkta iner?|Haftada bir|Günde bir|Ayda bir|Yılda iki kez
Kediler hangi tadı alamaz?|Tatlı|Ekşi|Acı|Umami
Parmak izi insanınkiyle karıştırılabilecek kadar benzeyen keseli hayvan hangisidir?|Koala|Kanguru|Opossum|Vallabi
Geri geri uçabilmesiyle ünlü kuş hangisidir?|Sinek kuşu/arı kuşu|Kırlangıç|Ebabil|Baykuş
Erkek Adelie penguenleri dişileri etkilemek için onlara ne getirir?|Çakıl taşı/taş/çakıl|Balık|Yosun|Tüy
At nalı yengecinin kanı ne renktir?|Mavi|Yeşil|Siyah|Mor
Denizatlarında yavruları kim taşır ve doğurur?|Erkek/baba|Sürünün en yaşlısı|Dişi|İkisi sırayla
İngilizcede karga sürüsüne verilen "murder" adı ne demektir?|Cinayet|Gece|Fırtına|Mahkeme
Yaşlanınca yeniden gençlik evresine dönebilen Turritopsis dohrnii ne tür bir canlıdır?|Denizanası|Kaplumbağa|Mercan|Semender
Zürafanın dili genellikle ne renktir?|Morumsu siyah/mor/siyah/koyu mor|Sarı|Açık pembe|Turuncu`,
'Coğrafya': `
Başkenti Ouagadougou olan ülke hangisidir?|Burkina Faso|Togo|Madagaskar|Çad
Resmî bir başkenti olmayan ada ülkesi hangisidir?|Nauru|Malta|Tuvalu|Palau
Denizaşırı topraklarıyla birlikte en çok saat dilimi kullanan ülke hangisidir?|Fransa|Rusya|ABD|İngiltere
Dünyada en çok adası olan ülke hangisidir?|İsveç|Endonezya|Filipinler|Yunanistan
Dünyada en çok gölü olan ülke hangisidir?|Kanada|Finlandiya|Rusya|Brezilya
Bayrağı dörtgen olmayan tek ülke hangisidir?|Nepal|Butan|Katar|Vatikan
Bayrağında AK-47 tüfeği bulunan ülke hangisidir?|Mozambik|Angola|Zimbabve|Küba
Sürekli akan bir nehri olmayan en büyük ülke hangisidir?|Suudi Arabistan|Libya|Moğolistan|Cezayir
Lihtenştayn dışında, yalnızca denize kıyısı olmayan ülkelerle çevrili diğer ülke hangisidir?|Özbekistan|Moğolistan|Bolivya|Slovakya
Türkiye'nin yüzölçümü en küçük ili hangisidir?|Yalova|Kilis|Bartın|Düzce
Avustralya'nın başkenti neresidir?|Canberra|Sidney|Melbourne|Perth
Tokyo'nun eski adı nedir?|Edo|Nara|Kyoto|Osaka
New York'un İngilizlerden önceki adı neydi?|Yeni Amsterdam/New Amsterdam|Yeni Londra|Manhattan Limanı|Hudson
Dünyanın en kuzeydeki bağımsız ülke başkenti hangisidir?|Reykjavik|Oslo|Helsinki|Stockholm
Eskişehir'in antik çağdaki adı nedir?|Dorylaion/Dorylaeum|Gordion|Kotiaion|Amorion
Bodrum'un antik çağdaki adı nedir?|Halikarnas/Halikarnassos|Knidos|Milet|Kaunos
Sahra kelimesi Arapçada ne anlama gelir?|Çöl|Sonsuz kum|Güneş|Susuzluk
Kazakistan'ın başkenti Astana'nın 2019-2022 arasındaki adı neydi?|Nur-Sultan/nur sultan|Almatı|Akmola|Yeni Turan`,
'Tarih': `
Avustralya ordusu 1932'de hangi hayvana karşı "savaş" açtı?|Emu|Kanguru|Tavşan|Timsah
Tarihin en kısa savaşı sayılan İngiltere-Zanzibar Savaşı yaklaşık ne kadar sürdü?|38 dakika|6 saat|3 gün|90 saniye
1919'da Boston sokaklarını basan ve insanları öldüren sel neyden oluşuyordu?|Melas/pekmez/şeker pekmezi|Bira|Süt|Zeytinyağı
Anlatılana göre Napolyon bir av partisinde hangi hayvanların saldırısına uğradı?|Tavşan/tavşanlar|Kaz|Keçi|Yaban domuzu
Herodot'a göre eski Mısır'da evin kedisi ölünce aile ne yapardı?|Kaşlarını tıraş ederdi/kaşlarını keserdi/kaşlarını kazırdı|Evi maviye boyardı|Bir ay süt içmezdi|Yeni kedi çalardı
Eski Romalılar dişlerini beyazlatmak için ne kullanırdı?|İdrar/sidik|Bal|İnci tozu|Limon kabuğu
IV. Murad tütünle birlikte hangi içeceği de yasakladı?|Kahve|Çay|Boza|Şerbet
Roma imparatoru Caligula'nın konsül yapmak istediği söylenen Incitatus kimdi?|Atı/at|Aşçısı|Berberi|Papağanı
Victor Lustig 1925'te hangi yapıyı hurda diye satmayı başardı?|Eyfel Kulesi|Londra Köprüsü|Özgürlük Heykeli|Pisa Kulesi
İbrahim Müteferrika'nın matbaasında basılan ilk kitap ne tür bir eserdi?|Sözlük/lügat/Vankulu Lügatı|Atlas|Yemek kitabı|Şiir kitabı
Lale Devri'nde bahçeleri aydınlatmak için hangi hayvanın sırtına mum dikilirdi?|Kaplumbağa|Tavus kuşu|Keçi|Kaz
1518'de Strazburg'da insanlar durduramadıkları hangi davranışa kapıldı?|Dans etmek/dans|Gülmek|Uyumak|Şarkı söylemek
Piri Reis'in 1513 haritası neyin üzerine çizilmiştir?|Ceylan derisi/deri|İpek|Papirüs|Bakır levha
Tarihte madenî parayı ilk basanlar olarak bilinen uygarlık hangisidir?|Lidyalılar/Lidya|Sümerler|Fenikeliler|Hititler
1912-1948 arasında olimpiyatlarda spor dışında hangi alanda madalya verildi?|Sanat|Satranç|Aşçılık|Marangozluk
1900 Paris Olimpiyatları'nda atıcılar hangi canlı hayvana ateş etti?|Güvercin|Bıldırcın|Ördek|Tavşan
Hezârfen Ahmed Çelebi'nin uçuşa başladığı söylenen yapı hangisidir?|Galata Kulesi|Kız Kulesi|Beyazıt Kulesi|Rumeli Hisarı`,
'Yeme içme': `
Yer fıstığı bitki olarak hangi gruba girer?|Baklagil/bakliyat|Kuruyemiş|Tahıl|Kök sebze
Bugünkü turuncu havuçtan önce yaygın yetiştirilen havuçlar ne renkti?|Mor|Mavi|Yeşil|Siyah
Kruvasanın atası sayılan "kipferl" hangi ülkeden gelir?|Avusturya|İtalya|Belçika|İsviçre
Vanilya hangi bitkinin meyvesinden elde edilir?|Orkide|Yasemin|Manolya|Akasya
Kişi başına en çok çay tüketen ülke hangisidir?|Türkiye|İngiltere|Çin|Hindistan
Kişi başına en çok kahve tüketen ülke olarak bilinen yer neresidir?|Finlandiya|İtalya|Brezilya|Kolombiya
Aztekler kakao çekirdeğini içecek yapmanın dışında ne olarak kullanırdı?|Para|Zar|Düğme|Mühür
Mısır mezarlarında binlerce yıllık örneği bulunan, bozulmayan yiyecek hangisidir?|Bal|Pirinç|Kurutulmuş et|Zeytin
Restoranlarda wasabi diye sunulan macun genellikle neyden yapılır?|Yaban turpu/bayır turpu|Yeşil biber|Hardal otu|Bezelye
Sezar salatası hangi ülkede icat edildi?|Meksika|İtalya|ABD|Fransa
Perde pilavı hangi ilimizle özdeşleşmiştir?|Siirt|Mardin|Kayseri|Bitlis
Cağ kebabı hangi ilimizle özdeşleşmiştir?|Erzurum|Kars|Bursa|Erzincan
Sardinya'nın casu marzu peynirinin içinde ne bulunur?|Canlı larva/larva/kurtçuk/kurt|Deniz yosunu|Karınca|Çam reçinesi
Güllaç yaprağının ana malzemesi nedir?|Mısır nişastası/nişasta|İrmik|Badem unu|Nohut unu
Höşmerim tatlısının ana malzemesi nedir?|Peynir/tuzsuz peynir|Kaymak|Kabak|Pirinç
Boza geleneksel olarak en çok hangi tahıldan yapılır?|Darı|Çavdar|Yulaf|Arpa
Çilek botanikte gerçek bir "üzümsü meyve" (berry) sayılmaz; herkesi şaşırtan hangi uzun meyve sayılır?|Muz|Armut|Ananas|İncir`,
'Bilim': `
Bir günü bir yılından uzun olan gezegen hangisidir?|Venüs|Merkür|Neptün|Uranüs
İnsan vücudundaki en küçük kemik hangisidir?|Üzengi|Çekiç|Serçe parmak kemiği|Kuyruk sokumu
Gözün, damarı olmadığı için oksijenini havadan alan bölümü hangisidir?|Kornea|Retina|İris|Göz bebeği
Astronotlar uzay yürüyüşünden sonra giysilerine sinen kokuyu en çok neye benzetti?|Yanık bifteğe/yanmış et/yanık et/yanık biftek|Taze nane|Eski kitap|Çürük yumurta
Yoğunluğu sudan az olan gezegen hangisidir?|Satürn|Jüpiter|Mars|Uranüs
Oda sıcaklığında sıvı olan iki elementten biri cıva, diğeri nedir?|Brom|İyot|Galyum|Klor
İngiliz alfabesinin periyodik tabloda hiç geçmeyen tek harfi hangisidir?|J|Q|W|X
Yağmurdan sonra topraktan yayılan kokunun adı nedir?|Petrikor|Ozonit|Terravin|Humidor
Mars'ta gün batımı hangi renkte görünür?|Mavi|Yeşil|Kırmızı|Mor
Yeni doğan bir bebeğin yaklaşık kaç kemiği vardır?|300|206|180|412
Ay'da oynanan ilk spor hangisidir?|Golf|Basketbol|Frizbi|Beyzbol
1947'de uzaya gönderilen ilk hayvan hangisiydi?|Meyve sineği/sirke sineği/sinek|Köpek|Maymun|Fare
Karın guruldamasının tıptaki adı nedir?|Borborigmus|Gastrofoni|Peristomi|Abdofoni
"Singultus" hangi durumun tıptaki adıdır?|Hıçkırık|Hapşırık|Gıdıklanma|Diş gıcırdatma
Güneş ışığı Dünya'ya yaklaşık kaç dakikada ulaşır?|8|1|24|60`,
'Eski kelimeler': `
"Müstehzi" ne demektir?|Alaycı|Misafirperver|Utangaç|Yorgun
"Hodbin" ne demektir?|Bencil|Kısa boylu|Cesur|Beceriksiz
"Namütenahi" ne demektir?|Sonsuz/uçsuz bucaksız|İsimsiz|Terbiyesiz|Vakitsiz
"Tufeyli" ne demektir?|Asalak/parazit|Fırtınalı|Tüccar|Küçük davul
"Şebnem" ne demektir?|Çiy/çiğ|Yıldız|Gece kuşu|İnce tül
"Abus" ne demektir?|Asık suratlı/somurtkan|Aceleci|Kaba kumaş|Sarhoş
"Perestiş" ne demektir?|Tapınma/tapma|Temizlik|Pişmanlık|Yelpaze
"Meşum" ne demektir?|Uğursuz|Ünlü|Kokulu|Gizli
"Bedbin" ne demektir?|Kötümser/karamsar|Kötü kokan|Bahtsız âşık|Çirkin
"Kallavi" ne demektir?|İri/büyük/kocaman|Kalaycı|Hilebaz|Yağlı
"Girift" ne demektir?|Karmaşık/karışık|Yapışkan|Görkemli|Kaçamak
"Serencam" ne demektir?|Bir olayın sonu/son/akıbet|Cam ustası|Serin rüzgâr|Baş ağrısı
"Mütereddit" ne demektir?|Kararsız|Kovulmuş|İnatçı|Öğrenci
"Diğerkâm" ne demektir?|Başkalarını düşünen/özgeci/fedakar|Ötekileştiren|İkinci eş|Kâr ortağı
"Lakayt" ne demektir?|İlgisiz/umursamaz|Kayıtsız araç|Neşeli|Lafazan
"Münzevi" ne demektir?|Yalnız yaşayan/inzivaya çekilmiş/yalnız|Müzik öğretmeni|Zengin|Ara bozucu
Yağlı güreşte pehlivanları seyirciye tanıtan kişiye ne denir?|Cazgır|Peşrev|Kispetçi|Ağa
Orta oyununda Kavuklu'nun karşısındaki başkarakter kimdir?|Pişekâr|Zenne|Tuzsuz|Karagöz`,
'Film ve ekran': `
Titanic filminde Rose'u çizerken görünen el kime aittir?|Yönetmen James Cameron'a/James Cameron/yönetmen|Leonardo DiCaprio'ya|Bir sokak ressamına|Filmin aşçısına
Jurassic Park'taki T. rex kükremesinin ana sesi hangi hayvanın yavrusundan alındı?|Fil|Aslan|Timsah|Ayı
Psycho (Sapık) filminin duş sahnesinde kan yerine ne kullanıldı?|Çikolata şurubu/çikolata sosu/çikolata|Vişne suyu|Ketçap|Mürekkep
Mickey Mouse'a ilk düşünülen ad neydi?|Mortimer|Oswald|Melvin|Walter
Tom ve Jerry'nin ilk bölümünde Tom'un adı neydi?|Jasper|Felix|Oscar|Thomas
Friends dizisindeki kafenin adı nedir?|Central Perk|Café Nervosa|Java Joe's|Monk's
II. Dünya Savaşı'nda Oscar heykelcikleri neyden yapıldı?|Alçı|Ahşap|Çikolata|Cam
Hababam Sınıfı'nın yazarı kimdir?|Rıfat Ilgaz|Aziz Nesin|Kemal Tahir|Muzaffer İzgü
Selvi Boylum Al Yazmalım filmi hangi yazarın eserinden uyarlandı?|Cengiz Aytmatov|Yaşar Kemal|Orhan Kemal|Sabahattin Ali
Hogwarts'ın mottosuna göre uyurken neyi gıdıklamamak gerekir?|Ejderhayı/ejderha|Baykuşu|Troll'ü|Müdürü
E.T. filminde Elliott uzaylıyı hangi yiyecekle peşinden getirir?|Şekerleme/şeker/Reese's Pieces|Patlamış mısır|Muz|Pizza
Raptor seslerinin bir kısmı için Jurassic Park ekibi hangi hayvanların çiftleşme sesini kaydetti?|Kaplumbağa|Devekuşu|Deve|Kurbağa`,
'Spor': `
Basketbolda ilk pota olarak ne kullanıldı?|Şeftali sepeti/sepet|Balık ağı|Fıçı çemberi|Çöp kovası
1966'da çalınan Dünya Kupası'nı kim buldu?|Bir köpek/köpek/Pickles|Bir postacı|Bir balıkçı|Bir çocuk korosu
Wimbledon'da 1986'dan önce tenis topları ne renkti?|Beyaz|Kırmızı|Yeşil|Turuncu
Hakan Şükür 2002 Dünya Kupası üçüncülük maçında yaklaşık kaçıncı saniyede gol attı?|11|27|45|58
Naim Süleymanoğlu'nun lakabı neydi?|Cep Herkülü|Küçük Dev Adam|Demir Pençe|Türk Lokomotifi
Galatasaray 2000'de UEFA Kupası'nı hangi şehirde kaldırdı?|Kopenhag|Monako|Rotterdam|Dortmund
Geleneksel badminton topu hangi hayvanın tüyünden yapılır?|Kaz|Tavuk|Güvercin|Tavus kuşu
Buz hokeyi diskine maçtan önce ne yapılır?|Dondurulur/dondurmak/buzlukta bekletilir|Yağlanır|Isıtılır|Tuzlanır
Yağlı güreşte giyilen deri pantolonun adı nedir?|Kispet|Cepken|Potur|Zıvga
Halat çekme 1900-1920 arasında hangi büyük organizasyonda yer aldı?|Olimpiyatlar/olimpiyat|Dünya Kupası|Tour de France|Wimbledon
Futbolda sarı ve kırmızı kart fikrine ne ilham verdi?|Trafik ışıkları/trafik lambası|İtfaiye flamaları|Bir kart oyunu|Sonbahar yaprakları`
};
