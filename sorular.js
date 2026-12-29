// Biçim: soru | doğru cevap | yem 1 | yem 2 | yem 3
// Doğru cevabın başka yazılışları "/" ile eklenir; ekranda ilki görünür.
const SORULAR = {
"Tuhaf ama gerçek": `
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
LEGO adı Dancada hangi ifadeden gelir?|İyi oyna/iyi oyunlar|Küçük tuğla|Birlikte kur|Renkli ev
"Çikolata (kökü)" kelimesi Türkçeye hangi dilden geçmiştir?|Nahuatl dili|Fince|Avustralya yerli dili|Farsça
"Robot" kelimesi Türkçeye hangi dilden geçmiştir?|Çekçe|İtalyanca|Fince|Bulgarca
"Şampuan (kökü)" kelimesi Türkçeye hangi dilden geçmiştir?|Hintçe|Rusça|Farsça|Fransızca
"Tsunami" kelimesi Türkçeye hangi dilden geçmiştir?|Japonca|Yunanca|İtalyanca|Fince
"Sauna" kelimesi Türkçeye hangi dilden geçmiştir?|Fince|Svahili dili|Fransızca|Farsça
"Banka" kelimesi Türkçeye hangi dilden geçmiştir?|İtalyanca|Fransızca|Nahuatl dili|Hintçe
"Penguen" kelimesi Türkçeye hangi dilden geçmiştir?|Fransızca|Farsça|Arapça|Almanca
"Efendi (kökü)" kelimesi Türkçeye hangi dilden geçmiştir?|Yunanca|Japonca|Arapça|İtalyanca
"Vişne" kelimesi Türkçeye hangi dilden geçmiştir?|Bulgarca|Fince|Fransızca|Farsça
"Kitap" kelimesi Türkçeye hangi dilden geçmiştir?|Arapça|Nahuatl dili|İngilizce|Hintçe
"Hafta" kelimesi Türkçeye hangi dilden geçmiştir?|Farsça|Fince|Bulgarca|Hintçe
"Semaver" kelimesi Türkçeye hangi dilden geçmiştir?|Rusça|Bulgarca|Arapça|Fransızca
"Futbol" kelimesi Türkçeye hangi dilden geçmiştir?|İngilizce|Fransızca|Yunanca|Fince
"Haşere" kelimesi Türkçeye hangi dilden geçmiştir?|Arapça|Fransızca|Almanca|Fince
"Kaptan" kelimesi Türkçeye hangi dilden geçmiştir?|İtalyanca|Svahili dili|Japonca|Arapça
"Kahraman" kelimesi Türkçeye hangi dilden geçmiştir?|Farsça|Yunanca|Fransızca|Arapça
"Anahtar" kelimesi Türkçeye hangi dilden geçmiştir?|Yunanca|Fransızca|Fince|Farsça
"Şalter" kelimesi Türkçeye hangi dilden geçmiştir?|Almanca|İtalyanca|Nahuatl dili|Norveççe
"Kuaför" kelimesi Türkçeye hangi dilden geçmiştir?|Fransızca|Svahili dili|Yunanca|Japonca
"Pencere" kelimesi Türkçeye hangi dilden geçmiştir?|Farsça|Çince|Nahuatl dili|İtalyanca
"Iskonto" kelimesi Türkçeye hangi dilden geçmiştir?|İtalyanca|Arapça|Farsça|Avustralya yerli dili
"Pijama (kökü)" kelimesi Türkçeye hangi dilden geçmiştir?|Farsça|Japonca|Çince|Svahili dili
"Safari" kelimesi Türkçeye hangi dilden geçmiştir?|Svahili dili|Bulgarca|Farsça|İtalyanca
"Bumerang" kelimesi Türkçeye hangi dilden geçmiştir?|Avustralya yerli dili|Fince|Almanca|Nahuatl dili
"Kumandan" kelimesi Türkçeye hangi dilden geçmiştir?|Fransızca|Japonca|Nahuatl dili|Bulgarca
"Karaoke" kelimesi Türkçeye hangi dilden geçmiştir?|Japonca|Farsça|Çince|Hintçe
"Çay (kökü)" kelimesi Türkçeye hangi dilden geçmiştir?|Çince|Arapça|Svahili dili|Japonca
"Fiyort" kelimesi Türkçeye hangi dilden geçmiştir?|Norveççe|Japonca|Arapça|Fransızca
"Domates (kökü)" kelimesi Türkçeye hangi dilden geçmiştir?|Nahuatl dili|Japonca|Çekçe|İtalyanca
IKEA markası hangi ülkede doğdu?|İsveç|İsviçre|İtalya|Estonya
LEGO markası hangi ülkede doğdu?|Danimarka|Japonya|Brezilya|Almanya
Nokia markası hangi ülkede doğdu?|Finlandiya|Estonya|Güney Kore|İsveç
Samsung markası hangi ülkede doğdu?|Güney Kore|Kanada|Japonya|İtalya
Adidas markası hangi ülkede doğdu?|Almanya|İngiltere|Hollanda|Brezilya
Zara markası hangi ülkede doğdu?|İspanya|Birleşik Arap Emirlikleri|Estonya|Güney Kore
Red Bull markası hangi ülkede doğdu?|Avusturya|Danimarka|İsviçre|Avustralya
Nestlé markası hangi ülkede doğdu?|İsviçre|İtalya|Kanada|İsveç
Philips markası hangi ülkede doğdu?|Hollanda|İtalya|İsviçre|Avusturya
Ferrari markası hangi ülkede doğdu?|İtalya|Romanya|Çin|Güney Kore
Toyota markası hangi ülkede doğdu?|Japonya|İsveç|Hollanda|İtalya
Lenovo markası hangi ülkede doğdu?|Çin|Kanada|Avusturya|Hollanda
Škoda markası hangi ülkede doğdu?|Çekya|Kanada|Çin|İsviçre
Dacia markası hangi ülkede doğdu?|Romanya|Hindistan|İsviçre|Çin
Tata markası hangi ülkede doğdu?|Hindistan|Danimarka|İtalya|Hollanda
Havaianas markası hangi ülkede doğdu?|Brezilya|Almanya|İsviçre|Hollanda
Lacoste markası hangi ülkede doğdu?|Fransa|Hollanda|Hindistan|Romanya
Rolls-Royce markası hangi ülkede doğdu?|İngiltere|Danimarka|Finlandiya|Brezilya
Heineken markası hangi ülkede doğdu?|Hollanda|İsveç|Güney Kore|Danimarka
Swarovski markası hangi ülkede doğdu?|Avusturya|Hollanda|Çekya|İtalya
Haribo markası hangi ülkede doğdu?|Almanya|Avusturya|İngiltere|Çekya
Ferrero Rocher markası hangi ülkede doğdu?|İtalya|Japonya|Almanya|Fransa
Spotify markası hangi ülkede doğdu?|İsveç|Avustralya|Güney Kore|Brezilya
Skype'ın yazılımının geliştirildiği markası hangi ülkede doğdu?|Estonya|Almanya|İngiltere|Meksika
BlackBerry markası hangi ülkede doğdu?|Kanada|Japonya|İtalya|Hindistan
Corona birası markası hangi ülkede doğdu?|Meksika|Brezilya|Hollanda|Hindistan
Emirates markası hangi ülkede doğdu?|Birleşik Arap Emirlikleri|İtalya|Estonya|Hollanda
Pirelli markası hangi ülkede doğdu?|İtalya|Hindistan|Meksika|Fransa
UGG markası hangi ülkede doğdu?|Avustralya|Fransa|Güney Kore|İsviçre
Rolex'in bugünkü merkezi markası hangi ülkede doğdu?|İsviçre|Hollanda|İngiltere|İtalya
Yeni Zelanda ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|kivi|Komodo ejderi|horoz|altın kartal
Avustralya ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|kanguru|bozkurt|inek|kuğu
Hindistan ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|kaplan|at|kanguru|kuğu
Çin ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|dev panda|horoz|kivi|kunduz
Tayland ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|fil|lama|vikunya|kivi
Bolivya ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|lama|vikunya|at|kunduz
Peru ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|vikunya|quetzal kuşu|horoz|inek
Kolombiya ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|kondor|springbok antilobu|quetzal kuşu|inek
Kanada ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|kunduz|Komodo ejderi|altın kartal|horoz
ABD ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|kel kartal|Komodo ejderi|quetzal kuşu|altın kartal
Finlandiya ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|boz ayı|dev panda|kondor|kuğu
Fransa ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|horoz|kel kartal|bozkurt|altın kartal
Danimarka ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|kuğu|kaplan|Komodo ejderi|altın kartal
Güney Afrika ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|springbok antilobu|bozkurt|vikunya|dev panda
Meksika ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|altın kartal|dodo|boz ayı|kunduz
Guatemala ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|quetzal kuşu|boz ayı|inek|dodo
Mauritius ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|dodo|lama|fil|kel kartal
Endonezya ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|Komodo ejderi|kaplan|inek|quetzal kuşu
Türkmenistan ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|at|kondor|springbok antilobu|dodo
Türkiye ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|bozkurt/kurt|Komodo ejderi|fil|kanguru
Nepal ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|inek|dev panda|kel kartal|altın kartal
Belize ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|tapir|at|Komodo ejderi|kondor
Domates atma festivali La Tomatina hangi ülkede yapılır?|İspanya|Almanya|İtalya|Finlandiya
Yuvarlanan peyniri kovalama yarışı hangi ülkede yapılır?|İngiltere|Güney Kore|İtalya|Galler
Eş taşıma dünya şampiyonası hangi ülkede yapılır?|Finlandiya|Güney Kore|Tayland|Guatemala
Renkli toz bayramı Holi hangi ülkede yapılır?|Hindistan|Guatemala|Almanya|Finlandiya
Ölüler Günü şenlikleri hangi ülkede yapılır?|Meksika|Finlandiya|Brezilya|İngiltere
Songkran su savaşı bayramı hangi ülkede yapılır?|Tayland|Finlandiya|İngiltere|Hindistan
Oktoberfest hangi ülkede yapılır?|Almanya|Tayland|Finlandiya|Türkiye
Maymunlara açık büfe festivali hangi ülkede yapılır?|Tayland|Güney Kore|İtalya|Çin
Çamur festivali Boryeong hangi ülkede yapılır?|Güney Kore|İspanya|Guatemala|Rusya
Portakal savaşı hangi ülkede yapılır?|İtalya|Almanya|Brezilya|İngiltere
Buzdan şehir Harbin festivali hangi ülkede yapılır?|Çin|Hindistan|Guatemala|Güney Kore
Cep telefonu fırlatma şampiyonası hangi ülkede yapılır?|Finlandiya|Çin|Tayland|İspanya
Beyaz Geceler şenliği hangi ülkede yapılır?|Rusya|İspanya|Tayland|Brezilya
Bataklıkta şnorkelle yüzme şampiyonası hangi ülkede yapılır?|Galler|Çin|Finlandiya|İngiltere
Boğa önünde koşu San Fermín hangi ülkede yapılır?|İspanya|İngiltere|Çin|Finlandiya
Rio Karnavalı hangi ülkede yapılır?|Brezilya|Finlandiya|Galler|Hindistan
Mesir macunu saçma şenliği hangi ülkede yapılır?|Türkiye|İngiltere|Rusya|Almanya
Dev uçurtmalı Ölüler Günü hangi ülkede yapılır?|Guatemala|Hindistan|Tayland|İngiltere
Dünya Kadınlar Günü hangi ayda kutlanır?|mart|ekim|nisan|aralık
Dünya Su Günü hangi ayda kutlanır?|mart|şubat|aralık|ekim
Dünya Tiyatro Günü hangi ayda kutlanır?|mart|ekim|kasım|temmuz
Dünya Kitap Günü hangi ayda kutlanır?|nisan|aralık|ekim|temmuz
Dünya Çevre Günü hangi ayda kutlanır?|haziran|mart|ekim|mayıs
Dünya Kedi (8'i) Günü hangi ayda kutlanır?|ağustos|nisan|mart|mayıs
Dünya Hayvanları Koruma Günü hangi ayda kutlanır?|ekim|mart|temmuz|mayıs
Dünya Çocuk Hakları Günü hangi ayda kutlanır?|kasım|mart|ekim|haziran
Dünya AIDS Günü hangi ayda kutlanır?|aralık|haziran|mart|ekim
Dünya Pi Günü hangi ayda kutlanır?|mart|aralık|haziran|ekim
Dünya İşçi (1'i) Günü hangi ayda kutlanır?|mayıs|ağustos|temmuz|nisan
Dünya Mülteciler Günü hangi ayda kutlanır?|haziran|ekim|mart|kasım
Dünya Çikolata (7'si) Günü hangi ayda kutlanır?|temmuz|ekim|mart|kasım
Dünya Emoji Günü hangi ayda kutlanır?|temmuz|mart|nisan|ağustos
Dünya Barış (BM) Günü hangi ayda kutlanır?|eylül|mayıs|kasım|mart
Dünya Öğretmenler (UNESCO) Günü hangi ayda kutlanır?|ekim|temmuz|mayıs|kasım
Dünya Gıda Günü hangi ayda kutlanır?|ekim|temmuz|eylül|haziran
Dünya Sevgililer Günü hangi ayda kutlanır?|şubat|kasım|mayıs|ağustos
Dünya Sağlık Günü hangi ayda kutlanır?|nisan|eylül|temmuz|mart
Dünya İnsan Hakları Günü hangi ayda kutlanır?|aralık|kasım|mart|ağustos
Barut hangi ülkede icat edildi ya da ortaya çıktı?|Çin|Fransa|Lihtenştayn|İngiltere
Kâğıt hangi ülkede icat edildi ya da ortaya çıktı?|Çin|Kanada|Rusya|Avustralya
Hesap makinesi Curta hangi ülkede icat edildi ya da ortaya çıktı?|Lihtenştayn|Çin|Hindistan|İsveç
Karaoke makinesi hangi ülkede icat edildi ya da ortaya çıktı?|Japonya|Fransa|Almanya|Macaristan
QR kod hangi ülkede icat edildi ya da ortaya çıktı?|Japonya|Çin|Çekya|İsveç
Üç noktalı emniyet kemeri hangi ülkede icat edildi ya da ortaya çıktı?|İsveç|Almanya|Japonya|Çin
Dinamit hangi ülkede icat edildi ya da ortaya çıktı?|İsveç|Etiyopya|Japonya|Avustralya
Fermuarı geliştiren Sundback'in memleketi hangi ülkede icat edildi ya da ortaya çıktı?|İsveç|Yeni Zelanda|Çin|Japonya
Tükenmez kalemi geliştiren László Bíró'nun memleketi hangi ülkede icat edildi ya da ortaya çıktı?|Macaristan|Lihtenştayn|Avustralya|Etiyopya
Zekâ küpü (Rubik küpü) hangi ülkede icat edildi ya da ortaya çıktı?|Macaristan|Japonya|İsveç|Rusya
Tetris hangi ülkede icat edildi ya da ortaya çıktı?|Rusya/Sovyetler Birliği|Etiyopya|Japonya|Çin
Sudoku'nun bugünkü adı hangi ülkede icat edildi ya da ortaya çıktı?|Japonya|Çin|Fransa|İsveç
Satrancın atası çaturanga hangi ülkede icat edildi ya da ortaya çıktı?|Hindistan|Çekya|İsveç|Rusya
İnsülin tedavisi hangi ülkede icat edildi ya da ortaya çıktı?|Kanada|Macaristan|İsveç|Çin
Kontak lensi üreten Otto Wichterle'nin memleketi hangi ülkede icat edildi ya da ortaya çıktı?|Çekya|Avustralya|Almanya|Yeni Zelanda
İlk posta pulu hangi ülkede icat edildi ya da ortaya çıktı?|İngiltere|Yeni Zelanda|Hindistan|Etiyopya
Sıcak hava balonuyla insanlı ilk uçuş hangi ülkede icat edildi ya da ortaya çıktı?|Fransa|Etiyopya|Lihtenştayn|Japonya
Braille alfabesi hangi ülkede icat edildi ya da ortaya çıktı?|Fransa|Japonya|Çekya|Lihtenştayn
Matbaada metal harf (Gutenberg) hangi ülkede icat edildi ya da ortaya çıktı?|Almanya|Yeni Zelanda|Fransa|Çin
Wi-Fi için önemli CSIRO buluşu hangi ülkede icat edildi ya da ortaya çıktı?|Avustralya|Çekya|Almanya|Japonya
Bungee jumping'in ticari hâli hangi ülkede icat edildi ya da ortaya çıktı?|Yeni Zelanda|İsveç|Kanada|Japonya
Kahvenin anavatanı hangi ülkede icat edildi ya da ortaya çıktı?|Etiyopya|Çin|İngiltere|İsveç
Origami hangi ülkede icat edildi ya da ortaya çıktı?|Japonya|Avustralya|İngiltere|Fransa
Marka adı "Adidas" nereden gelir?|kurucusunun adından|mitolojik at Pegasus'tan|kurucunun adı ve şehrinin ilk hecelerinden|bir kız çocuğunun adından
Marka adı "Pepsi" nereden gelir?|hazımsızlık anlamındaki dispepsi sözcüğünden|Latince dinle sözcüğünden|ses, veri ve telefon sözcüklerinden|bir kız çocuğunun adından
Marka adı "Nike" nereden gelir?|Yunan zafer tanrıçasından|Latince ses sözcüğünden|Latince kar beyazı sözcüğünden|bir antilop türünden
Marka adı "Mercedes" nereden gelir?|bir kız çocuğunun adından|ses, veri ve telefon sözcüklerinden|Moby Dick romanındaki bir karakterden|Yunan zafer tanrıçasından
Marka adı "Volvo" nereden gelir?|Latince yuvarlanıyorum sözcüğünden|bir antilop türünden|Moby Dick romanındaki bir karakterden|gökyüzü ve eşten eşe sözcüklerinden
Marka adı "Audi" nereden gelir?|Latince dinle sözcüğünden|hazımsızlık anlamındaki dispepsi sözcüğünden|mitolojik at Pegasus'tan|kurucunun adı ve şehrinin ilk hecelerinden
Marka adı "Starbucks" nereden gelir?|Moby Dick romanındaki bir karakterden|Latince dinle sözcüğünden|Latince yuvarlanıyorum sözcüğünden|dünyanın en büyük nehrinden
Marka adı "Amazon" nereden gelir?|dünyanın en büyük nehrinden|Yunan zafer tanrıçasından|mitolojik at Pegasus'tan|kurucusunun adından
Marka adı "Nivea" nereden gelir?|Latince kar beyazı sözcüğünden|mitolojik at Pegasus'tan|bir kız çocuğunun adından|Yunan zafer tanrıçasından
Marka adı "Haribo" nereden gelir?|kurucunun adı ve şehrinin ilk hecelerinden|Latince yuvarlanıyorum sözcüğünden|Latince kar beyazı sözcüğünden|bir kız çocuğunun adından
Marka adı "Yahoo" nereden gelir?|Gulliver'in Gezileri'ndeki yaratıklardan|Moby Dick romanındaki bir karakterden|bir kız çocuğunun adından|Yunan zafer tanrıçasından
Marka adı "Sony" nereden gelir?|Latince ses sözcüğünden|Latince dinle sözcüğünden|hazımsızlık anlamındaki dispepsi sözcüğünden|Gulliver'in Gezileri'ndeki yaratıklardan
Marka adı "Asus" nereden gelir?|mitolojik at Pegasus'tan|bir kız çocuğunun adından|Latince kar beyazı sözcüğünden|Latince yuvarlanıyorum sözcüğünden
Marka adı "Reebok" nereden gelir?|bir antilop türünden|Gulliver'in Gezileri'ndeki yaratıklardan|kurucunun adı ve şehrinin ilk hecelerinden|Latince dinle sözcüğünden
Marka adı "Skype" nereden gelir?|gökyüzü ve eşten eşe sözcüklerinden|kurucunun adı ve şehrinin ilk hecelerinden|dünyanın en büyük nehrinden|hazımsızlık anlamındaki dispepsi sözcüğünden
Marka adı "Hyundai" nereden gelir?|Korece çağdaşlık sözcüğünden|kurucusunun adından|Gulliver'in Gezileri'ndeki yaratıklardan|hazımsızlık anlamındaki dispepsi sözcüğünden
Marka adı "Vodafone" nereden gelir?|ses, veri ve telefon sözcüklerinden|bir kız çocuğunun adından|Latince yuvarlanıyorum sözcüğünden|Gulliver'in Gezileri'ndeki yaratıklardan
Einstein öldükten sonra izinsiz alınan organı hangisiydi?|beyni|kalbi|eli|kulağı
Mona Lisa'nın belirgin biçimde görünmeyen yüz özelliği nedir?|kaşları|dudakları|burnu|kulakları
Eyfel Kulesi yazın sıcaktan yaklaşık ne kadar uzayabilir?|15 santimetre|1 milimetre|2 metre|5 metre
Dünyadaki en kısa uçuş yaklaşık kaç dakika sürer?|2|15|10|25
Monako'nun yüzölçümü hangi ünlü New York parkından küçüktür?|Central Park|Bryant Park|Battery Park|Riverside Park
Kulaklıkla müzik dinlerken sol ve sağı belirten harfler İngilizcede hangi kelimelerin kısaltmasıdır?|left ve right|low ve rise|loud ve rest|line ve return
Sesten hızlı yolcu uçağının adı neydi?|Concorde|Zeppelin|Hindenburg|Apollo
Bir iskambil destesindeki hangi papazın bıyığı yoktur?|kupa papazı/kupa|maça papazı|sinek papazı|karo papazı
111.111.111 çarpı 111.111.111 işleminin sonucunun özelliği nedir?|önce artıp sonra azalan sıralı rakamlar/12345678987654321|hep bir|hep dokuz|sıfırla bitmesi
Çizgi film kahramanı Donald Duck'ın giymediği şey nedir?|pantolon|şapka|ceket|papyon
İnsanın midesindeki asit bir jileti yaklaşık ne yapabilir?|eritmeye başlar/eritir|parlatır|boyar|mıknatıslar
Uzayda astronotların boyuna ne olur?|birkaç santim uzar/uzar|kısalır|değişmez|yarıya iner
Bir insan yaşamı boyunca hangi iki organının görünür biçimde büyüdüğü söylenir?|burun ve kulak|göz ve dil|el ve ayak|diş ve tırnak
Dünyada en çok konuşulan ana dil hangisidir?|çince/mandarin|ingilizce|ispanyolca|hintçe
Japonya'da trenlere yolcu iten görevlilere ne denir?|oshiya|ninja|sensei|geyşa
Norveç'te askerî törenle rütbe verilen Nils Olav nasıl bir canlıdır?|penguen|köpek|at|kaz
Londra Kulesi'nden ayrılırsa krallığın çökeceğine inanılan kuşlar hangileridir?|kuzgunlar|güvercinler|martılar|baykuşlar
İzlanda'da yol yapımını etkileyebildiği söylenen inanç hangi varlıklarladır?|elflerle|ejderhalarla|hayaletlerle|cadılarla
Alaska'nın Talkeetna kasabasında yıllarca "belediye başkanı" sayılan Stubbs neydi?|kedi|köpek|keçi|papağan
Sıfır rakamı hangi rakam sisteminde yoktur?|Roma rakamları/roma|arap rakamları|ikili sistem|onaltılı sistem
Singapur'da satışı uzun süredir kısıtlanan ünlü çiğnemelik ürün hangisidir?|sakız|tütün|şekerleme|cips
İtalya'da uğursuz sayılan sayı hangisidir?|17|13|7|9
Çin ve Japonya'da ölüm sözcüğüne benzediği için uğursuz sayılan sayı hangisidir?|4|13|8|6
İsviçre'de yalnız kalmasın diye tek başına beslenmesi yasak olan evcil hayvan hangisidir?|kobay|kedi|kanarya|kaplumbağa
ABD'de klasik hâlinin satışı yasak olan, içinden oyuncak çıkan çikolata hangisidir?|Kinder Sürpriz/sürpriz yumurta|Toblerone|M&M's|Milka
Tarihte ilk kez "dünya haritasında var olmayan kasaba" olarak ünlenen Agloe neden haritaya konmuştu?|telif tuzağı/kopyacıları yakalamak|şaka|turist çekmek|baskı hatası`,
"Hayvanlar": `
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
Zürafanın dili genellikle ne renktir?|Morumsu siyah/mor/siyah/koyu mor|Sarı|Açık pembe|Turuncu
Okapi nasıl bir hayvandır?|zürafanın akrabası|ölü taklidi yapan keseli|benekli geyik|boynuzlu balina
Aksolotl nasıl bir hayvandır?|semender|çöl tilkisi|yırtıcı balık|kısa hortumlu otçul
Kapibara nasıl bir hayvandır?|dev kemirgen|lamanın akrabası|yabani köpek|tehlikeli tekmesi olan kuş
Fennek nasıl bir hayvandır?|çöl tilkisi/tilki|insansı maymun|ayakta nöbet tutan küçük etçil|zehirli yılan
Dugong nasıl bir hayvandır?|deniz memelisi|yumurtlayan memeli|ayakta nöbet tutan küçük etçil|ölü taklidi yapan keseli
Kakapo nasıl bir hayvandır?|uçamayan papağan|deniz memelisi|yabani köpek|ince çeneli timsah
Komodo ejderi nasıl bir hayvandır?|dev kertenkele|kısa hortumlu otçul|yırtıcı balık|ince çeneli timsah
Pangolin nasıl bir hayvandır?|pullu memeli|ölü taklidi yapan keseli|yumurtlayan memeli|Madagaskar primatı
Kivi nasıl bir hayvandır?|uçamayan kuş|uçamayan papağan|ince çeneli timsah|yaban kedisi
Ocelot nasıl bir hayvandır?|yaban kedisi|zehirli yılan|yırtıcı balık|dev kemirgen
Narval nasıl bir hayvandır?|boynuzlu balina|ölü taklidi yapan keseli|deniz memelisi|küçük maymun
Tarsiyer nasıl bir hayvandır?|iri gözlü primat|pullu memeli|kısa hortumlu otçul|yumurtlayan memeli
Ornitorenk nasıl bir hayvandır?|yumurtlayan memeli|dev kemirgen|dev kertenkele|zürafanın akrabası
Marmoset nasıl bir hayvandır?|küçük maymun|pullu memeli|çöl tilkisi|zehirli yılan
Tapir nasıl bir hayvandır?|kısa hortumlu otçul|zehirli yılan|ölü taklidi yapan keseli|yaban kedisi
Dingo nasıl bir hayvandır?|yabani köpek|zürafanın akrabası|yaban kedisi|dev vatoz
Bonobo nasıl bir hayvandır?|insansı maymun|ayakta nöbet tutan küçük etçil|tehlikeli tekmesi olan kuş|yırtıcı balık
Mirket nasıl bir hayvandır?|ayakta nöbet tutan küçük etçil|yumurtlayan memeli|ince çeneli timsah|çöl tilkisi
Vikunya nasıl bir hayvandır?|lamanın akrabası|uçamayan kuş|boynuzlu balina|çöl tilkisi
Tarantula nasıl bir hayvandır?|iri tüylü örümcek|ince çeneli timsah|iri gözlü primat|yırtıcı balık
Mamba nasıl bir hayvandır?|zehirli yılan|göçmen antilop|uçamayan kuş|Madagaskar primatı
Barakuda nasıl bir hayvandır?|yırtıcı balık|uçamayan papağan|dev vatoz|benekli geyik
Manta nasıl bir hayvandır?|dev vatoz|yabani köpek|insansı maymun|iri tüylü örümcek
Kazuar nasıl bir hayvandır?|tehlikeli tekmesi olan kuş|insansı maymun|uzun kıvrık gagalı kuş|göçmen antilop
Axis nasıl bir hayvandır?|benekli geyik|Madagaskar primatı|uçamayan kuş|ayakta nöbet tutan küçük etçil
İbis nasıl bir hayvandır?|uzun kıvrık gagalı kuş|iri tüylü örümcek|insansı maymun|zehirli yılan
Gavial nasıl bir hayvandır?|ince çeneli timsah|uçamayan kuş|kısa hortumlu otçul|dev vatoz
Lemur nasıl bir hayvandır?|Madagaskar primatı|pullu memeli|uzun kıvrık gagalı kuş|küçük maymun
Opossum nasıl bir hayvandır?|ölü taklidi yapan keseli|yabani köpek|Madagaskar primatı|çöl tilkisi
Gnu nasıl bir hayvandır?|göçmen antilop|boynuzlu balina|yırtıcı balık|dev kertenkele
Bilimsel adı "Canis lupus" olan hayvan hangisidir?|kurt|keçi|sığır|katil balina
Bilimsel adı "Panthera leo" olan hayvan hangisidir?|aslan|deve kuşu|kirpi|koyun
Bilimsel adı "Panthera tigris" olan hayvan hangisidir?|kaplan|puhu|kızıl tilki|porsuk
Bilimsel adı "Ursus arctos" olan hayvan hangisidir?|boz ayı|tavuk|sığır|kaplan
Bilimsel adı "Equus caballus" olan hayvan hangisidir?|at|tavşan|şempanze|mavi balina
Bilimsel adı "Bos taurus" olan hayvan hangisidir?|sığır|puhu|deve kuşu|at
Bilimsel adı "Gallus gallus domesticus" olan hayvan hangisidir?|tavuk|kaplan|porsuk|büyük beyaz köpek balığı
Bilimsel adı "Apis mellifera" olan hayvan hangisidir?|bal arısı|şempanze|iribaş deniz kaplumbağası|büyük beyaz köpek balığı
Bilimsel adı "Vulpes vulpes" olan hayvan hangisidir?|kızıl tilki|puhu|kaplan|deniz atı
Bilimsel adı "Felis catus" olan hayvan hangisidir?|kedi|aslan|keçi|kirpi
Bilimsel adı "Balaenoptera musculus" olan hayvan hangisidir?|mavi balina|kızıl tilki|katil balina|kedi
Bilimsel adı "Orcinus orca" olan hayvan hangisidir?|katil balina|deniz atı|su samuru|at
Bilimsel adı "Loxodonta africana" olan hayvan hangisidir?|Afrika fili|kızıl tilki|kunduz|aslan
Bilimsel adı "Ailuropoda melanoleuca" olan hayvan hangisidir?|dev panda|iribaş deniz kaplumbağası|puhu|deniz atı
Bilimsel adı "Acinonyx jubatus" olan hayvan hangisidir?|çita|kirpi|şempanze|keçi
Bilimsel adı "Pan troglodytes" olan hayvan hangisidir?|şempanze|kunduz|kedi|boz ayı
Bilimsel adı "Bubo bubo" olan hayvan hangisidir?|puhu|kirpi|su samuru|mavi balina
Bilimsel adı "Lutra lutra" olan hayvan hangisidir?|su samuru|keçi|deve kuşu|bal arısı
Bilimsel adı "Mus musculus" olan hayvan hangisidir?|ev faresi|dev panda|kunduz|katil balina
Bilimsel adı "Oryctolagus cuniculus" olan hayvan hangisidir?|tavşan|kurt|boz ayı|deve kuşu
Bilimsel adı "Meles meles" olan hayvan hangisidir?|porsuk|şempanze|koyun|Afrika fili
Bilimsel adı "Capra hircus" olan hayvan hangisidir?|keçi|şempanze|aslan|tavuk
Bilimsel adı "Ovis aries" olan hayvan hangisidir?|koyun|katil balina|kurt|iribaş deniz kaplumbağası
Bilimsel adı "Struthio camelus" olan hayvan hangisidir?|deve kuşu|iribaş deniz kaplumbağası|dev panda|çita
Bilimsel adı "Carcharodon carcharias" olan hayvan hangisidir?|büyük beyaz köpek balığı|kirpi|boz ayı|deniz atı
Bilimsel adı "Caretta caretta" olan hayvan hangisidir?|iribaş deniz kaplumbağası|bal arısı|boz ayı|tavuk
Bilimsel adı "Musca domestica" olan hayvan hangisidir?|kara sinek|bal arısı|deve kuşu|porsuk
Bilimsel adı "Hippocampus" olan hayvan hangisidir?|deniz atı|deve kuşu|büyük beyaz köpek balığı|bal arısı
Bilimsel adı "Erinaceus europaeus" olan hayvan hangisidir?|kirpi|kaplan|büyük beyaz köpek balığı|koyun
Bilimsel adı "Castor fiber" olan hayvan hangisidir?|kunduz|keçi|tavuk|iribaş deniz kaplumbağası
Akita köpek ırkının kökeni hangi ülkedir?|Japonya|Almanya|Kongo|Çin
Rottweiler köpek ırkının kökeni hangi ülkedir?|Almanya|İskoçya|Türkiye|Meksika
Chihuahua köpek ırkının kökeni hangi ülkedir?|Meksika|Kongo|Japonya|Rusya
Kangal köpek ırkının kökeni hangi ülkedir?|Türkiye|İskoçya|Galler|Kongo
Samoyed köpek ırkının kökeni hangi ülkedir?|Rusya|Almanya|Zimbabve|İngiltere
Dalmaçyalı köpek ırkının kökeni hangi ülkedir?|Hırvatistan|Fransa|İsviçre|Arjantin
Saint Bernard köpek ırkının kökeni hangi ülkedir?|İsviçre|Kore|Fransa|Rusya
Beagle köpek ırkının kökeni hangi ülkedir?|İngiltere|Macaristan|Zimbabve|Kongo
Corgi köpek ırkının kökeni hangi ülkedir?|Galler|Fransa|Kore|Türkiye
Komondor köpek ırkının kökeni hangi ülkedir?|Macaristan|Galler|Almanya|Japonya
Basenji köpek ırkının kökeni hangi ülkedir?|Kongo|Türkiye|İskoçya|Arjantin
Shih Tzu köpek ırkının kökeni hangi ülkedir?|Çin|Hırvatistan|İskoçya|Almanya
Golden Retriever köpek ırkının kökeni hangi ülkedir?|İskoçya|Fransa|Zimbabve|Meksika
Dogo Argentino köpek ırkının kökeni hangi ülkedir?|Arjantin|İngiltere|Türkiye|Almanya
Rhodesian Ridgeback köpek ırkının kökeni hangi ülkedir?|Zimbabve|Kongo|Rusya|Meksika
Maltese köpek ırkının kökeni hangi ülkedir?|Malta|Çin|Zimbabve|Hırvatistan
Papillon köpek ırkının kökeni hangi ülkedir?|Fransa|İskoçya|Kore|Arjantin
Jindo köpek ırkının kökeni hangi ülkedir?|Kore|Almanya|Japonya|Meksika
Kurdun çıkardığı sese ne denir?|uluma|miyavlama|havlama|ötme
Atın çıkardığı sese ne denir?|kişneme|uluma|dem çekme|meleme
Eşeğin çıkardığı sese ne denir?|anırma|gıdaklama|cıvıldama|dem çekme
İneğin çıkardığı sese ne denir?|böğürme|gıdaklama|dem çekme|cıvıldama
Koyunun çıkardığı sese ne denir?|meleme|anırma|uluma|tıslama
Kedinin çıkardığı sese ne denir?|miyavlama|dem çekme|meleme|kişneme
Aslanın çıkardığı sese ne denir?|kükreme|vızıldama|tıslama|gaklama
Yılanın çıkardığı sese ne denir?|tıslama|meleme|miyavlama|vıraklama
Kurbağanın çıkardığı sese ne denir?|vıraklama|miyavlama|kişneme|vızıldama
Karganın çıkardığı sese ne denir?|gaklama|meleme|gıdaklama|havlama
Horozun çıkardığı sese ne denir?|ötme|kükreme|böğürme|vıraklama
Arının çıkardığı sese ne denir?|vızıldama|kişneme|gıdaklama|miyavlama
Tavuğun çıkardığı sese ne denir?|gıdaklama|vızıldama|meleme|tıslama
Kumrunun çıkardığı sese ne denir?|dem çekme/kuğurma|anırma|ötme|kükreme
Serçenin çıkardığı sese ne denir?|cıvıldama|tıslama|kişneme|dem çekme
Köpeğin çıkardığı sese ne denir?|havlama|kükreme|vızıldama|anırma
Atın yavrusuna ne ad verilir?|tay|köşek|çoçka|göcen
Eşeğin yavrusuna ne ad verilir?|sıpa|çoçka|kuzu|göcen
İneğin yavrusuna ne ad verilir?|buzağı|civciv|göcen|tay
Koyunun yavrusuna ne ad verilir?|kuzu|oğlak|göcen|malak
Keçinin yavrusuna ne ad verilir?|oğlak|enik|palaz|tay
Köpeğin yavrusuna ne ad verilir?|enik|tay|oğlak|çoçka
Tavuğun yavrusuna ne ad verilir?|civciv|göcen|malak|tay
Mandanın yavrusuna ne ad verilir?|malak|palaz|köşek|enik
Devenin yavrusuna ne ad verilir?|köşek/potuk|oğlak|enik|buzağı
Domuzun yavrusuna ne ad verilir?|çoçka|civciv|buzağı|göcen
Tavşanın yavrusuna ne ad verilir?|göcen|kuzu|civciv|sıpa
Kazın yavrusuna ne ad verilir?|palaz|çoçka|sıpa|civciv
Dünyada en hızlı koşan kara hayvanı hangisidir?|çita|mavi balina|zürafa|doğu gorili
Dünyada en büyük hayvan hangisidir?|mavi balina|tuzlu su timsahı|Grönland köpek balığı|balina köpek balığı
Dünyada en uzun boylu hayvan hangisidir?|zürafa|çita|deri sırtlı deniz kaplumbağası|mavi balina
Dünyada en büyük kuş hangisidir?|deve kuşu|ağsı piton|doğu gorili|Grönland köpek balığı
Dünyada en küçük kuş hangisidir?|arı sinek kuşu|Komodo ejderi|yarasa|kapibara
Dünyada en hızlı dalış yapan kuş hangisidir?|gökdoğan|arı sinek kuşu|Komodo ejderi|ağsı piton
Dünyada en büyük balık hangisidir?|balina köpek balığı|doğu gorili|gökdoğan|Grönland köpek balığı
Dünyada en büyük sürüngen hangisidir?|tuzlu su timsahı|sivrisinek|zürafa|doğu gorili
Dünyada en büyük primat hangisidir?|doğu gorili|yarasa|ağsı piton|çita
Dünyada en ağır kemirgen hangisidir?|kapibara|imparator penguen|gökdoğan|zürafa
Dünyada en uzun yılan hangisidir?|ağsı piton|sivrisinek|tuzlu su timsahı|doğu gorili
Dünyada en büyük kedigil hangisidir?|Sibirya kaplanı|ağsı piton|gezgin albatros|imparator penguen
Dünyada kanat açıklığı en geniş kuş hangisidir?|gezgin albatros|çita|sivrisinek|yarasa
Dünyada en büyük kertenkele hangisidir?|Komodo ejderi|gezgin albatros|imparator penguen|kapibara
Dünyada en çok insan ölümüne yol açan hayvan hangisidir?|sivrisinek|yarasa|deri sırtlı deniz kaplumbağası|gezgin albatros
Dünyada en büyük penguen hangisidir?|imparator penguen|Komodo ejderi|mavi balina|doğu gorili
Dünyada en uzun süre yaşayan omurgalı hangisidir?|Grönland köpek balığı|gökdoğan|sivrisinek|Sibirya kaplanı
Dünyada uçabilen tek memeli hangisidir?|yarasa|sivrisinek|imparator penguen|Grönland köpek balığı
Dünyada en büyük deniz kaplumbağası hangisidir?|deri sırtlı deniz kaplumbağası|Sibirya kaplanı|gezgin albatros|gökdoğan
İngilizcede "Hedgehog" hangi hayvandır?|kirpi|deve kuşu|ateş böceği|köstebek
İngilizcede "Owl" hangi hayvandır?|baykuş|porsuk|tavus kuşu|hindi
İngilizcede "Squirrel" hangi hayvandır?|sincap|kırlangıç|karides|leylek
İngilizcede "Badger" hangi hayvandır?|porsuk|köstebek|çekirge|deve kuşu
İngilizcede "Seagull" hangi hayvandır?|martı|güve|kırlangıç|eşek
İngilizcede "Otter" hangi hayvandır?|su samuru|mors|ıstakoz|uğur böceği
İngilizcede "Weasel" hangi hayvandır?|gelincik|fok|kırlangıç|baykuş
İngilizcede "Donkey" hangi hayvandır?|eşek|karides|martı|gelincik
İngilizcede "Peacock" hangi hayvandır?|tavus kuşu|köstebek|kirpi|kaz
İngilizcede "Turkey" hangi hayvandır?|hindi|güvercin|kirpi|su samuru
İngilizcede "Lobster" hangi hayvandır?|ıstakoz|kirpi|mors|vaşak
İngilizcede "Shrimp" hangi hayvandır?|karides|baykuş|yusufçuk|bıldırcın
İngilizcede "Ladybug" hangi hayvandır?|uğur böceği|yusufçuk|su samuru|bıldırcın
İngilizcede "Grasshopper" hangi hayvandır?|çekirge|leylek|mors|şahin
İngilizcede "Dragonfly" hangi hayvandır?|yusufçuk|fok|deve kuşu|ağaçkakan
İngilizcede "Moth" hangi hayvandır?|güve|salyangoz|turna|fok
İngilizcede "Woodpecker" hangi hayvandır?|ağaçkakan|eşek|kırlangıç|kunduz
İngilizcede "Swallow" hangi hayvandır?|kırlangıç|baykuş|bıldırcın|çekirge
İngilizcede "Pigeon" hangi hayvandır?|güvercin|martı|ateş böceği|hindi
İngilizcede "Stork" hangi hayvandır?|leylek|hindi|köstebek|baykuş
İngilizcede "Beaver" hangi hayvandır?|kunduz|bıldırcın|mors|ıstakoz
İngilizcede "Mole" hangi hayvandır?|köstebek|turna|güve|sülük
İngilizcede "Lynx" hangi hayvandır?|vaşak|eşek|baykuş|kirpi
İngilizcede "Walrus" hangi hayvandır?|mors|bıldırcın|baykuş|turna
İngilizcede "Seal" hangi hayvandır?|fok|köstebek|mors|martı
İngilizcede "Hawk" hangi hayvandır?|şahin|su samuru|deve kuşu|kaz
İngilizcede "Cricket" hangi hayvandır?|cırcır böceği|sincap|deve kuşu|salyangoz
İngilizcede "Firefly" hangi hayvandır?|ateş böceği|güve|turna|porsuk
İngilizcede "Snail" hangi hayvandır?|salyangoz|cırcır böceği|hindi|su samuru
İngilizcede "Leech" hangi hayvandır?|sülük|eşek|turna|kirpi
İngilizcede "Ostrich" hangi hayvandır?|deve kuşu|ıstakoz|sincap|kirpi
İngilizcede "Crane" hangi hayvandır?|turna|tavus kuşu|eşek|hindi
İngilizcede "Quail" hangi hayvandır?|bıldırcın|kunduz|çekirge|ateş böceği
İngilizcede "Goose" hangi hayvandır?|kaz|fok|martı|uğur böceği
Bukalemunların dili vücutlarına göre yaklaşık ne kadar uzayabilir?|vücudunun iki katı|vücudunun yarısı|kuyruğu kadar|beş katı
Arılar yiyeceğin yerini birbirine nasıl anlatır?|dans ederek/dansla|vızıltıyla|renk değiştirerek|dokunarak
İnekler gün içinde yönlerini çoğunlukla hangi doğrultuya çevirir?|kuzey-güney|doğu-batı|rüzgâra karşı|güneşe doğru
Develer hörgücünde ne depolar?|yağ|su|kas|tuz
Yarasalar karanlıkta yönlerini nasıl bulur?|yankıyla/ses dalgasıyla/ekolokasyon|kokuyla|ayın ışığıyla|ısıyla
Flamingolar pembe rengini nereden alır?|yediklerinden/besinlerinden/karidesten|güneşten|genlerinden|tüylerindeki yağdan
Kirpi balığı tehlikede ne yapar?|şişer|ölü taklidi yapar|mürekkep salar|kuma gömülür
Guguk kuşu yumurtasını nereye bırakır?|başka kuşların yuvasına|toprağa|suyun altına|ağaç kovuğuna
Kaplumbağa kabuğu neye bağlıdır?|omurgasına/iskeletine|yalnızca derisine|boynuna|kuyruğuna
Baykuşlar gözlerini oynatamadığı için ne yapar?|başını çevirir|havalanır|göz kırpar|geriye yürür
Kedilerin uyanık vakitlerinin büyük bölümünü alan iş nedir?|kendini temizlemek/yalanmak|avlanmak|miyavlamak|koşmak
Penguenler en çok hangi yarım kürede yaşar?|güney|kuzey|doğu|ikisinde eşit
Ankara tiftiği hangi hayvandan elde edilir?|keçi|tavşan|koyun|deve
İpek hangi canlının kozasından elde edilir?|ipek böceği/tırtıl|örümcek|arı|kelebek balığı
Kaşmir yünü hangi hayvandan elde edilir?|keçi|lama|koyun|yak
Van kedisinin en bilinen özelliği nedir?|göz renklerinin farklı olması/farklı renkli gözleri|kuyruksuz olması|tüysüz olması|havlaması
Kurbağalar suyu nasıl alır?|derisinden|yalnızca ağzıyla|burnundan|ayak perdelerinden
Timsahlar batmak için bazen ne yutar?|taş|kum|dal|yosun
Köpekler en çok neresinden terler?|patilerinden|kulaklarından|kuyruğundan|sırtından
Ağaçkakanın beynini koruyan, kafatasını saran organ hangisidir?|dili|kulağı|gagası|gözü
Bir arı yaşamı boyunca yaklaşık ne kadar bal üretir?|bir çay kaşığından az|bir kavanoz|bir litre|bir su bardağı
Kaz sürüsü uçarken hangi harfin biçimini alır?|V|O|L|S
Hangi hayvan fazla tuzu burnundan attığı için deniz suyu içebilir?|martı|köpek|tavuk|inek
Sivrisineklerden hangisi kan emer?|dişisi|erkeği|yavrusu|kraliçesi
Örümceklerin kaç bacağı vardır?|8|6|10|12
Köpek balığının iskeleti neyden oluşur?|kıkırdaktan|kemikten|yağdan|kitinden`,
"Coğrafya": `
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
Kazakistan'ın başkenti Astana'nın 2019-2022 arasındaki adı neydi?|Nur-Sultan/nur sultan|Almatı|Akmola|Yeni Turan
Kanada ülkesinin başkenti neresidir?|Ottawa|Bratislava|Dakka|Bamako
Brezilya ülkesinin başkenti neresidir?|Brasilia|Addis Ababa|Kampala|Aşkabat
Yeni Zelanda ülkesinin başkenti neresidir?|Wellington|Sana|Kişinev|Saraybosna
Fas ülkesinin başkenti neresidir?|Rabat|Tallinn|Podgorica|Akra
Nijerya ülkesinin başkenti neresidir?|Abuja|Brasilia|Bamako|Karakas
Kenya ülkesinin başkenti neresidir?|Nairobi|Saraybosna|Kuala Lumpur|Kigali
Etiyopya ülkesinin başkenti neresidir?|Addis Ababa|Lusaka|Bakü|Dakka
Pakistan ülkesinin başkenti neresidir?|İslamabad|Santiago|Erivan|Aşkabat
Vietnam ülkesinin başkenti neresidir?|Hanoi|Bakü|Wellington|Lima
Filipinler ülkesinin başkenti neresidir?|Manila|Tiran|Kuala Lumpur|Tallinn
Endonezya ülkesinin başkenti neresidir?|Cakarta|Montevideo|Bratislava|Aşkabat
Malezya ülkesinin başkenti neresidir?|Kuala Lumpur|Port-au-Prince|Hartum|Riga
Myanmar ülkesinin başkenti neresidir?|Nepido|Erivan|Mogadişu|Valletta
Nepal ülkesinin başkenti neresidir?|Katmandu|Taşkent|Maskat|Bişkek
Butan ülkesinin başkenti neresidir?|Thimphu|Dakar|Erivan|Kâbil
Bangladeş ülkesinin başkenti neresidir?|Dakka|Nepido|Trablus|Kampala
Afganistan ülkesinin başkenti neresidir?|Kâbil|Podgorica|Minsk|Nepido
Özbekistan ülkesinin başkenti neresidir?|Taşkent|Tallinn|Katmandu|Wellington
Kırgızistan ülkesinin başkenti neresidir?|Bişkek|Vilnius|Dakar|Karakas
Tacikistan ülkesinin başkenti neresidir?|Duşanbe|Quito|Addis Ababa|Kişinev
Türkmenistan ülkesinin başkenti neresidir?|Aşkabat|Vilnius|Addis Ababa|Tiflis
Azerbaycan ülkesinin başkenti neresidir?|Bakü|Bamako|Windhoek|Montevideo
Gürcistan ülkesinin başkenti neresidir?|Tiflis|Taşkent|Podgorica|Luanda
Ermenistan ülkesinin başkenti neresidir?|Erivan|Hanoi|Port-au-Prince|Ulan Batur
Moğolistan ülkesinin başkenti neresidir?|Ulan Batur|Bratislava|Erivan|Karakas
Peru ülkesinin başkenti neresidir?|Lima|Tiran|Hartum|Ulan Batur
Şili ülkesinin başkenti neresidir?|Santiago|Akra|Kâbil|Asunción
Kolombiya ülkesinin başkenti neresidir?|Bogota|Harare|San José|Kuala Lumpur
Venezuela ülkesinin başkenti neresidir?|Karakas|Dakka|Valletta|Üsküp
Ekvador ülkesinin başkenti neresidir?|Quito|Podgorica|Mogadişu|Bişkek
Uruguay ülkesinin başkenti neresidir?|Montevideo|Addis Ababa|Kigali|Mogadişu
Paraguay ülkesinin başkenti neresidir?|Asunción|Thimphu|Podgorica|Akra
Küba ülkesinin başkenti neresidir?|Havana|Saraybosna|Ottawa|Bamako
Jamaika ülkesinin başkenti neresidir?|Kingston|Brasilia|Bakü|Karakas
Haiti ülkesinin başkenti neresidir?|Port-au-Prince|Montevideo|Brasilia|Quito
Kosta Rika ülkesinin başkenti neresidir?|San José|Luanda|Mogadişu|Brasilia
Estonya ülkesinin başkenti neresidir?|Tallinn|Kişinev|Asunción|Bratislava
Letonya ülkesinin başkenti neresidir?|Riga|Erivan|Duşanbe|Katmandu
Litvanya ülkesinin başkenti neresidir?|Vilnius|Duşanbe|İslamabad|Minsk
Belarus ülkesinin başkenti neresidir?|Minsk|Bogota|Duşanbe|Harare
Moldova ülkesinin başkenti neresidir?|Kişinev|Kuala Lumpur|Podgorica|Abuja
Slovenya ülkesinin başkenti neresidir?|Ljubljana|Katmandu|Maskat|Tiflis
Slovakya ülkesinin başkenti neresidir?|Bratislava|Maskat|Windhoek|Kampala
Bosna-Hersek ülkesinin başkenti neresidir?|Saraybosna|Minsk|Hartum|Sana
Kuzey Makedonya ülkesinin başkenti neresidir?|Üsküp|San José|Amman|Tiran
Arnavutluk ülkesinin başkenti neresidir?|Tiran|Brasilia|San José|Kuala Lumpur
Karadağ ülkesinin başkenti neresidir?|Podgorica|Bogota|İslamabad|Maskat
Malta ülkesinin başkenti neresidir?|Valletta|Kingston|Tallinn|Riga
Senegal ülkesinin başkenti neresidir?|Dakar|Üsküp|Kâbil|Kuala Lumpur
Gana ülkesinin başkenti neresidir?|Akra|San José|Bakü|Vilnius
Mali ülkesinin başkenti neresidir?|Bamako|Addis Ababa|Akra|Havana
Sudan ülkesinin başkenti neresidir?|Hartum|Saraybosna|Bogota|Dakka
Somali ülkesinin başkenti neresidir?|Mogadişu|Nairobi|Bamako|Santiago
Uganda ülkesinin başkenti neresidir?|Kampala|Brasilia|Quito|Manila
Ruanda ülkesinin başkenti neresidir?|Kigali|Brasilia|Duşanbe|Nepido
Zambiya ülkesinin başkenti neresidir?|Lusaka|Ulan Batur|Karakas|Sana
Zimbabve ülkesinin başkenti neresidir?|Harare|Kişinev|Hartum|Podgorica
Namibya ülkesinin başkenti neresidir?|Windhoek|Duşanbe|Kigali|Katmandu
Angola ülkesinin başkenti neresidir?|Luanda|Harare|Montevideo|Mogadişu
Libya ülkesinin başkenti neresidir?|Trablus|Hanoi|Suva|Tallinn
Umman ülkesinin başkenti neresidir?|Maskat|Kâbil|Addis Ababa|Aşkabat
Yemen ülkesinin başkenti neresidir?|Sana|Santiago|Dakar|Ulan Batur
Ürdün ülkesinin başkenti neresidir?|Amman|Kâbil|Havana|Santiago
Fiji ülkesinin başkenti neresidir?|Suva|Ljubljana|Cakarta|Lusaka
Göbeklitepe hangi ilimizdedir?|Şanlıurfa|Eskişehir|Bartın|Rize
Sümela Manastırı hangi ilimizdedir?|Trabzon|Kütahya|Burdur|Bolu
Nemrut Dağı heykelleri hangi ilimizdedir?|Adıyaman|Nevşehir|Edirne|Karabük
Efes Antik Kenti hangi ilimizdedir?|İzmir|Çanakkale|Konya|Aksaray
Pamukkale travertenleri hangi ilimizdedir?|Denizli|Amasya|Şanlıurfa|Rize
Aspendos hangi ilimizdedir?|Antalya|Kars|Bolu|Bartın
Safranbolu evleri hangi ilimizdedir?|Karabük|Çorum|Nevşehir|Tokat
Ani Harabeleri hangi ilimizdedir?|Kars|Balıkesir|Aydın|Adıyaman
İshak Paşa Sarayı hangi ilimizdedir?|Ağrı|Bursa|Tokat|Kütahya
Akdamar Kilisesi hangi ilimizdedir?|Van|Burdur|Kayseri|Tokat
Peri bacaları hangi ilimizdedir?|Nevşehir|Konya|Şanlıurfa|Amasya
Truva hangi ilimizdedir?|Çanakkale|Ankara|Antalya|Kütahya
Hattuşa hangi ilimizdedir?|Çorum|Ankara|Eskişehir|Mardin
Çatalhöyük hangi ilimizdedir?|Konya|Ankara|Muğla|Karabük
Selimiye Camii hangi ilimizdedir?|Edirne|Ağrı|Amasya|Trabzon
Uzungöl hangi ilimizdedir?|Trabzon|Edirne|Rize|Kayseri
Ayder Yaylası hangi ilimizdedir?|Rize|Tunceli|Bolu|Trabzon
Salda Gölü hangi ilimizdedir?|Burdur|Muğla|Kars|Amasya
Abant Gölü hangi ilimizdedir?|Bolu|Ankara|Ağrı|Rize
Uludağ hangi ilimizdedir?|Bursa|Adıyaman|Kütahya|Ankara
Erciyes Dağı hangi ilimizdedir?|Kayseri|Sivas|Kütahya|Eskişehir
Hasankeyf hangi ilimizdedir?|Batman|Malatya|Çorum|Aksaray
Ulucanlar Cezaevi hangi ilimizdedir?|Ankara|Şanlıurfa|Erzurum|Malatya
Ölüdeniz hangi ilimizdedir?|Muğla|Aydın|Şanlıurfa|Ağrı
Munzur Vadisi hangi ilimizdedir?|Tunceli|Amasya|Çorum|Konya
Palandöken hangi ilimizdedir?|Erzurum|Antalya|Ankara|Bursa
Kartalkaya hangi ilimizdedir?|Bolu|Artvin|Ağrı|Aksaray
Ihlara Vadisi hangi ilimizdedir?|Aksaray|Tunceli|Denizli|Bolu
Afrodisias hangi ilimizdedir?|Aydın|Batman|Adıyaman|Çanakkale
Cennet ve Cehennem obrukları hangi ilimizdedir?|Mersin|Trabzon|Muğla|Erzurum
Zinciriye Medresesi hangi ilimizdedir?|Mardin|Mersin|Tunceli|Batman
Çifte Minareli Medrese hangi ilimizdedir?|Sivas|Artvin|Bolu|Denizli
Amasra hangi ilimizdedir?|Bartın|Tokat|Mersin|Ankara
Assos hangi ilimizdedir?|Çanakkale|Artvin|Ağrı|Bolu
Kaz Dağı Milli Parkı hangi ilimizdedir?|Balıkesir|Tunceli|Ağrı|Çorum
Frig Vadisi'ndeki Yazılıkaya hangi ilimizdedir?|Eskişehir|Trabzon|Diyarbakır|Edirne
Aizanoi hangi ilimizdedir?|Kütahya|Diyarbakır|Bartın|Mardin
Ballıca Mağarası hangi ilimizdedir?|Tokat|Mardin|Adıyaman|Çanakkale
Tortum Şelalesi hangi ilimizdedir?|Erzurum|Bolu|Tunceli|Burdur
Karagöl-Sahara Milli Parkı hangi ilimizdedir?|Artvin|Mardin|Kütahya|Tokat
Mençuna Şelalesi hangi ilimizdedir?|Artvin|İzmir|Ağrı|Sivas
Kral Kaya Mezarları (Yeşilırmak kıyısı) hangi ilimizdedir?|Amasya|Şanlıurfa|Antalya|Edirne
Malabadi Köprüsü hangi ilimizdedir?|Diyarbakır|Nevşehir|Karabük|Trabzon
Arslantepe Höyüğü hangi ilimizdedir?|Malatya|Kars|Erzurum|Trabzon
Machu Picchu hangi ülkededir?|Peru|Yunanistan|Avustralya|Vietnam
Petra hangi ülkededir?|Ürdün|Hırvatistan|Almanya|Venezuela
Angkor Wat hangi ülkededir?|Kamboçya|Norveç|Kanada|Ürdün
Tac Mahal hangi ülkededir?|Hindistan|Norveç|Bolivya|Meksika
Chichén Itzá hangi ülkededir?|Meksika|Vietnam|Tanzanya|Norveç
Paskalya Adası hangi ülkededir?|Şili|Tanzanya|İspanya|Belçika
Kilimanjaro Dağı hangi ülkededir?|Tanzanya|Polonya|Hırvatistan|Hindistan
Büyük Set Resifi hangi ülkededir?|Avustralya|Hindistan|Özbekistan|Vietnam
Banff Milli Parkı hangi ülkededir?|Kanada|Venezuela|Hırvatistan|Tanzanya
Plitvice Gölleri hangi ülkededir?|Hırvatistan|Romanya|Endonezya|Ürdün
Santorini hangi ülkededir?|Yunanistan|Güney Afrika|Vietnam|Hindistan
Bagan tapınakları hangi ülkededir?|Myanmar|Romanya|Bolivya|Özbekistan
Neuschwanstein Şatosu hangi ülkededir?|Almanya|Endonezya|Özbekistan|Güney Afrika
Stonehenge hangi ülkededir?|İngiltere|Belçika|Venezuela|Ürdün
Elhamra Sarayı hangi ülkededir?|İspanya|Polonya|Venezuela|Güney Afrika
Borobudur hangi ülkededir?|Endonezya|Almanya|Hindistan|Mali
Ha Long Körfezi hangi ülkededir?|Vietnam|Özbekistan|Hırvatistan|Endonezya
Salar de Uyuni tuz çölü hangi ülkededir?|Bolivya|Özbekistan|Tanzanya|Ürdün
Angel Şelalesi hangi ülkededir?|Venezuela|Ekvador|Peru|Norveç
Galapagos Adaları hangi ülkededir?|Ekvador|Hindistan|Özbekistan|Myanmar
Marakeş hangi ülkededir?|Fas|Kanada|Şili|Bolivya
Timbuktu hangi ülkededir?|Mali|Ekvador|Hırvatistan|İspanya
Dubrovnik hangi ülkededir?|Hırvatistan|Avustralya|Bolivya|Kanada
Brugge hangi ülkededir?|Belçika|Norveç|Ekvador|Polonya
Kraków hangi ülkededir?|Polonya|Kanada|Yunanistan|Ekvador
Semerkant hangi ülkededir?|Özbekistan|Tanzanya|Endonezya|Kanada
Transilvanya hangi ülkededir?|Romanya|Belçika|Kamboçya|Yunanistan
Table Dağı hangi ülkededir?|Güney Afrika|Avustralya|İngiltere|Hindistan
Geiranger Fiyordu hangi ülkededir?|Norveç|Mali|Özbekistan|Şili
Mostar Köprüsü hangi ülkededir?|Bosna-Hersek|Peru|Kanada|Fas
Japonya ülkesinin para birimi nedir?|yen|frank|yuan|baht
Hindistan ülkesinin para birimi nedir?|rupi|koruna|sol|zloti
Rusya ülkesinin para birimi nedir?|ruble|dong|forint|frank
Çin ülkesinin para birimi nedir?|yuan|dinar|grivna|koruna
Güney Kore ülkesinin para birimi nedir?|won|zloti|sol|grivna
İsviçre ülkesinin para birimi nedir?|frank|zloti|ruble|lari
Polonya ülkesinin para birimi nedir?|zloti|frank|grivna|dirhem
Macaristan ülkesinin para birimi nedir?|forint|lek|won|dirhem
Çekya ülkesinin para birimi nedir?|koruna|ruble|manat|şekel
İsrail ülkesinin para birimi nedir?|şekel|ruble|grivna|frank
Tayland ülkesinin para birimi nedir?|baht|dong|frank|sol
Ukrayna ülkesinin para birimi nedir?|grivna|forint|lek|sol
Gürcistan ülkesinin para birimi nedir?|lari|lek|dinar|grivna
Azerbaycan ülkesinin para birimi nedir?|manat|koruna|dinar|rand
İran ülkesinin para birimi nedir?|riyal|manat|koruna|frank
Kuveyt ülkesinin para birimi nedir?|dinar|real|dirhem|lek
Fas ülkesinin para birimi nedir?|dirhem|riyal|dinar|yuan
Güney Afrika ülkesinin para birimi nedir?|rand|dirhem|ringgit|dong
Brezilya ülkesinin para birimi nedir?|real|sol|yen|lek
Peru ülkesinin para birimi nedir?|sol|ruble|dong|rupi
Vietnam ülkesinin para birimi nedir?|dong|real|rupi|frank
Kazakistan ülkesinin para birimi nedir?|tenge|ringgit|frank|riyal
Arnavutluk ülkesinin para birimi nedir?|lek|baht|şekel|dong
Malezya ülkesinin para birimi nedir?|ringgit|rand|frank|riyal
Trabzon şehrinin antik ya da eski adı nedir?|Trapezus|Sebasteia|Nikaia|Saygon
Ankara şehrinin antik ya da eski adı nedir?|Ankyra|Sebasteia|Pergamon|Telmessos
Bergama şehrinin antik ya da eski adı nedir?|Pergamon|Ankyra|Trapezus|Hadrianopolis
Antalya şehrinin antik ya da eski adı nedir?|Attaleia|Leningrad|Seleukeia|Pergamon
Edirne şehrinin antik ya da eski adı nedir?|Hadrianopolis|Telmessos|Nikaia|Bombay
İznik şehrinin antik ya da eski adı nedir?|Nikaia|Seleukeia|Leningrad|Trapezus
Sivas şehrinin antik ya da eski adı nedir?|Sebasteia|Bombay|Attaleia|Hadrianopolis
Kayseri şehrinin antik ya da eski adı nedir?|Kaisareia/Mazaka|Attaleia|Stalingrad|Ankyra
Fethiye şehrinin antik ya da eski adı nedir?|Telmessos|Saygon|Seleukeia|Attaleia
Silifke şehrinin antik ya da eski adı nedir?|Seleukeia|Hadrianopolis|Attaleia|Kaisareia
Saint Petersburg (Sovyet dönemi) şehrinin antik ya da eski adı nedir?|Leningrad|Pergamon|Seleukeia|Nikaia
Volgograd (1925-1961) şehrinin antik ya da eski adı nedir?|Stalingrad|Ankyra|Kristiania|Kaisareia
Ho Chi Minh şehrinin antik ya da eski adı nedir?|Saygon|Stalingrad|Hadrianopolis|Telmessos
Mumbai şehrinin antik ya da eski adı nedir?|Bombay|Kristiania|Stalingrad|Nikaia
Oslo (1925 öncesi) şehrinin antik ya da eski adı nedir?|Kristiania|Leningrad|Nikaia|Sebasteia
Dünyanın en derin gölü hangisidir?|Baykal|Hazar|Titicaca|Tanganika
İki kıtaya yayılan şehir olarak İstanbul hangi iki kıtadadır?|asya ve avrupa|asya ve afrika|avrupa ve afrika|avrupa ve amerika
Dünyanın en tuzlu göllerinden biri olan ve içinde kolayca yüzülen göl hangisidir?|Lut Gölü/Ölü Deniz|Baykal|Victoria|Garda
Türkiye'nin en uzun nehri hangisidir?|Kızılırmak|Fırat|Sakarya|Yeşilırmak
Dünyada en çok insanın yaşadığı ada hangisidir?|Java|Honşu|Britanya|Madagaskar
Everest Dağı hangi iki ülkenin sınırındadır?|nepal ve çin|hindistan ve pakistan|nepal ve hindistan|çin ve butan
İtalya'nın içinde yer alan, Vatikan dışındaki küçük ülke hangisidir?|San Marino|Monako|Andorra|Malta
Çevresi tümüyle Güney Afrika ile kaplı ülke hangisidir?|Lesotho|Esvatini|Botsvana|Namibya
Yüzölçümü en küçük ülke hangisidir?|Vatikan|Monako|Nauru|San Marino
Grönland hangi ülkeye bağlıdır?|Danimarka|Kanada|Norveç|İzlanda
Amazon Nehri'nin döküldüğü okyanus hangisidir?|Atlas Okyanusu/Atlantik|Büyük Okyanus|Hint Okyanusu|Arktik Okyanusu
Dünyanın en büyük sıcak çölü hangisidir?|Sahra|Gobi|Kalahari|Atacama`,
"Tarih": `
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
Hezârfen Ahmed Çelebi'nin uçuşa başladığı söylenen yapı hangisidir?|Galata Kulesi|Kız Kulesi|Beyazıt Kulesi|Rumeli Hisarı
Malazgirt Meydan Muharebesi hangi yılda oldu?|1071|1921|1947|1929
İstanbul'un fethi hangi yılda oldu?|1453|1952|1861|1699
Fransız Devrimi hangi yılda oldu?|1789|1921|1571|1869
Amerika'nın Bağımsızlık Bildirgesi hangi yılda oldu?|1776|1853|1945|1526
Kristof Kolomb'un Amerika'ya ulaşması hangi yılda oldu?|1492|1853|1402|1176
Çaldıran Savaşı hangi yılda oldu?|1514|1243|1571|1666
Mohaç Meydan Muharebesi hangi yılda oldu?|1526|1912|1666|1402
İnebahtı Deniz Savaşı hangi yılda oldu?|1571|1396|1776|1924
Preveze Deniz Savaşı hangi yılda oldu?|1538|1789|1934|1666
Miryokefalon Savaşı hangi yılda oldu?|1176|1912|1071|1389
Kösedağ Savaşı hangi yılda oldu?|1243|1973|1666|1876
Ankara Savaşı hangi yılda oldu?|1402|1215|1974|1776
I. Kosova Savaşı hangi yılda oldu?|1389|1839|1396|1215
Niğbolu Savaşı hangi yılda oldu?|1396|1914|1815|1989
İkinci Viyana Kuşatması hangi yılda oldu?|1683|1666|1776|1934
Karlofça Antlaşması hangi yılda oldu?|1699|1492|1396|1928
Tanzimat Fermanı'nın ilanı hangi yılda oldu?|1839|1921|1912|1789
Birinci Meşrutiyet'in ilanı hangi yılda oldu?|1876|1952|1920|1928
İkinci Meşrutiyet'in ilanı hangi yılda oldu?|1908|1853|1924|1389
Kırım Savaşı'nın başlaması hangi yılda oldu?|1853|1947|1402|1243
Titanic'in batması hangi yılda oldu?|1912|1815|1908|1789
Sakarya Meydan Muharebesi hangi yılda oldu?|1921|1989|1991|1952
Harf Devrimi hangi yılda oldu?|1928|1815|1914|1924
TBMM'nin açılması hangi yılda oldu?|1920|1071|1986|1176
Türkiye'nin NATO'ya katılması hangi yılda oldu?|1952|1969|1947|1402
Berlin Duvarı'nın yıkılması hangi yılda oldu?|1989|1396|1876|1389
Sovyetler Birliği'nin dağılması hangi yılda oldu?|1991|1869|1861|1952
İnsanın Ay'a ilk ayak basması hangi yılda oldu?|1969|1526|1986|1947
Waterloo Savaşı hangi yılda oldu?|1815|1071|1912|1920
Rus Devrimi hangi yılda oldu?|1917|1921|1974|1453
Hiroşima'ya atom bombası atılması hangi yılda oldu?|1945|1989|1991|1839
Magna Carta'nın imzalanması hangi yılda oldu?|1215|1947|1396|1815
Büyük Londra Yangını hangi yılda oldu?|1666|1917|1989|1861
Çernobil faciası hangi yılda oldu?|1986|1402|1920|1973
Süveyş Kanalı'nın açılması hangi yılda oldu?|1869|1973|1861|1215
Panama Kanalı'nın açılması hangi yılda oldu?|1914|1815|1929|1991
Yeniçeri Ocağı'nın kaldırılması hangi yılda oldu?|1826|1947|1683|1815
Türk kadınının milletvekili seçme hakkını kazanması hangi yılda oldu?|1934|1526|1666|1815
Kıbrıs Barış Harekâtı hangi yılda oldu?|1974|1920|1945|1986
Boğaziçi (15 Temmuz Şehitler) Köprüsü'nün açılması hangi yılda oldu?|1973|1917|1929|1514
Halifeliğin kaldırılması hangi yılda oldu?|1924|1914|1929|1928
Amerikan İç Savaşı'nın başlaması hangi yılda oldu?|1861|1934|1538|1683
Hindistan'ın bağımsızlığı hangi yılda oldu?|1947|1861|1402|1920
Büyük Buhran'ı başlatan borsa çöküşü hangi yılda oldu?|1929|1914|1514|1396
Mısır'ın Osmanlı topraklarına katılması hangi padişah döneminde oldu?|Yavuz Sultan Selim|II. Selim|III. Ahmed|Kanuni Sultan Süleyman
Rodos'un fethi hangi padişah döneminde oldu?|Kanuni Sultan Süleyman|II. Mahmud|Orhan Gazi|IV. Mehmed
Kıbrıs'ın fethi hangi padişah döneminde oldu?|II. Selim|II. Mahmud|Yıldırım Bayezid|Abdülmecid
Sultanahmet Camii'nin yapımı hangi padişah döneminde oldu?|I. Ahmed|IV. Mehmed|II. Selim|Kanuni Sultan Süleyman
Topkapı Sarayı'nın yapımına başlanması hangi padişah döneminde oldu?|Fatih Sultan Mehmed|IV. Murad|II. Abdülhamid|Yavuz Sultan Selim
Dolmabahçe Sarayı'nın yapımı hangi padişah döneminde oldu?|Abdülmecid|Kanuni Sultan Süleyman|Fatih Sultan Mehmed|II. Mahmud
Nizam-ı Cedid'in kurulması hangi padişah döneminde oldu?|III. Selim|Kanuni Sultan Süleyman|II. Abdülhamid|I. Murad
Bursa'nın fethi hangi padişah döneminde oldu?|Orhan Gazi|II. Selim|IV. Mehmed|I. Ahmed
Edirne'nin alınması hangi padişah döneminde oldu?|I. Murad|II. Mahmud|II. Abdülhamid|II. Selim
Anadolu Hisarı'nın yapımı hangi padişah döneminde oldu?|Yıldırım Bayezid|I. Murad|II. Mahmud|Fatih Sultan Mehmed
Bağdat'ın 1638'de geri alınması hangi padişah döneminde oldu?|IV. Murad|Yıldırım Bayezid|I. Ahmed|II. Abdülhamid
Hicaz Demiryolu'nun yapımı hangi padişah döneminde oldu?|II. Abdülhamid|Abdülmecid|I. Ahmed|Kanuni Sultan Süleyman
Lale Devri hangi padişah döneminde oldu?|III. Ahmed|IV. Mehmed|III. Selim|Kanuni Sultan Süleyman
Takvim-i Vekayi'nin çıkması hangi padişah döneminde oldu?|II. Mahmud|Yavuz Sultan Selim|Fatih Sultan Mehmed|IV. Mehmed
Girit'in alınmasının tamamlanması hangi padişah döneminde oldu?|IV. Mehmed|Fatih Sultan Mehmed|II. Abdülhamid|Yıldırım Bayezid
Demir Leydi kimin lakabıdır ya da unvanıdır?|Margaret Thatcher|III. Vlad|Otto von Bismarck|Hızır Reis
Güneş Kral kimin lakabıdır ya da unvanıdır?|XIV. Louis|I. Richard|Erwin Rommel|Margaret Thatcher
Aslan Yürekli kimin lakabıdır ya da unvanıdır?|I. Richard|Otto von Bismarck|Jeanne d'Arc|Gandhi
Korkunç İvan kimin lakabıdır ya da unvanıdır?|IV. İvan|Margaret Thatcher|Manfred von Richthofen|Gandhi
Demir Şansölye kimin lakabıdır ya da unvanıdır?|Otto von Bismarck|III. Vlad|Manfred von Richthofen|Gandhi
Çöl Tilkisi kimin lakabıdır ya da unvanıdır?|Erwin Rommel|Jeanne d'Arc|I. Richard|T. E. Lawrence
Orléans Bakiresi kimin lakabıdır ya da unvanıdır?|Jeanne d'Arc|XIV. Louis|I. Elizabeth|Erwin Rommel
Kızıl Baron kimin lakabıdır ya da unvanıdır?|Manfred von Richthofen|Hızır Reis|Erwin Rommel|Margaret Thatcher
Bakire Kraliçe kimin lakabıdır ya da unvanıdır?|I. Elizabeth|Hasan Paşa|Margaret Thatcher|III. Vlad
Kazıklı Voyvoda kimin lakabıdır ya da unvanıdır?|III. Vlad|Margaret Thatcher|Gandhi|XIV. Louis
Barbaros kimin lakabıdır ya da unvanıdır?|Hızır Reis|Jeanne d'Arc|Erwin Rommel|I. Richard
Tiryaki kimin lakabıdır ya da unvanıdır?|Hasan Paşa|Hızır Reis|Otto von Bismarck|Margaret Thatcher
Mahatma kimin lakabıdır ya da unvanıdır?|Gandhi|Otto von Bismarck|Jeanne d'Arc|Margaret Thatcher
Arabistanlı kimin lakabıdır ya da unvanıdır?|T. E. Lawrence|Hasan Paşa|III. Vlad|XIV. Louis
Fidel Castro hangi ülkenin lideriydi?|Küba|Kamboçya|Irak|Etiyopya
Nelson Mandela hangi ülkenin lideriydi?|Güney Afrika|İspanya|Polonya|Arnavutluk
Josip Broz Tito hangi ülkenin lideriydi?|Yugoslavya|Venezuela|Uganda|Kamboçya
Charles de Gaulle hangi ülkenin lideriydi?|Fransa|Gana|Arjantin|Portekiz
Francisco Franco hangi ülkenin lideriydi?|İspanya|Küba|Libya|Zimbabve
Benito Mussolini hangi ülkenin lideriydi?|İtalya|Küba|Romanya|Etiyopya
Nikolay Çavuşesku hangi ülkenin lideriydi?|Romanya|Fransa|Uganda|Hindistan
Enver Hoca hangi ülkenin lideriydi?|Arnavutluk|Uganda|Fransa|Kamboçya
Cemal Abdünnasır hangi ülkenin lideriydi?|Mısır|Küba|Çekya|Gana
Muammer Kaddafi hangi ülkenin lideriydi?|Libya|Mısır|Gana|Portekiz
Saddam Hüseyin hangi ülkenin lideriydi?|Irak|Bosna-Hersek|Senegal|Pakistan
Haile Selasiye hangi ülkenin lideriydi?|Etiyopya|Arnavutluk|Çekya|Zimbabve
Jawaharlal Nehru hangi ülkenin lideriydi?|Hindistan|Çin|Çekya|Bosna-Hersek
Muhammed Ali Cinnah hangi ülkenin lideriydi?|Pakistan|Zimbabve|Bosna-Hersek|Yugoslavya
Mao Zedong hangi ülkenin lideriydi?|Çin|Fransa|Portekiz|Vietnam
Ho Chi Minh hangi ülkenin lideriydi?|Vietnam|Hindistan|Polonya|Tunus
Pol Pot hangi ülkenin lideriydi?|Kamboçya|Etiyopya|Pakistan|Mısır
Augusto Pinochet hangi ülkenin lideriydi?|Şili|Romanya|Çin|Küba
Juan Perón hangi ülkenin lideriydi?|Arjantin|Gana|Bosna-Hersek|Almanya
Hugo Chávez hangi ülkenin lideriydi?|Venezuela|Etiyopya|Arjantin|Mısır
İdi Amin hangi ülkenin lideriydi?|Uganda|İtalya|Küba|Kamboçya
Robert Mugabe hangi ülkenin lideriydi?|Zimbabve|Vietnam|Bosna-Hersek|Polonya
Habib Burgiba hangi ülkenin lideriydi?|Tunus|İspanya|Polonya|Bosna-Hersek
Leopold Senghor hangi ülkenin lideriydi?|Senegal|İspanya|Küba|Romanya
Kwame Nkrumah hangi ülkenin lideriydi?|Gana|Mısır|Zimbabve|Azerbaycan
Lech Wałęsa hangi ülkenin lideriydi?|Polonya|İspanya|Bosna-Hersek|Arnavutluk
Václav Havel hangi ülkenin lideriydi?|Çekya|Gana|Senegal|Uganda
Willy Brandt hangi ülkenin lideriydi?|Almanya|Tunus|Romanya|Küba
Olof Palme hangi ülkenin lideriydi?|İsveç|Polonya|Arnavutluk|Güney Afrika
Antonio Salazar hangi ülkenin lideriydi?|Portekiz|Hindistan|Azerbaycan|Mısır
Haydar Aliyev hangi ülkenin lideriydi?|Azerbaycan|Portekiz|Etiyopya|Almanya
Aliya İzzetbegoviç hangi ülkenin lideriydi?|Bosna-Hersek|Pakistan|İtalya|Uganda
Osmanlı devletinin ya da hanedanının kurucusu kimdir?|Osman Gazi|Şah İsmail|Cengiz Han|Nadir Şah
Büyük Selçuklu devletinin ya da hanedanının kurucusu kimdir?|Tuğrul Bey|Bilge Kül Kadir Han|Alp Tegin|Selahaddin Eyyubi
Türkiye Selçuklu devletinin ya da hanedanının kurucusu kimdir?|Kutalmışoğlu Süleyman Şah|Cengiz Han|Bilge Kül Kadir Han|II. Kiros
Moğol İmparatorluğu devletinin ya da hanedanının kurucusu kimdir?|Cengiz Han|Babür Şah|Alp Tegin|Nadir Şah
Babür İmparatorluğu devletinin ya da hanedanının kurucusu kimdir?|Babür Şah|İlteriş Kutluk Kağan|II. Kiros|Şah İsmail
Safevi devletinin ya da hanedanının kurucusu kimdir?|Şah İsmail|Tuğrul Bey|İlteriş Kutluk Kağan|Babür Şah
Eyyubi devletinin ya da hanedanının kurucusu kimdir?|Selahaddin Eyyubi|II. Kiros|Babür Şah|Tolunoğlu Ahmed
Karahanlı devletinin ya da hanedanının kurucusu kimdir?|Bilge Kül Kadir Han|Abdülaziz bin Suud|Şah İsmail|Bumin Kağan
Göktürk devletinin ya da hanedanının kurucusu kimdir?|Bumin Kağan|Alp Tegin|İlteriş Kutluk Kağan|Kutalmışoğlu Süleyman Şah
İkinci Göktürk devletinin ya da hanedanının kurucusu kimdir?|İlteriş Kutluk Kağan|Nadir Şah|Cengiz Han|Tolunoğlu Ahmed
Gazneli devletinin ya da hanedanının kurucusu kimdir?|Alp Tegin|Abdülaziz bin Suud|Şah İsmail|Chandragupta
Tolunoğulları devletinin ya da hanedanının kurucusu kimdir?|Tolunoğlu Ahmed|Chandragupta|Cengiz Han|Bumin Kağan
Pers Ahameniş İmparatorluğu devletinin ya da hanedanının kurucusu kimdir?|II. Kiros|Şah İsmail|Sargon|Osman Gazi
Akad devletinin ya da hanedanının kurucusu kimdir?|Sargon|İlteriş Kutluk Kağan|Tolunoğlu Ahmed|Cengiz Han
Maurya İmparatorluğu devletinin ya da hanedanının kurucusu kimdir?|Chandragupta|Abdülaziz bin Suud|Osman Gazi|İlteriş Kutluk Kağan
Afşar hanedanı devletinin ya da hanedanının kurucusu kimdir?|Nadir Şah|Selahaddin Eyyubi|Abdülaziz bin Suud|II. Kiros
Suudi Arabistan Krallığı devletinin ya da hanedanının kurucusu kimdir?|Abdülaziz bin Suud|Sargon|Bumin Kağan|Osman Gazi
Çivi yazısı hangi uygarlığın eseridir ya da geleneğidir?|Sümerler|Hititler|Mayalar|Eski Mısırlılar
Hiyeroglif hangi uygarlığın eseridir ya da geleneğidir?|Eski Mısırlılar|Göktürkler|Frigler|Fenikeliler
Çin Seddi hangi uygarlığın eseridir ya da geleneğidir?|Çinliler|Frigler|Fenikeliler|Persler
Quipu adlı düğümlü kayıt ipleri hangi uygarlığın eseridir ya da geleneğidir?|İnkalar|Minoslular|Sümerler|Yunanlar
Kolezyum hangi uygarlığın eseridir ya da geleneğidir?|Romalılar|Hititler|Fenikeliler|İnkalar
Parthenon hangi uygarlığın eseridir ya da geleneğidir?|Yunanlar|Hititler|Sümerler|Eski Mısırlılar
Tenoçtitlan kenti hangi uygarlığın eseridir ya da geleneğidir?|Aztekler|Sümerler|Romalılar|Mayalar
Tikal piramitleri hangi uygarlığın eseridir ya da geleneğidir?|Mayalar|Yunanlar|Fenikeliler|Asurlular
Knossos Sarayı hangi uygarlığın eseridir ya da geleneğidir?|Minoslular|Çinliler|Persler|Aztekler
Alfabenin atası sayılan 22 harfli yazı hangi uygarlığın eseridir ya da geleneğidir?|Fenikeliler|Persler|Minoslular|İnkalar
Tuşpa (Van) Kalesi hangi uygarlığın eseridir ya da geleneğidir?|Urartular|Persler|Minoslular|Aztekler
Midas Anıtı hangi uygarlığın eseridir ya da geleneğidir?|Frigler|Urartular|Fenikeliler|Asurlular
Kadeş Antlaşması'nın Anadolu'daki tarafı hangi uygarlığın eseridir ya da geleneğidir?|Hititler|Romalılar|Fenikeliler|Yunanlar
Ninova kütüphanesi hangi uygarlığın eseridir ya da geleneğidir?|Asurlular|Göktürkler|Persler|Minoslular
Orhun Yazıtları hangi uygarlığın eseridir ya da geleneğidir?|Göktürkler|Asurlular|Çinliler|Romalılar
Persepolis hangi uygarlığın eseridir ya da geleneğidir?|Persler|Frigler|Minoslular|Hititler
Osmanlı'da "Divan-ı Hümayun" neydi?|devlet işlerinin görüşüldüğü kurul|üründen alınan onda bir vergi|askerî hizmete karşılık verilen gelirli toprak|ulak ve posta konaklama sistemi
Osmanlı'da "Tımar" neydi?|askerî hizmete karşılık verilen gelirli toprak|askerî müzik topluluğu|esnaf birliği|üründen alınan onda bir vergi
Osmanlı'da "Devşirme" neydi?|Hristiyan çocukların asker ve memur yetiştirilmesi|fermanlara tuğra çeken görevli|şehrin güvenliğine bakan görevli|padişahın yazılı buyruğu
Osmanlı'da "Ulufe" neydi?|yeniçerilere verilen üç aylık maaş|askerî müzik topluluğu|dışişlerinden sorumlu görevli|maliyeden sorumlu görevli
Osmanlı'da "Kaptan-ı Derya" neydi?|donanma komutanı|ulak ve posta konaklama sistemi|şehrin güvenliğine bakan görevli|Hristiyan çocukların asker ve memur yetiştirilmesi
Osmanlı'da "Reisülküttap" neydi?|dışişlerinden sorumlu görevli|fermanlara tuğra çeken görevli|yabancılara verilen ticari ayrıcalık|maliyeden sorumlu görevli
Osmanlı'da "Defterdar" neydi?|maliyeden sorumlu görevli|haremin hizmet ve korumasından sorumlu görevli|sarayda devlet adamı yetiştiren okul|donanma komutanı
Osmanlı'da "Nişancı" neydi?|fermanlara tuğra çeken görevli|şehrin güvenliğine bakan görevli|donanma komutanı|yabancılara verilen ticari ayrıcalık
Osmanlı'da "Cizye" neydi?|gayrimüslimlerden alınan vergi|devlet işlerinin görüşüldüğü kurul|padişahın imzası|askerî müzik topluluğu
Osmanlı'da "Aşar" neydi?|üründen alınan onda bir vergi|donanma komutanı|Hristiyan çocukların asker ve memur yetiştirilmesi|maliyeden sorumlu görevli
Osmanlı'da "Enderun" neydi?|sarayda devlet adamı yetiştiren okul|askerî müzik topluluğu|sınır boylarında akın yapan hafif süvari|ulak ve posta konaklama sistemi
Osmanlı'da "Harem ağası" neydi?|haremin hizmet ve korumasından sorumlu görevli|ulak ve posta konaklama sistemi|fermanlara tuğra çeken görevli|padişahın yazılı buyruğu
Osmanlı'da "Kapitülasyon" neydi?|yabancılara verilen ticari ayrıcalık|üründen alınan onda bir vergi|sarayda devlet adamı yetiştiren okul|yeniçerilere verilen üç aylık maaş
Osmanlı'da "Menzil teşkilatı" neydi?|ulak ve posta konaklama sistemi|donanma komutanı|dışişlerinden sorumlu görevli|gayrimüslimlerden alınan vergi
Osmanlı'da "Subaşı" neydi?|şehrin güvenliğine bakan görevli|askerî müzik topluluğu|dışişlerinden sorumlu görevli|padişahın imzası
Osmanlı'da "Mehter" neydi?|askerî müzik topluluğu|yabancılara verilen ticari ayrıcalık|şehrin güvenliğine bakan görevli|dışişlerinden sorumlu görevli
Osmanlı'da "Ferman" neydi?|padişahın yazılı buyruğu|dışişlerinden sorumlu görevli|askerî hizmete karşılık verilen gelirli toprak|şehrin güvenliğine bakan görevli
Osmanlı'da "Lonca" neydi?|esnaf birliği|fermanlara tuğra çeken görevli|padişahın imzası|devlet işlerinin görüşüldüğü kurul
Osmanlı'da "Akıncı" neydi?|sınır boylarında akın yapan hafif süvari|Hristiyan çocukların asker ve memur yetiştirilmesi|padişahın imzası|devlet işlerinin görüşüldüğü kurul
Osmanlı'da "Tuğra" neydi?|padişahın imzası|fermanlara tuğra çeken görevli|şehrin güvenliğine bakan görevli|sarayda devlet adamı yetiştiren okul
Truva atı hilesi hangi savaşta yaşandı?|Truva Savaşı|Çanakkale Savaşı|Kırım Savaşı|İkinci Dünya Savaşı
Seyit Onbaşı'nın top mermisini taşıması hangi savaşta yaşandı?|Çanakkale Savaşı|Trablusgarp Savaşı|Yüz Yıl Savaşları|İkinci Dünya Savaşı
Normandiya Çıkarması hangi savaşta yaşandı?|İkinci Dünya Savaşı|Çanakkale Savaşı|Kırım Savaşı|Truva Savaşı
Tet Saldırısı hangi savaşta yaşandı?|Vietnam Savaşı|Yüz Yıl Savaşları|İkinci Dünya Savaşı|Trablusgarp Savaşı
Gettysburg Muharebesi hangi savaşta yaşandı?|Amerikan İç Savaşı|Vietnam Savaşı|Trablusgarp Savaşı|İspanya İç Savaşı
Somme Muharebesi hangi savaşta yaşandı?|Birinci Dünya Savaşı|Kore Savaşı|Yüz Yıl Savaşları|Truva Savaşı
Florence Nightingale'in ünlü hemşireliği hangi savaşta yaşandı?|Kırım Savaşı|Truva Savaşı|Amerikan İç Savaşı|Kore Savaşı
Guernica'nın bombalanması hangi savaşta yaşandı?|İspanya İç Savaşı|Amerikan İç Savaşı|Yüz Yıl Savaşları|Kurtuluş Savaşı
Kunuri Muharebesi hangi savaşta yaşandı?|Kore Savaşı|Truva Savaşı|Çanakkale Savaşı|Trablusgarp Savaşı
Agincourt Muharebesi hangi savaşta yaşandı?|Yüz Yıl Savaşları|Kore Savaşı|Truva Savaşı|Amerikan İç Savaşı
Şerife Bacı'nın kağnıyla cephane taşıması hangi savaşta yaşandı?|Kurtuluş Savaşı|Kırım Savaşı|Truva Savaşı|Vietnam Savaşı
Mustafa Kemal'in Derne'de görev alması hangi savaşta yaşandı?|Trablusgarp Savaşı|İkinci Dünya Savaşı|Kurtuluş Savaşı|Kore Savaşı
Kadife Devrim hangi ülkede gerçekleşti?|Çekoslovakya|Gürcistan|Tunus|Ukrayna
Karanfil Devrimi hangi ülkede gerçekleşti?|Portekiz|ABD|Tunus|Güney Afrika
Kültür Devrimi hangi ülkede gerçekleşti?|Çin|Portekiz|Rusya|Fransa
Meiji Restorasyonu hangi ülkede gerçekleşti?|Japonya|Çin|Gürcistan|Portekiz
Apartheid rejimi hangi ülkede gerçekleşti?|Güney Afrika|Fransa|ABD|Portekiz
Watergate skandalı hangi ülkede gerçekleşti?|ABD|Çin|Gürcistan|Çekoslovakya
Turuncu Devrim hangi ülkede gerçekleşti?|Ukrayna|Hindistan|ABD|Portekiz
Gül Devrimi hangi ülkede gerçekleşti?|Gürcistan|ABD|Japonya|Güney Afrika
Yasemin Devrimi hangi ülkede gerçekleşti?|Tunus|Çin|Hindistan|Portekiz
Tuz Yürüyüşü hangi ülkede gerçekleşti?|Hindistan|Ukrayna|Gürcistan|Çin
Paris Komünü hangi ülkede gerçekleşti?|Fransa|Portekiz|Hindistan|Çin
Tiananmen olayları hangi ülkede gerçekleşti?|Çin|Kuzey İrlanda|Portekiz|Hindistan
Boksör Ayaklanması hangi ülkede gerçekleşti?|Çin|Kuzey İrlanda|Tunus|Gürcistan
Dekabrist Ayaklanması hangi ülkede gerçekleşti?|Rusya|Tunus|Çekoslovakya|Fransa
Kanlı Pazar (1972) hangi ülkede gerçekleşti?|Kuzey İrlanda|Tunus|Portekiz|Çin
Türkiye'nin ilk başbakanı kimdir?|İsmet İnönü|Celal Bayar|Fevzi Çakmak|Rauf Orbay
Mısır'da Rosetta Taşı'nı çözerek hiyeroglifi okuyan kişi kimdir?|Champollion/Jean-François Champollion|Howard Carter|Heinrich Schliemann|Napolyon
Tutankhamun'un mezarını 1922'de bulan arkeolog kimdir?|Howard Carter|Heinrich Schliemann|Arthur Evans|Champollion
Truva kalıntılarını kazan Alman kimdir?|Heinrich Schliemann|Howard Carter|Carl Humann|Theodor Wiegand
Dünyayı dolaşan ilk sefer kimin komutasında başladı?|Macellan|Kristof Kolomb|Vasco da Gama|James Cook
Ümit Burnu'nu dolaşarak Hindistan'a ulaşan denizci kimdir?|Vasco da Gama|Macellan|Amerigo Vespucci|Francis Drake
Sezar'ı öldürenler arasında bulunan ve "Sen de mi?" sözüyle anılan kişi kimdir?|Brutus|Neron|Augustus|Cicero
Nazi Almanyası'nın şifreli haberleşme makinesinin adı neydi?|Enigma|Colossus|Sputnik|Morse
Osmanlı'da "Ferman padişahın, dağlar bizimdir" sözüyle anılan ozan kimdir?|Dadaloğlu|Köroğlu|Karacaoğlan|Pir Sultan Abdal`,
"Yeme içme": `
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
Çilek botanikte gerçek bir "üzümsü meyve" (berry) sayılmaz; herkesi şaşırtan hangi uzun meyve sayılır?|Muz|Armut|Ananas|İncir
Suşi hangi ülke mutfağından gelir?|Japonya|Mısır|Vietnam|Yeni Zelanda
Paella hangi ülke mutfağından gelir?|İspanya|Ukrayna|İskoçya|Endonezya
Tako hangi ülke mutfağından gelir?|Meksika|Etiyopya|Hindistan|Lübnan
Pierogi hangi ülke mutfağından gelir?|Polonya|İspanya|Avusturya|Rusya
Kimchi hangi ülke mutfağından gelir?|Kore|Güney Afrika|Ermenistan|Malezya
Pad thai hangi ülke mutfağından gelir?|Tayland|İsviçre|Japonya|Belçika
Gulaş hangi ülke mutfağından gelir?|Macaristan|Japonya|Fransa|Etiyopya
Fondü hangi ülke mutfağından gelir?|İsviçre|Endonezya|Yunanistan|Yeni Zelanda
Ceviche hangi ülke mutfağından gelir?|Peru|İran|Etiyopya|İsviçre
Feijoada hangi ülke mutfağından gelir?|Brezilya|Vietnam|İtalya|Almanya
Biryani hangi ülke mutfağından gelir?|Hindistan|Fransa|Kore|Almanya
Pho hangi ülke mutfağından gelir?|Vietnam|İran|Tayland|Lübnan
Borş çorbası hangi ülke mutfağından gelir?|Ukrayna|Japonya|Vietnam|Portekiz
Risotto hangi ülke mutfağından gelir?|İtalya|İngiltere|Peru|Yunanistan
Spanakopita hangi ülke mutfağından gelir?|Yunanistan|Ermenistan|Lübnan|İspanya
Haggis hangi ülke mutfağından gelir?|İskoçya|Mısır|Hindistan|Vietnam
Bacalhau hangi ülke mutfağından gelir?|Portekiz|İtalya|İsveç|Kore
Asado hangi ülke mutfağından gelir?|Arjantin|Tayland|İran|Güney Afrika
Tajin hangi ülke mutfağından gelir?|Fas|İsveç|İspanya|Kore
İnjera hangi ülke mutfağından gelir?|Etiyopya|Fransa|Brezilya|Gürcistan
Poutine hangi ülke mutfağından gelir?|Kanada|İtalya|Ermenistan|Kore
Schnitzel (Viyana usulü) hangi ülke mutfağından gelir?|Avusturya|Venezuela|Lübnan|Japonya
Pretzel hangi ülke mutfağından gelir?|Almanya|Ermenistan|Arjantin|İsviçre
Smørrebrød hangi ülke mutfağından gelir?|Danimarka|Ukrayna|Portekiz|Meksika
Nasi goreng hangi ülke mutfağından gelir?|Endonezya|Vietnam|Avusturya|Filipinler
Arepa hangi ülke mutfağından gelir?|Venezuela|Japonya|Etiyopya|Endonezya
Haçapuri hangi ülke mutfağından gelir?|Gürcistan|Hindistan|Filipinler|Japonya
Plov (ulusal yemek) hangi ülke mutfağından gelir?|Özbekistan|İskoçya|Yeni Zelanda|Arjantin
Waffle (Brüksel usulü) hangi ülke mutfağından gelir?|Belçika|İskoçya|Gürcistan|Vietnam
Koşari hangi ülke mutfağından gelir?|Mısır|Afganistan|Macaristan|Güney Afrika
Pavlova tatlısı hangi ülke mutfağından gelir?|Yeni Zelanda|Özbekistan|Ukrayna|Portekiz
Laksa hangi ülke mutfağından gelir?|Malezya|Hindistan|Özbekistan|Belçika
Adobo hangi ülke mutfağından gelir?|Filipinler|Belçika|Portekiz|Hindistan
Fish and chips hangi ülke mutfağından gelir?|İngiltere|Malezya|Gürcistan|İspanya
Ratatouille hangi ülke mutfağından gelir?|Fransa|Peru|Japonya|Güney Afrika
Khash çorbası hangi ülke mutfağından gelir?|Ermenistan|İtalya|Brezilya|Kore
Beşparmak hangi ülke mutfağından gelir?|Kazakistan|Vietnam|Yunanistan|Meksika
Tabule hangi ülke mutfağından gelir?|Lübnan|Portekiz|Rusya|İspanya
Stroganof hangi ülke mutfağından gelir?|Rusya|Afganistan|Peru|Almanya
Köttbullar köfteleri hangi ülke mutfağından gelir?|İsveç|İsviçre|Almanya|Malezya
Tamago hangi ülke mutfağından gelir?|Japonya|Malezya|Kazakistan|İran
Gazpaço hangi ülke mutfağından gelir?|İspanya|Almanya|Endonezya|Brezilya
Bibimbap hangi ülke mutfağından gelir?|Kore|Tayland|Belçika|Japonya
Tom yum çorbası hangi ülke mutfağından gelir?|Tayland|Yeni Zelanda|Lübnan|Filipinler
Tiramisu hangi ülke mutfağından gelir?|İtalya|Portekiz|Endonezya|Yeni Zelanda
Profiterol hangi ülke mutfağından gelir?|Fransa|Venezuela|İskoçya|İtalya
Bobotie hangi ülke mutfağından gelir?|Güney Afrika|İspanya|İngiltere|Peru
Ghormeh sabzi hangi ülke mutfağından gelir?|İran|Filipinler|İspanya|Yeni Zelanda
Mantu hangi ülke mutfağından gelir?|Afganistan|İsviçre|Hindistan|Japonya
Künefe hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Hatay|Bursa|Trabzon|Kayseri
İskender kebap hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Bursa|Trabzon|Hatay|Mersin
Mantı hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Kayseri|Rize|Şanlıurfa|Bursa
Leblebi hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Çorum|Balıkesir|Adana|Edirne
Höşmerim hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Balıkesir|Eskişehir|Kayseri|Sivas
Etli ekmek hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Konya|Çanakkale|Kars|Kocaeli
Kestane şekeri hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Bursa|Malatya|Mersin|Adana
Akçaabat köftesi hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Trabzon|Diyarbakır|Ağrı|Kars
İnegöl köfte hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Bursa|Malatya|Van|Karabük
Lokum (Safranbolu) hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Karabük|Adana|Muğla|Bursa
Pişmaniye hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Kocaeli|Ağrı|Hatay|Eskişehir
Tantuni hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Mersin|Bitlis|Çorum|Trabzon
Çiğ börek hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Eskişehir|Ağrı|Antalya|Rize
Boyoz hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|İzmir|Malatya|Rize|Konya
Ciğer sarma ve tava ciğer hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Edirne|Bitlis|Antalya|Eskişehir
Büryan hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Bitlis|Çanakkale|Bursa|Eskişehir
Otlu peynir hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Van|Bursa|Diyarbakır|Trabzon
Mırra hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Şanlıurfa|Bursa|Kars|Rize
Kayısı hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Malatya|Bursa|Sivas|Karabük
Laz böreği hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Rize|Bursa|Trabzon|Kayseri
Beyran çorbası hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Gaziantep|Rize|Kayseri|Sivas
Kaz eti hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Kars|Adana|Eskişehir|Bursa
Peynir helvası hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Çanakkale|Karabük|Antalya|Çorum
Hamsiköy sütlacı hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Trabzon|Kayseri|Sivas|İzmir
Piyaz (tahinli) hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Antalya|Adana|Bursa|Trabzon
Çökertme kebabı hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Muğla|Bursa|Gaziantep|Edirne
Madımak hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Sivas|Adana|Diyarbakır|İzmir
Kaburga dolması hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Diyarbakır|Mersin|Eskişehir|Gaziantep
Abdigör köftesi hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Ağrı|Adana|Çanakkale|Van
Şalgam hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Adana|Bursa|Karabük|Çanakkale
Bici bici hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Adana|Diyarbakır|Eskişehir|Bursa
Tulum peyniri (en ünlüsü) hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Erzincan|Diyarbakır|Çorum|Konya
Humus yapımının temel malzemesi nedir?|nohut|üzüm|fındık|manda sütü
Tofu yapımının temel malzemesi nedir?|soya fasulyesi|balık yumurtası|nohut|yoğurt
Guacamole yapımının temel malzemesi nedir?|avokado|üzüm|soya fasulyesi|şeker
Tahin yapımının temel malzemesi nedir?|susam|patlıcan|mısır unu|tahin
Pesto yapımının temel malzemesi nedir?|fesleğen|ceviz|nohut|manyok kökü
Tekila yapımının temel malzemesi nedir?|mavi agave|nohut|fındık|susam
Saki yapımının temel malzemesi nedir?|pirinç|manyok kökü|fındık|dana eti
Marzipan yapımının temel malzemesi nedir?|badem|fesleğen|soya fasulyesi|yumurta ve domates
Falafel yapımının temel malzemesi nedir?|nohut|ince bulgur|mavi agave|çay
Polenta yapımının temel malzemesi nedir?|mısır unu|hayvan kemiği ve derisi|çay|soya fasulyesi
Baba gannuş yapımının temel malzemesi nedir?|patlıcan|mısır unu|susam|fesleğen
Tarama yapımının temel malzemesi nedir?|balık yumurtası|soya fasulyesi|kuru bakla|nohut
Cacık yapımının temel malzemesi nedir?|yoğurt|karabuğday|mısır unu|ceviz
Nutella (kuruyemişi) yapımının temel malzemesi nedir?|fındık|kuru bakla|kırmızı mercimek|balık yumurtası
Menemen yapımının temel malzemesi nedir?|yumurta ve domates|nohut|üzüm|badem
Mücver yapımının temel malzemesi nedir?|kabak|yoğurt|ceviz|fındık
Ayran yapımının temel malzemesi nedir?|yoğurt|kabak|mısır unu|nohut
Salep yapımının temel malzemesi nedir?|orkide yumrusu|yumurta ve domates|mısır unu|fesleğen
Mozzarella (geleneksel) yapımının temel malzemesi nedir?|manda sütü|nohut|kırmızı biber ve ceviz|susam
Rokfor yapımının temel malzemesi nedir?|koyun sütü|kabak|tahin|lahana
Karamel yapımının temel malzemesi nedir?|şeker|badem|kırmızı mercimek|dana eti
Pekmez (en yaygın) yapımının temel malzemesi nedir?|üzüm|patlıcan|şeker|manda sütü
Tapyoka yapımının temel malzemesi nedir?|manyok kökü|kuru bakla|fındık|tahin
Soba eriştesi yapımının temel malzemesi nedir?|karabuğday|balık yumurtası|lahana|ceviz
Miso yapımının temel malzemesi nedir?|soya fasulyesi|yoğurt|üzüm|hayvan kemiği ve derisi
Jelatin yapımının temel malzemesi nedir?|hayvan kemiği ve derisi|pirinç ve safran|şeker|dana eti
Kapuska yapımının temel malzemesi nedir?|lahana|pirinç ve safran|susam|şeker
Pastırma yapımının temel malzemesi nedir?|dana eti|susam|fındık|nohut
Çerkez tavuğu sosu yapımının temel malzemesi nedir?|ceviz|manda sütü|çay|kırmızı mercimek
Fava yapımının temel malzemesi nedir?|kuru bakla|yumurta ve domates|ince bulgur|avokado
Hibeş yapımının temel malzemesi nedir?|tahin|mavi agave|yumurta ve domates|balık yumurtası
Kısır yapımının temel malzemesi nedir?|ince bulgur|avokado|tahin|pirinç
Zerde yapımının temel malzemesi nedir?|pirinç ve safran|tahin|hayvan kemiği ve derisi|çay
Kombucha yapımının temel malzemesi nedir?|çay|nohut|lahana|patlıcan
Ezogelin çorbası yapımının temel malzemesi nedir?|kırmızı mercimek|soya fasulyesi|patlıcan|kuru bakla
Muhammara yapımının temel malzemesi nedir?|kırmızı biber ve ceviz|manda sütü|ince bulgur|yoğurt
"Espresso" nasıl bir yiyecek ya da içecektir?|yoğun kahve|yumuşak peynir|toz yeşil çay|kıvırcık yapraklı lahana
"Matcha" nasıl bir yiyecek ya da içecektir?|toz yeşil çay|yumuşak peynir|yer altı mantarı|peynirli jambonlu tost
"Gorgonzola" nasıl bir yiyecek ya da içecektir?|küflü peynir|kurutulmuş jambon|tüylü tropik meyve|dev turunçgil
"Prosciutto" nasıl bir yiyecek ya da içecektir?|kurutulmuş jambon|tüylü tropik meyve|küflü peynir|uzun ekmek
"Farfalle" nasıl bir yiyecek ya da içecektir?|kelebek makarna|yulaflı kahvaltılık|domatesli mozzarellalı salata|salamura çiçek tomurcuğu
"Penne" nasıl bir yiyecek ya da içecektir?|kalem makarna|yarı oksitlenmiş çay|toz yeşil çay|yumuşak peynir
"Baget" nasıl bir yiyecek ya da içecektir?|uzun ekmek|yumuşak peynir|sütsüz meyveli dondurma|yer altı mantarı
"Brie" nasıl bir yiyecek ya da içecektir?|yumuşak peynir|toz yeşil çay|yer altı mantarı|sütsüz meyveli dondurma
"Kefir" nasıl bir yiyecek ya da içecektir?|mayalanmış süt|kıvırcık yapraklı lahana|mantar|salamura çiçek tomurcuğu
"Sorbe" nasıl bir yiyecek ya da içecektir?|sütsüz meyveli dondurma|kurutulmuş jambon|yarı oksitlenmiş çay|toz yeşil çay
"Kapari" nasıl bir yiyecek ya da içecektir?|salamura çiçek tomurcuğu|kavrulmuş yeşil çay|yulaflı kahvaltılık|sütlü kahve
"Şitake" nasıl bir yiyecek ya da içecektir?|mantar|yarı oksitlenmiş çay|sütlü kahve|kavrulmuş yeşil çay
"Papaya" nasıl bir yiyecek ya da içecektir?|tropik meyve|kıvırcık yapraklı lahana|dev turunçgil|mayalanmış süt
"Trüf" nasıl bir yiyecek ya da içecektir?|yer altı mantarı|tüylü tropik meyve|kavrulmuş yeşil çay|yulaflı kahvaltılık
"Kale" nasıl bir yiyecek ya da içecektir?|kıvırcık yapraklı lahana|domatesli mozzarellalı salata|yulaflı kahvaltılık|kurutulmuş jambon
"Pomelo" nasıl bir yiyecek ya da içecektir?|dev turunçgil|kavrulmuş yeşil çay|hamurlu kızartma|mantar
"Rambutan" nasıl bir yiyecek ya da içecektir?|tüylü tropik meyve|kalem makarna|salamura çiçek tomurcuğu|mantar
"Tempura" nasıl bir yiyecek ya da içecektir?|hamurlu kızartma|dev turunçgil|tüylü tropik meyve|kurutulmuş jambon
"Hojicha" nasıl bir yiyecek ya da içecektir?|kavrulmuş yeşil çay|kıvırcık yapraklı lahana|hamurlu kızartma|peynirli jambonlu tost
"Muesli" nasıl bir yiyecek ya da içecektir?|yulaflı kahvaltılık|kıvırcık yapraklı lahana|uzun ekmek|yarı oksitlenmiş çay
"Oolong" nasıl bir yiyecek ya da içecektir?|yarı oksitlenmiş çay|tropik meyve|hamurlu kızartma|yer altı mantarı
"Escargot" nasıl bir yiyecek ya da içecektir?|salyangoz yemeği|uzun ekmek|mayalanmış süt|domatesli mozzarellalı salata
"Caprese" nasıl bir yiyecek ya da içecektir?|domatesli mozzarellalı salata|sütsüz meyveli dondurma|yumuşak peynir|hamurlu kızartma
"Croque monsieur" nasıl bir yiyecek ya da içecektir?|peynirli jambonlu tost|tropik meyve|tüylü tropik meyve|kalem makarna
"Latte" nasıl bir yiyecek ya da içecektir?|sütlü kahve|tropik meyve|yoğun kahve|kıvırcık yapraklı lahana
Patates kızartması için "French fries" dense de kökeni en çok hangi ülkeye dayandırılır?|Belçika|Almanya|Hollanda|İrlanda
Bir kilo safran için yaklaşık kaç çiçek gerekir?|150 bin/150.000|5 bin|10 bin|1 milyon
Dünyada en çok üretilen tahıl hangisidir?|mısır|buğday|pirinç|arpa
Domates botanikte hangi gruba girer?|meyve|sebze|kök|tahıl
Yeşil ve siyah çay arasındaki temel fark nedir?|oksitlenme/işlenmesi|ayrı bitkiden gelmesi|toprağı|yetiştiği yükseklik
Beyaz çikolatada bulunmayan madde hangisidir?|kakao kütlesi/kakao tozu|şeker|süt|kakao yağı
Dünyada en çok fındık üreten ülke hangisidir?|Türkiye|İtalya|İspanya|ABD
Dünyada en çok kahve üreten ülke hangisidir?|Brezilya|Kolombiya|Etiyopya|Vietnam
Biberin acısını yapan madde hangisidir?|kapsaisin|piperin|kafein|tanen
Soğan doğrarken gözü yaşartan etken nedir?|çıkan kükürtlü gaz/gaz|suyu|kabuğu|rengi
Coca-Cola'yı icat eden John Pemberton'ın mesleği neydi?|eczacı|aşçı|kimya öğretmeni|çiftçi
Mikrodalga fırın, mucidinin cebindeki neyin erimesiyle bulundu?|çikolata|mum|sakız|tereyağı
Kaju, elmaya benzeyen meyvesinin neresinde büyür?|dışında/altında|çekirdeğinin içinde|kökünde|yaprağında
Ananas nerede yetişir?|yerde/toprakta|ağaçta|sarmaşıkta|suyun içinde
Çay poşetini Thomas Sullivan aslında ne için kullanmıştı?|numune göndermek/numune|ilaç satmak|baharat saklamak|kahve süzmek
Lokumun İngilizcedeki adı nedir?|Turkish delight|Sweet cube|Sultan candy|Ottoman jelly
Dondurma külahı 1904'te hangi etkinlikte ünlendi?|St. Louis Dünya Fuarı/dünya fuarı|Paris Olimpiyatları|bir düğün|Londra Panayırı
Feta en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|Yunanistan|Rusya|Meksika|Portekiz
Gouda en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|Hollanda|İspanya|Japonya|Hindistan
Çedar en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|İngiltere|İspanya|Avustralya|Arjantin
Gravyer (Gruyère) en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|İsviçre|İtalya|Japonya|Hollanda
Camembert en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|Fransa|Kıbrıs|İspanya|Hollanda
Parmesan en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|İtalya|Yunanistan|Avustralya|İspanya
Halloumi (hellim) en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|Kıbrıs|Japonya|Avustralya|Yunanistan
Manchego en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|İspanya|Hindistan|Arjantin|Hollanda
Brunost (kahverengi peynir) en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|Norveç|Hollanda|Yunanistan|Hindistan
Mate çayı en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|Arjantin|Hindistan|Rusya|Yunanistan
Tekila en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|Meksika|Portekiz|Avustralya|İngiltere
Kvas en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|Rusya|Avusturya|Yunanistan|Hindistan
Sake en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|Japonya|Arjantin|Portekiz|Fransa
Sachertorte en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|Avusturya|Avustralya|Portekiz|Fransa
Mochi en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|Japonya|Hollanda|İtalya|Portekiz
Pastel de nata en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|Portekiz|Yunanistan|İspanya|Rusya
Lamington en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|Avustralya|Arjantin|Hollanda|Rusya
Churros en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|İspanya|Portekiz|Avustralya|Arjantin
Dulce de leche en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|Arjantin|İtalya|Rusya|İspanya
Gulab jamun en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|Hindistan|Japonya|Rusya|İtalya
Brigadeiro en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|Brezilya|İtalya|İngiltere|Hollanda
Medovik (ballı pasta) en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|Rusya|Hindistan|İtalya|İngiltere
Stroopwafel en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|Hollanda|İtalya|Avusturya|Norveç
Panna cotta en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|İtalya|Hollanda|İsviçre|Avusturya
Ayva, elma ve armut hangi çiçeğin ailesindendir?|gül|papatya|lale|zambak
"Bruschetta" neyin üzerine hazırlanır?|kızarmış ekmek/ekmek|makarna|pirinç|patates
Hangi kuruyemiş, uçaklarda alerji nedeniyle en çok kaldırılanlardan biridir?|yer fıstığı/fıstık|fındık|badem|leblebi
Karadeniz mutfağında mısır unu, tereyağı ve peynirle yapılan yemek hangisidir?|kuymak/mıhlama|keşkek|kaçamak|höşmerim
Osmanlı'da saraya şeker ve şerbet hazırlayan bölümün adı neydi?|helvahane|kilerhane|çeşnigirhane|darphane
Padişahın yemeğini ondan önce tadan görevliye ne denirdi?|çeşnicibaşı/çeşnigir|aşçıbaşı|kilercibaşı|sofracıbaşı`,
"Bilim": `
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
Güneş ışığı Dünya'ya yaklaşık kaç dakikada ulaşır?|8|1|24|60
Periyodik tabloda "Fe" sembolü hangi elementindir?|demir|bakır|flor|helyum
Periyodik tabloda "Au" sembolü hangi elementindir?|altın|titanyum|iyot|nikel
Periyodik tabloda "Ag" sembolü hangi elementindir?|gümüş|plütonyum|kalay|alüminyum
Periyodik tabloda "Pb" sembolü hangi elementindir?|kurşun|titanyum|kobalt|silisyum
Periyodik tabloda "Hg" sembolü hangi elementindir?|cıva|altın|silisyum|kükürt
Periyodik tabloda "Na" sembolü hangi elementindir?|sodyum|kobalt|helyum|magnezyum
Periyodik tabloda "K" sembolü hangi elementindir?|potasyum|baryum|kobalt|tungsten
Periyodik tabloda "W" sembolü hangi elementindir?|tungsten/volfram|antimon|flor|gümüş
Periyodik tabloda "Sn" sembolü hangi elementindir?|kalay|cıva|titanyum|lityum
Periyodik tabloda "Cu" sembolü hangi elementindir?|bakır|tungsten|sodyum|uranyum
Periyodik tabloda "Sb" sembolü hangi elementindir?|antimon|demir|bor|kobalt
Periyodik tabloda "Zn" sembolü hangi elementindir?|çinko|kurşun|platin|radyum
Periyodik tabloda "Mg" sembolü hangi elementindir?|magnezyum|kobalt|platin|fosfor
Periyodik tabloda "Mn" sembolü hangi elementindir?|manganez|antimon|helyum|kükürt
Periyodik tabloda "Ca" sembolü hangi elementindir?|kalsiyum|sodyum|kurşun|platin
Periyodik tabloda "Cl" sembolü hangi elementindir?|klor|nikel|helyum|cıva
Periyodik tabloda "Si" sembolü hangi elementindir?|silisyum|bor|fosfor|bakır
Periyodik tabloda "P" sembolü hangi elementindir?|fosfor|lityum|krom|silisyum
Periyodik tabloda "S" sembolü hangi elementindir?|kükürt|antimon|alüminyum|tungsten
Periyodik tabloda "He" sembolü hangi elementindir?|helyum|radyum|platin|kalay
Periyodik tabloda "Ne" sembolü hangi elementindir?|neon|radon|kobalt|plütonyum
Periyodik tabloda "Ar" sembolü hangi elementindir?|argon|klor|flor|kalay
Periyodik tabloda "Kr" sembolü hangi elementindir?|kripton|klor|helyum|antimon
Periyodik tabloda "Xe" sembolü hangi elementindir?|ksenon|sodyum|kalay|krom
Periyodik tabloda "Rn" sembolü hangi elementindir?|radon|cıva|demir|sodyum
Periyodik tabloda "U" sembolü hangi elementindir?|uranyum|iyot|sodyum|titanyum
Periyodik tabloda "Pu" sembolü hangi elementindir?|plütonyum|alüminyum|demir|uranyum
Periyodik tabloda "Co" sembolü hangi elementindir?|kobalt|iyot|alüminyum|kripton
Periyodik tabloda "Ni" sembolü hangi elementindir?|nikel|antimon|ksenon|krom
Periyodik tabloda "Ti" sembolü hangi elementindir?|titanyum|plütonyum|platin|sodyum
Periyodik tabloda "Cr" sembolü hangi elementindir?|krom|bakır|uranyum|fosfor
Periyodik tabloda "As" sembolü hangi elementindir?|arsenik|titanyum|ksenon|helyum
Periyodik tabloda "I" sembolü hangi elementindir?|iyot|fosfor|bor|helyum
Periyodik tabloda "Li" sembolü hangi elementindir?|lityum|bakır|manganez|radon
Periyodik tabloda "B" sembolü hangi elementindir?|bor|silisyum|magnezyum|altın
Periyodik tabloda "F" sembolü hangi elementindir?|flor|altın|demir|iyot
Periyodik tabloda "Pt" sembolü hangi elementindir?|platin|lityum|flor|fosfor
Periyodik tabloda "Al" sembolü hangi elementindir?|alüminyum|tungsten|baryum|altın
Periyodik tabloda "Ba" sembolü hangi elementindir?|baryum|kurşun|cıva|radyum
Periyodik tabloda "Ra" sembolü hangi elementindir?|radyum|kalsiyum|radon|argon
Entomoloji neyi inceleyen bilim dalıdır?|böcekleri|şifreleri|evrenin yapısını|toprağı
Ornitoloji neyi inceleyen bilim dalıdır?|kuşları|kelimelerin kökenini|sürüngenleri ve amfibileri|böbrekleri
İhtiyoloji neyi inceleyen bilim dalıdır?|balıkları|yaşlılığı|şifreleri|mantarları
Mikoloji neyi inceleyen bilim dalıdır?|mantarları|yanardağları|yazıtları|kemikleri
Seismoloji neyi inceleyen bilim dalıdır?|depremleri|yaşlılığı|zehirleri|ağaç halkalarını
Vulkanoloji neyi inceleyen bilim dalıdır?|yanardağları|buzulları|kemikleri|balıkları
Speleoloji neyi inceleyen bilim dalıdır?|mağaraları|sesi|hava olaylarını|kanseri
Paleontoloji neyi inceleyen bilim dalıdır?|fosilleri|özel adları|karaciğeri|kelimelerin kökenini
Dendrokronoloji neyi inceleyen bilim dalıdır?|ağaç halkalarını|kelimelerin kökenini|sürüngenleri ve amfibileri|mermilerin hareketini
Glasyoloji neyi inceleyen bilim dalıdır?|buzulları|karaciğeri|balıkları|okyanusları
Meteoroloji neyi inceleyen bilim dalıdır?|hava olaylarını|mermilerin hareketini|bayrakları|sesi
Oşinografi neyi inceleyen bilim dalıdır?|okyanusları|sürüngenleri ve amfibileri|bayrakları|mağaraları
Nümizmatik neyi inceleyen bilim dalıdır?|paraları|kuşları|yazıtları|parazit solucanları
Etimoloji neyi inceleyen bilim dalıdır?|kelimelerin kökenini|hava olaylarını|maymunları|kalbi
Kardiyoloji neyi inceleyen bilim dalıdır?|kalbi|zehirleri|sesi|yazıtları
Nefroloji neyi inceleyen bilim dalıdır?|böbrekleri|yaşlılığı|sesi|kuşları
Hepatoloji neyi inceleyen bilim dalıdır?|karaciğeri|yumuşakçaları|fosilleri|gözü
Hematoloji neyi inceleyen bilim dalıdır?|kanı|böbrekleri|insan hareketlerini|sesi
Dermatoloji neyi inceleyen bilim dalıdır?|deriyi|yaşlılığı|ağaç halkalarını|gözü
Osteoloji neyi inceleyen bilim dalıdır?|kemikleri|yazıtları|karaciğeri|balıkları
Oftalmoloji neyi inceleyen bilim dalıdır?|gözü|mağaraları|balıkları|saçı
Onkoloji neyi inceleyen bilim dalıdır?|kanseri|okyanusları|toprağı|parazit solucanları
Herpetoloji neyi inceleyen bilim dalıdır?|sürüngenleri ve amfibileri|saçı|kuşları|kalbi
Primatoloji neyi inceleyen bilim dalıdır?|maymunları|bayrakları|paraları|kemikleri
Toksikoloji neyi inceleyen bilim dalıdır?|zehirleri|balıkları|özel adları|gözü
Limnoloji neyi inceleyen bilim dalıdır?|gölleri|toprağı|kelimelerin kökenini|depremleri
Hidroloji neyi inceleyen bilim dalıdır?|suyun hareketini|şifreleri|paraları|mermilerin hareketini
Kozmoloji neyi inceleyen bilim dalıdır?|evrenin yapısını|gözü|kemikleri|bayrakları
Trikoloji neyi inceleyen bilim dalıdır?|saçı|karaciğeri|deriyi|yaşlılığı
Onomastik neyi inceleyen bilim dalıdır?|özel adları|ağaç halkalarını|yaşlılığı|buzulları
Epigrafi neyi inceleyen bilim dalıdır?|yazıtları|böcekleri|kelimelerin kökenini|balıkları
Helmintoloji neyi inceleyen bilim dalıdır?|parazit solucanları|deriyi|insan hareketlerini|kanseri
Malakoloji neyi inceleyen bilim dalıdır?|yumuşakçaları|kalbi|insan hareketlerini|maymunları
Pedoloji (toprak bilimi) neyi inceleyen bilim dalıdır?|toprağı|mantarları|hava olaylarını|fosilleri
Gerontoloji neyi inceleyen bilim dalıdır?|yaşlılığı|mermilerin hareketini|balıkları|yanardağları
Kinesiyoloji neyi inceleyen bilim dalıdır?|insan hareketlerini|buzulları|kelimelerin kökenini|yaşlılığı
Veksiloloji neyi inceleyen bilim dalıdır?|bayrakları|saçı|sesi|özel adları
Balistik neyi inceleyen bilim dalıdır?|mermilerin hareketini|kuşları|karaciğeri|maymunları
Akustik neyi inceleyen bilim dalıdır?|sesi|suyun hareketini|evrenin yapısını|mermilerin hareketini
Kriptoloji neyi inceleyen bilim dalıdır?|şifreleri|mağaraları|kalbi|balıkları
"Akrofobi" neyin korkusudur?|yüksekliğin|uçağa binmenin|gök gürültüsünün|yılanın
"Klostrofobi" neyin korkusudur?|kapalı alanın|yabancıların|karanlığın|ateşin
"Araknofobi" neyin korkusudur?|örümceğin|uçağa binmenin|sık deliklerin|kuşun
"Agorafobi" neyin korkusudur?|açık ve kalabalık alanın|telefonsuz kalmanın|kapalı alanın|sık deliklerin
"Hidrofobi" neyin korkusudur?|suyun|yüksekliğin|karanlığın|böceğin
"Ofidiyofobi" neyin korkusudur?|yılanın|zamanın geçmesinin|örümceğin|sakalın
"Nomofobi" neyin korkusudur?|telefonsuz kalmanın|sakalın|palyaçonun|kanın
"Triskaidekafobi" neyin korkusudur?|13 sayısının|iğnenin|mikrobun|kitabın
"Koulrofobi" neyin korkusudur?|palyaçonun|karanlığın|yüksekliğin|açık ve kalabalık alanın
"Tripofobi" neyin korkusudur?|sık deliklerin|diş hekiminin|örümceğin|evliliğin
"Aerofobi" neyin korkusudur?|uçağa binmenin|palyaçonun|yılanın|köpeğin
"Niktofobi" neyin korkusudur?|karanlığın|kanın|kuşun|yabancıların
"Hemofobi" neyin korkusudur?|kanın|kuşun|açık ve kalabalık alanın|palyaçonun
"Kinofobi" neyin korkusudur?|köpeğin|zamanın geçmesinin|palyaçonun|diş hekiminin
"Ailurofobi" neyin korkusudur?|kedinin|örümceğin|diri diri gömülmenin|mikrobun
"Pirofobi" neyin korkusudur?|ateşin|kanın|örümceğin|topluluk önünde konuşmanın
"Ksenofobi" neyin korkusudur?|yabancıların|sık deliklerin|13 sayısının|evliliğin
"Tripanofobi" neyin korkusudur?|iğnenin|suyun|çiçeğin|diş hekiminin
"Dentofobi" neyin korkusudur?|diş hekiminin|sakalın|kedinin|yüksekliğin
"Glossofobi" neyin korkusudur?|topluluk önünde konuşmanın|uçağa binmenin|yılanın|kanın
"Pogonofobi" neyin korkusudur?|sakalın|telefonsuz kalmanın|yabancıların|topluluk önünde konuşmanın
"Bibliyofobi" neyin korkusudur?|kitabın|telefonsuz kalmanın|kanın|köpeğin
"Kronofobi" neyin korkusudur?|zamanın geçmesinin|sakalın|kapalı alanın|mikrobun
"Gamofobi" neyin korkusudur?|evliliğin|çiçeğin|köpeğin|telefonsuz kalmanın
"Astrafobi" neyin korkusudur?|gök gürültüsünün|kapalı alanın|yüksekliğin|çiçeğin
"Entomofobi" neyin korkusudur?|böceğin|yılanın|iğnenin|kuşun
"Antofobi" neyin korkusudur?|çiçeğin|evliliğin|suyun|yabancıların
"Ornitofobi" neyin korkusudur?|kuşun|uçağa binmenin|suyun|gök gürültüsünün
"Mizofobi" neyin korkusudur?|mikrobun|kedinin|sakalın|diş hekiminin
"Tafofobi" neyin korkusudur?|diri diri gömülmenin|13 sayısının|topluluk önünde konuşmanın|gök gürültüsünün
Volt neyin ölçü birimidir?|elektrik geriliminin|mercek gücünün|frekansın|enerjinin
Amper neyin ölçü birimidir?|elektrik akımının|değerli taş ağırlığının|mercek gücünün|elektrik geriliminin
Ohm neyin ölçü birimidir?|elektrik direncinin|biberin acılığının|madde miktarının|elektrik akımının
Hertz neyin ölçü birimidir?|frekansın|madde miktarının|manyetik alanın|ışık akısının
Pascal neyin ölçü birimidir?|basıncın|su derinliğinin|kuvvetin|elektrik direncinin
Newton neyin ölçü birimidir?|kuvvetin|ses hızına göre hızın|gemi hızının|bilginin
Joule neyin ölçü birimidir?|enerjinin|basıncın|elektrik direncinin|biberin acılığının
Watt neyin ölçü birimidir?|gücün|elektrik akımının|sıcaklığın|uzaklığın
Desibel neyin ölçü birimidir?|ses şiddetinin|enerjinin|gücün|manyetik alanın
Kelvin neyin ölçü birimidir?|sıcaklığın|ses hızına göre hızın|mercek gücünün|radyoaktivitenin
Knot neyin ölçü birimidir?|gemi hızının|bilginin|biberin acılığının|manyetik alanın
Karat neyin ölçü birimidir?|değerli taş ağırlığının|radyoaktivitenin|manyetik alanın|mercek gücünün
Lümen neyin ölçü birimidir?|ışık akısının|mercek gücünün|gemi hızının|frekansın
Işık yılı neyin ölçü birimidir?|uzaklığın|gemi hızının|kuvvetin|gücün
Bekerel neyin ölçü birimidir?|radyoaktivitenin|biberin acılığının|frekansın|sıcaklığın
Diyoptri neyin ölçü birimidir?|mercek gücünün|radyoaktivitenin|uzaklığın|basıncın
Tesla neyin ölçü birimidir?|manyetik alanın|basıncın|enerjinin|gücün
Mol neyin ölçü birimidir?|madde miktarının|ışık akısının|gemi hızının|değerli taş ağırlığının
Kulaç neyin ölçü birimidir?|su derinliğinin|mercek gücünün|sıcaklığın|uzaklığın
Mach neyin ölçü birimidir?|ses hızına göre hızın|elektrik akımının|biberin acılığının|elektrik direncinin
Scoville neyin ölçü birimidir?|biberin acılığının|elektrik direncinin|sıcaklığın|enerjinin
Bit neyin ölçü birimidir?|bilginin|mercek gücünün|sıcaklığın|manyetik alanın
"Femur" halk arasında nasıl bilinir?|uyluk kemiği|tebeşir|kürek kemiği|soluk borusu
"Patella" halk arasında nasıl bilinir?|diz kapağı|hazımsızlık|yüksek tansiyon|soluk borusu
"Klavikula" halk arasında nasıl bilinir?|köprücük kemiği|alt çene kemiği|kızamıkçık|hazımsızlık
"Skapula" halk arasında nasıl bilinir?|kürek kemiği|uyluk kemiği|alt çene kemiği|hazımsızlık
"Mandibula" halk arasında nasıl bilinir?|alt çene kemiği|tebeşir|aşırı terleme|çil
"Sternum" halk arasında nasıl bilinir?|göğüs kemiği|C vitamini|diz kapağı|saç dökülmesi
"Trakea" halk arasında nasıl bilinir?|soluk borusu|burun iltihabı|tebeşir|morluk
"Özofagus" halk arasında nasıl bilinir?|yemek borusu|hazımsızlık|gülme gazı|morluk
"Hipertansiyon" halk arasında nasıl bilinir?|yüksek tansiyon|morluk|C vitamini|soluk borusu
"Rinit" halk arasında nasıl bilinir?|burun iltihabı|sirke|hazımsızlık|uzağı görememe
"Varisella" halk arasında nasıl bilinir?|suçiçeği|aşırı terleme|tebeşir|baş dönmesi
"Rubella" halk arasında nasıl bilinir?|kızamıkçık|yüksek tansiyon|sirke|çil
"Pertussis" halk arasında nasıl bilinir?|boğmaca|yüksek tansiyon|oksijenli su|gülme gazı
"Alopesi" halk arasında nasıl bilinir?|saç dökülmesi|göğüs kemiği|aşırı terleme|kürek kemiği
"Miyopi" halk arasında nasıl bilinir?|uzağı görememe|saç dökülmesi|morluk|oksijenli su
"Epistaksis" halk arasında nasıl bilinir?|burun kanaması|mide yanması|gülme gazı|kürek kemiği
"İnsomnia" halk arasında nasıl bilinir?|uykusuzluk|saç dökülmesi|sofra tuzu|kızamıkçık
"Bruksizm" halk arasında nasıl bilinir?|diş gıcırdatma|hazımsızlık|sofra tuzu|soluk borusu
"Vertigo" halk arasında nasıl bilinir?|baş dönmesi|baş ağrısı|diş gıcırdatma|çil
"Efelid" halk arasında nasıl bilinir?|çil|yemek borusu|soluk borusu|morluk
"Sefalji" halk arasında nasıl bilinir?|baş ağrısı|çil|diş gıcırdatma|burun kanaması
"Pirozis" halk arasında nasıl bilinir?|mide yanması|hazımsızlık|uykusuzluk|kızamıkçık
"Ekimoz" halk arasında nasıl bilinir?|morluk|soluk borusu|köprücük kemiği|aşırı terleme
"Hiperhidroz" halk arasında nasıl bilinir?|aşırı terleme|kürek kemiği|baş dönmesi|kızamıkçık
"Dispepsi" halk arasında nasıl bilinir?|hazımsızlık|diş gıcırdatma|yemek borusu|burun kanaması
"Somnambulizm" halk arasında nasıl bilinir?|uyurgezerlik|soluk borusu|uyluk kemiği|diz kapağı
"Askorbik asit" halk arasında nasıl bilinir?|C vitamini|suçiçeği|uzağı görememe|burun kanaması
"Sodyum klorür" halk arasında nasıl bilinir?|sofra tuzu|aşırı terleme|mide yanması|çil
"Hidrojen peroksit" halk arasında nasıl bilinir?|oksijenli su|diş gıcırdatma|morluk|kürek kemiği
"Asetik asit çözeltisi" halk arasında nasıl bilinir?|sirke|çil|uzağı görememe|burun iltihabı
"Nitröz oksit" halk arasında nasıl bilinir?|gülme gazı|uzağı görememe|saç dökülmesi|yüksek tansiyon
"Kalsiyum karbonatlı yumuşak kayaç" halk arasında nasıl bilinir?|tebeşir|morluk|sofra tuzu|suçiçeği
Görelilik kuramı hangi bilim insanıyla özdeşleşmiştir?|Albert Einstein|Edward Jenner|Alexander Fleming|Aziz Sancar
Evrim kuramı hangi bilim insanıyla özdeşleşmiştir?|Charles Darwin|Arşimet|Erwin Schrödinger|Isaac Newton
Penisilin hangi bilim insanıyla özdeşleşmiştir?|Alexander Fleming|Galileo Galilei|Albert Einstein|Werner Heisenberg
Radyum hangi bilim insanıyla özdeşleşmiştir?|Marie Curie|Arşimet|Jonas Salk|Albert Einstein
Kuduz aşısı hangi bilim insanıyla özdeşleşmiştir?|Louis Pasteur|Johannes Kepler|Galileo Galilei|Werner Heisenberg
Bezelye deneyleri ve kalıtım hangi bilim insanıyla özdeşleşmiştir?|Gregor Mendel|Erwin Schrödinger|Edward Jenner|Isaac Newton
Periyodik tablo hangi bilim insanıyla özdeşleşmiştir?|Dmitri Mendeleyev|Ignaz Semmelweis|Louis Pasteur|Johannes Kepler
Suyun kaldırma kuvveti hangi bilim insanıyla özdeşleşmiştir?|Arşimet|Marie Curie|Alexander Fleming|İvan Pavlov
Kütle çekim yasası hangi bilim insanıyla özdeşleşmiştir?|Isaac Newton|Karl Landsteiner|Aziz Sancar|Edward Jenner
Çiçek aşısı hangi bilim insanıyla özdeşleşmiştir?|Edward Jenner|Erwin Schrödinger|Alfred Wegener|Stephen Hawking
X ışınları hangi bilim insanıyla özdeşleşmiştir?|Wilhelm Röntgen|Arşimet|Stephen Hawking|Johannes Kepler
Belirsizlik ilkesi hangi bilim insanıyla özdeşleşmiştir?|Werner Heisenberg|Erwin Schrödinger|Gregor Mendel|Arşimet
Kutudaki kedi düşünce deneyi hangi bilim insanıyla özdeşleşmiştir?|Erwin Schrödinger|Alfred Wegener|Alexander Fleming|Edward Jenner
Jüpiter'in dört büyük uydusunun keşfi hangi bilim insanıyla özdeşleşmiştir?|Galileo Galilei|Louis Pasteur|Werner Heisenberg|Erwin Schrödinger
Kıtaların kayması kuramı hangi bilim insanıyla özdeşleşmiştir?|Alfred Wegener|Stephen Hawking|Werner Heisenberg|Alexander Fleming
Şartlı refleks ve köpek deneyleri hangi bilim insanıyla özdeşleşmiştir?|İvan Pavlov|Arşimet|Aziz Sancar|Marie Curie
Çocuk felcinin ilk etkili aşısı hangi bilim insanıyla özdeşleşmiştir?|Jonas Salk|Dmitri Mendeleyev|Marie Curie|Stephen Hawking
Kan gruplarının keşfi hangi bilim insanıyla özdeşleşmiştir?|Karl Landsteiner|Johannes Kepler|Marie Curie|Erwin Schrödinger
Zamanın Kısa Tarihi hangi bilim insanıyla özdeşleşmiştir?|Stephen Hawking|Edward Jenner|Karl Landsteiner|Dmitri Mendeleyev
Gezegen hareketleri yasaları hangi bilim insanıyla özdeşleşmiştir?|Johannes Kepler|Wilhelm Röntgen|Galileo Galilei|Edward Jenner
El yıkamanın önemini savunması hangi bilim insanıyla özdeşleşmiştir?|Ignaz Semmelweis|Marie Curie|Wilhelm Röntgen|Albert Einstein
DNA onarımı ile Nobel hangi bilim insanıyla özdeşleşmiştir?|Aziz Sancar|Karl Landsteiner|Erwin Schrödinger|Dmitri Mendeleyev
Güneş sisteminde en büyük gezegen hangisidir?|Jüpiter|Venüs|Merkür|Plüton
Güneş sisteminde en küçük gezegen hangisidir?|Merkür|Venüs|Jüpiter|Mars
Güneş sisteminde en sıcak gezegen hangisidir?|Venüs|Mars|Satürn|Uranüs
Güneş sisteminde yan yatmış biçimde dönen gezegen hangisidir?|Uranüs|Titan|Plüton|Ganymede
Güneş sisteminde Olympus Mons yanardağının bulunduğu gezegen hangisidir?|Mars|Titan|Neptün|Merkür
Güneş sisteminde Güneş'e en uzak gezegen hangisidir?|Neptün|Ganymede|Mars|Uranüs
Güneş sisteminde 2006'da cüce gezegen sayılan gök cismi hangisidir?|Plüton|Ganymede|Mars|Merkür
Güneş sisteminde Titan adlı uydunun gezegeni hangisidir?|Satürn|Mars|Venüs|Plüton
Güneş sisteminde en büyük uydu hangisidir?|Ganymede|Jüpiter|Venüs|Uranüs
Güneş sisteminde yoğun atmosferiyle ünlü uydu hangisidir?|Titan|Uranüs|Jüpiter|Venüs`,
"Eski kelimeler": `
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
Orta oyununda Kavuklu'nun karşısındaki başkarakter kimdir?|Pişekâr|Zenne|Tuzsuz|Karagöz
"müphem" ne demektir?|belirsiz|suçlu|şakacı|dağınık kılıklı
"mahcup" ne demektir?|utangaç|orantılı|ortak|karşı çıkan
"mağrur" ne demektir?|kibirli|belirsiz|uygun|soyut
"hasis" ne demektir?|cimri|soyut|dağınık kılıklı|zulme uğrayan
"müsrif" ne demektir?|savurgan|orantılı|zulme uğrayan|nazlı
"bahtiyar" ne demektir?|mutlu|itaatkâr|gizli tutulan|savurgan
"bedbaht" ne demektir?|mutsuz|nazlı|atılgan|geçici
"mahzun" ne demektir?|üzgün|geniş|gizli tutulan|hoşa gitmeyen
"muzdarip" ne demektir?|acı çeken|olağanüstü|baş kaldıran|çabuk davranan
"mütehassıs" ne demektir?|uzman|mutsuz|bağımsız|dağınık kılıklı
"nadide" ne demektir?|çok az bulunan|önceki|geçici|saçma
"mümtaz" ne demektir?|seçkin|düzensiz yaşayan|itaatkâr|uzman
"fevkalade" ne demektir?|olağanüstü|kaba|çok az bulunan|düzensiz yaşayan
"alelade" ne demektir?|sıradan|zor|ince yapılı|habersiz
"müstakil" ne demektir?|bağımsız|yüzeysel|gizli|sıradan
"muhtelif" ne demektir?|çeşitli|saygın|kavgacı|ortak
"mütemadi" ne demektir?|sürekli|cimri|utangaç|kaba
"muvakkat" ne demektir?|geçici|ortak|karşı çıkan|iflas etmiş
"kadim" ne demektir?|çok eski|utangaç|gizli tutulan|mutsuz
"atik" ne demektir?|çabuk davranan|suçlu|açıkça belli|saçma
"cüretkâr" ne demektir?|atılgan|mutsuz|somut|belirsiz
"hunhar" ne demektir?|kan dökücü|olağanüstü|seçkin|ara bozucu
"gaddar" ne demektir?|acımasız|ortak|ince yapılı|uyanık
"riyakâr" ne demektir?|ikiyüzlü|habersiz|baş kaldıran|ortak
"müzevir" ne demektir?|ara bozucu|nazlı|karşı çıkan|mutlu
"nazenin" ne demektir?|nazlı|gizli|önceki|göksel
"narin" ne demektir?|ince yapılı|üzgün|kan dökücü|iflas etmiş
"nobran" ne demektir?|sert ve kırıcı|saçma|uzman|kibirli
"şirret" ne demektir?|kavgacı|yeni ortaya çıkmış|çok az bulunan|göksel
"hoyrat" ne demektir?|kaba|karşı çıkan|gizli tutulan|nazlı
"pejmürde" ne demektir?|dağınık kılıklı|seçkin|karşı çıkan|iflas etmiş
"derbeder" ne demektir?|düzensiz yaşayan|gizli|çaresiz|ikiyüzlü
"serkeş" ne demektir?|baş kaldıran|mutlu|uzman|acı çeken
"muti" ne demektir?|itaatkâr/boyun eğen|uyanık|dağınık kılıklı|yeni ortaya çıkmış
"mazlum" ne demektir?|zulme uğrayan|mutsuz|acı çeken|önceki
"mücrim" ne demektir?|suçlu|saygın|somut|üzgün
"müflis" ne demektir?|iflas etmiş|eğlenceye düşkün|mutlu|somut
"mebzul" ne demektir?|bol|dağınık kılıklı|seçkin|saldırgan
"beyhude" ne demektir?|boşuna|uygun|gelecekteki|kibirli
"abes" ne demektir?|saçma|belirsiz|yeni ortaya çıkmış|mutsuz
"meçhul" ne demektir?|bilinmeyen|itaatkâr|saçma|suçlu
"aşikâr" ne demektir?|açıkça belli|baş kaldıran|çabuk davranan|yeni ortaya çıkmış
"nihan" ne demektir?|gizli|ince yapılı|acı çeken|önceki
"müşterek" ne demektir?|ortak|orantılı|boşuna|çeşitli
"müsavi" ne demektir?|eşit|ara bozucu|çabuk davranan|suçlu
"mütenasip" ne demektir?|orantılı|olağanüstü|şakacı|ara bozucu
"münasip" ne demektir?|uygun|soyut|hoşa gitmeyen|seçkin
"muarız" ne demektir?|karşı çıkan|çok az bulunan|cimri|baş kaldıran
"mütecaviz" ne demektir?|saldırgan|kibirli|çabuk davranan|gülümseyen
"müteyakkız" ne demektir?|uyanık|önceki|ara bozucu|baş kaldıran
"bihaber" ne demektir?|habersiz|saldırgan|eşit|hak etmiş
"mahir" ne demektir?|becerikli|soyut|uygun|gelecekteki
"nevzuhur" ne demektir?|yeni ortaya çıkmış|kan dökücü|hak etmiş|sıradan
"müstakbel" ne demektir?|gelecekteki|atılgan|ikiyüzlü|sıradan
"sabık" ne demektir?|önceki|acı çeken|gizli tutulan|dağınık kılıklı
"naçar" ne demektir?|çaresiz|kavgacı|gizli tutulan|cimri
"nahoş" ne demektir?|hoşa gitmeyen|kibirli|hak etmiş|soyut
"semavi" ne demektir?|göksel|zulme uğrayan|şakacı|karşı çıkan
"sathi" ne demektir?|yüzeysel|becerikli|acımasız|şakacı
"vasi" ne demektir?|geniş|cimri|boşuna|ara bozucu
"sefih" ne demektir?|eğlenceye düşkün|bol|eşit|açıkça belli
"mahrem" ne demektir?|gizli tutulan|itaatkâr|orantılı|yeni ortaya çıkmış
"muteber" ne demektir?|saygın|saldırgan|bağımsız|baş kaldıran
"mücerret" ne demektir?|soyut|suçlu|düzensiz yaşayan|göksel
"müşahhas" ne demektir?|somut|kan dökücü|düzensiz yaşayan|çok eski
"müşkül" ne demektir?|zor|eğlenceye düşkün|ortak|olağanüstü
"müstehak" ne demektir?|hak etmiş|sıradan|sert ve kırıcı|suçlu
"muzip" ne demektir?|şakacı|eşit|seçkin|yüzeysel
"mütebessim" ne demektir?|gülümseyen|iflas etmiş|mutsuz|eşit
"tebessüm" kelimesinin anlamı nedir?|gülümseme|kavuşma|iftira|ev
"iştiyak" kelimesinin anlamı nedir?|özlem|gün batımı|tapınak|okyanus
"hicran" kelimesinin anlamı nedir?|ayrılık acısı|kış|kar|yazıt
"vuslat" kelimesinin anlamı nedir?|kavuşma|düşman|gül bahçesi|su
"buse" kelimesinin anlamı nedir?|öpücük|ay ışığı|köy|gerçek
"ahu" kelimesinin anlamı nedir?|ceylan|anne|mektup|yaşlı
"çeşm" kelimesinin anlamı nedir?|göz|sevinç|tapınak|yağmur
"ebru (Farsça)" kelimesinin anlamı nedir?|kaş|yağmur|baş|yas
"leb" kelimesinin anlamı nedir?|dudak|baba|gülümseme|dağ
"dest" kelimesinin anlamı nedir?|el|güneş|sonbahar|ay ışığı
"ser" kelimesinin anlamı nedir?|baş|erkek evlat|kız evlat|kar
"hazan" kelimesinin anlamı nedir?|sonbahar|köy|öpücük|ay ışığı
"şita" kelimesinin anlamı nedir?|kış|kar|bir yazarın bütün eserleri|toprak
"gurup" kelimesinin anlamı nedir?|gün batımı|ay ışığı|yas|sonbahar
"mehtap" kelimesinin anlamı nedir?|ay ışığı|anne|dağ|erkek evlat
"hurşit" kelimesinin anlamı nedir?|güneş|gün batımı|yeryüzü|kar
"necm" kelimesinin anlamı nedir?|yıldız|deniz|bir yazarın bütün eserleri|kar
"sema" kelimesinin anlamı nedir?|gökyüzü|göz|güneş|deniz
"arz" kelimesinin anlamı nedir?|yeryüzü|gökyüzü|kız evlat|baş
"derya" kelimesinin anlamı nedir?|deniz|anne|kavuşma|yağmur
"umman" kelimesinin anlamı nedir?|okyanus|gül bahçesi|yıldız|ceylan
"cebel" kelimesinin anlamı nedir?|dağ|mezar|kar|toprak
"bâd" kelimesinin anlamı nedir?|rüzgâr|ceylan|iftira|gerçek
"baran" kelimesinin anlamı nedir?|yağmur|ev|mezar|ayrılık acısı
"berf" kelimesinin anlamı nedir?|kar|yaprak|özlem|okyanus
"nar (Arapça)" kelimesinin anlamı nedir?|ateş|anne|ev|gökyüzü
"ab" kelimesinin anlamı nedir?|su|kar|gerçek|mektup
"türab" kelimesinin anlamı nedir?|toprak|okyanus|bir yazarın bütün eserleri|tapınak
"sanem" kelimesinin anlamı nedir?|put|yaşlı|erkek evlat|su
"mabet" kelimesinin anlamı nedir?|tapınak|dudak|deniz|ödül
"name" kelimesinin anlamı nedir?|mektup|erkek evlat|ay ışığı|yağmur
"varak" kelimesinin anlamı nedir?|yaprak|köy|su|yıldız
"kitabe" kelimesinin anlamı nedir?|yazıt|ateş|sonbahar|yaşlı
"lügat" kelimesinin anlamı nedir?|sözlük|dudak|kaş|yas
"sürur" kelimesinin anlamı nedir?|sevinç|rüzgâr|kar|dağ
"matem" kelimesinin anlamı nedir?|yas|kar|gün batımı|okyanus
"makber" kelimesinin anlamı nedir?|mezar|küçük çocuk|ay ışığı|sözlük
"pir" kelimesinin anlamı nedir?|yaşlı|gül bahçesi|düşman|sonbahar
"sabi" kelimesinin anlamı nedir?|küçük çocuk|su|gökyüzü|mezar
"mahdum" kelimesinin anlamı nedir?|erkek evlat|mektup|küçük çocuk|dudak
"kerime" kelimesinin anlamı nedir?|kız evlat|okyanus|gökyüzü|göz
"peder" kelimesinin anlamı nedir?|baba|özlem|göz|kar
"valide" kelimesinin anlamı nedir?|anne|yağmur|küçük çocuk|kız evlat
"hasım" kelimesinin anlamı nedir?|düşman|sevinç|yağmur|güneş
"refik" kelimesinin anlamı nedir?|yol arkadaşı|kavuşma|gerçek|mektup
"karye" kelimesinin anlamı nedir?|köy|düşman|bir yazarın bütün eserleri|el
"hane" kelimesinin anlamı nedir?|ev|kış|anne|yeryüzü
"gülşen" kelimesinin anlamı nedir?|gül bahçesi|sonbahar|düşman|yaşlı
"bühtan" kelimesinin anlamı nedir?|iftira|yeryüzü|baş|mezar
"hakikat" kelimesinin anlamı nedir?|gerçek|erkek evlat|tapınak|göz
"mükâfat" kelimesinin anlamı nedir?|ödül|gökyüzü|yeryüzü|rüzgâr
"külliyat" kelimesinin anlamı nedir?|bir yazarın bütün eserleri|kız evlat|güneş|yaşlı
Eskiden "bezirgân" kime denirdi?|tüccara|marangoza|veterinere|tarihçiye
Eskiden "hallaç" kime denirdi?|pamuk atana|güzel yazı ustasına|tüccara|sokakta haber duyurana
Eskiden "saka" kime denirdi?|su satana|yıldız falına bakana|deri işleyene|güzel yazı ustasına
Eskiden "tellal" kime denirdi?|sokakta haber duyurana|deri işleyene|yayıncıya|tüccara
Eskiden "hattat" kime denirdi?|güzel yazı ustasına|pamuk atana|tarihçiye|tüccara
Eskiden "nakkaş" kime denirdi?|süsleme ustasına|marangoza|tarihçiye|kitap ciltleyene
Eskiden "mücellit" kime denirdi?|kitap ciltleyene|yıldız falına bakana|öğretmene|pamuk atana
Eskiden "sahaf" kime denirdi?|eski kitap satana|sokakta haber duyurana|yazara|marangoza
Eskiden "neccar" kime denirdi?|marangoza|sokakta haber duyurana|gezgine|veterinere
Eskiden "debbağ" kime denirdi?|deri işleyene|yıldız falına bakana|güzel yazı ustasına|öğretmene
Eskiden "baytar" kime denirdi?|veterinere|deri işleyene|gezgine|kitap ciltleyene
Eskiden "muallim" kime denirdi?|öğretmene|gezgine|güzel yazı ustasına|tüccara
Eskiden "müverrih" kime denirdi?|tarihçiye|sokakta haber duyurana|eski kitap satana|su satana
Eskiden "müneccim" kime denirdi?|yıldız falına bakana|marangoza|sokakta haber duyurana|eski kitap satana
Eskiden "seyyah" kime denirdi?|gezgine|pamuk atana|güzel yazı ustasına|deri işleyene
Eskiden "muharrir" kime denirdi?|yazara|süsleme ustasına|kitap ciltleyene|tarihçiye
Eskiden "naşir" kime denirdi?|yayıncıya|kitap ciltleyene|yazara|marangoza
"tehir" sözcüğünün bugünkü karşılığı nedir?|erteleme|emeklilik|görüşme|esin
"tekdir" sözcüğünün bugünkü karşılığı nedir?|azarlama|sorumluluk|ölçülülük|olgunlaşma
"tenkit" sözcüğünün bugünkü karşılığı nedir?|eleştiri|ölçülülük|çekinme|üstlenme
"tekzip" sözcüğünün bugünkü karşılığı nedir?|yalanlama|kamulaştırma|ölçülülük|eğilim
"teyit" sözcüğünün bugünkü karşılığı nedir?|doğrulama|dayanma|hayal etme|üstlenme
"tashih" sözcüğünün bugünkü karşılığı nedir?|düzeltme|olgunlaşma|izin|tekrarlanma
"tahrip" sözcüğünün bugünkü karşılığı nedir?|yıkma|bildirme|kamulaştırma|evlenme
"tevazu" sözcüğünün bugünkü karşılığı nedir?|alçakgönüllülük|güven|yıkma|hayal etme
"tahayyül" sözcüğünün bugünkü karşılığı nedir?|hayal etme|değiştirme|öğretim|sorumluluk
"tefekkür" sözcüğünün bugünkü karşılığı nedir?|derin düşünme|izin|evlenme|öğretim
"tecessüs" sözcüğünün bugünkü karşılığı nedir?|merak|güven|şaşma|eğilim
"temaşa" sözcüğünün bugünkü karşılığı nedir?|seyretme|dilekçe|doğrulama|kayırma
"temayül" sözcüğünün bugünkü karşılığı nedir?|eğilim|dilekçe|düzeltme|erteleme
"teferruat" sözcüğünün bugünkü karşılığı nedir?|ayrıntı|eser hırsızlığı|alay|olgunlaşma
"tekerrür" sözcüğünün bugünkü karşılığı nedir?|tekrarlanma|merak|olgunlaşma|tekel
"tekâmül" sözcüğünün bugünkü karşılığı nedir?|olgunlaşma|erteleme|dayanma|yeniden canlandırma
"tekaüt" sözcüğünün bugünkü karşılığı nedir?|emeklilik|düzeltme|bildirme|ödüllendirme
"taaccüp" sözcüğünün bugünkü karşılığı nedir?|şaşma|sorumluluk|ayrıntı|seyretme
"taahhüt" sözcüğünün bugünkü karşılığı nedir?|üstlenme|eser hırsızlığı|erteleme|alçakgönüllülük
"tahammül" sözcüğünün bugünkü karşılığı nedir?|dayanma|tartışma|yalanlama|yok etme
"taltif" sözcüğünün bugünkü karşılığı nedir?|ödüllendirme|uyarı|şaşma|sorumluluk
"tebdil" sözcüğünün bugünkü karşılığı nedir?|değiştirme|seyretme|olgunlaşma|üstlenme
"tebliğ" sözcüğünün bugünkü karşılığı nedir?|bildirme|değiştirme|hayal etme|derin düşünme
"teçhizat" sözcüğünün bugünkü karşılığı nedir?|donanım|güven|değiştirme|olgunlaşma
"tedris" sözcüğünün bugünkü karşılığı nedir?|öğretim|erteleme|yükseklik|doğrulama
"ihya" sözcüğünün bugünkü karşılığı nedir?|yeniden canlandırma|kayırma|dayanma|dilekçe
"imha" sözcüğünün bugünkü karşılığı nedir?|yok etme|hayal etme|gelişme|dayanma
"ikaz" sözcüğünün bugünkü karşılığı nedir?|uyarı|güven|ölçülülük|dilekçe
"ilham" sözcüğünün bugünkü karşılığı nedir?|esin|ölçülülük|uyarı|seyretme
"iltimas" sözcüğünün bugünkü karşılığı nedir?|kayırma|alçakgönüllülük|evlenme|alay
"imtina" sözcüğünün bugünkü karşılığı nedir?|çekinme|yeniden canlandırma|emeklilik|yalanlama
"infial" sözcüğünün bugünkü karşılığı nedir?|öfkelenme|uyarı|hayal etme|ödüllendirme
"inhisar" sözcüğünün bugünkü karşılığı nedir?|tekel|yıkma|evlenme|alay
"inkişaf" sözcüğünün bugünkü karşılığı nedir?|gelişme|bildirme|öfkelenme|alçakgönüllülük
"intihal" sözcüğünün bugünkü karşılığı nedir?|eser hırsızlığı|yok etme|dilekçe|hayal etme
"irtifa" sözcüğünün bugünkü karşılığı nedir?|yükseklik|uyarı|sorumluluk|eser hırsızlığı
"istida" sözcüğünün bugünkü karşılığı nedir?|dilekçe|seyretme|yıkma|donanım
"istihza" sözcüğünün bugünkü karşılığı nedir?|alay|uyarı|sorumluluk|eser hırsızlığı
"istikbal" sözcüğünün bugünkü karşılığı nedir?|gelecek|bildirme|ödüllendirme|yeniden canlandırma
"istimlak" sözcüğünün bugünkü karşılığı nedir?|kamulaştırma|derin düşünme|azarlama|dayanma
"itidal" sözcüğünün bugünkü karşılığı nedir?|ölçülülük|tekrarlanma|aşırı kalabalık|kayırma
"itimat" sözcüğünün bugünkü karşılığı nedir?|güven|olgunlaşma|bildirme|esin
"izdiham" sözcüğünün bugünkü karşılığı nedir?|aşırı kalabalık|gelecek|dilekçe|yükseklik
"izdivaç" sözcüğünün bugünkü karşılığı nedir?|evlenme|doğrulama|esin|eser hırsızlığı
"münakaşa" sözcüğünün bugünkü karşılığı nedir?|tartışma|güven|çekinme|tekel
"müsabaka" sözcüğünün bugünkü karşılığı nedir?|yarışma|düzeltme|azarlama|merak
"müsaade" sözcüğünün bugünkü karşılığı nedir?|izin|azarlama|aşırı kalabalık|doğrulama
"mesuliyet" sözcüğünün bugünkü karşılığı nedir?|sorumluluk|erteleme|tartışma|tekrarlanma
"meziyet" sözcüğünün bugünkü karşılığı nedir?|üstün nitelik|yarışma|çekinme|eleştiri
"müzakere" sözcüğünün bugünkü karşılığı nedir?|görüşme|öfkelenme|ölçülülük|düzeltme`,
"Film ve ekran": `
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
Raptor seslerinin bir kısmı için Jurassic Park ekibi hangi hayvanların çiftleşme sesini kaydetti?|Kaplumbağa|Devekuşu|Deve|Kurbağa
"Baba" filminin yönetmeni kimdir?|Francis Ford Coppola|Ang Lee|Derviş Zaim|Ridley Scott
"Ucuz Roman" filminin yönetmeni kimdir?|Quentin Tarantino|Asgar Ferhadi|Sergio Leone|Yavuz Turgul
"Başlangıç (Inception)" filminin yönetmeni kimdir?|Christopher Nolan|Greta Gerwig|Francis Ford Coppola|Lütfi Akad
"Schindler'in Listesi" filminin yönetmeni kimdir?|Steven Spielberg|Martin Scorsese|David Fincher|Jordan Peele
"Taksi Şoförü" filminin yönetmeni kimdir?|Martin Scorsese|Clint Eastwood|George Lucas|Deniz Gamze Ergüven
"2001: Uzay Macerası" filminin yönetmeni kimdir?|Stanley Kubrick|Roman Polanski|Christopher Nolan|James Cameron
"Dövüş Kulübü" filminin yönetmeni kimdir?|David Fincher|Jean-Luc Godard|Fatih Akın|Akira Kurosawa
"Gladyatör" filminin yönetmeni kimdir?|Ridley Scott|Zeki Ökten|Nuri Bilge Ceylan|Jean-Luc Godard
"Avatar" filminin yönetmeni kimdir?|James Cameron|David Fincher|Ertem Eğilmez|Ang Lee
"Forrest Gump" filminin yönetmeni kimdir?|Robert Zemeckis|Jordan Peele|Christopher Nolan|Yavuz Turgul
"Yeşil Yol" filminin yönetmeni kimdir?|Frank Darabont|Zeki Demirkubuz|Alejandro González Iñárritu|Luc Besson
"Yüzüklerin Efendisi" filminin yönetmeni kimdir?|Peter Jackson|Orson Welles|Steven Spielberg|Ömer Faruk Sorak
"Yıldız Savaşları (1977)" filminin yönetmeni kimdir?|George Lucas|Christopher Nolan|Jean-Pierre Jeunet|Ferzan Özpetek
"Kuşlar" filminin yönetmeni kimdir?|Alfred Hitchcock|Yavuz Turgul|Fritz Lang|Zeki Ökten
"Yurttaş Kane" filminin yönetmeni kimdir?|Orson Welles|Asgar Ferhadi|Çağan Irmak|Ferzan Özpetek
"Şehir Işıkları" filminin yönetmeni kimdir?|Charlie Chaplin|Andrey Tarkovski|Yavuz Turgul|Derviş Zaim
"Yedi Samuray" filminin yönetmeni kimdir?|Akira Kurosawa|Quentin Tarantino|Luc Besson|Guillermo del Toro
"Ruhların Kaçışı" filminin yönetmeni kimdir?|Hayao Miyazaki|Deniz Gamze Ergüven|Guillermo del Toro|Jordan Peele
"Parazit" filminin yönetmeni kimdir?|Bong Joon-ho|Roberto Benigni|Yılmaz Güney|Jean-Pierre Jeunet
"Amélie" filminin yönetmeni kimdir?|Jean-Pierre Jeunet|Jordan Peele|Sergey Ayzenştayn|Federico Fellini
"Leon" filminin yönetmeni kimdir?|Luc Besson|Stanley Kubrick|Guillermo del Toro|James Cameron
"Siyah Kuğu" filminin yönetmeni kimdir?|Darren Aronofsky|Luc Besson|Semih Kaplanoğlu|Greta Gerwig
"Aşıklar Şehri (La La Land)" filminin yönetmeni kimdir?|Damien Chazelle|Derviş Zaim|Kartal Tibet|Orson Welles
"Büyük Budapeşte Oteli" filminin yönetmeni kimdir?|Wes Anderson|François Truffaut|Michael Curtiz|Ertem Eğilmez
"Makas Eller" filminin yönetmeni kimdir?|Tim Burton|Park Chan-wook|George Lucas|Yılmaz Erdoğan
"Piyanist (2002)" filminin yönetmeni kimdir?|Roman Polanski|Giuseppe Tornatore|Abbas Kiyarüstemi|Alejandro González Iñárritu
"Hayat Güzeldir" filminin yönetmeni kimdir?|Roberto Benigni|Zeki Demirkubuz|Semih Kaplanoğlu|Clint Eastwood
"Cennet Sineması" filminin yönetmeni kimdir?|Giuseppe Tornatore|Kartal Tibet|Francis Ford Coppola|Bong Joon-ho
"Tatlı Hayat" filminin yönetmeni kimdir?|Federico Fellini|Wong Kar-wai|James Cameron|Mel Gibson
"Yedinci Mühür" filminin yönetmeni kimdir?|Ingmar Bergman|Damien Chazelle|Roman Polanski|Charlie Chaplin
"Stalker" filminin yönetmeni kimdir?|Andrey Tarkovski|Ridley Scott|François Truffaut|Frank Darabont
"İyi, Kötü ve Çirkin" filminin yönetmeni kimdir?|Sergio Leone|Michael Curtiz|Jean-Luc Godard|Clint Eastwood
"Annie Hall" filminin yönetmeni kimdir?|Woody Allen|Robert Zemeckis|Roberto Benigni|Quentin Tarantino
"Oldboy (2003)" filminin yönetmeni kimdir?|Park Chan-wook|Giuseppe Tornatore|Fatih Akın|Nuri Bilge Ceylan
"Pan'ın Labirenti" filminin yönetmeni kimdir?|Guillermo del Toro|Alfred Hitchcock|Charlie Chaplin|Ertem Eğilmez
"Yerçekimi" filminin yönetmeni kimdir?|Alfonso Cuarón|Woody Allen|Guillermo del Toro|Jean-Luc Godard
"Diriliş (The Revenant)" filminin yönetmeni kimdir?|Alejandro González Iñárritu|Greta Gerwig|Jordan Peele|Orson Welles
"Milyonluk Bebek" filminin yönetmeni kimdir?|Clint Eastwood|Denis Villeneuve|Jean-Pierre Jeunet|Kartal Tibet
"Cesur Yürek" filminin yönetmeni kimdir?|Mel Gibson|Vittorio De Sica|Fritz Lang|Woody Allen
"Metropolis (1927)" filminin yönetmeni kimdir?|Fritz Lang|Orson Welles|Jordan Peele|Stanley Kubrick
"Potemkin Zırhlısı" filminin yönetmeni kimdir?|Sergey Ayzenştayn|Wes Anderson|Denis Villeneuve|Akira Kurosawa
"400 Darbe" filminin yönetmeni kimdir?|François Truffaut|Francis Ford Coppola|Lütfi Akad|Metin Erksan
"Serseri Aşıklar" filminin yönetmeni kimdir?|Jean-Luc Godard|Wong Kar-wai|Robert Zemeckis|Ertem Eğilmez
"Bisiklet Hırsızları" filminin yönetmeni kimdir?|Vittorio De Sica|Christopher Nolan|Yüksel Aksu|Fatih Akın
"Kirazın Tadı" filminin yönetmeni kimdir?|Abbas Kiyarüstemi|Ömer Faruk Sorak|Akira Kurosawa|George Lucas
"Bir Ayrılık" filminin yönetmeni kimdir?|Asgar Ferhadi|Andrey Tarkovski|Ertem Eğilmez|George Lucas
"Barbie (2023)" filminin yönetmeni kimdir?|Greta Gerwig|David Lynch|Damien Chazelle|Roberto Benigni
"Dune (2021)" filminin yönetmeni kimdir?|Denis Villeneuve|Francis Ford Coppola|Stanley Kubrick|Damien Chazelle
"Kapan (Get Out)" filminin yönetmeni kimdir?|Jordan Peele|Zeki Demirkubuz|David Fincher|Alfred Hitchcock
"Kazablanka" filminin yönetmeni kimdir?|Michael Curtiz|Özer Kızıltan|Stanley Kubrick|Çağan Irmak
"Mavi Kadife" filminin yönetmeni kimdir?|David Lynch|Yüksel Aksu|Park Chan-wook|Metin Erksan
"Aşk Zamanı" filminin yönetmeni kimdir?|Wong Kar-wai|David Lynch|Can Ulkay|Fatih Akın
"Kaplan ve Ejderha" filminin yönetmeni kimdir?|Ang Lee|Wes Anderson|Roberto Benigni|Semih Kaplanoğlu
"Bir Zamanlar Anadolu'da" filminin yönetmeni kimdir?|Nuri Bilge Ceylan|Guillermo del Toro|Michael Curtiz|Kartal Tibet
"Eşkıya" filminin yönetmeni kimdir?|Yavuz Turgul|Alfred Hitchcock|Lütfi Akad|Yılmaz Erdoğan
"Babam ve Oğlum" filminin yönetmeni kimdir?|Çağan Irmak|Ömer Faruk Sorak|Yılmaz Güney|Peter Jackson
"Masumiyet" filminin yönetmeni kimdir?|Zeki Demirkubuz|Jordan Peele|Damien Chazelle|Luc Besson
"Susuz Yaz" filminin yönetmeni kimdir?|Metin Erksan|Wong Kar-wai|Yavuz Turgul|Yüksel Aksu
"Umut" filminin yönetmeni kimdir?|Yılmaz Güney|Zeki Ökten|Wes Anderson|Lütfi Akad
"Yol" filminin yönetmeni kimdir?|Şerif Gören|Alfred Hitchcock|Damien Chazelle|Lütfi Akad
"Hababam Sınıfı (1975)" filminin yönetmeni kimdir?|Ertem Eğilmez|Andrey Tarkovski|Darren Aronofsky|Nuri Bilge Ceylan
"Kelebeğin Rüyası" filminin yönetmeni kimdir?|Yılmaz Erdoğan|Darren Aronofsky|Roberto Benigni|Michael Curtiz
"G.O.R.A." filminin yönetmeni kimdir?|Ömer Faruk Sorak|Alejandro González Iñárritu|Sergio Leone|Ridley Scott
"Bal" filminin yönetmeni kimdir?|Semih Kaplanoğlu|Fritz Lang|Martin Scorsese|Alfred Hitchcock
"Duvara Karşı" filminin yönetmeni kimdir?|Fatih Akın|Vittorio De Sica|Jean-Pierre Jeunet|Francis Ford Coppola
"Ayla" filminin yönetmeni kimdir?|Can Ulkay|Ertem Eğilmez|Çağan Irmak|Yavuz Turgul
"Vesikalı Yarim" filminin yönetmeni kimdir?|Lütfi Akad|Roberto Benigni|David Fincher|Alfred Hitchcock
"Tabutta Rövaşata" filminin yönetmeni kimdir?|Derviş Zaim|Darren Aronofsky|Yılmaz Erdoğan|Quentin Tarantino
"Hamam" filminin yönetmeni kimdir?|Ferzan Özpetek|Metin Erksan|Mel Gibson|Robert Zemeckis
"Takva" filminin yönetmeni kimdir?|Özer Kızıltan|Ferzan Özpetek|Jean-Luc Godard|Sergey Ayzenştayn
"Mustang" filminin yönetmeni kimdir?|Deniz Gamze Ergüven|Woody Allen|Can Ulkay|Yılmaz Güney
"Tosun Paşa" filminin yönetmeni kimdir?|Kartal Tibet|Giuseppe Tornatore|Clint Eastwood|Tim Burton
"Çöpçüler Kralı" filminin yönetmeni kimdir?|Zeki Ökten|Giuseppe Tornatore|James Cameron|Park Chan-wook
"Dondurmam Gaymak" filminin yönetmeni kimdir?|Yüksel Aksu|James Cameron|Tim Burton|Clint Eastwood
Filmde ya da dizide Jack Sparrow karakterini kim canlandırdı?|Johnny Depp|Jennifer Aniston|Kate Winslet|Selçuk Yöntem
Filmde ya da dizide Harry Potter karakterini kim canlandırdı?|Daniel Radcliffe|Elijah Wood|Engin Günaydın|Jim Parsons
Filmde ya da dizide Hermione Granger karakterini kim canlandırdı?|Emma Watson|Bryan Cranston|Russell Crowe|Arnold Schwarzenegger
Filmde ya da dizide Gandalf karakterini kim canlandırdı?|Ian McKellen|Leonardo DiCaprio|Cillian Murphy|Kristen Stewart
Filmde ya da dizide Frodo Baggins karakterini kim canlandırdı?|Elijah Wood|Erdal Beşikçioğlu|Judy Garland|Robert Pattinson
Filmde ya da dizide Aragorn karakterini kim canlandırdı?|Viggo Mortensen|Sylvester Stallone|Carrie Fisher|Selçuk Yöntem
Filmde ya da dizide Legolas karakterini kim canlandırdı?|Orlando Bloom|Andy Serkis|Jennifer Aniston|Arnold Schwarzenegger
Filmde ya da dizide Gollum karakterini kim canlandırdı?|Andy Serkis|Margot Robbie|Gal Gadot|Jim Carrey
Filmde ya da dizide Iron Man karakterini kim canlandırdı?|Robert Downey Jr.|Leonardo DiCaprio|Keanu Reeves|Elijah Wood
Filmde ya da dizide Thor karakterini kim canlandırdı?|Chris Hemsworth|Selçuk Yöntem|Jim Carrey|Leonardo DiCaprio
Filmde ya da dizide Kaptan Amerika karakterini kim canlandırdı?|Chris Evans|Ian McKellen|Ryan Reynolds|Chris Hemsworth
Filmde ya da dizide Kara Dul karakterini kim canlandırdı?|Scarlett Johansson|Engin Günaydın|Mark Hamill|Heath Ledger
Filmde ya da dizide Wolverine karakterini kim canlandırdı?|Hugh Jackman|Carrie-Anne Moss|Heath Ledger|Tom Cruise
Filmde ya da dizide Neo (Matrix) karakterini kim canlandırdı?|Keanu Reeves|Elijah Wood|Jim Carrey|Leonardo DiCaprio
Filmde ya da dizide Trinity (Matrix) karakterini kim canlandırdı?|Carrie-Anne Moss|Viggo Mortensen|Laurence Fishburne|Beren Saat
Filmde ya da dizide Morpheus (Matrix) karakterini kim canlandırdı?|Laurence Fishburne|Ian McKellen|Joaquin Phoenix|Chris Hemsworth
Filmde ya da dizide Forrest Gump karakterini kim canlandırdı?|Tom Hanks|Hugh Laurie|Adile Naşit|Leonardo DiCaprio
Filmde ya da dizide Terminatör karakterini kim canlandırdı?|Arnold Schwarzenegger|Harrison Ford|Cillian Murphy|Ian McKellen
Filmde ya da dizide Rocky Balboa karakterini kim canlandırdı?|Sylvester Stallone|Robert Pattinson|Alan Rickman|Carrie Fisher
Filmde ya da dizide Indiana Jones karakterini kim canlandırdı?|Harrison Ford|Cem Yılmaz|Joaquin Phoenix|Tom Cruise
Filmde ya da dizide Prenses Leia karakterini kim canlandırdı?|Carrie Fisher|Carrie-Anne Moss|Elijah Wood|Alan Rickman
Filmde ya da dizide Luke Skywalker karakterini kim canlandırdı?|Mark Hamill|Scarlett Johansson|Jim Parsons|Al Pacino
Filmde ya da dizide Hannibal Lecter (Kuzuların Sessizliği) karakterini kim canlandırdı?|Anthony Hopkins|Emma Watson|Engin Altan Düzyatan|Erdal Beşikçioğlu
Filmde ya da dizide Joker (Kara Şövalye) karakterini kim canlandırdı?|Heath Ledger|Joaquin Phoenix|Christian Bale|David Schwimmer
Filmde ya da dizide Joker (2019) karakterini kim canlandırdı?|Joaquin Phoenix|Bruce Willis|Münir Özkul|Anthony Hopkins
Filmde ya da dizide Batman (Kara Şövalye) karakterini kim canlandırdı?|Christian Bale|Judy Garland|Emma Watson|Daniel Radcliffe
Filmde ya da dizide Maximus (Gladyatör) karakterini kim canlandırdı?|Russell Crowe|Halit Akçatepe|Tarık Akan|Viggo Mortensen
Filmde ya da dizide Vito Corleone (Baba) karakterini kim canlandırdı?|Marlon Brando|Peter Dinklage|Halit Akçatepe|Beren Saat
Filmde ya da dizide Michael Corleone karakterini kim canlandırdı?|Al Pacino|Ryan Reynolds|Robert Downey Jr.|Johnny Depp
Filmde ya da dizide Travis Bickle (Taksi Şoförü) karakterini kim canlandırdı?|Robert De Niro|Chris Hemsworth|Kemal Sunal|Tom Cruise
Filmde ya da dizide Katniss Everdeen karakterini kim canlandırdı?|Jennifer Lawrence|Sadri Alışık|John Travolta|Russell Crowe
Filmde ya da dizide Bella Swan karakterini kim canlandırdı?|Kristen Stewart|Keanu Reeves|Mark Hamill|Bryan Cranston
Filmde ya da dizide Edward Cullen karakterini kim canlandırdı?|Robert Pattinson|Jim Parsons|Russell Crowe|Ryan Reynolds
Filmde ya da dizide Rose (Titanic) karakterini kim canlandırdı?|Kate Winslet|John Travolta|Robert Pattinson|Kit Harington
Filmde ya da dizide Jack (Titanic) karakterini kim canlandırdı?|Leonardo DiCaprio|Carrie-Anne Moss|Bryan Cranston|James Gandolfini
Filmde ya da dizide John McClane (Zor Ölüm) karakterini kim canlandırdı?|Bruce Willis|Tarık Akan|Halit Ergenç|Jim Carrey
Filmde ya da dizide Ethan Hunt karakterini kim canlandırdı?|Tom Cruise|Jennifer Lawrence|Şahan Gökbakar|Judy Garland
Filmde ya da dizide Ellen Ripley (Yaratık) karakterini kim canlandırdı?|Sigourney Weaver|Cem Yılmaz|Anthony Hopkins|Tom Cruise
Filmde ya da dizide Vincent Vega (Ucuz Roman) karakterini kim canlandırdı?|John Travolta|Jim Parsons|Julie Andrews|Engin Günaydın
Filmde ya da dizide Mia Wallace (Ucuz Roman) karakterini kim canlandırdı?|Uma Thurman|Scarlett Johansson|Johnny Depp|Bruce Willis
Filmde ya da dizide Deadpool karakterini kim canlandırdı?|Ryan Reynolds|Engin Altan Düzyatan|Tom Cruise|Carrie-Anne Moss
Filmde ya da dizide Wonder Woman karakterini kim canlandırdı?|Gal Gadot|Benedict Cumberbatch|John Travolta|Halit Ergenç
Filmde ya da dizide Marty McFly karakterini kim canlandırdı?|Michael J. Fox|Benedict Cumberbatch|Selçuk Yöntem|Ryan Reynolds
Filmde ya da dizide Truman Burbank karakterini kim canlandırdı?|Jim Carrey|Scarlett Johansson|Hugh Jackman|Keanu Reeves
Filmde ya da dizide Mary Poppins (1964) karakterini kim canlandırdı?|Julie Andrews|Judy Garland|Millie Bobby Brown|Hugh Jackman
Filmde ya da dizide Dorothy (Oz Büyücüsü) karakterini kim canlandırdı?|Judy Garland|Halit Ergenç|John Travolta|Bryan Cranston
Filmde ya da dizide Sinemanın ilk James Bond'u karakterini kim canlandırdı?|Sean Connery|Sigourney Weaver|Beren Saat|Elijah Wood
Filmde ya da dizide J. Robert Oppenheimer (2023) karakterini kim canlandırdı?|Cillian Murphy|Uma Thurman|Carrie-Anne Moss|Anthony Hopkins
Filmde ya da dizide Barbie (2023) karakterini kim canlandırdı?|Margot Robbie|Kıvanç Tatlıtuğ|Tom Cruise|Keanu Reeves
Filmde ya da dizide Severus Snape karakterini kim canlandırdı?|Alan Rickman|Münir Özkul|Carrie-Anne Moss|Scarlett Johansson
Filmde ya da dizide Bridget Jones karakterini kim canlandırdı?|Renée Zellweger|Halit Akçatepe|Scarlett Johansson|Engin Günaydın
Filmde ya da dizide Walter White karakterini kim canlandırdı?|Bryan Cranston|Renée Zellweger|Erdal Beşikçioğlu|John Travolta
Filmde ya da dizide Sheldon Cooper karakterini kim canlandırdı?|Jim Parsons|Margot Robbie|Peter Dinklage|Russell Crowe
Filmde ya da dizide Ross Geller karakterini kim canlandırdı?|David Schwimmer|Arnold Schwarzenegger|Mark Hamill|Al Pacino
Filmde ya da dizide Rachel Green karakterini kim canlandırdı?|Jennifer Aniston|Kit Harington|Robert De Niro|Ryan Reynolds
Filmde ya da dizide Tony Soprano karakterini kim canlandırdı?|James Gandolfini|Scarlett Johansson|Jennifer Aniston|Sean Connery
Filmde ya da dizide Jon Snow karakterini kim canlandırdı?|Kit Harington|Necati Şaşmaz|Keanu Reeves|Selçuk Yöntem
Filmde ya da dizide Daenerys Targaryen karakterini kim canlandırdı?|Emilia Clarke|Elijah Wood|Harrison Ford|Russell Crowe
Filmde ya da dizide Tyrion Lannister karakterini kim canlandırdı?|Peter Dinklage|Uma Thurman|Chris Hemsworth|Millie Bobby Brown
Filmde ya da dizide Dr. Gregory House karakterini kim canlandırdı?|Hugh Laurie|Orlando Bloom|Alan Rickman|Michael J. Fox
Filmde ya da dizide Eleven (Stranger Things) karakterini kim canlandırdı?|Millie Bobby Brown|Uma Thurman|Adile Naşit|Engin Altan Düzyatan
Filmde ya da dizide Sherlock (BBC dizisi) karakterini kim canlandırdı?|Benedict Cumberbatch|Şahan Gökbakar|Daniel Radcliffe|Tom Hanks
Filmde ya da dizide İnek Şaban karakterini kim canlandırdı?|Kemal Sunal|Christian Bale|Scarlett Johansson|Peter Dinklage
Filmde ya da dizide Güdük Necmi karakterini kim canlandırdı?|Halit Akçatepe|Kit Harington|Sigourney Weaver|Carrie-Anne Moss
Filmde ya da dizide Damat Ferit karakterini kim canlandırdı?|Tarık Akan|Jim Carrey|Kit Harington|Harrison Ford
Filmde ya da dizide Hafize Ana karakterini kim canlandırdı?|Adile Naşit|Jennifer Aniston|Engin Günaydın|Uma Thurman
Filmde ya da dizide Mahmut Hoca karakterini kim canlandırdı?|Münir Özkul|David Schwimmer|Kristen Stewart|Robert Pattinson
Filmde ya da dizide Arif (G.O.R.A.) karakterini kim canlandırdı?|Cem Yılmaz|Bruce Willis|Elijah Wood|Daniel Radcliffe
Filmde ya da dizide Polat Alemdar karakterini kim canlandırdı?|Necati Şaşmaz|Engin Günaydın|Millie Bobby Brown|Engin Altan Düzyatan
Filmde ya da dizide Behzat Ç. karakterini kim canlandırdı?|Erdal Beşikçioğlu|Millie Bobby Brown|Andy Serkis|Cillian Murphy
Filmde ya da dizide Kanuni (Muhteşem Yüzyıl) karakterini kim canlandırdı?|Halit Ergenç|Engin Altan Düzyatan|Kit Harington|Robert De Niro
Filmde ya da dizide Burhan Altıntop karakterini kim canlandırdı?|Engin Günaydın|Orlando Bloom|Ryan Reynolds|Mark Hamill
Filmde ya da dizide Recep İvedik karakterini kim canlandırdı?|Şahan Gökbakar|Engin Altan Düzyatan|Sean Connery|Alan Rickman
Filmde ya da dizide Ertuğrul Gazi (Diriliş) karakterini kim canlandırdı?|Engin Altan Düzyatan|Robert De Niro|Russell Crowe|Tom Cruise
Filmde ya da dizide Bihter Ziyagil (2008) karakterini kim canlandırdı?|Beren Saat|Sylvester Stallone|Bryan Cranston|Hugh Laurie
Filmde ya da dizide Behlül (2008) karakterini kim canlandırdı?|Kıvanç Tatlıtuğ|Russell Crowe|Emma Watson|Johnny Depp
Filmde ya da dizide Adnan Ziyagil (2008) karakterini kim canlandırdı?|Selçuk Yöntem|Joaquin Phoenix|Christian Bale|Michael J. Fox
Filmde ya da dizide Turist Ömer karakterini kim canlandırdı?|Sadri Alışık|Emma Watson|Münir Özkul|Peter Dinklage
Springfield kasabası hangi film ya da dizidendir?|Simpsonlar|Avatar|Aslan Kral|Yıldız Savaşları
Wakanda hangi film ya da dizidendir?|Kara Panter|Squid Game|Breaking Bad|The Office
Pandora gezegeni hangi film ya da dizidendir?|Avatar|Yeni Hayat|Olağan Şüpheliler|Breaking Bad
Westeros hangi film ya da dizidendir?|Game of Thrones|Dövüş Kulübü|Olağan Şüpheliler|The Office
Tatooine gezegeni hangi film ya da dizidendir?|Yıldız Savaşları|Olağan Şüpheliler|Ratatuy|Terminatör
Simba hangi film ya da dizidendir?|Aslan Kral|Cinnet|Ejderhanı Nasıl Eğitirsin|Yeni Hayat
Şerif Woody hangi film ya da dizidendir?|Oyuncak Hikâyesi|Sevimli Canavarlar|Yeni Hayat|La Casa de Papel
Elsa hangi film ya da dizidendir?|Karlar Ülkesi|Yeni Hayat|Buz Devri|101 Dalmaçyalı
Aşçı fare Remy hangi film ya da dizidendir?|Ratatuy|Küçük Deniz Kızı|Terminatör|Sevimli Canavarlar
Şimşek McQueen hangi film ya da dizidendir?|Arabalar|Cinnet|Game of Thrones|Avatar
Sulley ve Mike hangi film ya da dizidendir?|Sevimli Canavarlar|Breaking Bad|Ejderhanı Nasıl Eğitirsin|Game of Thrones
HAL 9000 hangi film ya da dizidendir?|2001: Uzay Macerası|Yeni Hayat|Simpsonlar|Olağan Şüpheliler
Wilson adlı voleybol topu hangi film ya da dizidendir?|Yeni Hayat|Oyuncak Hikâyesi|Küçük Deniz Kızı|101 Dalmaçyalı
Overlook Oteli hangi film ya da dizidendir?|Cinnet|Sapık|Buz Devri|Matrix
Hawkins kasabası hangi film ya da dizidendir?|Stranger Things|Ejderhanı Nasıl Eğitirsin|Buz Devri|2001: Uzay Macerası
Dunder Mifflin şirketi hangi film ya da dizidendir?|The Office|Aslan Kral|2001: Uzay Macerası|Ratatuy
Los Pollos Hermanos hangi film ya da dizidendir?|Breaking Bad|Sapık|Terminatör|Matrix
Bates Moteli hangi film ya da dizidendir?|Sapık|Breaking Bad|Arabalar|La Casa de Papel
Skynet hangi film ya da dizidendir?|Terminatör|Arabalar|Sevimli Canavarlar|Game of Thrones
Tyler Durden hangi film ya da dizidendir?|Dövüş Kulübü|Simpsonlar|Sapık|La Casa de Papel
Keyser Söze hangi film ya da dizidendir?|Olağan Şüpheliler|Breaking Bad|Peaky Blinders|Terminatör
Ursula hangi film ya da dizidendir?|Küçük Deniz Kızı|Game of Thrones|Buz Devri|Arabalar
Cruella de Vil hangi film ya da dizidendir?|101 Dalmaçyalı|Çılgın Hırsız|The Office|Terminatör
DeLorean zaman makinesi hangi film ya da dizidendir?|Geleceğe Dönüş|The Office|La Casa de Papel|Squid Game
Minyonlar hangi film ya da dizidendir?|Çılgın Hırsız|2001: Uzay Macerası|101 Dalmaçyalı|Ejderhanı Nasıl Eğitirsin
Toothless adlı ejderha hangi film ya da dizidendir?|Ejderhanı Nasıl Eğitirsin|Matrix|Buz Devri|Avatar
Scrat adlı sincap hangi film ya da dizidendir?|Buz Devri|Küçük Deniz Kızı|2001: Uzay Macerası|Game of Thrones
Kırmızı ve mavi hap hangi film ya da dizidendir?|Matrix|Simpsonlar|Breaking Bad|Stranger Things
Professor (Álvaro Morte) hangi film ya da dizidendir?|La Casa de Papel|Cinnet|Squid Game|Terminatör
Yeşil ışık kırmızı ışık oynatan dev bebek hangi film ya da dizidendir?|Squid Game|Aslan Kral|Buz Devri|101 Dalmaçyalı
Shelby ailesi hangi film ya da dizidendir?|Peaky Blinders|Breaking Bad|Buz Devri|Yıldız Savaşları
Oscar heykelciği elinde ne tutar?|kılıç|film makarası|meşale|kitap
Dünyanın ilk uzun metrajlı bilgisayar animasyonu hangisidir?|Oyuncak Hikâyesi|Shrek|Buz Devri|Aslan Kral
Cannes Film Festivali'nin en büyük ödülü nedir?|Altın Palmiye|Altın Ayı|Altın Aslan|Altın Küre
Berlin Film Festivali'nin en büyük ödülü nedir?|Altın Ayı|Altın Palmiye|Gümüş Kartal|Altın Lale
Venedik Film Festivali'nin en büyük ödülü nedir?|Altın Aslan|Altın Gondol|Altın Ayı|Altın Maske
Antalya'daki film festivalinin ödülü hangisidir?|Altın Portakal|Altın Koza|Altın Deniz|Altın Palmiye
Adana'daki film festivalinin ödülü hangisidir?|Altın Koza|Altın Portakal|Altın Pamuk|Altın Güneş
Walt Disney'in ilk uzun metrajlı çizgi filmi hangisidir?|Pamuk Prenses ve Yedi Cüceler/Pamuk Prenses|Pinokyo|Bambi|Külkedisi
"Kış Uykusu" 2014'te hangi büyük ödülü aldı?|Altın Palmiye|Oscar|Altın Ayı|Altın Küre
Lumière kardeşlerin ünlü kısa filminde istasyona ne girer?|tren|at arabası|bando|bisikletli postacı`,
"Spor": `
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
Futbolda sarı ve kırmızı kart fikrine ne ilham verdi?|Trafik ışıkları/trafik lambası|İtfaiye flamaları|Bir kart oyunu|Sonbahar yaprakları
Tiger Woods hangi spor dalıyla tanınır?|golf|Formula 1|atletizm|beyzbol
Usain Bolt hangi spor dalıyla tanınır?|atletizm|ragbi|satranç|tenis
Michael Phelps hangi spor dalıyla tanınır?|yüzme|jimnastik|kayak|bisiklet
Roger Federer hangi spor dalıyla tanınır?|tenis|halter|Amerikan futbolu|bilardo
Muhammed Ali hangi spor dalıyla tanınır?|boks|dart|tramplen atlama|beyzbol
Garry Kasparov hangi spor dalıyla tanınır?|satranç|ragbi|snowboard|serbest dalış
Michael Schumacher hangi spor dalıyla tanınır?|Formula 1|buz hokeyi|boks|tekvando
Lance Armstrong hangi spor dalıyla tanınır?|bisiklet|satranç|buz hokeyi|artistik patinaj
Nadia Comăneci hangi spor dalıyla tanınır?|jimnastik|kriket|sumo|satranç
Wayne Gretzky hangi spor dalıyla tanınır?|buz hokeyi|kayak|motosiklet yarışı|kriket
Babe Ruth hangi spor dalıyla tanınır?|beyzbol|güreş|kaykay|atletizm
Tom Brady hangi spor dalıyla tanınır?|Amerikan futbolu|satranç|güreş|dart
Hamza Yerlikaya hangi spor dalıyla tanınır?|güreş|golf|ragbi|atletizm
Halil Mutlu hangi spor dalıyla tanınır?|halter|masa tenisi|kriket|kayak
Semih Saygıner hangi spor dalıyla tanınır?|bilardo|satranç|kaykay|tenis
Tony Hawk hangi spor dalıyla tanınır?|kaykay|yüzme|tramplen atlama|satranç
Kenan Sofuoğlu hangi spor dalıyla tanınır?|motosiklet yarışı|judo|Formula 1|sumo
Mete Gazoz hangi spor dalıyla tanınır?|okçuluk|yüzme|bisiklet|motosiklet yarışı
Yusuf Dikeç hangi spor dalıyla tanınır?|atıcılık|beyzbol|tenis|tramplen atlama
Eda Erdem hangi spor dalıyla tanınır?|voleybol|sumo|snowboard|artistik patinaj
Hidayet Türkoğlu hangi spor dalıyla tanınır?|basketbol|ralli|sumo|masa tenisi
Servet Tazegül hangi spor dalıyla tanınır?|tekvando|okçuluk|yüzme|bisiklet
Valentino Rossi hangi spor dalıyla tanınır?|motosiklet yarışı|boks|yüzme|okçuluk
Kelly Slater hangi spor dalıyla tanınır?|sörf|kriket|basketbol|kayak
Shaun White hangi spor dalıyla tanınır?|snowboard|kaykay|golf|okçuluk
Lin Dan hangi spor dalıyla tanınır?|badminton|atletizm|kaykay|satranç
Jonah Lomu hangi spor dalıyla tanınır?|ragbi|satranç|voleybol|okçuluk
Sachin Tendulkar hangi spor dalıyla tanınır?|kriket|ragbi|serbest dalış|boks
Ma Long hangi spor dalıyla tanınır?|masa tenisi|buz hokeyi|jimnastik|atletizm
Teddy Riner hangi spor dalıyla tanınır?|judo|ragbi|artistik patinaj|atletizm
Lindsey Vonn hangi spor dalıyla tanınır?|kayak|jimnastik|atıcılık|halter
Katarina Witt hangi spor dalıyla tanınır?|artistik patinaj|satranç|jimnastik|ragbi
Greg Louganis hangi spor dalıyla tanınır?|tramplen atlama|güreş|badminton|jimnastik
Şahika Ercümen hangi spor dalıyla tanınır?|serbest dalış|bilardo|halter|atletizm
Sébastien Loeb hangi spor dalıyla tanınır?|ralli|serbest dalış|atletizm|badminton
İbrahim Çolak hangi spor dalıyla tanınır?|jimnastik|ragbi|dart|Formula 1
Busenaz Sürmeneli hangi spor dalıyla tanınır?|boks|jimnastik|badminton|ralli
Rıza Kayaalp hangi spor dalıyla tanınır?|güreş|boks|buz hokeyi|tenis
Hakuhō hangi spor dalıyla tanınır?|sumo|golf|basketbol|satranç
Phil Taylor hangi spor dalıyla tanınır?|dart|yüzme|atletizm|atıcılık
Magnus Carlsen hangi spor dalıyla tanınır?|satranç|güreş|atletizm|basketbol
Süreyya Ayhan hangi spor dalıyla tanınır?|atletizm|satranç|bisiklet|snowboard
"Smaç ve libero" terimi hangi spor dalında kullanılır?|voleybol|bowling|satranç|kano
"Ribaunt" terimi hangi spor dalında kullanılır?|basketbol|eskrim|Formula 1|sumo
"Ofsayt" terimi hangi spor dalında kullanılır?|futbol|voleybol|buz hokeyi|halter
"Çift hata" terimi hangi spor dalında kullanılır?|tenis|Amerikan futbolu|kaykay|karate
"Birdie" terimi hangi spor dalında kullanılır?|golf|kayak|halter|atletizm
"Strike ve spare" terimi hangi spor dalında kullanılır?|bowling|artistik patinaj|kano|eskrim
"Touchdown" terimi hangi spor dalında kullanılır?|Amerikan futbolu|ragbi|beyzbol|buz hokeyi
"Home run" terimi hangi spor dalında kullanılır?|beyzbol|artistik patinaj|bowling|kayak
"Rok" terimi hangi spor dalında kullanılır?|satranç|kayak|kano|jimnastik
"Pit stop" terimi hangi spor dalında kullanılır?|Formula 1|bilardo|ragbi|judo
"Kroşe" terimi hangi spor dalında kullanılır?|boks|yüzme|eskrim|futbol
"Koparma ve silkme" terimi hangi spor dalında kullanılır?|halter|eskrim|bisiklet|judo
"Tuş (sırtı yere değdirme)" terimi hangi spor dalında kullanılır?|güreş|bilardo|ragbi|Formula 1
"İppon" terimi hangi spor dalında kullanılır?|judo|basketbol|voleybol|boks
"Scrum" terimi hangi spor dalında kullanılır?|ragbi|badminton|jimnastik|futbol
"Wicket" terimi hangi spor dalında kullanılır?|kriket|atletizm|judo|artistik patinaj
"Power play" terimi hangi spor dalında kullanılır?|buz hokeyi|dart|halter|voleybol
"Kulplu beygir" terimi hangi spor dalında kullanılır?|jimnastik|beyzbol|tekvando|artistik patinaj
"Slalom" terimi hangi spor dalında kullanılır?|kayak|kaykay|golf|Formula 1
"Axel" terimi hangi spor dalında kullanılır?|artistik patinaj|beyzbol|bowling|kriket
"Ollie" terimi hangi spor dalında kullanılır?|kaykay|satranç|golf|halter
"Karambol" terimi hangi spor dalında kullanılır?|bilardo|satranç|artistik patinaj|jimnastik
"Epe" terimi hangi spor dalında kullanılır?|eskrim|kaykay|basketbol|tekvando
"Bullseye" terimi hangi spor dalında kullanılır?|dart|bilardo|Amerikan futbolu|futbol
"Kata" terimi hangi spor dalında kullanılır?|karate|yelken|satranç|kaya tırmanışı
"Peloton" terimi hangi spor dalında kullanılır?|bisiklet|binicilik|yüzme|atletizm
"Dresaj" terimi hangi spor dalında kullanılır?|binicilik|yelken|kaya tırmanışı|futbol
"Kelebek stil" terimi hangi spor dalında kullanılır?|yüzme|kaya tırmanışı|tekvando|tenis
"Skif" terimi hangi spor dalında kullanılır?|kürek|bowling|eskrim|halter
"Çekiç atma" terimi hangi spor dalında kullanılır?|atletizm|kriket|basketbol|kano
"Spinnaker" terimi hangi spor dalında kullanılır?|yelken|dart|buz hokeyi|kaykay
"Mavaşi kuşağı" terimi hangi spor dalında kullanılır?|sumo|karate|atletizm|kürek
"Poomsae" terimi hangi spor dalında kullanılır?|tekvando|boks|sumo|bowling
"Bolder" terimi hangi spor dalında kullanılır?|kaya tırmanışı|güreş|badminton|satranç
"Eskimo dönüşü" terimi hangi spor dalında kullanılır?|kano|basketbol|eskrim|yelken
"Tüylü top" terimi hangi spor dalında kullanılır?|badminton|buz hokeyi|kaykay|kriket
Juventus futbol kulübü hangi şehrin takımıdır?|Torino|Amsterdam|Budapeşte|Birmingham
Ajax futbol kulübü hangi şehrin takımıdır?|Amsterdam|Buenos Aires|Rio de Janeiro|Bern
Everton futbol kulübü hangi şehrin takımıdır?|Liverpool|Atina|Barselona|Arnhem
Benfica futbol kulübü hangi şehrin takımıdır?|Lizbon|Hamburg|Torino|Rio de Janeiro
Celtic futbol kulübü hangi şehrin takımıdır?|Glasgow|Barselona|Torino|Gelsenkirchen
Feyenoord futbol kulübü hangi şehrin takımıdır?|Rotterdam|Arnhem|Donetsk|Londra
Lazio futbol kulübü hangi şehrin takımıdır?|Roma|Bern|Buenos Aires|Selanik
Boca Juniors futbol kulübü hangi şehrin takımıdır?|Buenos Aires|İzmir|Cenova|Birmingham
Flamengo futbol kulübü hangi şehrin takımıdır?|Rio de Janeiro|Brüksel|Amsterdam|Sevilla
Arsenal futbol kulübü hangi şehrin takımıdır?|Londra|Rotterdam|Torino|Selanik
Espanyol futbol kulübü hangi şehrin takımıdır?|Barselona|Torino|Sevilla|Arnhem
Sampdoria futbol kulübü hangi şehrin takımıdır?|Cenova|Atina|Brüksel|Sevilla
Kızılyıldız futbol kulübü hangi şehrin takımıdır?|Belgrad|Budapeşte|Arnhem|Brüksel
Panathinaikos futbol kulübü hangi şehrin takımıdır?|Atina|Zürih|Rio de Janeiro|Glasgow
PAOK futbol kulübü hangi şehrin takımıdır?|Selanik|Bergamo|Hamburg|Rio de Janeiro
Şahtar futbol kulübü hangi şehrin takımıdır?|Donetsk|İzmir|Split|Zürih
Anderlecht futbol kulübü hangi şehrin takımıdır?|Brüksel|Rio de Janeiro|Amsterdam|Birmingham
Young Boys futbol kulübü hangi şehrin takımıdır?|Bern|Glasgow|Lizbon|Liverpool
Grasshoppers futbol kulübü hangi şehrin takımıdır?|Zürih|Donetsk|Belgrad|Hamburg
Aston Villa futbol kulübü hangi şehrin takımıdır?|Birmingham|Belgrad|Ankara|Brüksel
Real Betis futbol kulübü hangi şehrin takımıdır?|Sevilla|Gelsenkirchen|Cenova|İzmir
Hertha futbol kulübü hangi şehrin takımıdır?|Berlin|Bükreş|Amsterdam|Gelsenkirchen
Schalke 04 futbol kulübü hangi şehrin takımıdır?|Gelsenkirchen|Zürih|Donetsk|Rio de Janeiro
Steaua futbol kulübü hangi şehrin takımıdır?|Bükreş|Lizbon|Brüksel|Berlin
Ferencváros futbol kulübü hangi şehrin takımıdır?|Budapeşte|Birmingham|Barselona|Atina
El Ehli futbol kulübü hangi şehrin takımıdır?|Kahire|Brüksel|Berlin|Arnhem
Hajduk futbol kulübü hangi şehrin takımıdır?|Split|Roma|İzmir|Selanik
Göztepe futbol kulübü hangi şehrin takımıdır?|İzmir|Buenos Aires|Lizbon|Barselona
Gençlerbirliği futbol kulübü hangi şehrin takımıdır?|Ankara|Berlin|Birmingham|İzmir
Atalanta futbol kulübü hangi şehrin takımıdır?|Bergamo|Amsterdam|Gelsenkirchen|Torino
Vitesse futbol kulübü hangi şehrin takımıdır?|Arnhem|Rio de Janeiro|Ankara|Berlin
Twente futbol kulübü hangi şehrin takımıdır?|Enschede|Rotterdam|Gelsenkirchen|Sevilla
St. Pauli futbol kulübü hangi şehrin takımıdır?|Hamburg|Kahire|Buenos Aires|Bern
1896 Yaz Olimpiyatları hangi şehirde yapıldı?|Atina|Seul|Barselona|Amsterdam
1904 Yaz Olimpiyatları hangi şehirde yapıldı?|St. Louis|Stockholm|Los Angeles|Münih
1908 Yaz Olimpiyatları hangi şehirde yapıldı?|Londra|Mexico City|Anvers|Pekin
1912 Yaz Olimpiyatları hangi şehirde yapıldı?|Stockholm|Barselona|Pekin|Atlanta
1920 Yaz Olimpiyatları hangi şehirde yapıldı?|Anvers|Paris|Londra|Rio de Janeiro
1928 Yaz Olimpiyatları hangi şehirde yapıldı?|Amsterdam|Atlanta|Montreal|Tokyo
1932 Yaz Olimpiyatları hangi şehirde yapıldı?|Los Angeles|Moskova|Melbourne|Münih
1936 Yaz Olimpiyatları hangi şehirde yapıldı?|Berlin|Montreal|Roma|Münih
1952 Yaz Olimpiyatları hangi şehirde yapıldı?|Helsinki|St. Louis|Stockholm|Paris
1956 Yaz Olimpiyatları hangi şehirde yapıldı?|Melbourne|Atlanta|Helsinki|Atina
1960 Yaz Olimpiyatları hangi şehirde yapıldı?|Roma|Stockholm|Berlin|Atina
1964 Yaz Olimpiyatları hangi şehirde yapıldı?|Tokyo|Montreal|Atina|Los Angeles
1968 Yaz Olimpiyatları hangi şehirde yapıldı?|Mexico City|Atina|Londra|Rio de Janeiro
1972 Yaz Olimpiyatları hangi şehirde yapıldı?|Münih|Mexico City|Sidney|Barselona
1976 Yaz Olimpiyatları hangi şehirde yapıldı?|Montreal|Stockholm|Roma|Mexico City
1980 Yaz Olimpiyatları hangi şehirde yapıldı?|Moskova|Montreal|Roma|Pekin
1988 Yaz Olimpiyatları hangi şehirde yapıldı?|Seul|Anvers|Stockholm|Sidney
1992 Yaz Olimpiyatları hangi şehirde yapıldı?|Barselona|Montreal|Atina|Los Angeles
1996 Yaz Olimpiyatları hangi şehirde yapıldı?|Atlanta|Melbourne|Münih|Stockholm
2000 Yaz Olimpiyatları hangi şehirde yapıldı?|Sidney|Roma|Londra|Tokyo
2008 Yaz Olimpiyatları hangi şehirde yapıldı?|Pekin|Atlanta|Moskova|Roma
2016 Yaz Olimpiyatları hangi şehirde yapıldı?|Rio de Janeiro|Pekin|Helsinki|Montreal
2024 Yaz Olimpiyatları hangi şehirde yapıldı?|Paris|Londra|Helsinki|Tokyo
1930 FIFA Dünya Kupası'nı hangi ülke kazandı?|Uruguay|İtalya|Batı Almanya|Brezilya
1934 FIFA Dünya Kupası'nı hangi ülke kazandı?|İtalya|Batı Almanya|Arjantin|Fransa
1954 FIFA Dünya Kupası'nı hangi ülke kazandı?|Batı Almanya/Almanya|İtalya|İngiltere|Arjantin
1958 FIFA Dünya Kupası'nı hangi ülke kazandı?|Brezilya|Batı Almanya|Arjantin|İtalya
1966 FIFA Dünya Kupası'nı hangi ülke kazandı?|İngiltere|Arjantin|Fransa|Uruguay
1974 FIFA Dünya Kupası'nı hangi ülke kazandı?|Batı Almanya/Almanya|Fransa|Arjantin|Brezilya
1978 FIFA Dünya Kupası'nı hangi ülke kazandı?|Arjantin|Batı Almanya|İtalya|Uruguay
1982 FIFA Dünya Kupası'nı hangi ülke kazandı?|İtalya|İspanya|Fransa|Uruguay
1986 FIFA Dünya Kupası'nı hangi ülke kazandı?|Arjantin|İngiltere|Batı Almanya|İspanya
1994 FIFA Dünya Kupası'nı hangi ülke kazandı?|Brezilya|Arjantin|İtalya|İngiltere
1998 FIFA Dünya Kupası'nı hangi ülke kazandı?|Fransa|Batı Almanya|Arjantin|İtalya
2006 FIFA Dünya Kupası'nı hangi ülke kazandı?|İtalya|İngiltere|Arjantin|Almanya
2010 FIFA Dünya Kupası'nı hangi ülke kazandı?|İspanya|Batı Almanya|Arjantin|İngiltere
2014 FIFA Dünya Kupası'nı hangi ülke kazandı?|Almanya|İtalya|Brezilya|Fransa
2018 FIFA Dünya Kupası'nı hangi ülke kazandı?|Fransa|İspanya|Uruguay|Batı Almanya
2022 FIFA Dünya Kupası'nı hangi ülke kazandı?|Arjantin|İtalya|Fransa|İngiltere
1960 Avrupa Futbol Şampiyonası'nı hangi ülke kazandı?|Sovyetler Birliği|İspanya|Hollanda|Danimarka
1976 Avrupa Futbol Şampiyonası'nı hangi ülke kazandı?|Çekoslovakya|Portekiz|Fransa|Hollanda
1984 Avrupa Futbol Şampiyonası'nı hangi ülke kazandı?|Fransa|İspanya|Danimarka|Portekiz
1988 Avrupa Futbol Şampiyonası'nı hangi ülke kazandı?|Hollanda|Sovyetler Birliği|İtalya|Çekoslovakya
1992 Avrupa Futbol Şampiyonası'nı hangi ülke kazandı?|Danimarka|Yunanistan|Sovyetler Birliği|İtalya
1996 Avrupa Futbol Şampiyonası'nı hangi ülke kazandı?|Almanya|Yunanistan|Çekoslovakya|Sovyetler Birliği
2004 Avrupa Futbol Şampiyonası'nı hangi ülke kazandı?|Yunanistan|İtalya|Hollanda|Danimarka
2008 Avrupa Futbol Şampiyonası'nı hangi ülke kazandı?|İspanya|İtalya|Hollanda|Fransa
2016 Avrupa Futbol Şampiyonası'nı hangi ülke kazandı?|Portekiz|Fransa|Almanya|Yunanistan
2020 Avrupa Futbol Şampiyonası'nı hangi ülke kazandı?|İtalya|Danimarka|Fransa|Hollanda
Camp Nou stadı hangi takımın evidir?|Barcelona|Newcastle United|Benfica|Aston Villa
Old Trafford stadı hangi takımın evidir?|Manchester United|Benfica|Barcelona|Paris Saint-Germain
Anfield stadı hangi takımın evidir?|Liverpool|Feyenoord|Aston Villa|Benfica
Santiago Bernabéu stadı hangi takımın evidir?|Real Madrid|Chelsea|Boca Juniors|Benfica
Signal Iduna Park stadı hangi takımın evidir?|Borussia Dortmund|Barcelona|Real Madrid|Feyenoord
Stamford Bridge stadı hangi takımın evidir?|Chelsea|Liverpool|Valencia|Borussia Dortmund
Allianz Arena stadı hangi takımın evidir?|Bayern Münih|Manchester United|Feyenoord|Real Madrid
Parc des Princes stadı hangi takımın evidir?|Paris Saint-Germain|Newcastle United|Real Madrid|Manchester United
St James' Park stadı hangi takımın evidir?|Newcastle United|Valencia|Chelsea|Paris Saint-Germain
De Kuip stadı hangi takımın evidir?|Feyenoord|Barcelona|Paris Saint-Germain|Real Madrid
La Bombonera stadı hangi takımın evidir?|Boca Juniors|Barcelona|Paris Saint-Germain|Chelsea
Villa Park stadı hangi takımın evidir?|Aston Villa|Newcastle United|Chelsea|Barcelona
Mestalla stadı hangi takımın evidir?|Valencia|Real Madrid|Aston Villa|Newcastle United
Estádio da Luz stadı hangi takımın evidir?|Benfica|Manchester United|Real Madrid|Paris Saint-Germain
Voleybol takımı sahaya ya da oyun alanına kaç kişiyle çıkar?|6|9|13|4
Hentbol takımı sahaya ya da oyun alanına kaç kişiyle çıkar?|7|13|2|15
Beyzbol takımı sahaya ya da oyun alanına kaç kişiyle çıkar?|9|7|4|15
Rugby union takımı sahaya ya da oyun alanına kaç kişiyle çıkar?|15|9|6|7
Rugby league takımı sahaya ya da oyun alanına kaç kişiyle çıkar?|13|6|15|11
Curling takımı sahaya ya da oyun alanına kaç kişiyle çıkar?|4|15|13|6
Kriket takımı sahaya ya da oyun alanına kaç kişiyle çıkar?|11|4|5|7
Basketbol takımı sahaya ya da oyun alanına kaç kişiyle çıkar?|5|11|6|13
Plaj voleybolu takımı sahaya ya da oyun alanına kaç kişiyle çıkar?|2|13|7|5
Maraton koşusunun uzunluğu yaklaşık kaç kilometredir?|42|40|35|50
Olimpiyat bayrağında kaç halka vardır?|5|6|7|4
Golfte par'ın bir altında bitirmeye "birdie" denir; iki altına ne denir?|eagle/kartal|falcon|hawk|swan
Tenis maçında sıfır puana İngilizcede ne denir?|love|zero|nil|duck
Dünya satranç şampiyonu bilgisayar Deep Blue'yu hangi şirket yaptı?|IBM|Microsoft|Apple|Intel
Fransa Bisiklet Turu'nda genel lider hangi renk mayo giyer?|sarı|yeşil|kırmızı|pembe
İtalya Bisiklet Turu'nda genel lider hangi renk mayo giyer?|pembe|sarı|mavi|beyaz
Judoda en yüksek yaygın ustalık kuşağının rengi hangisidir?|siyah|kahverengi|kırmızı-mavi|mor
Boks ringi hangi geometrik şekildedir?|kare|daire|sekizgen|üçgen
Kış Olimpiyatları'nda süpürge kullanılan spor hangisidir?|curling|biatlon|kızak|short track
Biatlon, kayakla koşuyu hangi sporla birleştirir?|atıcılık|yüzme|okçuluk|eskrim
Triatlonda koşu ve bisikletin yanında ne vardır?|yüzme|kürek|atlama|güreş
Türkiye'nin olimpiyatlarda en çok madalya aldığı dal hangisidir?|güreş|halter|boks|tekvando
Wimbledon kortlarının zemini nedir?|çim|toprak|beton|halı
Fransa Açık kortlarının zemini nedir?|toprak|çim|sert zemin|kum`,
"Atasözleri ve deyimler": `
"abayı yakmak" deyimi ne anlama gelir?|âşık olmak|birini inandırmak için türlü gerekçe bulmak|gizlice anlaşmak|işsiz oturmak
"ağzı kulaklarına varmak" deyimi ne anlama gelir?|çok sevinmek|çok kıskanıp korumak|söz dinlemez olmak|çok zorlanmak
"ağzında bakla ıslanmamak" deyimi ne anlama gelir?|sır saklayamamak|herkesin bir yana kaçması|sonunda olacağın olması|başkalarının da suçu olan işin cezasını tek çekmek
"akla karayı seçmek" deyimi ne anlama gelir?|çok zorlanmak|mala paraya düşkün olmayan|küçük şeye kızıp büyük zarara girmek|açık konuşmamak
"ateş püskürmek" deyimi ne anlama gelir?|çok öfkelenmek|düzelteyim derken bozmak|birinin kötülüğü için uğraşmak|tehlikeli kişileri kızdırmak
"ayağını denk almak" deyimi ne anlama gelir?|dikkatli davranmak|hırsız|sakladığını sonunda söylemek|düzelteyim derken bozmak
"ayıkla pirincin taşını" deyimi ne anlama gelir?|iş çok karıştı|küçük şeye kızıp büyük zarara girmek|çok sevinçli olmak|yersiz söz söylemek
"baltayı taşa vurmak" deyimi ne anlama gelir?|farkında olmadan pot kırmak|çok konuşan|kolayca elde edilecek şey|suçluyken haklı görünmeye çalışmak
"bam teline basmak" deyimi ne anlama gelir?|en hassas noktasına dokunmak|hiçbir zaman|en zor koşulda bile para kazanmak|çok yorulup terlemek
"başına buyruk" deyimi ne anlama gelir?|kimseden emir almayan|parasız|yersiz söz söylemek|olması çok yakın
"burnu havada" deyimi ne anlama gelir?|kendini beğenmiş|birine zor bir işi yaptırmak|gözden düşmek|başkalarının da suçu olan işin cezasını tek çekmek
"burnundan solumak" deyimi ne anlama gelir?|çok kızgın olmak|gizlice iş çevirmek|parasız|yaklaşık olarak
"can kulağıyla dinlemek" deyimi ne anlama gelir?|büyük dikkatle dinlemek|çok ucuz|utanıp çekinmek|farkında olmadan pot kırmak
"cebi delik" deyimi ne anlama gelir?|parasız|beğeni kazanmak|dikkatli davranmak|çok şık giyinmiş
"çam devirmek" deyimi ne anlama gelir?|yersiz söz söylemek|çok sevinmek|kötü bir duruma düşmek|içeriden destek alarak başarmak
"çantada keklik" deyimi ne anlama gelir?|kolayca elde edilecek şey|açık konuşmamak|birinin yuvasını yıkmak|farkında olmadan pot kırmak
"çenesi düşük" deyimi ne anlama gelir?|çok konuşan|çok alıngan olmak|çok sevinçli olmak|belli etmeden dinlemek
"çil yavrusu gibi dağılmak" deyimi ne anlama gelir?|herkesin bir yana kaçması|çok sevinçli olmak|en hassas noktasına dokunmak|eski değerini yitirmek
"dananın kuyruğu kopmak" deyimi ne anlama gelir?|sonunda olacağın olması|özveriyle çalışmak|öç almak için fırsat kollamak|ölçüyü elden kaçırmak
"deveye hendek atlatmak" deyimi ne anlama gelir?|birine zor bir işi yaptırmak|yalan söylemek|olması çok yakın|çok kalabalık
"dil dökmek" deyimi ne anlama gelir?|kandırmak için tatlı sözler söylemek|cömert|birini inandırmak için türlü gerekçe bulmak|konuşulanı istemeden duymak
"diş bilemek" deyimi ne anlama gelir?|öç almak için fırsat kollamak|çok zorlanmak|yersiz söz söylemek|küçük şeye kızıp büyük zarara girmek
"dokuz doğurmak" deyimi ne anlama gelir?|merakla sabırsızca beklemek|çok ucuz|hızla kaçmak|yoldan gelir gelmez
"dört gözle beklemek" deyimi ne anlama gelir?|çok istekle beklemek|gerçekleşmemek|beğeni kazanmak|verdiği sözde durmamak
"dut yemiş bülbüle dönmek" deyimi ne anlama gelir?|neşesini yitirip susmak|karşısındakinin hoşuna gidecek gibi davranmak|gizli konuşulan bile duyulur|herkes bildiğini okuyor
"ekmeğini taştan çıkarmak" deyimi ne anlama gelir?|en zor koşulda bile para kazanmak|hızla kaçmak|hiçbir zaman|utanıp çekinmek
"eli açık" deyimi ne anlama gelir?|cömert|söz dinlemez olmak|sakladığını sonunda söylemek|öç almak için fırsat kollamak
"eli kulağında" deyimi ne anlama gelir?|olması çok yakın|hiçbir zaman|çok konuşan|kimseden emir almayan
"eli uzun" deyimi ne anlama gelir?|hırsız|çok sevinçli olmak|çok kalabalık|çok zorlanmak
"etekleri tutuşmak" deyimi ne anlama gelir?|çok telaşlanmak|gizli konuşulan bile duyulur|yola gelip uslanmak|çok istekle beklemek
"etekleri zil çalmak" deyimi ne anlama gelir?|çok sevinçli olmak|birinin kötülüğü için uğraşmak|özveriyle çalışmak|yersiz söz söylemek
"fincancı katırlarını ürkütmek" deyimi ne anlama gelir?|tehlikeli kişileri kızdırmak|işsiz oturmak|artık geri dönüş yok|çok ucuz
"foyası meydana çıkmak" deyimi ne anlama gelir?|gerçek yüzü anlaşılmak|en olmayacak şeyden çıkar sağlamak|özveriyle çalışmak|en hassas noktasına dokunmak
"gemi azıya almak" deyimi ne anlama gelir?|söz dinlemez olmak|acımasızca eleştirmek|çok ucuz|cesur
"göbeği çatlamak" deyimi ne anlama gelir?|çok uğraşmak|en olmayacak şeyden çıkar sağlamak|kaygılanacak durumu olmayan|gizlice anlaşmak
"göz boyamak" deyimi ne anlama gelir?|kandırmak|belli etmeden dinlemek|içeriden destek alarak başarmak|verdiği sözde durmamak
"gözden düşmek" deyimi ne anlama gelir?|eski değerini yitirmek|iki tarafı birbirine karşı kışkırtmak|ölmek|yaklaşık olarak
"gözü pek" deyimi ne anlama gelir?|cesur|verdiği sözde durmamak|kolayca elde edilecek şey|artık geri dönüş yok
"gözü tok" deyimi ne anlama gelir?|mala paraya düşkün olmayan|sonunda olacağın olması|en zor koşulda bile para kazanmak|neşesini yitirip susmak
"göze girmek" deyimi ne anlama gelir?|beğeni kazanmak|öç almak için fırsat kollamak|yersiz söz söylemek|gizlice anlaşmak
"hapı yutmak" deyimi ne anlama gelir?|kötü bir duruma düşmek|yalan söylemek|kandırmak için tatlı sözler söylemek|sır saklayamamak
"havanda su dövmek" deyimi ne anlama gelir?|boşuna uğraşmak|çok alıngan olmak|başkalarının da suçu olan işin cezasını tek çekmek|sonunda olacağın olması
"hem nalına hem mıhına" deyimi ne anlama gelir?|iki tarafı da tutmak|merakla sabırsızca beklemek|en zor koşulda bile para kazanmak|belli etmeden dinlemek
"ipe un sermek" deyimi ne anlama gelir?|bahaneyle işi yapmamak|iş çok karıştı|çok alıngan olmak|gözden düşmek
"ipin ucunu kaçırmak" deyimi ne anlama gelir?|ölçüyü elden kaçırmak|gerçekleşmemek|direnmekten vazgeçmek|iş çok karıştı
"iğne atsan yere düşmez" deyimi ne anlama gelir?|çok kalabalık|kaygılanacak durumu olmayan|neşesini yitirip susmak|âşık olmak
"işi pişirmek" deyimi ne anlama gelir?|gizlice anlaşmak|yersiz söz söylemek|kaygılanacak durumu olmayan|çok öfkelenmek
"kabak başına patlamak" deyimi ne anlama gelir?|başkalarının da suçu olan işin cezasını tek çekmek|iş çok karıştı|öfkeden kendini kaybetmek|belli etmeden dinlemek
"kafa tutmak" deyimi ne anlama gelir?|karşı gelmek|birini tehlikeli işte araç etmek|çok istekle beklemek|sır saklayamamak
"kaleyi içten fethetmek" deyimi ne anlama gelir?|içeriden destek alarak başarmak|yalan söylemek|büyük dikkatle dinlemek|kimseden emir almayan
"kaş yaparken göz çıkarmak" deyimi ne anlama gelir?|düzelteyim derken bozmak|hiç emek vermemek|yaklaşık olarak|olması çok yakın
"kırk dereden su getirmek" deyimi ne anlama gelir?|birini inandırmak için türlü gerekçe bulmak|karşısındakinin hoşuna gidecek gibi davranmak|korkup yılmamak|çok istekle beklemek
"kök söktürmek" deyimi ne anlama gelir?|çok uğraştırmak|hızla kaçmak|çok küçük bir parça|kolayca elde edilecek şey
"kulak kabartmak" deyimi ne anlama gelir?|belli etmeden dinlemek|çok telaşlanmak|yersiz söz söylemek|çok konuşan
"kulak misafiri olmak" deyimi ne anlama gelir?|konuşulanı istemeden duymak|mala paraya düşkün olmayan|yersiz söz söylemek|kandırmak
"kuyusunu kazmak" deyimi ne anlama gelir?|birinin kötülüğü için uğraşmak|hızla kaçmak|merakla sabırsızca beklemek|olması çok yakın
"küplere binmek" deyimi ne anlama gelir?|çok sinirlenmek|yalan söylemek|işten kaçmak|verdiği sözde durmamak
"lafı ağzında gevelemek" deyimi ne anlama gelir?|açık konuşmamak|içeriden destek alarak başarmak|en olmayacak şeyden çıkar sağlamak|çok telaşlanmak
"maşa gibi kullanmak" deyimi ne anlama gelir?|birini tehlikeli işte araç etmek|ölmek|çok sinirlenmek|âşık olmak
"maval okumak" deyimi ne anlama gelir?|yalan söylemek|cesur|ölçüyü elden kaçırmak|çok uğraşmak
"mum gibi olmak" deyimi ne anlama gelir?|yola gelip uslanmak|en hassas noktasına dokunmak|ölmek|çok şık giyinmiş
"nabza göre şerbet vermek" deyimi ne anlama gelir?|karşısındakinin hoşuna gidecek gibi davranmak|gizlice anlaşmak|birinin kötülüğü için uğraşmak|gözden düşmek
"nalları dikmek" deyimi ne anlama gelir?|ölmek|yaklaşık olarak|cesur|iş çok karıştı
"ocağına incir dikmek" deyimi ne anlama gelir?|birinin yuvasını yıkmak|farkında olmadan pot kırmak|çok şık giyinmiş|çok kıskanıp korumak
"ok yaydan çıktı" deyimi ne anlama gelir?|artık geri dönüş yok|bahaneyle işi yapmamak|düzelteyim derken bozmak|çok yorulup terlemek
"pabuç bırakmamak" deyimi ne anlama gelir?|korkup yılmamak|gerçek yüzü anlaşılmak|çok zorlanmak|konuşulanı istemeden duymak
"pabucu dama atılmak" deyimi ne anlama gelir?|gözden düşmek/eski önemini yitirmek|en hassas noktasına dokunmak|iki tarafı birbirine karşı kışkırtmak|mala paraya düşkün olmayan
"pişmiş aşa su katmak" deyimi ne anlama gelir?|yoluna girmiş işi bozmak|verdiği sözde durmamak|çok sinirlenmek|aldatılmak
"pire için yorgan yakmak" deyimi ne anlama gelir?|küçük şeye kızıp büyük zarara girmek|beğeni kazanmak|en zor koşulda bile para kazanmak|çok küçük bir parça
"pösteki saydırmak" deyimi ne anlama gelir?|birine anlamsız iş yaptırmak|çok şık giyinmiş|yola gelip uslanmak|aldatılmak
"pot kırmak" deyimi ne anlama gelir?|yersiz söz söylemek|olması çok yakın|birini inandırmak için türlü gerekçe bulmak|verdiği sözde durmamak
"renk vermemek" deyimi ne anlama gelir?|duygusunu belli etmemek|merakla sabırsızca beklemek|çok zorlanmak|parasız
"saçını süpürge etmek" deyimi ne anlama gelir?|özveriyle çalışmak|merakla sabırsızca beklemek|korkup yılmamak|farkında olmadan pot kırmak
"sağ gözünü sol gözünden sakınmak" deyimi ne anlama gelir?|çok kıskanıp korumak|çok öfkelenmek|çok konuşan|çok sevinçli olmak
"saman altından su yürütmek" deyimi ne anlama gelir?|gizlice iş çevirmek|çok kızgın olmak|yola gelip uslanmak|kötü bir duruma düşmek
"sinek avlamak" deyimi ne anlama gelir?|işsiz oturmak|kavgayı kızıştırmak|gizlice iş çevirmek|çok kıskanıp korumak
"su koyuvermek" deyimi ne anlama gelir?|verdiği sözde durmamak|çok sevinçli olmak|sır saklayamamak|gizli konuşulan bile duyulur
"sudan ucuz" deyimi ne anlama gelir?|çok ucuz|beğeni kazanmak|iş çok karıştı|duygusunu belli etmemek
"suya düşmek" deyimi ne anlama gelir?|gerçekleşmemek|birinin kötülüğü için uğraşmak|kavgayı kızıştırmak|kolayca elde edilecek şey
"tabanları yağlamak" deyimi ne anlama gelir?|hızla kaçmak|dikkatli davranmak|çok yorulup terlemek|söz dinlemez olmak
"taş atıp kolu yorulmamak" deyimi ne anlama gelir?|hiç emek vermemek|tehlikeli kişileri kızdırmak|yalan söylemek|belli etmeden dinlemek
"tavşana kaç tazıya tut demek" deyimi ne anlama gelir?|iki tarafı birbirine karşı kışkırtmak|âşık olmak|açık konuşmamak|çok uğraşmak
"tencere tava herkeste bir hava" deyimi ne anlama gelir?|herkes bildiğini okuyor|söz dinlemez olmak|ölçüyü elden kaçırmak|çok istekle beklemek
"tuzu kuru" deyimi ne anlama gelir?|kaygılanacak durumu olmayan|çok şık giyinmiş|yola gelip uslanmak|karşısındakinin hoşuna gidecek gibi davranmak
"üç aşağı beş yukarı" deyimi ne anlama gelir?|yaklaşık olarak|çok konuşan|işsiz oturmak|ölmek
"veryansın etmek" deyimi ne anlama gelir?|acımasızca eleştirmek|düzelteyim derken bozmak|kandırmak için tatlı sözler söylemek|özveriyle çalışmak
"yan çizmek" deyimi ne anlama gelir?|işten kaçmak|yoldan gelir gelmez|büyük dikkatle dinlemek|en hassas noktasına dokunmak
"yangına körükle gitmek" deyimi ne anlama gelir?|kavgayı kızıştırmak|gizlice iş çevirmek|çok uğraştırmak|kimseden emir almayan
"yelkenleri suya indirmek" deyimi ne anlama gelir?|direnmekten vazgeçmek|kötü bir duruma düşmek|belli etmeden dinlemek|ölçüyü elden kaçırmak
"yerin kulağı var" deyimi ne anlama gelir?|gizli konuşulan bile duyulur|yersiz söz söylemek|ölmek|kaygılanacak durumu olmayan
"yüz bulmak" deyimi ne anlama gelir?|ilgi görünce şımarmak|utanıp çekinmek|hiçbir zaman|hızla kaçmak
"yüzü tutmamak" deyimi ne anlama gelir?|utanıp çekinmek|gerçekleşmemek|hiç emek vermemek|korkup yılmamak
"zıvanadan çıkmak" deyimi ne anlama gelir?|öfkeden kendini kaybetmek|çok telaşlanmak|dalgın ve sorumsuz|artık geri dönüş yok
"zeytinyağı gibi üste çıkmak" deyimi ne anlama gelir?|suçluyken haklı görünmeye çalışmak|eski değerini yitirmek|iş çok karıştı|utanıp çekinmek
"zokayı yutmak" deyimi ne anlama gelir?|aldatılmak|düzelteyim derken bozmak|hırsız|çok sevinçli olmak
"ağzından baklayı çıkarmak" deyimi ne anlama gelir?|sakladığını sonunda söylemek|karşısındakinin hoşuna gidecek gibi davranmak|çok kızgın olmak|tehlikeli kişileri kızdırmak
"aklı bir karış havada" deyimi ne anlama gelir?|dalgın ve sorumsuz|gözden düşmek|birinin kötülüğü için uğraşmak|iş çok karıştı
"ayağının tozuyla" deyimi ne anlama gelir?|yoldan gelir gelmez|mala paraya düşkün olmayan|farkında olmadan pot kırmak|hiçbir zaman
"balık kavağa çıkınca" deyimi ne anlama gelir?|hiçbir zaman|suçluyken haklı görünmeye çalışmak|birine anlamsız iş yaptırmak|yoldan gelir gelmez
"bir çuval inciri berbat etmek" deyimi ne anlama gelir?|iyi giden işi bozmak|düzelteyim derken bozmak|çok telaşlanmak|küçük şeye kızıp büyük zarara girmek
"buluttan nem kapmak" deyimi ne anlama gelir?|çok alıngan olmak|açık konuşmamak|çok uğraşmak|artık geri dönüş yok
"devede kulak" deyimi ne anlama gelir?|çok küçük bir parça|kolayca elde edilecek şey|yola gelip uslanmak|acımasızca eleştirmek
"iki dirhem bir çekirdek" deyimi ne anlama gelir?|çok şık giyinmiş|gözden düşmek|verdiği sözde durmamak|gizlice iş çevirmek
"kan ter içinde kalmak" deyimi ne anlama gelir?|çok yorulup terlemek|en zor koşulda bile para kazanmak|sakladığını sonunda söylemek|olması çok yakın
"sinekten yağ çıkarmak" deyimi ne anlama gelir?|en olmayacak şeyden çıkar sağlamak|gerçekleşmemek|çok ucuz|kaygılanacak durumu olmayan
"Damlaya damlaya ..." diye başlayan atasözü nasıl biter?|göl olur|belli olur|şaşı kalkar|nakittir
"Ağaç yaşken ..." diye başlayan atasözü nasıl biter?|eğilir|şaşı kalkar|kârdır|sükût altındır
"Sakla samanı ..." diye başlayan atasözü nasıl biter?|gelir zamanı|eti yenmez|şeytan karışır|ışık vermez
"Üzüm üzüme ..." diye başlayan atasözü nasıl biter?|baka baka kararır|ışık vermez|dokuz köyden kovarlar|sükût altındır
"Ateş olmayan yerden ..." diye başlayan atasözü nasıl biter?|duman çıkmaz|ışık vermez|bayram|yoktur
"Bir elin nesi var ..." diye başlayan atasözü nasıl biter?|iki elin sesi var|yalansız olmaz|uzat|duman çıkmaz
"Dost kara günde ..." diye başlayan atasözü nasıl biter?|belli olur|orada dirlik|küpüne zarar|muradına ermiş
"Gülü seven ..." diye başlayan atasözü nasıl biter?|dikenine katlanır|bir koltuğa sığmaz|çarşambadan bellidir|neler doğar
"İşleyen demir ..." diye başlayan atasözü nasıl biter?|ışıldar/pas tutmaz|yoğurdu üfleyerek yer|belli olur|kışın aşı pişer
"Mart kapıdan baktırır ..." diye başlayan atasözü nasıl biter?|kazma kürek yaktırır|değirmen dönmez|kırk yıl hatırı vardır|muradına ermiş
"Tatlı dil ..." diye başlayan atasözü nasıl biter?|yılanı deliğinden çıkarır|çiviyi söker|kırk yıl hatırı vardır|laklakla geçer
"Yuvarlanan taş ..." diye başlayan atasözü nasıl biter?|yosun tutmaz|bayram|kokar|yine eşektir
"Acele işe ..." diye başlayan atasözü nasıl biter?|şeytan karışır|nakittir|yoktur|kârdır
"Keskin sirke ..." diye başlayan atasözü nasıl biter?|küpüne zarar|sinek avlamaz|yalansız olmaz|ışıldar
"Körle yatan ..." diye başlayan atasözü nasıl biter?|şaşı kalkar|bir koltuğa sığmaz|iki elin sesi var|bir bilene danış
"Ayağını yorganına göre ..." diye başlayan atasözü nasıl biter?|uzat|danışmayan düz yolda şaşmış|yatsıya kadar yanar|bir inişi vardır
"Bugünün işini ..." diye başlayan atasözü nasıl biter?|yarına bırakma|muradına ermiş|avlanır|düşer
"Denize düşen ..." diye başlayan atasözü nasıl biter?|yılana sarılır|avlanır|büyük olur|dona kalır
"El elden ..." diye başlayan atasözü nasıl biter?|üstündür|olmamış|bir bilene danış|dona kalır
"Görünen köy ..." diye başlayan atasözü nasıl biter?|kılavuz istemez|nakittir|göz çıkarmaz|sinek avlamaz
"Hamama giren ..." diye başlayan atasözü nasıl biter?|terler|çarşıya uymaz|kara gün içindir|kazma kürek yaktırır
"İt ürür ..." diye başlayan atasözü nasıl biter?|kervan yürür|yatsıya kadar yanar|iki elin sesi var|belli olur
"Komşu komşunun ..." diye başlayan atasözü nasıl biter?|külüne muhtaçtır|yoğurdu üfleyerek yer|sabahı geç olur|dikenine katlanır
"Mum dibine ..." diye başlayan atasözü nasıl biter?|ışık vermez|dokuz köyden kovarlar|su yolunda kırılır|orada dirlik
"Perşembenin gelişi ..." diye başlayan atasözü nasıl biter?|çarşambadan bellidir|kışın aşı pişer|şaşı kalkar|buğday ambarında sanır
"Rüzgâr eken ..." diye başlayan atasözü nasıl biter?|fırtına biçer|çok veren maldan|ışık vermez|bir koltuğa sığmaz
"Sütten ağzı yanan ..." diye başlayan atasözü nasıl biter?|yoğurdu üfleyerek yer|göz çıkarmaz|uzat|kılıfını hazırlar
"Taşıma suyla ..." diye başlayan atasözü nasıl biter?|değirmen dönmez|çuvaldızı başkasına batır|eti yenmez|uzat
"Terzi kendi söküğünü ..." diye başlayan atasözü nasıl biter?|dikemez|parayı çeker|olmaz|göz çıkarmaz
"Vakit ..." diye başlayan atasözü nasıl biter?|nakittir|köpeklerin maskarası olur|şaşı kalkar|olmaz
"Yalancının mumu ..." diye başlayan atasözü nasıl biter?|yatsıya kadar yanar|olmaz|ışıldar|ışık vermez
"Zorla güzellik ..." diye başlayan atasözü nasıl biter?|olmaz|olmamış|yen içinde kalır|terler
"Ak akçe ..." diye başlayan atasözü nasıl biter?|kara gün içindir|yılana sarılır|kazma kürek yaktırır|göl olur
"Aç ayı ..." diye başlayan atasözü nasıl biter?|oynamaz|mundar der|olmamış|kılıfını hazırlar
"Aç tavuk kendini ..." diye başlayan atasözü nasıl biter?|buğday ambarında sanır|şaşı kalkar|küpüne zarar|belli olur
"Ağlamayan çocuğa ..." diye başlayan atasözü nasıl biter?|meme vermezler|dokuz köyden kovarlar|bir bilene danış|dişini göstermez
"Akıl yaşta değil ..." diye başlayan atasözü nasıl biter?|baştadır|buğday ambarında sanır|kazma kürek yaktırır|faydası yoktur
"Armut dibine ..." diye başlayan atasözü nasıl biter?|düşer|buğday ambarında sanır|gelir zamanı|kokar
"Atı alan ..." diye başlayan atasözü nasıl biter?|Üsküdar'ı geçti|büyük olur|neler doğar|meme vermezler
"Ava giden ..." diye başlayan atasözü nasıl biter?|avlanır|düşer|belli olur|şaşı kalkar
"Az veren candan ..." diye başlayan atasözü nasıl biter?|çok veren maldan|baştadır|danışmayan düz yolda şaşmış|meme vermezler
"Bakarsan bağ olur ..." diye başlayan atasözü nasıl biter?|bakmazsan dağ olur|yılanı deliğinden çıkarır|neler doğar|yoktur
"Balık baştan ..." diye başlayan atasözü nasıl biter?|kokar|şeytan karışır|taşlanır|büyük olur
"Besle kargayı ..." diye başlayan atasözü nasıl biter?|oysun gözünü|Üsküdar'ı geçti|üstündür|düşer
"Bir fincan kahvenin ..." diye başlayan atasözü nasıl biter?|kırk yıl hatırı vardır|neylesin Mahmut|dokuz köyden kovarlar|şeytan karışır
"Bin bilsen de ..." diye başlayan atasözü nasıl biter?|bir bilene danış|neler doğar|dikenine katlanır|şaşı kalkar
"Boş çuval ..." diye başlayan atasözü nasıl biter?|ayakta durmaz|Üsküdar'ı geçti|şaşı kalkar|danışmayan düz yolda şaşmış
"Can çıkmayınca ..." diye başlayan atasözü nasıl biter?|huy çıkmaz|zararla oturur|kokar|olmamış
"Çivi ..." diye başlayan atasözü nasıl biter?|çiviyi söker|büyük olur|yoğurdu üfleyerek yer|bir koltuğa sığmaz
"Çok laf ..." diye başlayan atasözü nasıl biter?|yalansız olmaz|çiviyi söker|Allah yapar|dikenine katlanır
"Danışan dağı aşmış ..." diye başlayan atasözü nasıl biter?|danışmayan düz yolda şaşmış|eğilir|huy çıkmaz|büyük olur
"Deliye her gün ..." diye başlayan atasözü nasıl biter?|bayram|yemek olmaz|su yolunda kırılır|yatsıya kadar yanar
"Dereyi görmeden ..." diye başlayan atasözü nasıl biter?|paçaları sıvama|külüne muhtaçtır|üstündür|kapağını bulmuş
"Dikensiz gül ..." diye başlayan atasözü nasıl biter?|olmaz|göl olur|yılanı deliğinden çıkarır|paçaları sıvama
"Dilin kemiği ..." diye başlayan atasözü nasıl biter?|yoktur|yoğurdu üfleyerek yer|çiviyi söker|olmamış
"Doğru söyleyeni ..." diye başlayan atasözü nasıl biter?|dokuz köyden kovarlar|uzat|göl olur|su yolunda kırılır
"Emek olmadan ..." diye başlayan atasözü nasıl biter?|yemek olmaz|göl olur|yen içinde kalır|terler
"Eşeğe altın semer vursan ..." diye başlayan atasözü nasıl biter?|yine eşektir|bir bilene danış|sabahı geç olur|baka baka kararır
"Evdeki hesap ..." diye başlayan atasözü nasıl biter?|çarşıya uymaz|kervan yürür|sinek avlamaz|su yolunda kırılır
"Fazla mal ..." diye başlayan atasözü nasıl biter?|göz çıkarmaz|bir bilene danış|kışın aşı pişer|mundar der
"Garip kuşun yuvasını ..." diye başlayan atasözü nasıl biter?|Allah yapar|baştadır|dikemez|bir bilene danış
"Gün doğmadan ..." diye başlayan atasözü nasıl biter?|neler doğar|kara gün içindir|dikemez|zararla oturur
"Güneş girmeyen eve ..." diye başlayan atasözü nasıl biter?|doktor girer|duman çıkmaz|eğilir|yatsıya kadar yanar
"Her kuşun ..." diye başlayan atasözü nasıl biter?|eti yenmez|ayakta durmaz|olmamış|külüne muhtaçtır
"Her yokuşun ..." diye başlayan atasözü nasıl biter?|bir inişi vardır|Allah yapar|göl olur|duman çıkmaz
"Horozu çok olan köyün ..." diye başlayan atasözü nasıl biter?|sabahı geç olur|bakmazsan dağ olur|danışmayan düz yolda şaşmış|dikemez
"Isıracak it ..." diye başlayan atasözü nasıl biter?|dişini göstermez|fırtına biçer|meme vermezler|şeytan karışır
"İğneyi kendine ..." diye başlayan atasözü nasıl biter?|çuvaldızı başkasına batır|Allah yapar|köpeklerin maskarası olur|neler doğar
"İki karpuz ..." diye başlayan atasözü nasıl biter?|bir koltuğa sığmaz|çiviyi söker|yatsıya kadar yanar|kârdır
"İyilik yap denize at ..." diye başlayan atasözü nasıl biter?|balık bilmezse Halik bilir|çarşambadan bellidir|meme vermezler|orada dirlik
"Kaçan balık ..." diye başlayan atasözü nasıl biter?|büyük olur|buğday ambarında sanır|bir inişi vardır|balık bilmezse Halik bilir
"Kartal ..." diye başlayan atasözü nasıl biter?|sinek avlamaz|baka baka kararır|huy çıkmaz|faydası yoktur
"Kedi uzanamadığı ciğere ..." diye başlayan atasözü nasıl biter?|mundar der|yılana sarılır|şeytan karışır|ağlamaz
"Kendi düşen ..." diye başlayan atasözü nasıl biter?|ağlamaz|bir inişi vardır|neylesin Mahmut|avlanır
"Kol kırılır ..." diye başlayan atasözü nasıl biter?|yen içinde kalır|dokuz köyden kovarlar|duman çıkmaz|külüne muhtaçtır
"Korkunun ecele ..." diye başlayan atasözü nasıl biter?|faydası yoktur|oysun gözünü|olmaz|terler
"Kurt kocayınca ..." diye başlayan atasözü nasıl biter?|köpeklerin maskarası olur|duman çıkmaz|kârdır|gönül alma
"Leyleğin ömrü ..." diye başlayan atasözü nasıl biter?|laklakla geçer|ışıldar|nakittir|kazma kürek yaktırır
"Meyve veren ağaç ..." diye başlayan atasözü nasıl biter?|taşlanır|şeytan karışır|fırtına biçer|kırk yıl hatırı vardır
"Minareyi çalan ..." diye başlayan atasözü nasıl biter?|kılıfını hazırlar|dişini göstermez|çiviyi söker|küpüne zarar
"Nerede birlik ..." diye başlayan atasözü nasıl biter?|orada dirlik|yemek olmaz|muradına ermiş|mundar der
"Öfkeyle kalkan ..." diye başlayan atasözü nasıl biter?|zararla oturur|yoktur|ağlamaz|meme vermezler
"Para ..." diye başlayan atasözü nasıl biter?|parayı çeker|dokuz köyden kovarlar|çok veren maldan|çarşıya uymaz
"Sabreden derviş ..." diye başlayan atasözü nasıl biter?|muradına ermiş|doktor girer|sinek avlamaz|bir bilene danış
"Sona kalan ..." diye başlayan atasözü nasıl biter?|dona kalır|yalansız olmaz|yosun tutmaz|bayram
"Söz gümüşse ..." diye başlayan atasözü nasıl biter?|sükût altındır|dikenine katlanır|yatsıya kadar yanar|duman çıkmaz
"Su testisi ..." diye başlayan atasözü nasıl biter?|su yolunda kırılır|bayram|ışık vermez|terler
"Tencere yuvarlanmış ..." diye başlayan atasözü nasıl biter?|kapağını bulmuş|yoğurdu üfleyerek yer|terler|huy çıkmaz
"Üşenenin oğlu kızı ..." diye başlayan atasözü nasıl biter?|olmamış|düşer|oysun gözünü|sükût altındır
"Vermeyince mabut ..." diye başlayan atasözü nasıl biter?|neylesin Mahmut|kârdır|eğilir|doktor girer
"Yarım elma ..." diye başlayan atasözü nasıl biter?|gönül alma|dikemez|kokar|düşer
"Yazın başı pişenin ..." diye başlayan atasözü nasıl biter?|kışın aşı pişer|danışmayan düz yolda şaşmış|büyük olur|baka baka kararır
"Zararın neresinden dönülse ..." diye başlayan atasözü nasıl biter?|kârdır|sükût altındır|taşlanır|çuvaldızı başkasına batır
"Kılı kırk yarmak" sözü ne anlatır?|en ince ayrıntıya kadar incelemek|yaptığı iyiliği başa kakmak|sessiz ve uysal|işi isteksizce geciktirmek
"Kulağına küpe olmak" sözü ne anlatır?|bir olaydan ders almak|işi isteksizce geciktirmek|aklı bıraktığı işte olmak|tehlikeyi zararsız atlatmak
"Dört ayak üstüne düşmek" sözü ne anlatır?|tehlikeyi zararsız atlatmak|en ince ayrıntıya kadar incelemek|evlendirmek|heyecandan şaşırmak
"Ağzı var dili yok" sözü ne anlatır?|sessiz ve uysal|bir işi ertelemek|aklı bıraktığı işte olmak|evlendirmek
"Eli ayağına dolaşmak" sözü ne anlatır?|heyecandan şaşırmak|yaptığı iyiliği başa kakmak|sessiz ve uysal|evlendirmek
"Gözü arkada kalmak" sözü ne anlatır?|aklı bıraktığı işte olmak|bir işi ertelemek|bir olaydan ders almak|yaptığı iyiliği başa kakmak
"Ayak sürümek" sözü ne anlatır?|işi isteksizce geciktirmek|aklı bıraktığı işte olmak|en ince ayrıntıya kadar incelemek|bir işi ertelemek
"Baş göz etmek" sözü ne anlatır?|evlendirmek|heyecandan şaşırmak|yaptığı iyiliği başa kakmak|bir işi ertelemek
"Buzdolabına kaldırmak" sözü ne anlatır?|bir işi ertelemek|heyecandan şaşırmak|aklı bıraktığı işte olmak|evlendirmek
"Kaşıkla verip sapıyla göz çıkarmak" sözü ne anlatır?|yaptığı iyiliği başa kakmak|tehlikeyi zararsız atlatmak|en ince ayrıntıya kadar incelemek|bir işi ertelemek`,
"Kültür sanat": `
"Mona Lisa" tablosunun ressamı kimdir?|Leonardo da Vinci|Paul Gauguin|Paul Klee|Édouard Manet
"Yıldızlı Gece" tablosunun ressamı kimdir?|Vincent van Gogh|Marc Chagall|İvan Ayvazovski|Edvard Munch
"Çığlık" tablosunun ressamı kimdir?|Edvard Munch|Vincent van Gogh|Paul Cézanne|Salvador Dalí
"Guernica" tablosunun ressamı kimdir?|Pablo Picasso|Claude Monet|Hieronymus Bosch|Paul Klee
"İnci Küpeli Kız" tablosunun ressamı kimdir?|Johannes Vermeer|Francisco Goya|Eugène Delacroix|Edgar Degas
"Belleğin Azmi (eriyen saatler)" tablosunun ressamı kimdir?|Salvador Dalí|Pieter Bruegel|Leonardo da Vinci|İvan Ayvazovski
"Öpücük (altın yaldızlı)" tablosunun ressamı kimdir?|Gustav Klimt|Edgar Degas|Caspar David Friedrich|Paul Klee
"Kaplumbağa Terbiyecisi" tablosunun ressamı kimdir?|Osman Hamdi Bey|İvan Ayvazovski|Johannes Vermeer|Vincent van Gogh
"Gece Devriyesi" tablosunun ressamı kimdir?|Rembrandt|Paul Cézanne|Edvard Munch|Edward Hopper
"Venüs'ün Doğuşu" tablosunun ressamı kimdir?|Sandro Botticelli|Rembrandt|Francisco Goya|Vincent van Gogh
"Atina Okulu" tablosunun ressamı kimdir?|Raffaello|Osman Hamdi Bey|Sandro Botticelli|Théodore Géricault
"Las Meninas" tablosunun ressamı kimdir?|Diego Velázquez|Claude Monet|Hokusai|Vincent van Gogh
"3 Mayıs 1808" tablosunun ressamı kimdir?|Francisco Goya|Sandro Botticelli|Paul Gauguin|Marc Chagall
"Halka Yol Gösteren Özgürlük" tablosunun ressamı kimdir?|Eugène Delacroix|Édouard Manet|Claude Monet|Henri Matisse
"İzlenim: Gün Doğumu" tablosunun ressamı kimdir?|Claude Monet|Henri Matisse|Paul Klee|René Magritte
"Moulin de la Galette'te Dans" tablosunun ressamı kimdir?|Auguste Renoir|J. M. W. Turner|Raffaello|Jan van Eyck
"Kırda Öğle Yemeği" tablosunun ressamı kimdir?|Édouard Manet|Sandro Botticelli|Théodore Géricault|John Constable
"Grande Jatte Adası'nda Pazar" tablosunun ressamı kimdir?|Georges Seurat|Kazimir Maleviç|Edgar Degas|Francisco Goya
"İnsanoğlu (yüzü elmayla örtülü adam)" tablosunun ressamı kimdir?|René Magritte|Osman Hamdi Bey|Grant Wood|Eugène Delacroix
"Kanagawa'nın Büyük Dalgası" tablosunun ressamı kimdir?|Hokusai|Caspar David Friedrich|Jacques-Louis David|Marc Chagall
"Gece Kuşları" tablosunun ressamı kimdir?|Edward Hopper|Piet Mondrian|Théodore Géricault|Pablo Picasso
"Amerikan Gotiği" tablosunun ressamı kimdir?|Grant Wood|Johannes Vermeer|Diego Velázquez|Sandro Botticelli
"Campbell Çorba Konserveleri" tablosunun ressamı kimdir?|Andy Warhol|Edgar Degas|Edward Hopper|René Magritte
"İki Frida" tablosunun ressamı kimdir?|Frida Kahlo|Diego Velázquez|Hieronymus Bosch|Piet Mondrian
"Dünyevi Zevkler Bahçesi" tablosunun ressamı kimdir?|Hieronymus Bosch|Georges Seurat|İvan Ayvazovski|Sandro Botticelli
"Babil Kulesi (1563)" tablosunun ressamı kimdir?|Pieter Bruegel|Paul Gauguin|J. M. W. Turner|James McNeill Whistler
"Arnolfini'nin Düğünü" tablosunun ressamı kimdir?|Jan van Eyck|Edward Hopper|Marc Chagall|Francisco Goya
"Siyah Kare" tablosunun ressamı kimdir?|Kazimir Maleviç|Marc Chagall|Henri Matisse|Jacques-Louis David
"Kırmızı, Sarı ve Mavi Kompozisyon" tablosunun ressamı kimdir?|Piet Mondrian|Rembrandt|Andrew Wyeth|Leonardo da Vinci
"Dans (el ele dönen kırmızı figürler)" tablosunun ressamı kimdir?|Henri Matisse|J. M. W. Turner|Édouard Manet|Vincent van Gogh
"Medusa'nın Salı" tablosunun ressamı kimdir?|Théodore Géricault|Jan van Eyck|Caspar David Friedrich|Claude Monet
"Bulutların Üzerinde Yolculuk" tablosunun ressamı kimdir?|Caspar David Friedrich|Claude Monet|Hokusai|Gustav Klimt
"Kart Oynayanlar" tablosunun ressamı kimdir?|Paul Cézanne|Édouard Manet|Edward Hopper|J. M. W. Turner
"Nereden Geliyoruz? Neyiz? Nereye Gidiyoruz?" tablosunun ressamı kimdir?|Paul Gauguin|Marc Chagall|Andrew Wyeth|James McNeill Whistler
"Dans Sınıfı" tablosunun ressamı kimdir?|Edgar Degas|Henri Matisse|Vincent van Gogh|Hokusai
"Marat'nın Ölümü" tablosunun ressamı kimdir?|Jacques-Louis David|Marc Chagall|Diego Velázquez|Pieter Bruegel
"Volga Mavnacıları" tablosunun ressamı kimdir?|İlya Repin|Gentile Bellini|Vincent van Gogh|Auguste Renoir
"Dokuzuncu Dalga" tablosunun ressamı kimdir?|İvan Ayvazovski|J. M. W. Turner|Salvador Dalí|Leonardo da Vinci
"Fatih Sultan Mehmed Portresi (1480)" tablosunun ressamı kimdir?|Gentile Bellini|Édouard Manet|Paul Klee|Caspar David Friedrich
"Ben ve Köyüm" tablosunun ressamı kimdir?|Marc Chagall|John Constable|Pablo Picasso|İvan Ayvazovski
"Kızıl Balon" tablosunun ressamı kimdir?|Paul Klee|Raffaello|Sandro Botticelli|J. M. W. Turner
"Yağmur, Buhar ve Hız" tablosunun ressamı kimdir?|J. M. W. Turner|Edvard Munch|Marc Chagall|Gustav Klimt
"Saman Arabası" tablosunun ressamı kimdir?|John Constable|Francisco Goya|Georges Seurat|Diego Velázquez
"Judith'in Holofernes'i Öldürmesi (1599)" tablosunun ressamı kimdir?|Caravaggio|Auguste Renoir|Vincent van Gogh|İlya Repin
"Whistler'ın Annesi" tablosunun ressamı kimdir?|James McNeill Whistler|John Constable|Salvador Dalí|J. M. W. Turner
"Christina'nın Dünyası" tablosunun ressamı kimdir?|Andrew Wyeth|Auguste Renoir|Rembrandt|Frida Kahlo
Louvre Müzesi hangi şehirdedir?|Paris|Eskişehir|Çanakkale|Bayburt
Prado Müzesi hangi şehirdedir?|Madrid|Paris|Milano|Brüksel
Uffizi Galerisi hangi şehirdedir?|Floransa|Paris|Milano|Amsterdam
Hermitage Müzesi hangi şehirdedir?|Saint Petersburg|Oslo|Brüksel|Milano
Rijksmuseum hangi şehirdedir?|Amsterdam|Oslo|Kopenhag|Atina
Pergamon Müzesi hangi şehirdedir?|Berlin|İstanbul|Barselona|Milano
British Museum hangi şehirdedir?|Londra|Viyana|Prag|Atina
Guggenheim'ın titanyum kaplı ünlü binası hangi şehirdedir?|Bilbao|Brüksel|Rio de Janeiro|Milano
Metropolitan Sanat Müzesi hangi şehirdedir?|New York|Moskova|Atina|Vatikan
Zeugma Mozaik Müzesi hangi şehirdedir?|Gaziantep|Floransa|Paris|Madrid
Anadolu Medeniyetleri Müzesi hangi şehirdedir?|Ankara|Brüksel|Viyana|Bilbao
Pera Müzesi hangi şehirdedir?|İstanbul|Prag|Berlin|Milano
Mevlâna Müzesi hangi şehirdedir?|Konya|Çanakkale|Madrid|Moskova
Akropolis Müzesi hangi şehirdedir?|Atina|Brüksel|Kopenhag|Madrid
Munch Müzesi hangi şehirdedir?|Oslo|Ankara|Seattle|Madrid
Belvedere Sarayı hangi şehirdedir?|Viyana|Floransa|Madrid|Berlin
Accademia'daki Davut heykeli hangi şehirdedir?|Floransa|Kopenhag|Çanakkale|Gaziantep
Sagrada Família hangi şehirdedir?|Barselona|İstanbul|Paris|Saint Petersburg
Aziz Vasil Katedrali hangi şehirdedir?|Moskova|New York|Seattle|Vatikan
La Scala Opera Binası hangi şehirdedir?|Milano|Bayburt|Barselona|Ankara
Bolşoy Tiyatrosu hangi şehirdedir?|Moskova|Barselona|Eskişehir|Amsterdam
Küçük Deniz Kızı heykeli hangi şehirdedir?|Kopenhag|Amsterdam|Barselona|Ankara
Kurtarıcı İsa heykeli hangi şehirdedir?|Rio de Janeiro|Atina|Oslo|Brüksel
Manneken Pis heykeli hangi şehirdedir?|Brüksel|Barselona|Kopenhag|Moskova
Charles Köprüsü hangi şehirdedir?|Prag|Floransa|Seattle|Eskişehir
Son Akşam Yemeği freski hangi şehirdedir?|Milano|Prag|Konya|Kopenhag
Sistina Şapeli hangi şehirdedir?|Vatikan|İstanbul|Moskova|Brüksel
Odunpazarı Modern Müze hangi şehirdedir?|Eskişehir|Madrid|Brüksel|İstanbul
Troya Müzesi hangi şehirdedir?|Çanakkale|Bilbao|Bayburt|Berlin
Baksı Müzesi hangi şehirdedir?|Bayburt|Amsterdam|Moskova|Rio de Janeiro
Uzay İğnesi hangi şehirdedir?|Seattle|Prag|İstanbul|Milano
Atomium hangi şehirdedir?|Brüksel|Paris|New York|Dubai
Dans Eden Ev hangi şehirdedir?|Prag|Rio de Janeiro|Kuala Lumpur|Madrid
Burç Halife hangi şehirdedir?|Dubai|Konya|Prag|Eskişehir
Petronas Kuleleri hangi şehirdedir?|Kuala Lumpur|Eskişehir|Rio de Janeiro|Bilbao
Selimiye Camii hangi mimarın ya da sanatçının eseridir?|Mimar Sinan|Jørn Utzon|I. M. Pei|Gian Lorenzo Bernini
Sultanahmet Camii hangi mimarın ya da sanatçının eseridir?|Sedefkâr Mehmed Ağa|Auguste Rodin|Tralleisli Anthemios ve Miletli İsidoros|Mehmet Aksoy
Sagrada Família tasarımı hangi mimarın ya da sanatçının eseridir?|Antoni Gaudí|Jeff Koons|Banksy|Frédéric Auguste Bartholdi
Guggenheim Bilbao hangi mimarın ya da sanatçının eseridir?|Frank Gehry|Sedefkâr Mehmed Ağa|I. M. Pei|Frank Lloyd Wright
Louvre'un cam piramidi hangi mimarın ya da sanatçının eseridir?|I. M. Pei|Emin Onat ve Orhan Arda|Auguste Rodin|Zaha Hadid
Sidney Opera Binası hangi mimarın ya da sanatçının eseridir?|Jørn Utzon|Filippo Brunelleschi|Auguste Rodin|I. M. Pei
Şelale Evi hangi mimarın ya da sanatçının eseridir?|Frank Lloyd Wright|Antoni Gaudí|Oscar Niemeyer|Louise Bourgeois
Haydar Aliyev Merkezi hangi mimarın ya da sanatçının eseridir?|Zaha Hadid|İlhan Koman|Tralleisli Anthemios ve Miletli İsidoros|Mimar Sinan
Villa Savoye hangi mimarın ya da sanatçının eseridir?|Le Corbusier|Tralleisli Anthemios ve Miletli İsidoros|Auguste Rodin|Sedefkâr Mehmed Ağa
Pompidou Merkezi (Richard Rogers ile) hangi mimarın ya da sanatçının eseridir?|Renzo Piano|Louise Bourgeois|Gürdal Duyar|Mimar Sinan
Reichstag'ın cam kubbesi hangi mimarın ya da sanatçının eseridir?|Norman Foster|Emin Onat ve Orhan Arda|Frédéric Auguste Bartholdi|Mehmet Aksoy
Brasilia'daki Ulusal Kongre hangi mimarın ya da sanatçının eseridir?|Oscar Niemeyer|Gian Lorenzo Bernini|Tralleisli Anthemios ve Miletli İsidoros|Renzo Piano
Anıtkabir hangi mimarın ya da sanatçının eseridir?|Emin Onat ve Orhan Arda|Oscar Niemeyer|Maurizio Cattelan|Renzo Piano
Ayasofya hangi mimarın ya da sanatçının eseridir?|Tralleisli Anthemios ve Miletli İsidoros|Jeff Koons|Renzo Piano|Jørn Utzon
Floransa Katedrali'nin kubbesi hangi mimarın ya da sanatçının eseridir?|Filippo Brunelleschi|I. M. Pei|Antoni Gaudí|Frank Lloyd Wright
Aziz Petrus Meydanı hangi mimarın ya da sanatçının eseridir?|Gian Lorenzo Bernini|Frédéric Auguste Bartholdi|Frank Lloyd Wright|Emin Onat ve Orhan Arda
Davut heykeli hangi mimarın ya da sanatçının eseridir?|Michelangelo|Louise Bourgeois|Jørn Utzon|Emin Onat ve Orhan Arda
Düşünen Adam heykeli hangi mimarın ya da sanatçının eseridir?|Auguste Rodin|Jeff Koons|Emin Onat ve Orhan Arda|Maurizio Cattelan
Örümcek heykeli Maman hangi mimarın ya da sanatçının eseridir?|Louise Bourgeois|Maurizio Cattelan|Frédéric Auguste Bartholdi|Marcel Duchamp
Balonlu Köpek hangi mimarın ya da sanatçının eseridir?|Jeff Koons|Frank Lloyd Wright|Gürdal Duyar|Gian Lorenzo Bernini
Çeşme adlı pisuvar hangi mimarın ya da sanatçının eseridir?|Marcel Duchamp|I. M. Pei|Frédéric Auguste Bartholdi|Norman Foster
Balonlu Kız duvar resmi hangi mimarın ya da sanatçının eseridir?|Banksy|Frank Lloyd Wright|Oscar Niemeyer|Mehmet Aksoy
Chicago'daki Bulut Kapısı (Fasulye) hangi mimarın ya da sanatçının eseridir?|Anish Kapoor|Michelangelo|Mehmet Aksoy|Oscar Niemeyer
İnsanlık Anıtı hangi mimarın ya da sanatçının eseridir?|Mehmet Aksoy|Zaha Hadid|Anish Kapoor|Gian Lorenzo Bernini
Duvara bantlanan muz hangi mimarın ya da sanatçının eseridir?|Maurizio Cattelan|Anish Kapoor|Zaha Hadid|Le Corbusier
Özgürlük Heykeli hangi mimarın ya da sanatçının eseridir?|Frédéric Auguste Bartholdi|Frank Lloyd Wright|Norman Foster|Michelangelo
Güzel İstanbul heykeli hangi mimarın ya da sanatçının eseridir?|Gürdal Duyar|Maurizio Cattelan|Frédéric Auguste Bartholdi|Filippo Brunelleschi
Akdeniz heykeli (kollarını açmış kadın) hangi mimarın ya da sanatçının eseridir?|İlhan Koman|Anish Kapoor|Sedefkâr Mehmed Ağa|Filippo Brunelleschi
Sanatta "Fresk" ne demektir?|yaş sıva üzerine yapılan duvar resmi|hazırlıksız oynama|su üzerinde yapılan kâğıt boyama|ilk gösterim
Sanatta "Tezhip" ne demektir?|altınla yapılan kitap süslemesi|oyulan yüzeye başka malzeme yerleştirme|ilk gösterim|baş ve omuzları gösteren heykel
Sanatta "Ebru" ne demektir?|su üzerinde yapılan kâğıt boyama|ince gümüş tel işçiliği|duyuru amaçlı basılı resim|kırık seramiği altınla onarma
Sanatta "Minyatür" ne demektir?|kitap için yapılan küçük ve ayrıntılı resim|üzerine resim yapılan gerilmiş bez|kazınmış kalıptan baskı|farklı parçaların yapıştırılmasıyla yapılan eser
Sanatta "Hat" ne demektir?|güzel yazı sanatı|seyircinin perde arasında beklediği salon|derinlik etkisi veren çizim yöntemi|kâğıt katlama sanatı
Sanatta "Çini" ne demektir?|sırlı pişmiş toprak süsleme|üç parçalı resim|abartılı ve güldürücü çizim|kitap için yapılan küçük ve ayrıntılı resim
Sanatta "Natürmort" ne demektir?|cansız nesnelerin resmi|kitap için yapılan küçük ve ayrıntılı resim|kâğıt katlama sanatı|sanatçının kendi portresi
Sanatta "Portre" ne demektir?|bir kişinin yüzünün betimi|baş ve omuzları gösteren heykel|derinlik etkisi veren çizim yöntemi|oyuncuya unuttuğu sözü fısıldayan kişi
Sanatta "Mozaik" ne demektir?|küçük parçaların yan yana dizilmesi|kırık seramiği altınla onarma|su üzerinde yapılan kâğıt boyama|sahnenin görünümünü oluşturan düzen
Sanatta "Vitray" ne demektir?|renkli cam resmi|güzel yazı yazma sanatı|sanatçının kendi portresi|su üzerinde yapılan kâğıt boyama
Sanatta "Kolaj" ne demektir?|farklı parçaların yapıştırılmasıyla yapılan eser|güzel yazı yazma sanatı|sırlı pişmiş toprak süsleme|sahnenin görünümünü oluşturan düzen
Sanatta "Otoportre" ne demektir?|sanatçının kendi portresi|kazınmış kalıptan baskı|sahnenin görünümünü oluşturan düzen|derinlik etkisi veren çizim yöntemi
Sanatta "Tuval" ne demektir?|üzerine resim yapılan gerilmiş bez|bir kişinin yüzünün betimi|kazınmış kalıptan baskı|duyuru amaçlı basılı resim
Sanatta "Palet" ne demektir?|boyaların karıştırıldığı levha|güzel yazı yazma sanatı|sırlı pişmiş toprak süsleme|oyuncuya unuttuğu sözü fısıldayan kişi
Sanatta "Büst" ne demektir?|baş ve omuzları gösteren heykel|kırık seramiği altınla onarma|yaş sıva üzerine yapılan duvar resmi|sanatçının kendi portresi
Sanatta "Rölyef" ne demektir?|yüzeyden kabartma olarak yapılan heykel|kitap için yapılan küçük ve ayrıntılı resim|yaş sıva üzerine yapılan duvar resmi|kazınmış kalıptan baskı
Sanatta "Gravür" ne demektir?|kazınmış kalıptan baskı|renkli cam resmi|kırık seramiği altınla onarma|sözsüz oyun
Sanatta "Perspektif" ne demektir?|derinlik etkisi veren çizim yöntemi|kırık seramiği altınla onarma|altınla yapılan kitap süslemesi|Japon çiçek düzenleme sanatı
Sanatta "Sfumato" ne demektir?|yumuşak geçişli gölgeleme|kazınmış kalıptan baskı|bir kişinin yüzünün betimi|boyaların karıştırıldığı levha
Sanatta "Triptik" ne demektir?|üç parçalı resim|cansız nesnelerin resmi|baş ve omuzları gösteren heykel|sahnenin görünümünü oluşturan düzen
Sanatta "Pandomim" ne demektir?|sözsüz oyun|bir kişinin yüzünün betimi|renkli cam resmi|oyulan yüzeye başka malzeme yerleştirme
Sanatta "Tirat" ne demektir?|oyuncunun uzun soluklu konuşması|yumuşak geçişli gölgeleme|hazırlıksız oynama|kâğıt oyma sanatı
Sanatta "Dekor" ne demektir?|sahnenin görünümünü oluşturan düzen|güzel yazı yazma sanatı|ince gümüş tel işçiliği|kazınmış kalıptan baskı
Sanatta "Suflör" ne demektir?|oyuncuya unuttuğu sözü fısıldayan kişi|altınla yapılan kitap süslemesi|derinlik etkisi veren çizim yöntemi|hazırlıksız oynama
Sanatta "Fuaye" ne demektir?|seyircinin perde arasında beklediği salon|ince gümüş tel işçiliği|su üzerinde yapılan kâğıt boyama|derinlik etkisi veren çizim yöntemi
Sanatta "Prömiyer" ne demektir?|ilk gösterim|altınla yapılan kitap süslemesi|güzel yazı yazma sanatı|abartılı ve güldürücü çizim
Sanatta "Koreografi" ne demektir?|dans adımlarının tasarımı|yüzeyden kabartma olarak yapılan heykel|derinlik etkisi veren çizim yöntemi|boyalı ve süslü ahşap işçiliği
Sanatta "Doğaçlama" ne demektir?|hazırlıksız oynama|kitap için yapılan küçük ve ayrıntılı resim|abartılı ve güldürücü çizim|sahnenin görünümünü oluşturan düzen
Sanatta "Telkâri" ne demektir?|ince gümüş tel işçiliği|derinlik etkisi veren çizim yöntemi|dans adımlarının tasarımı|sanatçının kendi portresi
Sanatta "Katı" ne demektir?|kâğıt oyma sanatı|hazırlıksız oynama|yüzeyden kabartma olarak yapılan heykel|sahnenin görünümünü oluşturan düzen
Sanatta "Kündekâri" ne demektir?|çivisiz geçme ahşap işçiliği|kâğıt katlama sanatı|cansız nesnelerin resmi|güzel yazı yazma sanatı
Sanatta "Edirnekâri" ne demektir?|boyalı ve süslü ahşap işçiliği|Japon çiçek düzenleme sanatı|üç parçalı resim|çivisiz geçme ahşap işçiliği
Sanatta "Oya" ne demektir?|iğneyle yapılan ince dantel|su üzerinde yapılan kâğıt boyama|güzel yazı sanatı|boyaların karıştırıldığı levha
Sanatta "Kakma" ne demektir?|oyulan yüzeye başka malzeme yerleştirme|seyircinin perde arasında beklediği salon|yumuşak geçişli gölgeleme|iğneyle yapılan ince dantel
Sanatta "Origami" ne demektir?|kâğıt katlama sanatı|duyuru amaçlı basılı resim|üzerine resim yapılan gerilmiş bez|hazırlıksız oynama
Sanatta "İkebana" ne demektir?|Japon çiçek düzenleme sanatı|sanatçının kendi portresi|oyuncuya unuttuğu sözü fısıldayan kişi|oyuncunun uzun soluklu konuşması
Sanatta "Kintsugi" ne demektir?|kırık seramiği altınla onarma|sırlı pişmiş toprak süsleme|oyuncuya unuttuğu sözü fısıldayan kişi|küçük parçaların yan yana dizilmesi
Sanatta "Kaligrafi" ne demektir?|güzel yazı yazma sanatı|sahnenin görünümünü oluşturan düzen|renkli cam resmi|yumuşak geçişli gölgeleme
Sanatta "Karikatür" ne demektir?|abartılı ve güldürücü çizim|dans adımlarının tasarımı|üç parçalı resim|ilk gösterim
Sanatta "Afiş" ne demektir?|duyuru amaçlı basılı resim|kırık seramiği altınla onarma|Japon çiçek düzenleme sanatı|oyuncuya unuttuğu sözü fısıldayan kişi
Tango dansı hangi ülkeyle özdeşleşmiştir?|Arjantin|ABD (Hawaii)|Dominik Cumhuriyeti|İspanya
Flamenko dansı hangi ülkeyle özdeşleşmiştir?|İspanya|Fransa|Kolombiya|ABD (Hawaii)
Samba dansı hangi ülkeyle özdeşleşmiştir?|Brezilya|Macaristan|Dağıstan (Rusya)|ABD (Hawaii)
Vals dansı hangi ülkeyle özdeşleşmiştir?|Avusturya|Küba|İspanya|Yeni Zelanda
Sirtaki dansı hangi ülkeyle özdeşleşmiştir?|Yunanistan|Polonya|İspanya|Arjantin
Hula dansı hangi ülkeyle özdeşleşmiştir?|ABD (Hawaii)/ABD/Hawaii|Dominik Cumhuriyeti|Hindistan|Kolombiya
Haka dansı hangi ülkeyle özdeşleşmiştir?|Yeni Zelanda|Kolombiya|Türkiye|Hindistan
Polka dansı hangi ülkeyle özdeşleşmiştir?|Çekya|Arjantin|Türkiye|Brezilya
Kathakali dansı hangi ülkeyle özdeşleşmiştir?|Hindistan|Macaristan|Brezilya|Avusturya
Riverdance ile ünlenen step dansı dansı hangi ülkeyle özdeşleşmiştir?|İrlanda|Arjantin|Hindistan|Türkiye
Salsa dansı hangi ülkeyle özdeşleşmiştir?|Küba|Brezilya|İrlanda|Kolombiya
Kankan dansı hangi ülkeyle özdeşleşmiştir?|Fransa|Ukrayna|Portekiz|Küba
Kazaçok dansı hangi ülkeyle özdeşleşmiştir?|Ukrayna|İrlanda|Fransa|Dağıstan (Rusya)
Merengue dansı hangi ülkeyle özdeşleşmiştir?|Dominik Cumhuriyeti|Kolombiya|ABD (Hawaii)|İtalya
Zeybek dansı hangi ülkeyle özdeşleşmiştir?|Türkiye|Fransa|Portekiz|Dağıstan (Rusya)
Cumbia dansı hangi ülkeyle özdeşleşmiştir?|Kolombiya|Avusturya|İspanya|ABD (Hawaii)
Çardaş dansı hangi ülkeyle özdeşleşmiştir?|Macaristan|Hindistan|Fransa|Dağıstan (Rusya)
Tarantella dansı hangi ülkeyle özdeşleşmiştir?|İtalya|Polonya|İrlanda|ABD (Hawaii)
Mazurka dansı hangi ülkeyle özdeşleşmiştir?|Polonya|ABD (Hawaii)|İspanya|Arjantin
Vira dansı hangi ülkeyle özdeşleşmiştir?|Portekiz|Dominik Cumhuriyeti|Polonya|İtalya
Lezginka dansı hangi ülkeyle özdeşleşmiştir?|Dağıstan (Rusya)/Rusya/Dağıstan|Macaristan|Kolombiya|Portekiz
Claude Monet hangi sanat akımının öncüsü ya da temsilcisidir?|izlenimcilik/empresyonizm|noktacılık|minimalizm|dışavurumculuk
Pablo Picasso hangi sanat akımının öncüsü ya da temsilcisidir?|kübizm|dışavurumculuk|romantizm|yeni klasikçilik
Salvador Dalí hangi sanat akımının öncüsü ya da temsilcisidir?|gerçeküstücülük/sürrealizm|gerçekçilik|Bauhaus|op art
Andy Warhol hangi sanat akımının öncüsü ya da temsilcisidir?|pop art|romantizm|kübizm|noktacılık
Edvard Munch hangi sanat akımının öncüsü ya da temsilcisidir?|dışavurumculuk/ekspresyonizm|noktacılık|barok|art nouveau
Georges Seurat hangi sanat akımının öncüsü ya da temsilcisidir?|noktacılık/puantilizm|minimalizm|kübizm|barok
Tristan Tzara hangi sanat akımının öncüsü ya da temsilcisidir?|dadaizm|yeni klasikçilik|barok|soyut dışavurumculuk
Henri Matisse hangi sanat akımının öncüsü ya da temsilcisidir?|fovizm|noktacılık|art nouveau|yeni klasikçilik
Caravaggio hangi sanat akımının öncüsü ya da temsilcisidir?|barok|dadaizm|noktacılık|romantizm
Filippo Marinetti hangi sanat akımının öncüsü ya da temsilcisidir?|fütürizm/gelecekçilik|barok|Bauhaus|gerçeküstücülük
Jackson Pollock hangi sanat akımının öncüsü ya da temsilcisidir?|soyut dışavurumculuk|barok|fovizm|pop art
Alphonse Mucha hangi sanat akımının öncüsü ya da temsilcisidir?|art nouveau|barok|dadaizm|romantizm
Walter Gropius hangi sanat akımının öncüsü ya da temsilcisidir?|Bauhaus|fütürizm|op art|gerçekçilik
Eugène Delacroix hangi sanat akımının öncüsü ya da temsilcisidir?|romantizm|gerçekçilik|soyut dışavurumculuk|Bauhaus
Gustave Courbet hangi sanat akımının öncüsü ya da temsilcisidir?|gerçekçilik/realizm|op art|noktacılık|fütürizm
Jacques-Louis David hangi sanat akımının öncüsü ya da temsilcisidir?|yeni klasikçilik|minimalizm|gerçeküstücülük|izlenimcilik
Victor Vasarely hangi sanat akımının öncüsü ya da temsilcisidir?|op art|izlenimcilik|art nouveau|noktacılık
Donald Judd hangi sanat akımının öncüsü ya da temsilcisidir?|minimalizm|pop art|romantizm|dadaizm
"Hamlet" oyununun yazarı kimdir?|William Shakespeare|Haldun Taner|Şinasi|Goethe
"Vişne Bahçesi" oyununun yazarı kimdir?|Anton Çehov|Eugène Ionesco|Bertolt Brecht|Sofokles
"Godot'yu Beklerken" oyununun yazarı kimdir?|Samuel Beckett|George Bernard Shaw|Anton Çehov|Molière
"Bir Bebek Evi" oyununun yazarı kimdir?|Henrik Ibsen|Arthur Miller|Sermet Çağan|Haldun Taner
"Cimri" oyununun yazarı kimdir?|Molière|Namık Kemal|Haldun Taner|Ekrem Reşit Rey
"Kral Oidipus" oyununun yazarı kimdir?|Sofokles|Güngör Dilmen|Oscar Wilde|Henrik Ibsen
"Satıcının Ölümü" oyununun yazarı kimdir?|Arthur Miller|Nikolay Gogol|Federico García Lorca|William Shakespeare
"Arzu Tramvayı" oyununun yazarı kimdir?|Tennessee Williams|Haldun Taner|Federico García Lorca|Bertolt Brecht
"Keşanlı Ali Destanı" oyununun yazarı kimdir?|Haldun Taner|Ekrem Reşit Rey|Sermet Çağan|Aristofanes
"Lüküs Hayat'ın sözleri" oyununun yazarı kimdir?|Ekrem Reşit Rey|Namık Kemal|Goethe|Anton Çehov
"Cesaret Ana ve Çocukları" oyununun yazarı kimdir?|Bertolt Brecht|Ekrem Reşit Rey|William Shakespeare|Namık Kemal
"Kel Şarkıcı" oyununun yazarı kimdir?|Eugène Ionesco|Tennessee Williams|Anton Çehov|Ekrem Reşit Rey
"Pygmalion" oyununun yazarı kimdir?|George Bernard Shaw|Henrik Ibsen|Namık Kemal|Anton Çehov
"Müfettiş" oyununun yazarı kimdir?|Nikolay Gogol|William Shakespeare|Namık Kemal|Arthur Miller
"Kanlı Düğün" oyununun yazarı kimdir?|Federico García Lorca|George Bernard Shaw|Ekrem Reşit Rey|Aristofanes
"Şair Evlenmesi" oyununun yazarı kimdir?|Şinasi|Oscar Wilde|Sofokles|Nikolay Gogol
"Faust" oyununun yazarı kimdir?|Goethe|Sofokles|Nikolay Gogol|Oscar Wilde
"Ciddi Olmanın Önemi" oyununun yazarı kimdir?|Oscar Wilde|Luigi Pirandello|Aristofanes|Anton Çehov
"Altı Şahıs Yazarını Arıyor" oyununun yazarı kimdir?|Luigi Pirandello|Sofokles|Güngör Dilmen|Şinasi
"Kurbağalar (Antik Yunan komedyası)" oyununun yazarı kimdir?|Aristofanes|Ekrem Reşit Rey|Şinasi|Bertolt Brecht
"Julie Hanım (Matmazel Julie)" oyununun yazarı kimdir?|August Strindberg|Luigi Pirandello|Federico García Lorca|Goethe
"Ayak Bacak Fabrikası" oyununun yazarı kimdir?|Sermet Çağan|Henrik Ibsen|Ekrem Reşit Rey|Anton Çehov
"Vatan yahut Silistre" oyununun yazarı kimdir?|Namık Kemal|Güngör Dilmen|Arthur Miller|Goethe
"Midas'ın Kulakları" oyununun yazarı kimdir?|Güngör Dilmen|Anton Çehov|Sofokles|Molière`,
"Müzik": `
"Ney" nasıl bir çalgıdır?|kamıştan yapılan üflemeli çalgı|dokunmadan çalınan elektronik çalgı|deriden yapılan Karadeniz çalgısı|Japonların uzun kanun benzeri çalgısı
"Kanun" nasıl bir çalgıdır?|dizde çalınan 70'i aşkın telli çalgı|sürgülü bakır üflemeli çalgı|tahta çubuklara vurularak çalınan çalgı|körüklü ve tuşlu çalgı
"Kudüm" nasıl bir çalgıdır?|çubukla çalınan küçük çift davul|iki telli Çin yaylısı|uzun saplı Hint telli çalgısı|körüklü ve tuşlu çalgı
"Zurna" nasıl bir çalgıdır?|tiz sesli üflemeli çalgı|telleri çekilerek çalınan klavyeli çalgı|zilsiz büyük tef|çubukla çalınan küçük çift davul
"Gayda" nasıl bir çalgıdır?|tulumlu İskoç çalgısı|dört telli küçük Hawaii çalgısı|uzun saplı Hint telli çalgısı|zilsiz büyük tef
"Sitar" nasıl bir çalgıdır?|uzun saplı Hint telli çalgısı|parmaklarla çarpılan iki parça ahşap|çelik levhalı küçük piyano benzeri çalgı|kalın sesli tahta üflemeli çalgı
"Balalayka" nasıl bir çalgıdır?|üçgen gövdeli Rus telli çalgısı|yayla çalınan küçük telli çalgı|tiz sesli üflemeli çalgı|çelik levhalı küçük piyano benzeri çalgı
"Didgeridoo" nasıl bir çalgıdır?|Aborjinlerin uzun ağaç borusu|çubukla çalınan küçük çift davul|tiz sesli üflemeli çalgı|deriden yapılan Karadeniz çalgısı
"Ksilofon" nasıl bir çalgıdır?|tahta çubuklara vurularak çalınan çalgı|Afrika'nın elle çalınan davulu|sürgülü bakır üflemeli çalgı|telleri çekilerek çalınan klavyeli çalgı
"Theremin" nasıl bir çalgıdır?|dokunmadan çalınan elektronik çalgı|dört telli küçük Hawaii çalgısı|çobanların uzun üflemeli çalgısı|dizde çalınan 70'i aşkın telli çalgı
"Celesta" nasıl bir çalgıdır?|çelik levhalı küçük piyano benzeri çalgı|parmaklarla çarpılan iki parça ahşap|Afrika'nın elle çalınan davulu|çobanların uzun üflemeli çalgısı
"Kemençe" nasıl bir çalgıdır?|yayla çalınan küçük telli çalgı|Aborjinlerin uzun ağaç borusu|sürgülü bakır üflemeli çalgı|zilsiz büyük tef
"Tulum" nasıl bir çalgıdır?|deriden yapılan Karadeniz çalgısı|çubukla çalınan küçük çift davul|telleri çekilerek çalınan klavyeli çalgı|tiz sesli üflemeli çalgı
"Ukulele" nasıl bir çalgıdır?|dört telli küçük Hawaii çalgısı|Aborjinlerin uzun ağaç borusu|davul gövdeli telli çalgı|çelik levhalı küçük piyano benzeri çalgı
"Banjo" nasıl bir çalgıdır?|davul gövdeli telli çalgı|kalın sesli tahta üflemeli çalgı|uzun saplı Hint telli çalgısı|metal, uçan daire biçimli vurmalı çalgı
"Kastanyet" nasıl bir çalgıdır?|parmaklarla çarpılan iki parça ahşap|üçgen gövdeli Rus telli çalgısı|tahta çubuklara vurularak çalınan çalgı|uzun saplı Hint telli çalgısı
"Fagot" nasıl bir çalgıdır?|kalın sesli tahta üflemeli çalgı|deriden yapılan Karadeniz çalgısı|çubukla çalınan küçük çift davul|dizde çalınan 70'i aşkın telli çalgı
"Trombon" nasıl bir çalgıdır?|sürgülü bakır üflemeli çalgı|parmaklarla çarpılan iki parça ahşap|dört telli küçük Hawaii çalgısı|zilsiz büyük tef
"Klavsen" nasıl bir çalgıdır?|telleri çekilerek çalınan klavyeli çalgı|tulumlu İskoç çalgısı|üçgen gövdeli Rus telli çalgısı|zilsiz büyük tef
"Akordeon" nasıl bir çalgıdır?|körüklü ve tuşlu çalgı|davul gövdeli telli çalgı|parmaklarla çarpılan iki parça ahşap|çobanların uzun üflemeli çalgısı
"Erhu" nasıl bir çalgıdır?|iki telli Çin yaylısı|tiz sesli üflemeli çalgı|kalın sesli tahta üflemeli çalgı|yayla çalınan küçük telli çalgı
"Koto" nasıl bir çalgıdır?|Japonların uzun kanun benzeri çalgısı|davul gövdeli telli çalgı|metal, uçan daire biçimli vurmalı çalgı|dört telli küçük Hawaii çalgısı
"Djembe" nasıl bir çalgıdır?|Afrika'nın elle çalınan davulu|dört telli küçük Hawaii çalgısı|oturarak dizler arasında çalınan yaylı çalgı|telleri çekilerek çalınan klavyeli çalgı
"Sipsi" nasıl bir çalgıdır?|Ege'nin küçük kamış düdüğü|davul gövdeli telli çalgı|kamıştan yapılan üflemeli çalgı|dört telli küçük Hawaii çalgısı
"Kaval" nasıl bir çalgıdır?|çobanların uzun üflemeli çalgısı|yayla çalınan küçük telli çalgı|oturarak dizler arasında çalınan yaylı çalgı|üçgen gövdeli Rus telli çalgısı
"Bendir" nasıl bir çalgıdır?|zilsiz büyük tef|metal, uçan daire biçimli vurmalı çalgı|üzerine oturularak çalınan kutu|körüklü ve tuşlu çalgı
"Hang" nasıl bir çalgıdır?|metal, uçan daire biçimli vurmalı çalgı|tiz sesli üflemeli çalgı|parmaklarla çarpılan iki parça ahşap|çelik levhalı küçük piyano benzeri çalgı
"Viyolonsel" nasıl bir çalgıdır?|oturarak dizler arasında çalınan yaylı çalgı|tahta çubuklara vurularak çalınan çalgı|telleri çekilerek çalınan klavyeli çalgı|çelik levhalı küçük piyano benzeri çalgı
"Mızıka" nasıl bir çalgıdır?|ağızda gezdirilerek çalınan küçük çalgı|kalın sesli tahta üflemeli çalgı|tulumlu İskoç çalgısı|davul gövdeli telli çalgı
"Cajón" nasıl bir çalgıdır?|üzerine oturularak çalınan kutu|ağızda gezdirilerek çalınan küçük çalgı|çobanların uzun üflemeli çalgısı|telleri çekilerek çalınan klavyeli çalgı
"Sihirli Flüt" adlı sahne eserini kim besteledi?|Mozart|Çaykovski|Gioachino Rossini|Beethoven
"Carmen" adlı sahne eserini kim besteledi?|Georges Bizet|Ruggero Leoncavallo|Charles Gounod|Gioachino Rossini
"Aida" adlı sahne eserini kim besteledi?|Giuseppe Verdi|Léo Delibes|İgor Stravinski|Gaetano Donizetti
"Madama Butterfly" adlı sahne eserini kim besteledi?|Giacomo Puccini|Çaykovski|Claudio Monteverdi|Vincenzo Bellini
"Sevil Berberi" adlı sahne eserini kim besteledi?|Gioachino Rossini|George Gershwin|Adolphe Adam|Aram Haçaturyan
"Kuğu Gölü" adlı sahne eserini kim besteledi?|Çaykovski|Ahmed Adnan Saygun|Modest Musorgski|Charles Gounod
"Fidelio" adlı sahne eserini kim besteledi?|Beethoven|Aram Haçaturyan|Mozart|Johann Strauss II
"Nibelung Yüzüğü" adlı sahne eserini kim besteledi?|Richard Wagner|Richard Strauss|Léo Delibes|Ruggero Leoncavallo
"Bahar Ayini" adlı sahne eserini kim besteledi?|İgor Stravinski|Giacomo Puccini|Gaetano Donizetti|Beethoven
"Romeo ve Juliet (bale)" adlı sahne eserini kim besteledi?|Sergey Prokofyev|Richard Wagner|Aram Haçaturyan|Mozart
"Faust (opera)" adlı sahne eserini kim besteledi?|Charles Gounod|Üzeyir Hacıbeyli|Claudio Monteverdi|Léo Delibes
"Boris Godunov" adlı sahne eserini kim besteledi?|Modest Musorgski|İgor Stravinski|Mozart|Georges Bizet
"Porgy ve Bess" adlı sahne eserini kim besteledi?|George Gershwin|Johann Strauss II|Giuseppe Verdi|Aram Haçaturyan
"Salome" adlı sahne eserini kim besteledi?|Richard Strauss|Georges Bizet|Beethoven|Johann Strauss II
"Orfeo (1607)" adlı sahne eserini kim besteledi?|Claudio Monteverdi|Gaetano Donizetti|Ahmed Adnan Saygun|Georges Bizet
"Giselle" adlı sahne eserini kim besteledi?|Adolphe Adam|George Gershwin|Claudio Monteverdi|Ahmed Adnan Saygun
"Spartaküs (bale)" adlı sahne eserini kim besteledi?|Aram Haçaturyan|Ahmed Adnan Saygun|Gaetano Donizetti|Richard Wagner
"Palyaço (Pagliacci)" adlı sahne eserini kim besteledi?|Ruggero Leoncavallo|Çaykovski|Giacomo Puccini|Beethoven
"Özsoy (opera)" adlı sahne eserini kim besteledi?|Ahmed Adnan Saygun|Giuseppe Verdi|Sergey Prokofyev|Mozart
"Leyla ile Mecnun (opera)" adlı sahne eserini kim besteledi?|Üzeyir Hacıbeyli|Gioachino Rossini|Richard Strauss|Johann Strauss II
"Aşk İksiri" adlı sahne eserini kim besteledi?|Gaetano Donizetti|Mozart|Aram Haçaturyan|Gioachino Rossini
"Norma" adlı sahne eserini kim besteledi?|Vincenzo Bellini|Aram Haçaturyan|George Gershwin|Giuseppe Verdi
"Coppélia" adlı sahne eserini kim besteledi?|Léo Delibes|Richard Strauss|Adolphe Adam|Richard Wagner
"Yarasa (operet)" adlı sahne eserini kim besteledi?|Johann Strauss II|Gaetano Donizetti|Modest Musorgski|Mozart
"Saraydan Kız Kaçırma" adlı sahne eserini kim besteledi?|Mozart|Gioachino Rossini|Çaykovski|Ruggero Leoncavallo
"Dört Mevsim" adlı eserin bestecisi kimdir?|Antonio Vivaldi|Gustav Holst|Maurice Ravel|Aram Haçaturyan
"Ay Işığı Sonatı" adlı eserin bestecisi kimdir?|Beethoven|Franz Schubert|Frédéric Chopin|Erik Satie
"Türk Marşı (Rondo alla Turca)" adlı eserin bestecisi kimdir?|Mozart|Erik Satie|Sergey Prokofyev|Maurice Ravel
"Brandenburg Konçertoları" adlı eserin bestecisi kimdir?|Johann Sebastian Bach|Aram Haçaturyan|Antonín Dvořák|Antonio Vivaldi
"Mesih (Hallelujah bölümüyle ünlü)" adlı eserin bestecisi kimdir?|Georg Friedrich Händel|Jean Sibelius|Franz Liszt|Erik Satie
"Boléro" adlı eserin bestecisi kimdir?|Maurice Ravel|Aram Haçaturyan|Johann Sebastian Bach|Modest Musorgski
"Clair de Lune" adlı eserin bestecisi kimdir?|Claude Debussy|Nikolay Rimski-Korsakov|Beethoven|Franz Schubert
"Peter ve Kurt" adlı eserin bestecisi kimdir?|Sergey Prokofyev|Georg Friedrich Händel|Ulvi Cemal Erkin|Beethoven
"Gezegenler süiti" adlı eserin bestecisi kimdir?|Gustav Holst|Antonio Vivaldi|Franz Liszt|Claude Debussy
"Macar Dansları" adlı eserin bestecisi kimdir?|Johannes Brahms|Maurice Ravel|George Gershwin|Franz Schubert
"Macar Rapsodileri" adlı eserin bestecisi kimdir?|Franz Liszt|Ulvi Cemal Erkin|Edvard Grieg|Georg Friedrich Händel
"Devrim Etüdü" adlı eserin bestecisi kimdir?|Frédéric Chopin|Aram Haçaturyan|Johann Sebastian Bach|Camille Saint-Saëns
"Yeni Dünya Senfonisi" adlı eserin bestecisi kimdir?|Antonín Dvořák|Felix Mendelssohn|Cemal Reşit Rey|Johann Pachelbel
"Hayvanlar Karnavalı" adlı eserin bestecisi kimdir?|Camille Saint-Saëns|Johann Strauss II|Bedřich Smetana|Johann Pachelbel
"Peer Gynt süiti" adlı eserin bestecisi kimdir?|Edvard Grieg|Erik Satie|Beethoven|Aram Haçaturyan
"Finlandiya" adlı eserin bestecisi kimdir?|Jean Sibelius|Johannes Brahms|Antonín Dvořák|Antonio Vivaldi
"Mavi Tuna" adlı eserin bestecisi kimdir?|Johann Strauss II|Beethoven|Ulvi Cemal Erkin|Mozart
"Rapsodi in Blue" adlı eserin bestecisi kimdir?|George Gershwin|Aram Haçaturyan|Jean Sibelius|Gustav Holst
"Kanon (re majör)" adlı eserin bestecisi kimdir?|Johann Pachelbel|Nikolay Rimski-Korsakov|Johann Sebastian Bach|Joseph Haydn
"Gymnopédies" adlı eserin bestecisi kimdir?|Erik Satie|Sergey Prokofyev|Ahmed Adnan Saygun|Camille Saint-Saëns
"Şehrazat" adlı eserin bestecisi kimdir?|Nikolay Rimski-Korsakov|Johann Sebastian Bach|Johann Pachelbel|Beethoven
"Kılıç Dansı" adlı eserin bestecisi kimdir?|Aram Haçaturyan|Antonio Vivaldi|Bedřich Smetana|Erik Satie
"Düğün Marşı (Bir Yaz Gecesi Rüyası)" adlı eserin bestecisi kimdir?|Felix Mendelssohn|Ulvi Cemal Erkin|Franz Schubert|Mozart
"Alabalık Beşlisi" adlı eserin bestecisi kimdir?|Franz Schubert|Antonio Vivaldi|Joseph Haydn|Jean Sibelius
"Sürpriz Senfoni" adlı eserin bestecisi kimdir?|Joseph Haydn|Sergey Prokofyev|Camille Saint-Saëns|Bedřich Smetana
"Bir Sergiden Tablolar" adlı eserin bestecisi kimdir?|Modest Musorgski|Johann Strauss I|Nikolay Rimski-Korsakov|Edvard Grieg
"İstiklal Marşı'nın bugünkü bestesi" adlı eserin bestecisi kimdir?|Osman Zeki Üngör|Joseph Haydn|Modest Musorgski|Johann Strauss I
"Onuncu Yıl Marşı" adlı eserin bestecisi kimdir?|Cemal Reşit Rey|Franz Liszt|Johann Sebastian Bach|Beethoven
"Köçekçe" adlı eserin bestecisi kimdir?|Ulvi Cemal Erkin|Edvard Grieg|Johann Pachelbel|Johann Sebastian Bach
"Yunus Emre Oratoryosu" adlı eserin bestecisi kimdir?|Ahmed Adnan Saygun|Jean Sibelius|Modest Musorgski|Maurice Ravel
"Vltava (Moldau)" adlı eserin bestecisi kimdir?|Bedřich Smetana|Johann Strauss I|Ahmed Adnan Saygun|Georg Friedrich Händel
"Radetzky Marşı" adlı eserin bestecisi kimdir?|Johann Strauss I|Modest Musorgski|Ulvi Cemal Erkin|Felix Mendelssohn
"Bohemian Rhapsody" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Queen|Tarkan|AC|Radiohead
"Billie Jean" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Michael Jackson|Oasis|The Rolling Stones|Barış Manço
"Imagine" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|John Lennon|ABBA|The Cranberries|Eagles
"Hey Jude" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|The Beatles|R.E.M.|Adele|Shakira
"Smells Like Teen Spirit" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Nirvana|Coldplay|Ed Sheeran|The Cranberries
"Hotel California" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Eagles|Metallica|Sertab Erener|Prince
"Stairway to Heaven" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Led Zeppelin|Madonna|PSY|Musa Eroğlu
"Dancing Queen" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|ABBA|Scorpions|a-ha|MFÖ
"Wind of Change" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Scorpions|Sertab Erener|Prince|ABBA
"Like a Virgin" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Madonna|Linkin Park|Queen|Gülşen
"Purple Rain" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Prince|The Beatles|Pink Floyd|Britney Spears
"No Woman, No Cry" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Bob Marley|Adele|mor ve ötesi|Rihanna
"Another Brick in the Wall" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Pink Floyd|Coldplay|Guns N' Roses|mor ve ötesi
"Satisfaction" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|The Rolling Stones|Eagles|Ajda Pekkan|Lady Gaga
"One (1989)" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Metallica|Lady Gaga|Neşet Ertaş|Erkin Koray
"Losing My Religion" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|R.E.M.|Metallica|Erkin Koray|Shakira
"Zombie (1994)" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|The Cranberries|Şenay|Duman|Queen
"Thunderstruck" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|AC/DC|PSY|Linkin Park|Adele
"Sweet Child O' Mine" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Guns N' Roses|Oasis|Sezen Aksu|Eagles
"Rolling in the Deep" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Adele|Radiohead|maNga|U2
"Hips Don't Lie" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Shakira|MFÖ|Queen|The Weeknd
"Wonderwall" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Oasis|mor ve ötesi|Coldplay|John Lennon
"Creep" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Radiohead|The Weeknd|Bob Marley|U2
"Yellow" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Coldplay|Oasis|Barış Manço|a-ha
"Bad Romance" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Lady Gaga|Billie Eilish|a-ha|Nirvana
"Umbrella" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Rihanna|Shakira|Âşık Veysel|U2
"Gangnam Style" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|PSY|The Cranberries|Sezen Aksu|John Lennon
"Shape of You" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Ed Sheeran|Radiohead|Frank Sinatra|Scorpions
"My Way" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Frank Sinatra|The Rolling Stones|Ajda Pekkan|Britney Spears
"La Vie en rose" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Édith Piaf|R.E.M.|Guns N' Roses|The Weeknd
"Every Breath You Take" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|The Police|John Lennon|AC|Ed Sheeran
"With or Without You" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|U2|Duman|Led Zeppelin|Guns N' Roses
"Take On Me" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|a-ha|mor ve ötesi|Linkin Park|Neşet Ertaş
"Toxic" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Britney Spears|Sezen Aksu|Tarkan|Musa Eroğlu
"Blinding Lights" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|The Weeknd|U2|Âşık Veysel|Duman
"Bad Guy" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Billie Eilish|Ajda Pekkan|The Rolling Stones|John Lennon
"Numb" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Linkin Park|Neşet Ertaş|mor ve ötesi|The Rolling Stones
"Dönence" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Barış Manço|Metallica|AC|mor ve ötesi
"Tamirci Çırağı" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Cem Karaca|mor ve ötesi|Frank Sinatra|maNga
"Fesuphanallah" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Erkin Koray|Bob Marley|Nirvana|Pink Floyd
"Şımarık" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Tarkan|Scorpions|Billie Eilish|Sertab Erener
"Everyway That I Can" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Sertab Erener|Şenay|Shakira|The Cranberries
"Firuze" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Sezen Aksu|Barış Manço|Adele|Tarkan
"Bir Derdim Var" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|mor ve ötesi|The Rolling Stones|Coldplay|Nirvana
"Cambaz" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|mor ve ötesi|Linkin Park|Bob Marley|Édith Piaf
"Senden Daha Güzel" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Duman|The Rolling Stones|Adele|The Beatles
"Belki Üstümüzden Bir Kuş Geçer" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Yüksek Sadakat|The Weeknd|Duman|Prince
"Ele Güne Karşı" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|MFÖ|Berkant|AC|Yüksek Sadakat
"Bambaşka Biri" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Ajda Pekkan|Frank Sinatra|Pink Floyd|Michael Jackson
"Yalnızlık Senfonisi" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Sezen Aksu|Britney Spears|Metallica|mor ve ötesi
"Mihriban türküsü" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Musa Eroğlu|ABBA|mor ve ötesi|Berkant
"Uzun İnce Bir Yoldayım" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Âşık Veysel|John Lennon|Madonna|Scorpions
"Neredesin Sen" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Neşet Ertaş|The Rolling Stones|Shakira|Billie Eilish
"Hayat Bayram Olsa" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Şenay|R.E.M.|Madonna|mor ve ötesi
"Samanyolu" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Berkant|Madonna|Michael Jackson|R.E.M.
"Cevapsız Sorular" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|maNga|Bob Marley|Cem Karaca|Shakira
"Bangır Bangır" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Gülşen|Duman|John Lennon|mor ve ötesi
Müzikte "Piano" ne anlama gelir?|hafif çalınacak|ağır ve yavaş|sesin hafifçe titretilmesi|çok hızlı
Müzikte "Forte" ne anlama gelir?|güçlü çalınacak|iki kişinin birlikte seslendirmesi|yaylı çalgıyı parmakla çekerek çalmak|Türk müziğinde tek çalgıyla doğaçlama
Müzikte "Allegro" ne anlama gelir?|hızlı ve neşeli|şarkının tekrarlanan bölümü|iki kişinin birlikte seslendirmesi|doğal sesin üstündeki ince ses
Müzikte "Adagio" ne anlama gelir?|ağır ve yavaş|Türk müziğinde tek çalgıyla doğaçlama|güçlü çalınacak|doğal sesin üstündeki ince ses
Müzikte "Crescendo" ne anlama gelir?|giderek yükselen ses|iki kişinin birlikte seslendirmesi|parçanın yeniden düzenlenmiş hâli|bağlı ve kesintisiz
Müzikte "Diminuendo" ne anlama gelir?|giderek azalan ses|çalgısını üstün ustalıkla çalan kişi|ağır ve yavaş|şarkının tekrarlanan bölümü
Müzikte "Staccato" ne anlama gelir?|kesik kesik|önceden kaydedilmiş sesle söyler gibi yapmak|eserin açılış parçası|tek kişinin seslendirmesi
Müzikte "Legato" ne anlama gelir?|bağlı ve kesintisiz|giderek azalan ses|sesi yarım ton düşüren işaret|önceden kaydedilmiş sesle söyler gibi yapmak
Müzikte "A cappella" ne anlama gelir?|çalgısız söylemek|hafif çalınacak|fasılda çalınan sözsüz giriş eseri|susma işareti
Müzikte "Solo" ne anlama gelir?|tek kişinin seslendirmesi|hafif çalınacak|giderek azalan ses|hızlı ve neşeli
Müzikte "Düet" ne anlama gelir?|iki kişinin birlikte seslendirmesi|parçanın yeniden düzenlenmiş hâli|çok hızlı|sesi yarım ton yükselten işaret
Müzikte "Kuartet" ne anlama gelir?|dört kişilik topluluk|ağır ve yavaş|parçanın yeniden düzenlenmiş hâli|giderek azalan ses
Müzikte "Pizzicato" ne anlama gelir?|yaylı çalgıyı parmakla çekerek çalmak|sesin hafifçe titretilmesi|hızlı ve neşeli|sesi yarım ton yükselten işaret
Müzikte "Presto" ne anlama gelir?|çok hızlı|sesi yarım ton düşüren işaret|doğal sesin üstündeki ince ses|tempoyu belirleyen alet
Müzikte "Virtüöz" ne anlama gelir?|çalgısını üstün ustalıkla çalan kişi|çalgısız söylemek|yaylı çalgıyı parmakla çekerek çalmak|müziğin hızı
Müzikte "Libretto" ne anlama gelir?|operanın metni|giderek azalan ses|eserin açılış parçası|sesin hafifçe titretilmesi
Müzikte "Uvertür" ne anlama gelir?|eserin açılış parçası|yaylı çalgıyı parmakla çekerek çalmak|çalgının ses ayarı|operanın metni
Müzikte "Nakarat" ne anlama gelir?|şarkının tekrarlanan bölümü|çalgının ses ayarı|çalgısını üstün ustalıkla çalan kişi|giderek azalan ses
Müzikte "Tempo" ne anlama gelir?|müziğin hızı|hafif çalınacak|tek kişinin seslendirmesi|sesin hafifçe titretilmesi
Müzikte "Akort" ne anlama gelir?|çalgının ses ayarı|Türk müziğinde tek çalgıyla doğaçlama|müziğin hızı|çok hızlı
Müzikte "Metronom" ne anlama gelir?|tempoyu belirleyen alet|hızlı ve neşeli|dört kişilik topluluk|iki kişinin birlikte seslendirmesi
Müzikte "Diyez" ne anlama gelir?|sesi yarım ton yükselten işaret|çalgısız söylemek|çok hızlı|susma işareti
Müzikte "Bemol" ne anlama gelir?|sesi yarım ton düşüren işaret|fasılda çalınan sözsüz giriş eseri|şarkının tekrarlanan bölümü|giderek yükselen ses
Müzikte "Es" ne anlama gelir?|susma işareti|ağır ve yavaş|giderek azalan ses|iki kişinin birlikte seslendirmesi
Müzikte "Falsetto" ne anlama gelir?|doğal sesin üstündeki ince ses|hızlı ve neşeli|tek kişinin seslendirmesi|bağlı ve kesintisiz
Müzikte "Vibrato" ne anlama gelir?|sesin hafifçe titretilmesi|yaylı çalgıyı parmakla çekerek çalmak|Türk müziğinde tek çalgıyla doğaçlama|susma işareti
Müzikte "Remiks" ne anlama gelir?|parçanın yeniden düzenlenmiş hâli|çok hızlı|iki kişinin birlikte seslendirmesi|yaylı çalgıyı parmakla çekerek çalmak
Müzikte "Playback" ne anlama gelir?|önceden kaydedilmiş sesle söyler gibi yapmak|doğal sesin üstündeki ince ses|operanın metni|hafif çalınacak
Müzikte "Peşrev" ne anlama gelir?|fasılda çalınan sözsüz giriş eseri|giderek azalan ses|eserin açılış parçası|şarkının tekrarlanan bölümü
Müzikte "Taksim" ne anlama gelir?|Türk müziğinde tek çalgıyla doğaçlama|fasılda çalınan sözsüz giriş eseri|kesik kesik|ağır ve yavaş
Koroda "Soprano" nasıl bir sestir?|en ince kadın sesi|orta kalınlıkta erkek sesi|en kalın erkek sesi|orta kalınlıkta kadın sesi
Koroda "Alto" nasıl bir sestir?|en kalın kadın sesi|orta kalınlıkta erkek sesi|orta kalınlıkta kadın sesi|ince erkek sesi
Koroda "Tenor" nasıl bir sestir?|ince erkek sesi|en ince kadın sesi|en kalın erkek sesi|orta kalınlıkta erkek sesi
Koroda "Bas" nasıl bir sestir?|en kalın erkek sesi|orta kalınlıkta erkek sesi|ince erkek sesi|orta kalınlıkta kadın sesi
Koroda "Bariton" nasıl bir sestir?|orta kalınlıkta erkek sesi|ince erkek sesi|en ince kadın sesi|en kalın erkek sesi
Koroda "Mezzosoprano" nasıl bir sestir?|orta kalınlıkta kadın sesi|en ince kadın sesi|en kalın erkek sesi|orta kalınlıkta erkek sesi
Freddie Mercury sahne adıyla tanınan sanatçının gerçek adı nedir?|Farrokh Bulsara|Richard Starkey|Robert Zimmerman|Marshall Mathers
Lady Gaga sahne adıyla tanınan sanatçının gerçek adı nedir?|Stefani Germanotta|Robert Zimmerman|Paul Hewson|Gordon Sumner
Elton John sahne adıyla tanınan sanatçının gerçek adı nedir?|Reginald Dwight|Farrokh Bulsara|Eilleen Edwards|Orhan Kencebay
David Bowie sahne adıyla tanınan sanatçının gerçek adı nedir?|David Jones|Marshall Mathers|Müslüm Akbaş|Peter Hernandez
Sting sahne adıyla tanınan sanatçının gerçek adı nedir?|Gordon Sumner|Orhan Kencebay|Peter Hernandez|Stefani Germanotta
Eminem sahne adıyla tanınan sanatçının gerçek adı nedir?|Marshall Mathers|Farrokh Bulsara|Stefani Germanotta|Peter Hernandez
Bono sahne adıyla tanınan sanatçının gerçek adı nedir?|Paul Hewson|Marshall Mathers|Robert Zimmerman|Reginald Dwight
Ringo Starr sahne adıyla tanınan sanatçının gerçek adı nedir?|Richard Starkey|Peter Hernandez|Reginald Dwight|Robert Zimmerman
Shania Twain sahne adıyla tanınan sanatçının gerçek adı nedir?|Eilleen Edwards|Marshall Mathers|Orhan Kencebay|Richard Starkey
Bob Dylan sahne adıyla tanınan sanatçının gerçek adı nedir?|Robert Zimmerman|Orhan Kencebay|Paul Hewson|Richard Starkey
Bruno Mars sahne adıyla tanınan sanatçının gerçek adı nedir?|Peter Hernandez|Gordon Sumner|Orhan Kencebay|Robert Zimmerman
Müslüm Gürses sahne adıyla tanınan sanatçının gerçek adı nedir?|Müslüm Akbaş|Marshall Mathers|Reginald Dwight|Peter Hernandez
Orhan Gencebay sahne adıyla tanınan sanatçının gerçek adı nedir?|Orhan Kencebay|Eilleen Edwards|Reginald Dwight|Müslüm Akbaş
"Reggae" müzik türü nerede doğdu?|Jamaika|Chicago|Güney Kore|Cezayir
"Fado" müzik türü nerede doğdu?|Portekiz|New Orleans|New York|ABD'nin güneyi
"Caz" müzik türü nerede doğdu?|New Orleans|Jamaika|New York|Güney Kore
"Hip hop" müzik türü nerede doğdu?|New York|Detroit|ABD'nin güneyi|Meksika
"Bossa nova" müzik türü nerede doğdu?|Brezilya|Chicago|Detroit|Cezayir
"K-pop" müzik türü nerede doğdu?|Güney Kore|Japonya|Detroit|Chicago
"Country" müzik türü nerede doğdu?|ABD'nin güneyi|Brezilya|New York|Jamaika
"Techno" müzik türü nerede doğdu?|Detroit|Yunanistan|Portekiz|Jamaika
"Grunge" müzik türü nerede doğdu?|Seattle|Yunanistan|Brezilya|Chicago
"Mariachi" müzik türü nerede doğdu?|Meksika|Portekiz|Japonya|Cezayir
"Raï" müzik türü nerede doğdu?|Cezayir|Güney Kore|New York|Detroit
"Rebetiko" müzik türü nerede doğdu?|Yunanistan|Chicago|Portekiz|Meksika
"House" müzik türü nerede doğdu?|Chicago|Yunanistan|Detroit|Güney Kore
"Enka" müzik türü nerede doğdu?|Japonya|Meksika|Jamaika|ABD'nin güneyi
Beethoven ünlü 9. Senfoni'sini bestelerken hangi durumdaydı?|sağırdı/sağır|kördü|hapisteydi|on yaşındaydı
Standart bir piyanoda kaç tuş vardır?|88|76|92|64
Standart gitarın kaç teli vardır?|6|4|8|5
Kemanın kaç teli vardır?|4|6|5|3
Mozart ilk bestelerini yaklaşık kaç yaşında yaptı?|5|12|15|9
Titanik batarken orkestranın ne yaptığı anlatılır?|çalmaya devam ettiği/çalmaya devam etti|ilk filikaya bindiği|çalgılarını denize attığı|sustuğu
Eurovision'u 1974'te kazanan grup hangisidir?|ABBA|Boney M.|The Beatles|Bee Gees
The Beatles hangi şehirde kuruldu?|Liverpool|Londra|Manchester|Dublin`,
"Edebiyat": `
"Kürk Mantolu Madonna" adlı eserin yazarı kimdir?|Sabahattin Ali|Orhan Kemal|Giovanni Boccaccio|Émile Zola
"İnce Memed" adlı eserin yazarı kimdir?|Yaşar Kemal|Orhan Veli Kanık|Namık Kemal|Jack London
"Tutunamayanlar" adlı eserin yazarı kimdir?|Oğuz Atay|Ahmet Hamdi Tanpınar|Emily Brontë|Yusuf Atılgan
"Masumiyet Müzesi" adlı eserin yazarı kimdir?|Orhan Pamuk|Nikolay Gogol|Émile Zola|Oğuz Atay
"Saatleri Ayarlama Enstitüsü" adlı eserin yazarı kimdir?|Ahmet Hamdi Tanpınar|Albert Camus|Astrid Lindgren|Mustafa Kutlu
"Çalıkuşu" adlı eserin yazarı kimdir?|Reşat Nuri Güntekin|Ahmet Mithat Efendi|J. D. Salinger|José Mauro de Vasconcelos
"Sinekli Bakkal" adlı eserin yazarı kimdir?|Halide Edib Adıvar|Orhan Pamuk|Agatha Christie|Mary Shelley
"Aşk-ı Memnu" adlı eserin yazarı kimdir?|Halid Ziya Uşaklıgil|Alexandre Dumas|Charles Dickens|Oscar Wilde
"Yaban" adlı eserin yazarı kimdir?|Yakup Kadri Karaosmanoğlu|John Steinbeck|Carlo Collodi|Franz Kafka
"Araba Sevdası" adlı eserin yazarı kimdir?|Recaizade Mahmut Ekrem|Aldous Huxley|Stefan Zweig|Carlo Collodi
"Eylül" adlı eserin yazarı kimdir?|Mehmet Rauf|Thomas Mann|Mark Twain|Isaac Asimov
"Bereketli Topraklar Üzerinde" adlı eserin yazarı kimdir?|Orhan Kemal|Agatha Christie|Yakup Kadri Karaosmanoğlu|Mustafa Kutlu
"Devlet Ana" adlı eserin yazarı kimdir?|Kemal Tahir|Stephen King|Paulo Coelho|Anthony Burgess
"Dokuzuncu Hariciye Koğuşu" adlı eserin yazarı kimdir?|Peyami Safa|Franz Kafka|Ahmed Arif|Oğuz Atay
"Aylak Adam" adlı eserin yazarı kimdir?|Yusuf Atılgan|Ahmed Arif|Mary Shelley|Frank Herbert
"Esir Şehrin İnsanları" adlı eserin yazarı kimdir?|Kemal Tahir|Elif Şafak|Necip Fazıl Kısakürek|Latife Tekin
"Semaver" adlı eserin yazarı kimdir?|Sait Faik Abasıyanık|Amin Maalouf|Yahya Kemal Beyatlı|Charles Dickens
"Zübük" adlı eserin yazarı kimdir?|Aziz Nesin|Cahit Sıtkı Tarancı|Émile Zola|Orhan Pamuk
"Ölmeye Yatmak" adlı eserin yazarı kimdir?|Adalet Ağaoğlu|Astrid Lindgren|Edgar Allan Poe|Gustave Flaubert
"Sevgili Arsız Ölüm" adlı eserin yazarı kimdir?|Latife Tekin|Halid Ziya Uşaklıgil|Yusuf Has Hacib|Elif Şafak
"Kuyruklu Yıldız Altında Bir İzdivaç" adlı eserin yazarı kimdir?|Hüseyin Rahmi Gürpınar|Stephen King|Boris Pasternak|Roald Dahl
"Taaşşuk-ı Talat ve Fitnat" adlı eserin yazarı kimdir?|Şemsettin Sami|Necip Fazıl Kısakürek|J. D. Salinger|Kemal Tahir
"İntibah" adlı eserin yazarı kimdir?|Namık Kemal|Kemal Tahir|José Mauro de Vasconcelos|Umberto Eco
"Felatun Bey ile Rakım Efendi" adlı eserin yazarı kimdir?|Ahmet Mithat Efendi|Tarık Buğra|Charles Baudelaire|Hermann Hesse
"Küçük Ağa" adlı eserin yazarı kimdir?|Tarık Buğra|Albert Camus|Hakan Günday|Necip Fazıl Kısakürek
"Yılanların Öcü" adlı eserin yazarı kimdir?|Fakir Baykurt|Bram Stoker|Yaşar Kemal|Frank Herbert
"Bir Bilim Adamının Romanı" adlı eserin yazarı kimdir?|Oğuz Atay|Fakir Baykurt|Albert Camus|Nikolay Gogol
"Puslu Kıtalar Atlası" adlı eserin yazarı kimdir?|İhsan Oktay Anar|Virginia Woolf|Faruk Nafiz Çamlıbel|Johanna Spyri
"Uzun Hikâye" adlı eserin yazarı kimdir?|Mustafa Kutlu|Jules Verne|Carlo Collodi|Sait Faik Abasıyanık
"Huzursuzluk" adlı eserin yazarı kimdir?|Zülfü Livaneli|Dante|Victor Hugo|Yusuf Atılgan
"Aşk (2009)" adlı eserin yazarı kimdir?|Elif Şafak|Astrid Lindgren|Gabriel García Márquez|Necip Fazıl Kısakürek
"Kinyas ve Kayra" adlı eserin yazarı kimdir?|Hakan Günday|Recaizade Mahmut Ekrem|Zülfü Livaneli|Ray Bradbury
"Beyoğlu Rapsodisi" adlı eserin yazarı kimdir?|Ahmet Ümit|Peyami Safa|Recaizade Mahmut Ekrem|Emily Brontë
"Bozkurtların Ölümü" adlı eserin yazarı kimdir?|Nihal Atsız|Orhan Veli Kanık|Adalet Ağaoğlu|William Golding
"Memleketimden İnsan Manzaraları" adlı eserin yazarı kimdir?|Nâzım Hikmet|Attilâ İlhan|Charlotte Brontë|Lewis Carroll
"Safahat" adlı eserin yazarı kimdir?|Mehmet Âkif Ersoy|Fakir Baykurt|Latife Tekin|Michael Ende
"Otuz Beş Yaş" adlı eserin yazarı kimdir?|Cahit Sıtkı Tarancı|Robert Louis Stevenson|Charles Baudelaire|Aziz Nesin
"Kaldırımlar" adlı eserin yazarı kimdir?|Necip Fazıl Kısakürek|Isaac Asimov|İhsan Oktay Anar|Mary Shelley
"Han Duvarları" adlı eserin yazarı kimdir?|Faruk Nafiz Çamlıbel|Charles Dickens|Frank Herbert|Aldous Huxley
"Sessiz Gemi" adlı eserin yazarı kimdir?|Yahya Kemal Beyatlı|Halide Edib Adıvar|Hüseyin Rahmi Gürpınar|Khaled Hosseini
"Çile" adlı eserin yazarı kimdir?|Necip Fazıl Kısakürek|Thomas Mann|Namık Kemal|Kemal Tahir
"Hasretinden Prangalar Eskittim" adlı eserin yazarı kimdir?|Ahmed Arif|Yahya Kemal Beyatlı|Mustafa Kutlu|Ernest Hemingway
"Ben Sana Mecburum" adlı eserin yazarı kimdir?|Attilâ İlhan|Fakir Baykurt|Cahit Sıtkı Tarancı|Halid Ziya Uşaklıgil
"Üvercinka" adlı eserin yazarı kimdir?|Cemal Süreya|Cahit Sıtkı Tarancı|İhsan Oktay Anar|Adalet Ağaoğlu
"İstanbul'u Dinliyorum" adlı eserin yazarı kimdir?|Orhan Veli Kanık|Stefan Zweig|J. D. Salinger|Kemal Tahir
"Anayurt Oteli" adlı eserin yazarı kimdir?|Yusuf Atılgan|Nikolay Gogol|Boris Pasternak|Sait Faik Abasıyanık
"Seyahatname" adlı eserin yazarı kimdir?|Evliya Çelebi|Charles Dickens|Ahmet Hamdi Tanpınar|Charlotte Brontë
"Kutadgu Bilig" adlı eserin yazarı kimdir?|Yusuf Has Hacib|Evliya Çelebi|Edgar Allan Poe|Halid Ziya Uşaklıgil
"Divanü Lügati't-Türk" adlı eserin yazarı kimdir?|Kaşgarlı Mahmud|Alexandre Dumas|Elif Şafak|Aziz Nesin
"Mesnevi" adlı eserin yazarı kimdir?|Mevlâna|Adalet Ağaoğlu|Namık Kemal|Amin Maalouf
"Şeker Portakalı" adlı eserin yazarı kimdir?|José Mauro de Vasconcelos|Hermann Hesse|Charlotte Brontë|Khaled Hosseini
"Suç ve Ceza" adlı eserin yazarı kimdir?|Fyodor Dostoyevski|Orhan Veli Kanık|Émile Zola|Yusuf Atılgan
"Savaş ve Barış" adlı eserin yazarı kimdir?|Lev Tolstoy|Harper Lee|Jane Austen|F. Scott Fitzgerald
"Sefiller" adlı eserin yazarı kimdir?|Victor Hugo|İvan Turgenyev|F. Scott Fitzgerald|Mark Twain
"Don Kişot" adlı eserin yazarı kimdir?|Miguel de Cervantes|José Mauro de Vasconcelos|Hüseyin Rahmi Gürpınar|Adalet Ağaoğlu
"1984" adlı eserin yazarı kimdir?|George Orwell|Carlo Collodi|Evliya Çelebi|Émile Zola
"Cesur Yeni Dünya" adlı eserin yazarı kimdir?|Aldous Huxley|Adalet Ağaoğlu|Hüseyin Rahmi Gürpınar|Fyodor Dostoyevski
"Fahrenheit 451" adlı eserin yazarı kimdir?|Ray Bradbury|Émile Zola|Mark Twain|Faruk Nafiz Çamlıbel
"Dönüşüm" adlı eserin yazarı kimdir?|Franz Kafka|Mehmet Âkif Ersoy|Mevlâna|Fyodor Dostoyevski
"Yabancı" adlı eserin yazarı kimdir?|Albert Camus|Haruki Murakami|Giovanni Boccaccio|Fakir Baykurt
"Yüzyıllık Yalnızlık" adlı eserin yazarı kimdir?|Gabriel García Márquez|Franz Kafka|Oğuz Atay|John Steinbeck
"Simyacı" adlı eserin yazarı kimdir?|Paulo Coelho|Charles Baudelaire|Oğuz Atay|Khaled Hosseini
"Küçük Prens" adlı eserin yazarı kimdir?|Antoine de Saint-Exupéry|Boris Pasternak|Anthony Burgess|Necip Fazıl Kısakürek
"Satranç" adlı eserin yazarı kimdir?|Stefan Zweig|Oscar Wilde|Orhan Pamuk|Ray Bradbury
"Martin Eden" adlı eserin yazarı kimdir?|Jack London|James Joyce|Isaac Asimov|Yusuf Atılgan
"Yaşlı Adam ve Deniz" adlı eserin yazarı kimdir?|Ernest Hemingway|Charles Baudelaire|Ahmet Mithat Efendi|Maksim Gorki
"Fareler ve İnsanlar" adlı eserin yazarı kimdir?|John Steinbeck|Yakup Kadri Karaosmanoğlu|Giovanni Boccaccio|Khaled Hosseini
"Muhteşem Gatsby" adlı eserin yazarı kimdir?|F. Scott Fitzgerald|İvan Turgenyev|Isaac Asimov|James Joyce
"Bülbülü Öldürmek" adlı eserin yazarı kimdir?|Harper Lee|Evliya Çelebi|Nihal Atsız|Robert Louis Stevenson
"Çavdar Tarlasında Çocuklar" adlı eserin yazarı kimdir?|J. D. Salinger|Lev Tolstoy|Necip Fazıl Kısakürek|Reşat Nuri Güntekin
"Gurur ve Önyargı" adlı eserin yazarı kimdir?|Jane Austen|Mihail Bulgakov|Stefan Zweig|Kemal Tahir
"Jane Eyre" adlı eserin yazarı kimdir?|Charlotte Brontë|Stendhal|Gustave Flaubert|Attilâ İlhan
"Uğultulu Tepeler" adlı eserin yazarı kimdir?|Emily Brontë|İhsan Oktay Anar|Albert Camus|Sait Faik Abasıyanık
"Frankenstein" adlı eserin yazarı kimdir?|Mary Shelley|F. Scott Fitzgerald|Astrid Lindgren|Hakan Günday
"Drakula" adlı eserin yazarı kimdir?|Bram Stoker|Orhan Veli Kanık|Nihal Atsız|Giovanni Boccaccio
"Dorian Gray'in Portresi" adlı eserin yazarı kimdir?|Oscar Wilde|Antoine de Saint-Exupéry|Namık Kemal|Bram Stoker
"İki Şehrin Hikâyesi" adlı eserin yazarı kimdir?|Charles Dickens|Mevlâna|İhsan Oktay Anar|Ernest Hemingway
"Moby Dick" adlı eserin yazarı kimdir?|Herman Melville|Mevlâna|Charlotte Brontë|George Orwell
"Tom Sawyer'ın Maceraları" adlı eserin yazarı kimdir?|Mark Twain|Halid Ziya Uşaklıgil|Aldous Huxley|Amin Maalouf
"Define Adası" adlı eserin yazarı kimdir?|Robert Louis Stevenson|Yusuf Atılgan|Miguel de Cervantes|Yahya Kemal Beyatlı
"Denizler Altında Yirmi Bin Fersah" adlı eserin yazarı kimdir?|Jules Verne|James Joyce|Bram Stoker|Homeros
"Üç Silahşörler" adlı eserin yazarı kimdir?|Alexandre Dumas|Oğuz Atay|Hermann Hesse|J. D. Salinger
"Madame Bovary" adlı eserin yazarı kimdir?|Gustave Flaubert|Aziz Nesin|Daniel Defoe|Faruk Nafiz Çamlıbel
"Germinal" adlı eserin yazarı kimdir?|Émile Zola|Cahit Sıtkı Tarancı|Charlotte Brontë|James Joyce
"Goriot Baba" adlı eserin yazarı kimdir?|Honoré de Balzac|Zülfü Livaneli|Elif Şafak|Günter Grass
"Kırmızı ve Siyah" adlı eserin yazarı kimdir?|Stendhal|Paulo Coelho|Cengiz Aytmatov|Necip Fazıl Kısakürek
"Babalar ve Oğullar" adlı eserin yazarı kimdir?|İvan Turgenyev|Giovanni Boccaccio|Mehmet Âkif Ersoy|Nikolay Gogol
"Ölü Canlar" adlı eserin yazarı kimdir?|Nikolay Gogol|Orhan Veli Kanık|Ray Bradbury|José Saramago
"Usta ile Margarita" adlı eserin yazarı kimdir?|Mihail Bulgakov|Nihal Atsız|Peyami Safa|Ray Bradbury
"Ana" adlı eserin yazarı kimdir?|Maksim Gorki|Yusuf Atılgan|Stefan Zweig|Jonathan Swift
"Doktor Jivago" adlı eserin yazarı kimdir?|Boris Pasternak|John Steinbeck|Sait Faik Abasıyanık|Namık Kemal
"İlahi Komedya" adlı eserin yazarı kimdir?|Dante|Gustave Flaubert|Yusuf Has Hacib|Kemal Tahir
"Decameron" adlı eserin yazarı kimdir?|Giovanni Boccaccio|Yahya Kemal Beyatlı|Ahmet Ümit|Namık Kemal
"Gülün Adı" adlı eserin yazarı kimdir?|Umberto Eco|Mark Twain|Lewis Carroll|Necip Fazıl Kısakürek
"Körlük" adlı eserin yazarı kimdir?|José Saramago|İhsan Oktay Anar|Fyodor Dostoyevski|Émile Zola
"Teneke Trampet" adlı eserin yazarı kimdir?|Günter Grass|Alexandre Dumas|Paulo Coelho|Antoine de Saint-Exupéry
"Bozkırkurdu" adlı eserin yazarı kimdir?|Hermann Hesse|Charlotte Brontë|Zülfü Livaneli|Aziz Nesin
"Büyülü Dağ" adlı eserin yazarı kimdir?|Thomas Mann|Isaac Asimov|Daniel Defoe|J. M. Barrie
"Ulysses" adlı eserin yazarı kimdir?|James Joyce|Charlotte Brontë|Hakan Günday|Necip Fazıl Kısakürek
"Mrs. Dalloway" adlı eserin yazarı kimdir?|Virginia Woolf|Cahit Sıtkı Tarancı|Mehmet Rauf|Adalet Ağaoğlu
"Sineklerin Tanrısı" adlı eserin yazarı kimdir?|William Golding|Astrid Lindgren|Aldous Huxley|Roald Dahl
"Otomatik Portakal" adlı eserin yazarı kimdir?|Anthony Burgess|Nâzım Hikmet|Michael Ende|José Saramago
"Yüzüklerin Efendisi romanı" adlı eserin yazarı kimdir?|J. R. R. Tolkien|Ahmet Mithat Efendi|Oğuz Atay|Adalet Ağaoğlu
"Narnia Günlükleri" adlı eserin yazarı kimdir?|C. S. Lewis|Necip Fazıl Kısakürek|Mark Twain|Isaac Asimov
"Alice Harikalar Diyarında" adlı eserin yazarı kimdir?|Lewis Carroll|Ernest Hemingway|Orhan Kemal|Charles Baudelaire
"Peter Pan" adlı eserin yazarı kimdir?|J. M. Barrie|Evliya Çelebi|Oscar Wilde|Hermann Hesse
"Pinokyo" adlı eserin yazarı kimdir?|Carlo Collodi|Kemal Tahir|Hermann Hesse|Alexandre Dumas
"Heidi" adlı eserin yazarı kimdir?|Johanna Spyri|Albert Camus|Emily Brontë|Jonathan Swift
"Pippi Uzunçorap" adlı eserin yazarı kimdir?|Astrid Lindgren|Nâzım Hikmet|William Golding|Cemal Süreya
"Charlie'nin Çikolata Fabrikası" adlı eserin yazarı kimdir?|Roald Dahl|Umberto Eco|Harper Lee|Fakir Baykurt
"Momo" adlı eserin yazarı kimdir?|Michael Ende|Peyami Safa|Ahmet Ümit|Roald Dahl
"Doğu Ekspresinde Cinayet" adlı eserin yazarı kimdir?|Agatha Christie|Frank Herbert|Namık Kemal|Cengiz Aytmatov
"Medyum (The Shining)" adlı eserin yazarı kimdir?|Stephen King|İvan Turgenyev|Virginia Woolf|Günter Grass
"Dune romanı" adlı eserin yazarı kimdir?|Frank Herbert|José Saramago|Yusuf Atılgan|Hüseyin Rahmi Gürpınar
"Vakıf" adlı eserin yazarı kimdir?|Isaac Asimov|Emily Brontë|Namık Kemal|Carlo Collodi
"İmkânsızın Şarkısı" adlı eserin yazarı kimdir?|Haruki Murakami|Alexandre Dumas|Adalet Ağaoğlu|Franz Kafka
"Uçurtma Avcısı" adlı eserin yazarı kimdir?|Khaled Hosseini|Jonathan Swift|Şemsettin Sami|J. D. Salinger
"Semerkant" adlı eserin yazarı kimdir?|Amin Maalouf|Şemsettin Sami|Sabahattin Ali|Günter Grass
"Kör Baykuş" adlı eserin yazarı kimdir?|Sadık Hidayet|Kemal Tahir|Şemsettin Sami|Dante
"Gün Olur Asra Bedel" adlı eserin yazarı kimdir?|Cengiz Aytmatov|Jules Verne|Khaled Hosseini|Günter Grass
"Kuzgun şiiri" adlı eserin yazarı kimdir?|Edgar Allan Poe|Charles Baudelaire|Ahmet Mithat Efendi|Fakir Baykurt
"Kötülük Çiçekleri" adlı eserin yazarı kimdir?|Charles Baudelaire|Aziz Nesin|Halide Edib Adıvar|Necip Fazıl Kısakürek
"İlyada" adlı eserin yazarı kimdir?|Homeros|Emily Brontë|Orhan Pamuk|Frank Herbert
"Gulliver'in Gezileri" adlı eserin yazarı kimdir?|Jonathan Swift|Yusuf Atılgan|Ahmed Arif|Ahmet Mithat Efendi
"Robinson Crusoe" adlı eserin yazarı kimdir?|Daniel Defoe|İhsan Oktay Anar|Isaac Asimov|Şemsettin Sami
Raskolnikov hangi eserin kahramanıdır?|Suç ve Ceza|Gurur ve Önyargı|Kürk Mantolu Madonna|Saatleri Ayarlama Enstitüsü
Jean Valjean hangi eserin kahramanıdır?|Sefiller|Çavdar Tarlasında Çocuklar|Vurun Kahpeye|Robinson Crusoe
Sancho Panza hangi eserin kahramanıdır?|Don Kişot|Tutunamayanlar|Vurun Kahpeye|Anayurt Oteli
Gregor Samsa hangi eserin kahramanıdır?|Dönüşüm|Bülbülü Öldürmek|Moby Dick|Araba Sevdası
Meursault hangi eserin kahramanıdır?|Yabancı|Sinekli Bakkal|1984|Bülbülü Öldürmek
Raif Efendi hangi eserin kahramanıdır?|Kürk Mantolu Madonna|Eylül|Moby Dick|Bülbülü Öldürmek
Hayri İrdal hangi eserin kahramanıdır?|Saatleri Ayarlama Enstitüsü|Aylak Adam|Şeker Portakalı|Denizler Altında Yirmi Bin Fersah
Selim Işık hangi eserin kahramanıdır?|Tutunamayanlar|Araba Sevdası|Sefiller|Aylak Adam
Bihter hangi eserin kahramanıdır?|Aşk-ı Memnu|Dönüşüm|Uğultulu Tepeler|1984
Feride hangi eserin kahramanıdır?|Çalıkuşu|Yabancı|Dönüşüm|Sinekli Bakkal
Zebercet hangi eserin kahramanıdır?|Anayurt Oteli|Denizler Altında Yirmi Bin Fersah|Fareler ve İnsanlar|Ağaca Tüneyen Baron
Bihruz Bey hangi eserin kahramanıdır?|Araba Sevdası|Sinekli Bakkal|Saatleri Ayarlama Enstitüsü|Çavdar Tarlasında Çocuklar
Winston Smith hangi eserin kahramanıdır?|1984|Aylak Adam|Bülbülü Öldürmek|Huzur
Kaptan Ahab hangi eserin kahramanıdır?|Moby Dick|Ağaca Tüneyen Baron|Tutunamayanlar|Şeker Portakalı
Heathcliff hangi eserin kahramanıdır?|Uğultulu Tepeler|Araba Sevdası|Huzur|Don Kişot
Mr. Darcy hangi eserin kahramanıdır?|Gurur ve Önyargı|Hayvan Çiftliği|Ağaca Tüneyen Baron|Simyacı
Scout Finch hangi eserin kahramanıdır?|Bülbülü Öldürmek|Notre Dame'ın Kamburu|Vurun Kahpeye|Üç Silahşörler
Lennie ve George hangi eserin kahramanıdır?|Fareler ve İnsanlar|Don Kişot|Ağaca Tüneyen Baron|Anayurt Oteli
Holden Caulfield hangi eserin kahramanıdır?|Çavdar Tarlasında Çocuklar|Gurur ve Önyargı|Tutunamayanlar|Eylül
Kaptan Nemo hangi eserin kahramanıdır?|Denizler Altında Yirmi Bin Fersah|Uğultulu Tepeler|Bülbülü Öldürmek|Eylül
D'Artagnan hangi eserin kahramanıdır?|Üç Silahşörler|Araba Sevdası|Suç ve Ceza|Tutunamayanlar
Quasimodo hangi eserin kahramanıdır?|Notre Dame'ın Kamburu|Araba Sevdası|Tutunamayanlar|Seksen Günde Devriâlem
Zezé hangi eserin kahramanıdır?|Şeker Portakalı|Aşk-ı Memnu|Denizler Altında Yirmi Bin Fersah|Anayurt Oteli
Çoban Santiago hangi eserin kahramanıdır?|Simyacı|Araba Sevdası|Denizler Altında Yirmi Bin Fersah|Şeker Portakalı
Aliye hangi eserin kahramanıdır?|Vurun Kahpeye|Fareler ve İnsanlar|Aşk-ı Memnu|Tutunamayanlar
Rabia hangi eserin kahramanıdır?|Sinekli Bakkal|Sefiller|Tutunamayanlar|Hayvan Çiftliği
Suad ile Necib hangi eserin kahramanıdır?|Eylül|Notre Dame'ın Kamburu|Araba Sevdası|1984
C. adlı işsiz güçsüz adam hangi eserin kahramanıdır?|Aylak Adam|Define Adası|Suç ve Ceza|Denizler Altında Yirmi Bin Fersah
Cuma hangi eserin kahramanıdır?|Robinson Crusoe|Eylül|Saatleri Ayarlama Enstitüsü|Şeker Portakalı
Uzun John Silver hangi eserin kahramanıdır?|Define Adası|Bülbülü Öldürmek|Vurun Kahpeye|Çavdar Tarlasında Çocuklar
Mümtaz ile Nuran hangi eserin kahramanıdır?|Huzur|Tutunamayanlar|Vurun Kahpeye|Denizler Altında Yirmi Bin Fersah
Napoleon adlı domuz hangi eserin kahramanıdır?|Hayvan Çiftliği|Şeker Portakalı|Çalıkuşu|Yabancı
Phileas Fogg hangi eserin kahramanıdır?|Seksen Günde Devriâlem|Don Kişot|Moby Dick|Aşk-ı Memnu
Baron Cosimo hangi eserin kahramanıdır?|Ağaca Tüneyen Baron|Denizler Altında Yirmi Bin Fersah|Gurur ve Önyargı|Kürk Mantolu Madonna
Edebiyatta "Trajedi" ne demektir?|acıklı sonla biten oyun|aşkı konu alan divan şiiri|eserin son bölümü|ölenin ardından yazılan divan şiiri
Edebiyatta "Haiku" ne demektir?|üç dizelik Japon şiiri|yergi şiiri|dize sonu ses benzerliği|tek kişinin konuşması
Edebiyatta "Mahlas" ne demektir?|şairin takma adı|karanlık gelecek kurgusu|abartma sanatı|bebek uyutmak için söylenen ezgili söz
Edebiyatta "Fabl" ne demektir?|kahramanı hayvan olan öğretici öykü|ölenin ardından yazılan divan şiiri|iki dizelik birim|tek kişinin konuşması
Edebiyatta "Kafiye" ne demektir?|dize sonu ses benzerliği|eserin son bölümü|dört dizelik halk şiiri|benzetme sanatı
Edebiyatta "Aruz" ne demektir?|hecelerin uzunluğuna dayanan ölçü|karanlık gelecek kurgusu|acıklı sonla biten oyun|üç dizelik Japon şiiri
Edebiyatta "Gazel" ne demektir?|aşkı konu alan divan şiiri|tek kişinin konuşması|gazetede bölüm bölüm yayımlama|abartma sanatı
Edebiyatta "Kaside" ne demektir?|birini övmek için yazılan divan şiiri|yergi şiiri|dört dizelik halk şiiri|insan dışı varlığa insan özelliği verme
Edebiyatta "Mersiye" ne demektir?|ölenin ardından yazılan divan şiiri|on dört dizelik Batı şiiri|şairin takma adı|seçme eserler kitabı
Edebiyatta "Hiciv" ne demektir?|yergi şiiri|kusursuz toplum tasarımı|şairin takma adı|hecelerin uzunluğuna dayanan ölçü
Edebiyatta "Mesnevi (biçim olarak)" ne demektir?|her beyti kendi içinde uyaklı uzun şiir|ölenin ardından yazılan divan şiiri|üç dizelik Japon şiiri|sözü hem gerçek hem mecaz anlamda kullanma
Edebiyatta "Mani" ne demektir?|dört dizelik halk şiiri|iki dizelik birim|her beyti kendi içinde uyaklı uzun şiir|birini övmek için yazılan divan şiiri
Edebiyatta "Ninni" ne demektir?|bebek uyutmak için söylenen ezgili söz|on dört dizelik Batı şiiri|iki dizelik birim|seçme eserler kitabı
Edebiyatta "Ağıt" ne demektir?|ölenin ardından söylenen halk şiiri|karşıt kavramları bir arada kullanma|tek kişinin konuşması|gazetede bölüm bölüm yayımlama
Edebiyatta "Destan" ne demektir?|kahramanlık anlatan uzun şiir|insan dışı varlığa insan özelliği verme|kişinin kendi yaşamını yazması|birini övmek için yazılan divan şiiri
Edebiyatta "Biyografi" ne demektir?|bir kişinin yaşam öyküsü|kusursuz toplum tasarımı|ölenin ardından yazılan divan şiiri|ölenin ardından söylenen halk şiiri
Edebiyatta "Otobiyografi" ne demektir?|kişinin kendi yaşamını yazması|benzetme sanatı|aşkı konu alan divan şiiri|karşıt kavramları bir arada kullanma
Edebiyatta "Mübalağa" ne demektir?|abartma sanatı|benzetme sanatı|karşıt kavramları bir arada kullanma|hecelerin uzunluğuna dayanan ölçü
Edebiyatta "Teşbih" ne demektir?|benzetme sanatı|tek kişinin konuşması|acıklı sonla biten oyun|gazetede bölüm bölüm yayımlama
Edebiyatta "Teşhis" ne demektir?|insan dışı varlığa insan özelliği verme|gazetede bölüm bölüm yayımlama|üç dizelik Japon şiiri|acıklı sonla biten oyun
Edebiyatta "Tezat" ne demektir?|karşıt kavramları bir arada kullanma|eserin ön bölümü|dört dizelik halk şiiri|bir kişinin yaşam öyküsü
Edebiyatta "Kinaye" ne demektir?|sözü hem gerçek hem mecaz anlamda kullanma|benzetme sanatı|tek kişinin konuşması|dört dizelik halk şiiri
Edebiyatta "Distopya" ne demektir?|karanlık gelecek kurgusu|dize sonu ses benzerliği|bir kişinin yaşam öyküsü|seçme eserler kitabı
Edebiyatta "Ütopya" ne demektir?|kusursuz toplum tasarımı|her beyti kendi içinde uyaklı uzun şiir|tek kişinin konuşması|insan dışı varlığa insan özelliği verme
Edebiyatta "Monolog" ne demektir?|tek kişinin konuşması|karanlık gelecek kurgusu|on dört dizelik Batı şiiri|şairin takma adı
Edebiyatta "Epilog" ne demektir?|eserin son bölümü|benzetme sanatı|üç dizelik Japon şiiri|karanlık gelecek kurgusu
Edebiyatta "Prolog" ne demektir?|eserin ön bölümü|iki dizelik birim|on dört dizelik Batı şiiri|kahramanı hayvan olan öğretici öykü
Edebiyatta "Tefrika" ne demektir?|gazetede bölüm bölüm yayımlama|insan dışı varlığa insan özelliği verme|karşıt kavramları bir arada kullanma|on dört dizelik Batı şiiri
Edebiyatta "Antoloji" ne demektir?|seçme eserler kitabı|yergi şiiri|her beyti kendi içinde uyaklı uzun şiir|karşıt kavramları bir arada kullanma
Edebiyatta "Beyit" ne demektir?|iki dizelik birim|bir kişinin yaşam öyküsü|seçme eserler kitabı|kişinin kendi yaşamını yazması
Edebiyatta "Sone" ne demektir?|on dört dizelik Batı şiiri|bebek uyutmak için söylenen ezgili söz|karanlık gelecek kurgusu|dört dizelik halk şiiri
Gabriel García Márquez hangi ülkenin yazarıdır?|Kolombiya|Danimarka|Nijerya|Güney Afrika
Haruki Murakami hangi ülkenin yazarıdır?|Japonya|Portekiz|Brezilya|Meksika
Jorge Luis Borges hangi ülkenin yazarıdır?|Arjantin|Kolombiya|Güney Afrika|İran
Pablo Neruda hangi ülkenin yazarıdır?|Şili|Brezilya|Nijerya|Kanada
Milan Kundera hangi ülkenin yazarıdır?|Çekya|Portekiz|Arnavutluk|Hindistan
Orhan Pamuk hangi ülkenin yazarıdır?|Türkiye|Meksika|Brezilya|Mısır
José Saramago hangi ülkenin yazarıdır?|Portekiz|Kolombiya|Japonya|Yugoslavya
Necip Mahfuz hangi ülkenin yazarıdır?|Mısır|Portekiz|Güney Afrika|Arjantin
Chinua Achebe hangi ülkenin yazarıdır?|Nijerya|Norveç|Kanada|Arjantin
Margaret Atwood hangi ülkenin yazarıdır?|Kanada|Meksika|Mısır|Güney Afrika
Mario Vargas Llosa hangi ülkenin yazarıdır?|Peru|Uruguay|Şili|Kanada
Octavio Paz hangi ülkenin yazarıdır?|Meksika|Arnavutluk|Polonya|Arjantin
Rabindranath Tagore hangi ülkenin yazarıdır?|Hindistan|Yugoslavya|Türkiye|Şili
Halil Cibran hangi ülkenin yazarıdır?|Lübnan|Şili|Güney Afrika|Japonya
Nikos Kazancakis hangi ülkenin yazarıdır?|Yunanistan|Danimarka|Peru|Uruguay
İvo Andriç hangi ülkenin yazarıdır?|Yugoslavya|Şili|Norveç|Polonya
İsmail Kadare hangi ülkenin yazarıdır?|Arnavutluk|Norveç|Uruguay|İsveç
Knut Hamsun hangi ülkenin yazarıdır?|Norveç|Arnavutluk|İran|Uruguay
Hans Christian Andersen hangi ülkenin yazarıdır?|Danimarka|Arjantin|Uruguay|Nijerya
Paulo Coelho hangi ülkenin yazarıdır?|Brezilya|İsveç|Güney Afrika|Lübnan
Selma Lagerlöf hangi ülkenin yazarıdır?|İsveç|Japonya|Türkiye|Şili
J. M. Coetzee hangi ülkenin yazarıdır?|Güney Afrika|Polonya|Brezilya|Yugoslavya
Wisława Szymborska hangi ülkenin yazarıdır?|Polonya|Danimarka|Norveç|Çekya
Forugh Ferruhzad hangi ülkenin yazarıdır?|İran|Nijerya|Kanada|Türkiye
Eduardo Galeano hangi ülkenin yazarıdır?|Uruguay|Şili|Meksika|Çekya`,
"Mitoloji": `
Yunan mitolojisinde Zeus neyin tanrısı ya da tanrıçasıdır?|gökyüzünün|gençliğin|şansın|nifakın
Yunan mitolojisinde Poseidon neyin tanrısı ya da tanrıçasıdır?|denizlerin|rüyaların|bilgeliğin|yeraltının
Yunan mitolojisinde Hades neyin tanrısı ya da tanrıçasıdır?|yeraltının|şansın|uykunun|ayın
Yunan mitolojisinde Ares neyin tanrısı ya da tanrıçasıdır?|savaşın|intikamın|bilgeliğin|ayın
Yunan mitolojisinde Afrodit neyin tanrısı ya da tanrıçasıdır?|aşkın ve güzelliğin|gökkuşağının|savaşın|şafağın
Yunan mitolojisinde Athena neyin tanrısı ya da tanrıçasıdır?|bilgeliğin|güneşin|şafağın|evliliğin
Yunan mitolojisinde Artemis neyin tanrısı ya da tanrıçasıdır?|avın|rüyaların|yeraltının|bilgeliğin
Yunan mitolojisinde Hephaistos neyin tanrısı ya da tanrıçasıdır?|ateşin ve demirciliğin|evliliğin|yeraltının|güneşin
Yunan mitolojisinde Hermes neyin tanrısı ya da tanrıçasıdır?|ticaretin ve habercilerin/habercilerin|güneşin|intikamın|ateşin ve demirciliğin
Yunan mitolojisinde Dionysos neyin tanrısı ya da tanrıçasıdır?|şarabın|avın|şansın|şafağın
Yunan mitolojisinde Demeter neyin tanrısı ya da tanrıçasıdır?|tarımın|zaferin|gençliğin|şafağın
Yunan mitolojisinde Hera neyin tanrısı ya da tanrıçasıdır?|evliliğin|şafağın|hekimliğin|güneşin
Yunan mitolojisinde Hypnos neyin tanrısı ya da tanrıçasıdır?|uykunun|aşkın ve güzelliğin|gençliğin|gökkuşağının
Yunan mitolojisinde Thanatos neyin tanrısı ya da tanrıçasıdır?|ölümün|ayın|rüzgârların|ticaretin ve habercilerin
Yunan mitolojisinde Nike neyin tanrısı ya da tanrıçasıdır?|zaferin|rüyaların|intikamın|ölümün
Yunan mitolojisinde Nemesis neyin tanrısı ya da tanrıçasıdır?|intikamın|hekimliğin|zaferin|denizlerin
Yunan mitolojisinde Morpheus neyin tanrısı ya da tanrıçasıdır?|rüyaların|çobanların|ocağın|uykunun
Yunan mitolojisinde Tyche neyin tanrısı ya da tanrıçasıdır?|şansın|gökyüzünün|bilgeliğin|tarımın
Yunan mitolojisinde Eris neyin tanrısı ya da tanrıçasıdır?|nifakın/kavganın|gençliğin|şafağın|gökkuşağının
Yunan mitolojisinde İris neyin tanrısı ya da tanrıçasıdır?|gökkuşağının|şarabın|güneşin|intikamın
Yunan mitolojisinde Asklepios neyin tanrısı ya da tanrıçasıdır?|hekimliğin|zaferin|uykunun|çobanların
Yunan mitolojisinde Selene neyin tanrısı ya da tanrıçasıdır?|ayın|yeraltının|bilgeliğin|gökkuşağının
Yunan mitolojisinde Helios neyin tanrısı ya da tanrıçasıdır?|güneşin|rüzgârların|avın|bilgeliğin
Yunan mitolojisinde Eos neyin tanrısı ya da tanrıçasıdır?|şafağın|gökyüzünün|hekimliğin|bilgeliğin
Yunan mitolojisinde Pan neyin tanrısı ya da tanrıçasıdır?|çobanların|ateşin ve demirciliğin|uykunun|intikamın
Yunan mitolojisinde Hestia neyin tanrısı ya da tanrıçasıdır?|ocağın|savaşın|rüzgârların|şansın
Yunan mitolojisinde Aiolos neyin tanrısı ya da tanrıçasıdır?|rüzgârların|güneşin|nifakın|zaferin
Yunan mitolojisinde Hebe neyin tanrısı ya da tanrıçasıdır?|gençliğin|avın|ayın|evliliğin
Yunan tanrısı Zeus Roma mitolojisinde hangi adla anılır?|Jüpiter|Mars|Victoria|Merkür
Yunan tanrısı Poseidon Roma mitolojisinde hangi adla anılır?|Neptün|Satürn|Diana|Bacchus
Yunan tanrısı Ares Roma mitolojisinde hangi adla anılır?|Mars|Venüs|Vulcanus|Vesta
Yunan tanrısı Afrodit Roma mitolojisinde hangi adla anılır?|Venüs|Cupido|Plüton|Neptün
Yunan tanrısı Hermes Roma mitolojisinde hangi adla anılır?|Merkür|Mars|Ceres|Venüs
Yunan tanrısı Hades Roma mitolojisinde hangi adla anılır?|Plüton|Ceres|Juno|Merkür
Yunan tanrısı Kronos Roma mitolojisinde hangi adla anılır?|Satürn|Vesta|Cupido|Mars
Yunan tanrısı Athena Roma mitolojisinde hangi adla anılır?|Minerva|Cupido|Vesta|Merkür
Yunan tanrısı Artemis Roma mitolojisinde hangi adla anılır?|Diana|Neptün|Mars|Satürn
Yunan tanrısı Hera Roma mitolojisinde hangi adla anılır?|Juno|Ceres|Bacchus|Minerva
Yunan tanrısı Hephaistos Roma mitolojisinde hangi adla anılır?|Vulcanus|Minerva|Cupido|Mars
Yunan tanrısı Dionysos Roma mitolojisinde hangi adla anılır?|Bacchus|Juno|Jüpiter|Plüton
Yunan tanrısı Eros Roma mitolojisinde hangi adla anılır?|Cupido|Merkür|Bacchus|Mars
Yunan tanrısı Demeter Roma mitolojisinde hangi adla anılır?|Ceres|Venüs|Minerva|Victoria
Yunan tanrısı Hestia Roma mitolojisinde hangi adla anılır?|Vesta|Plüton|Vulcanus|Satürn
Yunan tanrısı Nike Roma mitolojisinde hangi adla anılır?|Victoria|Minerva|Diana|Jüpiter
Mitolojide Medusa kimdir ya da nedir?|saçları yılan olan kadın|şarkılarıyla denizcileri çeken yaratıklar|altın saklayan küçük İrlanda cini|kadın yüzlü yırtıcı kuş
Mitolojide Minotor kimdir ya da nedir?|boğa başlı insan|kadın yüzlü yırtıcı kuş|ölüleri nehirden geçiren kayıkçı|bakışıyla öldüren yılan
Mitolojide Pegasus kimdir ya da nedir?|kanatlı at|yüz gözlü dev|keçilerin kanını emdiği söylenen yaratık|tek gözlü dev
Mitolojide Kerberos kimdir ya da nedir?|yeraltının üç başlı köpeği|kadın yüzlü yırtıcı kuş|bakışıyla öldüren yılan|ıssız yerlerde dolaşan dev cin
Mitolojide Kentaur kimdir ya da nedir?|yarı at yarı insan|bilgeliğiyle ünlü İran efsane kuşu|yüz gözlü dev|yeraltının üç başlı köpeği
Mitolojide Kiklop kimdir ya da nedir?|tek gözlü dev|ıssız yerlerde dolaşan dev cin|keçilerin kanını emdiği söylenen yaratık|keçi ayaklı orman yaratığı
Mitolojide Sirenler kimdir ya da nedir?|şarkılarıyla denizcileri çeken yaratıklar|keçi ayaklı orman yaratığı|kesilen başının yerine yenisi çıkan yılan|keçilerin kanını emdiği söylenen yaratık
Mitolojide Hydra kimdir ya da nedir?|kesilen başının yerine yenisi çıkan yılan|ıssız yerlerde dolaşan dev cin|yeraltının üç başlı köpeği|Japon nehirlerinin kaplumbağa benzeri cini
Mitolojide Grifon kimdir ya da nedir?|aslan gövdeli kartal başlı yaratık|çok kuyruklu Japon tilkisi|dolunayda dönüşen insan|bilmece soran aslan gövdeli yaratık
Mitolojide Sfenks kimdir ya da nedir?|bilmece soran aslan gövdeli yaratık|yarı yılan yarı kadın bilge|kesilen başının yerine yenisi çıkan yılan|dokuz ilham perisi
Mitolojide Anka kuşu kimdir ya da nedir?|küllerinden doğan kuş|ölüleri nehirden geçiren kayıkçı|dokuz ilham perisi|aslan, keçi ve yılan karışımı canavar
Mitolojide Satir kimdir ya da nedir?|keçi ayaklı orman yaratığı|kesilen başının yerine yenisi çıkan yılan|boğa başlı insan|uykuda göğse çöken varlık
Mitolojide Kimera kimdir ya da nedir?|aslan, keçi ve yılan karışımı canavar|ölümü haber veren çığlık atan kadın ruh|keçi ayaklı orman yaratığı|küllerinden doğan kuş
Mitolojide Harpya kimdir ya da nedir?|kadın yüzlü yırtıcı kuş|şarkılarıyla denizcileri çeken yaratıklar|dokuz ilham perisi|Dede Korkut'taki tek gözlü dev
Mitolojide Basilisk kimdir ya da nedir?|bakışıyla öldüren yılan|gemileri batıran dev deniz canavarı|yüz gözlü dev|altın saklayan küçük İrlanda cini
Mitolojide Kraken kimdir ya da nedir?|gemileri batıran dev deniz canavarı|küllerinden doğan kuş|aslan, keçi ve yılan karışımı canavar|yarı yılan yarı kadın bilge
Mitolojide Şahmeran kimdir ya da nedir?|yarı yılan yarı kadın bilge|çamurdan yapılıp canlandırılan varlık|bilgeliğiyle ünlü İran efsane kuşu|şarkılarıyla denizcileri çeken yaratıklar
Mitolojide Tepegöz kimdir ya da nedir?|Dede Korkut'taki tek gözlü dev|ölüleri nehirden geçiren kayıkçı|uykuda göğse çöken varlık|dolunayda dönüşen insan
Mitolojide Banshee kimdir ya da nedir?|ölümü haber veren çığlık atan kadın ruh|küllerinden doğan kuş|yarı at yarı insan|Himalayalar'ın karlı canavarı
Mitolojide Kurt adam kimdir ya da nedir?|dolunayda dönüşen insan|bakışıyla öldüren yılan|kesilen başının yerine yenisi çıkan yılan|Dede Korkut'taki tek gözlü dev
Mitolojide Golem kimdir ya da nedir?|çamurdan yapılıp canlandırılan varlık|savaşçı kadınlar topluluğu|Japon nehirlerinin kaplumbağa benzeri cini|aslan gövdeli kartal başlı yaratık
Mitolojide Leprikon kimdir ya da nedir?|altın saklayan küçük İrlanda cini|Japon nehirlerinin kaplumbağa benzeri cini|savaşçı kadınlar topluluğu|şarkılarıyla denizcileri çeken yaratıklar
Mitolojide Yeti kimdir ya da nedir?|Himalayalar'ın karlı canavarı|Japon nehirlerinin kaplumbağa benzeri cini|ölüleri nehirden geçiren kayıkçı|boğa başlı insan
Mitolojide Chupacabra kimdir ya da nedir?|keçilerin kanını emdiği söylenen yaratık|Dede Korkut'taki tek gözlü dev|ölen savaşçıları seçen kadınlar|dolunayda dönüşen insan
Mitolojide Kappa kimdir ya da nedir?|Japon nehirlerinin kaplumbağa benzeri cini|savaşçı kadınlar topluluğu|yeraltının üç başlı köpeği|keçi ayaklı orman yaratığı
Mitolojide Kitsune kimdir ya da nedir?|çok kuyruklu Japon tilkisi|keçi ayaklı orman yaratığı|Himalayalar'ın karlı canavarı|bilgeliğiyle ünlü İran efsane kuşu
Mitolojide Valkürler kimdir ya da nedir?|ölen savaşçıları seçen kadınlar|bilgeliğiyle ünlü İran efsane kuşu|ıssız yerlerde dolaşan dev cin|kader ipliğini eğiren üç kadın
Mitolojide Charon kimdir ya da nedir?|ölüleri nehirden geçiren kayıkçı|altın saklayan küçük İrlanda cini|bilgeliğiyle ünlü İran efsane kuşu|ölen savaşçıları seçen kadınlar
Mitolojide Moiralar kimdir ya da nedir?|kader ipliğini eğiren üç kadın|ölüleri nehirden geçiren kayıkçı|dokuz ilham perisi|savaşçı kadınlar topluluğu
Mitolojide Musalar kimdir ya da nedir?|dokuz ilham perisi|dolunayda dönüşen insan|çok kuyruklu Japon tilkisi|yüz gözlü dev
Mitolojide Amazonlar kimdir ya da nedir?|savaşçı kadınlar topluluğu|tek gözlü dev|kanatlı at|ölen savaşçıları seçen kadınlar
Mitolojide Argos kimdir ya da nedir?|yüz gözlü dev|Himalayalar'ın karlı canavarı|kanatlı at|kesilen başının yerine yenisi çıkan yılan
Mitolojide Karabasan kimdir ya da nedir?|uykuda göğse çöken varlık|kanatlı at|ölen savaşçıları seçen kadınlar|kader ipliğini eğiren üç kadın
Mitolojide Gulyabani kimdir ya da nedir?|ıssız yerlerde dolaşan dev cin|uykuda göğse çöken varlık|Himalayalar'ın karlı canavarı|bilgeliğiyle ünlü İran efsane kuşu
Mitolojide Simurg kimdir ya da nedir?|bilgeliğiyle ünlü İran efsane kuşu|yarı at yarı insan|bilmece soran aslan gövdeli yaratık|boğa başlı insan
Mitolojide Atlas neyiyle bilinir?|gökyüzünü sırtında taşımasıyla|ölümsüzlük otunu aramasıyla|on iki göreviyle|bilmeden babasını öldürmesiyle
Mitolojide Sisifos neyiyle bilinir?|kayayı sonsuza dek tepeye itmesiyle|kendi yansımasına âşık olmasıyla|dokunduğunu altına çevirmesiyle|Pegasus'a binmesiyle
Mitolojide Prometheus neyiyle bilinir?|ateşi insanlara vermesiyle|altın postu aramasıyla|labirenti inşa etmesiyle|on yıl süren eve dönüş yolculuğuyla
Mitolojide Narkissos neyiyle bilinir?|kendi yansımasına âşık olmasıyla|altın postu aramasıyla|labirenti inşa etmesiyle|gökyüzünü sırtında taşımasıyla
Mitolojide Midas neyiyle bilinir?|dokunduğunu altına çevirmesiyle|gökyüzünü sırtında taşımasıyla|yaptığı heykele âşık olmasıyla|tek zayıf yeri olan topuğuyla
Mitolojide İkaros neyiyle bilinir?|balmumu kanatlarla güneşe yaklaşmasıyla|karısını kurtarmak için yeraltına inmesiyle|uzanamadığı su ve meyveyle cezalandırılmasıyla|yoksulken tanrıları ağırlamalarıyla
Mitolojide Pandora neyiyle bilinir?|kötülüklerin saklı olduğu kutuyu açmasıyla|boğa kılığındaki Zeus'un kaçırmasıyla|yalnızca duyduğu son sözü yineleyebilmesiyle|tek zayıf yeri olan topuğuyla
Mitolojide Akhilleus neyiyle bilinir?|tek zayıf yeri olan topuğuyla|karısını kurtarmak için yeraltına inmesiyle|labirenti inşa etmesiyle|yaptığı heykele âşık olmasıyla
Mitolojide Herakles neyiyle bilinir?|on iki göreviyle|Medusa'nın başını kesmesiyle|yalnızca duyduğu son sözü yineleyebilmesiyle|büyücülüğüyle
Mitolojide Orpheus neyiyle bilinir?|karısını kurtarmak için yeraltına inmesiyle|labirenti inşa etmesiyle|altın postu aramasıyla|boğa kılığındaki Zeus'un kaçırmasıyla
Mitolojide Tantalos neyiyle bilinir?|uzanamadığı su ve meyveyle cezalandırılmasıyla|bilmeden babasını öldürmesiyle|örümceğe dönüştürülmesiyle|on iki göreviyle
Mitolojide Theseus neyiyle bilinir?|Minotor'u öldürmesiyle|ateşi insanlara vermesiyle|kayayı sonsuza dek tepeye itmesiyle|yoksulken tanrıları ağırlamalarıyla
Mitolojide Perseus neyiyle bilinir?|Medusa'nın başını kesmesiyle|ateşi insanlara vermesiyle|kayayı sonsuza dek tepeye itmesiyle|dokunduğunu altına çevirmesiyle
Mitolojide Odysseus neyiyle bilinir?|on yıl süren eve dönüş yolculuğuyla|kurda dönüştürülmesiyle|Minotor'u öldürmesiyle|balmumu kanatlarla güneşe yaklaşmasıyla
Mitolojide Penelope neyiyle bilinir?|dokuduğunu her gece sökmesiyle|Pegasus'a binmesiyle|defne ağacına dönüşmesiyle|doğru kehanetlerine kimsenin inanmamasıyla
Mitolojide Kassandra neyiyle bilinir?|doğru kehanetlerine kimsenin inanmamasıyla|kayayı sonsuza dek tepeye itmesiyle|dokunduğunu altına çevirmesiyle|büyücülüğüyle
Mitolojide Ekho neyiyle bilinir?|yalnızca duyduğu son sözü yineleyebilmesiyle|gökyüzünü sırtında taşımasıyla|karısını kurtarmak için yeraltına inmesiyle|kendi yansımasına âşık olmasıyla
Mitolojide Daidalos neyiyle bilinir?|labirenti inşa etmesiyle|yalnızca duyduğu son sözü yineleyebilmesiyle|boğa kılığındaki Zeus'un kaçırmasıyla|dişi kurt tarafından emzirilmeleriyle
Mitolojide Oidipus neyiyle bilinir?|bilmeden babasını öldürmesiyle|Medusa'nın başını kesmesiyle|tek zayıf yeri olan topuğuyla|Pegasus'a binmesiyle
Mitolojide Pygmalion neyiyle bilinir?|yaptığı heykele âşık olmasıyla|uzanamadığı su ve meyveyle cezalandırılmasıyla|balmumu kanatlarla güneşe yaklaşmasıyla|Minotor'u öldürmesiyle
Mitolojide Arakhne neyiyle bilinir?|örümceğe dönüştürülmesiyle|kendi yansımasına âşık olmasıyla|boğa kılığındaki Zeus'un kaçırmasıyla|karısını kurtarmak için yeraltına inmesiyle
Mitolojide Paris neyiyle bilinir?|altın elmayı Afrodit'e vermesiyle|yoksulken tanrıları ağırlamalarıyla|büyücülüğüyle|defne ağacına dönüşmesiyle
Mitolojide İason neyiyle bilinir?|altın postu aramasıyla|kendi yansımasına âşık olmasıyla|defne ağacına dönüşmesiyle|dokuduğunu her gece sökmesiyle
Mitolojide Persephone neyiyle bilinir?|yılın bir bölümünü yeraltında geçirmesiyle|büyücülüğüyle|labirenti inşa etmesiyle|yoksulken tanrıları ağırlamalarıyla
Mitolojide Romulus ve Remus neyiyle bilinir?|dişi kurt tarafından emzirilmeleriyle|yoksulken tanrıları ağırlamalarıyla|kurda dönüştürülmesiyle|uzanamadığı su ve meyveyle cezalandırılmasıyla
Mitolojide Europa neyiyle bilinir?|boğa kılığındaki Zeus'un kaçırmasıyla|on iki göreviyle|on yıl süren eve dönüş yolculuğuyla|kılıcı taştan çıkarmasıyla
Mitolojide Daphne neyiyle bilinir?|defne ağacına dönüşmesiyle|kılıcı taştan çıkarmasıyla|dişi kurt tarafından emzirilmeleriyle|altın postu aramasıyla
Mitolojide Kral Arthur neyiyle bilinir?|kılıcı taştan çıkarmasıyla|on yıl süren eve dönüş yolculuğuyla|büyücülüğüyle|dokunduğunu altına çevirmesiyle
Mitolojide Merlin neyiyle bilinir?|büyücülüğüyle|kayayı sonsuza dek tepeye itmesiyle|örümceğe dönüştürülmesiyle|uzanamadığı su ve meyveyle cezalandırılmasıyla
Mitolojide Gılgamış neyiyle bilinir?|ölümsüzlük otunu aramasıyla|kayayı sonsuza dek tepeye itmesiyle|yoksulken tanrıları ağırlamalarıyla|gökyüzünü sırtında taşımasıyla
Mitolojide Bellerophon neyiyle bilinir?|Pegasus'a binmesiyle|tek zayıf yeri olan topuğuyla|labirenti inşa etmesiyle|yılın bir bölümünü yeraltında geçirmesiyle
Mitolojide Lykaon neyiyle bilinir?|kurda dönüştürülmesiyle|bilmeden babasını öldürmesiyle|balmumu kanatlarla güneşe yaklaşmasıyla|kayayı sonsuza dek tepeye itmesiyle
Mitolojide Baukis ile Philemon neyiyle bilinir?|yoksulken tanrıları ağırlamalarıyla|altın elmayı Afrodit'e vermesiyle|yılın bir bölümünü yeraltında geçirmesiyle|altın postu aramasıyla
İskandinav mitolojisinde Odin kimdir ya da nedir?|tek gözlü baş tanrı|hilekâr tanrı|çekiçli gök gürültüsü tanrısı|insanların dünyası
İskandinav mitolojisinde Thor kimdir ya da nedir?|çekiçli gök gürültüsü tanrısı|Odin'in mızrağı|dünyanın bedeninden yaratıldığı ilk dev|tanrıların yurdu
İskandinav mitolojisinde Loki kimdir ya da nedir?|hilekâr tanrı|tanrıların yurdu|aşk ve bereket tanrıçası|elini kurda kaptıran tanrı
İskandinav mitolojisinde Freya kimdir ya da nedir?|aşk ve bereket tanrıçası|Odin'in kuzgunları|çekiçli gök gürültüsü tanrısı|elini kurda kaptıran tanrı
İskandinav mitolojisinde Mjölnir kimdir ya da nedir?|Thor'un çekici|tanrıların yurdu|insanların dünyası|ölen savaşçıların salonu
İskandinav mitolojisinde Valhalla kimdir ya da nedir?|ölen savaşçıların salonu|çekiçli gök gürültüsü tanrısı|dünyayı saran yılan|dev kurt
İskandinav mitolojisinde Yggdrasil kimdir ya da nedir?|dokuz dünyayı bağlayan ağaç|elini kurda kaptıran tanrı|sekiz bacaklı at|ölüler ülkesinin kraliçesi
İskandinav mitolojisinde Ragnarök kimdir ya da nedir?|tanrıların kıyameti|tanrıların bekçisi|tanrıların yurdu|Odin'in mızrağı
İskandinav mitolojisinde Fenrir kimdir ya da nedir?|dev kurt|hilekâr tanrı|ölüler ülkesinin kraliçesi|dünyanın bedeninden yaratıldığı ilk dev
İskandinav mitolojisinde Jörmungandr kimdir ya da nedir?|dünyayı saran yılan|dokuz dünyayı bağlayan ağaç|Thor'un çekici|ökse otuyla öldürülen tanrı
İskandinav mitolojisinde Sleipnir kimdir ya da nedir?|sekiz bacaklı at|çekiçli gök gürültüsü tanrısı|tanrıların kıyameti|dünyanın bedeninden yaratıldığı ilk dev
İskandinav mitolojisinde Hel kimdir ya da nedir?|ölüler ülkesinin kraliçesi|sekiz bacaklı at|tek gözlü baş tanrı|insanların dünyası
İskandinav mitolojisinde Heimdall kimdir ya da nedir?|tanrıların bekçisi|insanların dünyası|Odin'in kuzgunları|tanrıların kıyameti
İskandinav mitolojisinde Bifröst kimdir ya da nedir?|gökkuşağı köprüsü|tek gözlü baş tanrı|tanrıların yurdu|Odin'in mızrağı
İskandinav mitolojisinde Baldur kimdir ya da nedir?|ökse otuyla öldürülen tanrı|elini kurda kaptıran tanrı|dünyayı saran yılan|tanrıların yurdu
İskandinav mitolojisinde Asgard kimdir ya da nedir?|tanrıların yurdu|ölen savaşçıların salonu|dünyayı saran yılan|dev kurt
İskandinav mitolojisinde Midgard kimdir ya da nedir?|insanların dünyası|dünyanın bedeninden yaratıldığı ilk dev|elini kurda kaptıran tanrı|ölüler ülkesinin kraliçesi
İskandinav mitolojisinde Huginn ve Muninn kimdir ya da nedir?|Odin'in kuzgunları|Thor'un çekici|ölen savaşçıların salonu|ökse otuyla öldürülen tanrı
İskandinav mitolojisinde Tyr kimdir ya da nedir?|elini kurda kaptıran tanrı|hilekâr tanrı|tanrıların kıyameti|Thor'un çekici
İskandinav mitolojisinde Gungnir kimdir ya da nedir?|Odin'in mızrağı|dünyayı saran yılan|hilekâr tanrı|çekiçli gök gürültüsü tanrısı
İskandinav mitolojisinde Ymir kimdir ya da nedir?|dünyanın bedeninden yaratıldığı ilk dev|Odin'in mızrağı|tek gözlü baş tanrı|gökkuşağı köprüsü
Mısır mitolojisinde Ra kimdir?|güneş tanrısı|ölülerin yargıcı|kedi başlı tanrıça|ibis başlı yazı tanrısı
Mısır mitolojisinde Anubis kimdir?|çakal başlı mumyalama tanrısı|timsah başlı tanrı|inek boynuzlu sevinç tanrıçası|ölülerin yargıcı
Mısır mitolojisinde Osiris kimdir?|ölülerin yargıcı|büyü ve annelik tanrıçası|çöl ve kaos tanrısı|karanlığın dev yılanı
Mısır mitolojisinde İsis kimdir?|büyü ve annelik tanrıçası|çakal başlı mumyalama tanrısı|timsah başlı tanrı|karanlığın dev yılanı
Mısır mitolojisinde Horus kimdir?|şahin başlı gök tanrısı|karanlığın dev yılanı|gövdesiyle göğü oluşturan tanrıça|dişi aslan başlı savaş tanrıçası
Mısır mitolojisinde Seth kimdir?|çöl ve kaos tanrısı|günahkârların kalbini yiyen canavar|büyü ve annelik tanrıçası|şahin başlı gök tanrısı
Mısır mitolojisinde Thoth kimdir?|ibis başlı yazı tanrısı|bok böceği biçimli sabah güneşi|inek boynuzlu sevinç tanrıçası|şahin başlı gök tanrısı
Mısır mitolojisinde Bastet kimdir?|kedi başlı tanrıça|dişi aslan başlı savaş tanrıçası|güneş tanrısı|bok böceği biçimli sabah güneşi
Mısır mitolojisinde Sobek kimdir?|timsah başlı tanrı|karanlığın dev yılanı|kedi başlı tanrıça|bok böceği biçimli sabah güneşi
Mısır mitolojisinde Apophis kimdir?|karanlığın dev yılanı|kedi başlı tanrıça|çöl ve kaos tanrısı|şahin başlı gök tanrısı
Mısır mitolojisinde Hathor kimdir?|inek boynuzlu sevinç tanrıçası|bok böceği biçimli sabah güneşi|ibis başlı yazı tanrısı|çakal başlı mumyalama tanrısı
Mısır mitolojisinde Sekhmet kimdir?|dişi aslan başlı savaş tanrıçası|timsah başlı tanrı|büyü ve annelik tanrıçası|çöl ve kaos tanrısı
Mısır mitolojisinde Ammit kimdir?|günahkârların kalbini yiyen canavar|çakal başlı mumyalama tanrısı|büyü ve annelik tanrıçası|gövdesiyle göğü oluşturan tanrıça
Mısır mitolojisinde Khepri kimdir?|bok böceği biçimli sabah güneşi|ibis başlı yazı tanrısı|çöl ve kaos tanrısı|karanlığın dev yılanı
Mısır mitolojisinde Nut kimdir?|gövdesiyle göğü oluşturan tanrıça|şahin başlı gök tanrısı|kedi başlı tanrıça|timsah başlı tanrı
Türk mitolojisi ve halk inancında Umay Ana nedir?|çocukları koruyan tanrıça|kuru çayda köprüden geçenden para alan kişi|demir dağ eritilerek çıkılan vadi|yer ile göğü birleştiren ağaç
Türk mitolojisi ve halk inancında Erlik Han nedir?|yeraltının efendisi|iyilik ve gökyüzü tanrısı|soyu türeten dişi kurt|efsanevi yırtıcı kuş
Türk mitolojisi ve halk inancında Asena nedir?|soyu türeten dişi kurt|kışın dışarıda bekleyip soru soran varlık|yeraltının efendisi|kanatlı at
Türk mitolojisi ve halk inancında Kayra Han nedir?|en yüce yaratıcı|demir dağ eritilerek çıkılan vadi|yirmi dört boyun atası|güneşin geceyi yendiği kış bayramı
Türk mitolojisi ve halk inancında Ötüken nedir?|kutsal yurt sayılan orman|kuru çayda köprüden geçenden para alan kişi|çocukları koruyan tanrıça|iyilik ve gökyüzü tanrısı
Türk mitolojisi ve halk inancında Alkarısı nedir?|lohusalara musallat olan varlık|demir dağ eritilerek çıkılan vadi|en yüce yaratıcı|güneşin geceyi yendiği kış bayramı
Türk mitolojisi ve halk inancında Bay Ülgen nedir?|iyilik ve gökyüzü tanrısı|efsanevi yırtıcı kuş|kanatlı at|darda kalana yetişen ölümsüz kişi
Türk mitolojisi ve halk inancında Ergenekon nedir?|demir dağ eritilerek çıkılan vadi|yirmi dört boyun atası|güneşin geceyi yendiği kış bayramı|çocukları koruyan tanrıça
Türk mitolojisi ve halk inancında Tulpar nedir?|kanatlı at|efsanevi yırtıcı kuş|iyilik ve gökyüzü tanrısı|demir dağ eritilerek çıkılan vadi
Türk mitolojisi ve halk inancında Hızır nedir?|darda kalana yetişen ölümsüz kişi|soyu türeten dişi kurt|kışın dışarıda bekleyip soru soran varlık|yirmi dört boyun atası
Türk mitolojisi ve halk inancında Hıdırellez nedir?|baharın gelişini kutlayan gün|kanatlı at|yer ile göğü birleştiren ağaç|darda kalana yetişen ölümsüz kişi
Türk mitolojisi ve halk inancında Tuğrul kuşu nedir?|efsanevi yırtıcı kuş|kanatlı at|işini bitirmeyenlere kızan cadı|yeraltının efendisi
Türk mitolojisi ve halk inancında Ay Ata nedir?|ayı simgeleyen tanrı|yer ile göğü birleştiren ağaç|güneşin geceyi yendiği kış bayramı|iyilik ve gökyüzü tanrısı
Türk mitolojisi ve halk inancında Nardugan nedir?|güneşin geceyi yendiği kış bayramı|darda kalana yetişen ölümsüz kişi|işini bitirmeyenlere kızan cadı|soyu türeten dişi kurt
Türk mitolojisi ve halk inancında Congolos nedir?|kışın dışarıda bekleyip soru soran varlık|lohusalara musallat olan varlık|iyilik ve gökyüzü tanrısı|efsanevi yırtıcı kuş
Türk mitolojisi ve halk inancında Hayat Ağacı nedir?|yer ile göğü birleştiren ağaç|darda kalana yetişen ölümsüz kişi|iyilik ve gökyüzü tanrısı|çocukları koruyan tanrıça
Türk mitolojisi ve halk inancında Çarşamba Karısı nedir?|işini bitirmeyenlere kızan cadı|kanatlı at|kuru çayda köprüden geçenden para alan kişi|soyu türeten dişi kurt
Türk mitolojisi ve halk inancında Oğuz Kağan nedir?|yirmi dört boyun atası|kışın dışarıda bekleyip soru soran varlık|güneşin geceyi yendiği kış bayramı|kuru çayda köprüden geçenden para alan kişi
Türk mitolojisi ve halk inancında Deli Dumrul nedir?|kuru çayda köprüden geçenden para alan kişi|kışın dışarıda bekleyip soru soran varlık|güneşin geceyi yendiği kış bayramı|yer ile göğü birleştiren ağaç
Amaterasu hangi halkın mitolojisinde yer alır?|Japonların|Çinlilerin|Sümerlerin|Hinduların
Ganeşa hangi halkın mitolojisinde yer alır?|Hinduların|Friglerin|Azteklerin|Sümerlerin
Quetzalcóatl hangi halkın mitolojisinde yer alır?|Azteklerin|Çinlilerin|Polinezyalıların|Urartuların
Enki hangi halkın mitolojisinde yer alır?|Sümerlerin|Hinduların|Keltlerin|Hurriler ve Hititlerin
Marduk hangi halkın mitolojisinde yer alır?|Babillilerin|Hurriler ve Hititlerin|Kenanlıların|Azteklerin
Perun hangi halkın mitolojisinde yer alır?|Slavların|Finlerin|Mayaların|Kenanlıların
İnti hangi halkın mitolojisinde yer alır?|İnkaların|Hurriler ve Hititlerin|Aborjinlerin|Urartuların
Kukulkan hangi halkın mitolojisinde yer alır?|Mayaların|Polinezyalıların|Hurriler ve Hititlerin|Azteklerin
Teşup hangi halkın mitolojisinde yer alır?|Hurriler ve Hititlerin/Hititlerin|Çinlilerin|Babillilerin|Mayaların
Kybele hangi halkın mitolojisinde yer alır?|Friglerin|Keltlerin|İnkaların|Slavların
Haldi hangi halkın mitolojisinde yer alır?|Urartuların|Friglerin|Batı Afrikalıların|Finlerin
Baal hangi halkın mitolojisinde yer alır?|Kenanlıların|Keltlerin|Polinezyalıların|Mayaların
Ahura Mazda hangi halkın mitolojisinde yer alır?|Perslerin|Babillilerin|Urartuların|Slavların
Väinämöinen hangi halkın mitolojisinde yer alır?|Finlerin|Slavların|Sümerlerin|Hinduların
Cú Chulainn hangi halkın mitolojisinde yer alır?|Keltlerin/İrlandalıların|Hinduların|İnkaların|Friglerin
Maui hangi halkın mitolojisinde yer alır?|Polinezyalıların|Babillilerin|Hurriler ve Hititlerin|Aborjinlerin
Anansi hangi halkın mitolojisinde yer alır?|Batı Afrikalıların|Keltlerin|Japonların|Mayaların
Sun Wukong (Maymun Kral) hangi halkın mitolojisinde yer alır?|Çinlilerin|Batı Afrikalıların|Finlerin|Perslerin
Gökkuşağı Yılanı hangi halkın mitolojisinde yer alır?|Aborjinlerin|Polinezyalıların|Friglerin|İnkaların
Hint mitolojisinde Brahma kimdir?|yaratıcı tanrı|ateş tanrısı|yıldırım taşıyan tanrıların kralı|zenginlik tanrıçası
Hint mitolojisinde Vişnu kimdir?|koruyucu tanrı|Vişnu'nun bindiği dev kuş|fil başlı tanrı|yıldırım taşıyan tanrıların kralı
Hint mitolojisinde Şiva kimdir?|yok edici tanrı|ateş tanrısı|yaratıcı tanrı|flüt çalan mavi tenli tanrı
Hint mitolojisinde Ganeşa kimdir?|fil başlı tanrı|maymun tanrı|Vişnu'nun bindiği dev kuş|zenginlik tanrıçası
Hint mitolojisinde Kali kimdir?|zamanın ve yıkımın korkunç tanrıçası|Vişnu'nun bindiği dev kuş|bilgi ve sanat tanrıçası|ateş tanrısı
Hint mitolojisinde Hanuman kimdir?|maymun tanrı|koruyucu tanrı|Vişnu'nun bindiği dev kuş|yok edici tanrı
Hint mitolojisinde Lakşmi kimdir?|zenginlik tanrıçası|yaratıcı tanrı|koruyucu tanrı|yıldırım taşıyan tanrıların kralı
Hint mitolojisinde Saraswati kimdir?|bilgi ve sanat tanrıçası|zenginlik tanrıçası|flüt çalan mavi tenli tanrı|yaratıcı tanrı
Hint mitolojisinde İndra kimdir?|yıldırım taşıyan tanrıların kralı|maymun tanrı|koruyucu tanrı|zenginlik tanrıçası
Hint mitolojisinde Agni kimdir?|ateş tanrısı|zenginlik tanrıçası|maymun tanrı|bilgi ve sanat tanrıçası
Hint mitolojisinde Garuda kimdir?|Vişnu'nun bindiği dev kuş|koruyucu tanrı|maymun tanrı|yıldırım taşıyan tanrıların kralı
Hint mitolojisinde Krişna kimdir?|flüt çalan mavi tenli tanrı|zamanın ve yıkımın korkunç tanrıçası|koruyucu tanrı|ateş tanrısı
Truva Savaşı'nın çıkmasına neden olan kadın kimdir?|Helen|Kassandra|Penelope|Andromakhe
Yunan tanrılarının oturduğu dağ hangisidir?|Olimpos|İda|Etna|Parnassos
Yunan tanrılarının yiyeceği nedir?|ambrosia|bal|üzüm|manna
Büyük Ayı efsanesinde ayıya dönüştürülen kız kimdir?|Kallisto|İo|Leda|Daphne
Platon'un anlattığı batık ülke hangisidir?|Atlantis|Lemurya|Avalon|Mu
Güney Amerika'daki efsanevi altın şehir hangisidir?|El Dorado|Atlantis|Şangri-La|Timbuktu
Suyunu içene her şeyi unutturan ırmağın adı nedir?|Lethe|Styks|Nil|Akheron
Kral Arthur'un kılıcının adı nedir?|Excalibur|Durandal|Zülfikar|Gram`,
"Teknoloji": `
"CPU" kısaltması neyin kısaltmasıdır?|merkezî işlem birimi|sanal gerçeklik|uyarılmış ışınımla ışık güçlendirme|grafik değişim biçimi
"GPU" kısaltması neyin kısaltmasıdır?|grafik işlem birimi|spor amaçlı kullanım aracı|nesnelerin interneti|kilitlenmeyi önleyen fren sistemi
"RAM" kısaltması neyin kısaltmasıdır?|rastgele erişimli bellek|hızlı yanıt|kablosuz yerel ağ|otomatik para çekme makinesi
"USB" kısaltması neyin kısaltmasıdır?|evrensel seri veri yolu|kablosuz yerel ağ|katı hâl sürücüsü|grafik işlem birimi
"PDF" kısaltması neyin kısaltmasıdır?|taşınabilir belge biçimi|bilgisayar destekli tasarım|çok amaçlı sayısal disk|sıvı kristal ekran
"HTML" kısaltması neyin kısaltmasıdır?|hiper metin işaretleme dili|abone kimlik modülü|grafik değişim biçimi|spor amaçlı kullanım aracı
"URL" kısaltması neyin kısaltmasıdır?|tekdüzen kaynak bulucu|kilitlenmeyi önleyen fren sistemi|uyarılmış ışınımla ışık güçlendirme|optik karakter tanıma
"VPN" kısaltması neyin kısaltmasıdır?|sanal özel ağ|grafik değişim biçimi|kablosuz yerel ağ|kapalı devre televizyon
"GPS" kısaltması neyin kısaltmasıdır?|küresel konumlama sistemi|hiper metin işaretleme dili|bilgisayar destekli tasarım|evrensel seri veri yolu
"LED" kısaltması neyin kısaltmasıdır?|ışık yayan diyot|sanal özel ağ|uyarılmış ışınımla ışık güçlendirme|kablosuz yerel ağ
"LCD" kısaltması neyin kısaltmasıdır?|sıvı kristal ekran|çok amaçlı sayısal disk|radyoyla algılama ve menzil bulma|optik karakter tanıma
"SMS" kısaltması neyin kısaltmasıdır?|kısa mesaj hizmeti|sanal özel ağ|merkezî işlem birimi|spor amaçlı kullanım aracı
"SIM" kısaltması neyin kısaltmasıdır?|abone kimlik modülü|taşınabilir belge biçimi|artırılmış gerçeklik|küresel konumlama sistemi
"NFC" kısaltması neyin kısaltmasıdır?|yakın alan iletişimi|radyoyla algılama ve menzil bulma|kişisel kimlik numarası|tekdüzen kaynak bulucu
"DVD" kısaltması neyin kısaltmasıdır?|çok amaçlı sayısal disk|temel giriş çıkış sistemi|otomatik para çekme makinesi|kişisel kimlik numarası
"IoT" kısaltması neyin kısaltmasıdır?|nesnelerin interneti|kablosuz yerel ağ|kişisel kimlik numarası|otomatik para çekme makinesi
"AI" kısaltması neyin kısaltmasıdır?|yapay zekâ|internet protokolü|sanal gerçeklik|hiper metin işaretleme dili
"VR" kısaltması neyin kısaltmasıdır?|sanal gerçeklik|kapalı devre televizyon|kablosuz yerel ağ|sabit disk sürücüsü
"AR" kısaltması neyin kısaltmasıdır?|artırılmış gerçeklik|saniyedeki kare sayısı|optik karakter tanıma|grafik değişim biçimi
"SSD" kısaltması neyin kısaltmasıdır?|katı hâl sürücüsü|sıvı kristal ekran|tekdüzen kaynak bulucu|taşınabilir belge biçimi
"HDD" kısaltması neyin kısaltmasıdır?|sabit disk sürücüsü|grafik işlem birimi|uygulama programlama arayüzü|yakın alan iletişimi
"ATM" kısaltması neyin kısaltmasıdır?|otomatik para çekme makinesi|radyoyla algılama ve menzil bulma|ışık yayan diyot|yakın alan iletişimi
"OCR" kısaltması neyin kısaltmasıdır?|optik karakter tanıma|uyarılmış ışınımla ışık güçlendirme|evrensel seri veri yolu|rastgele erişimli bellek
"FPS (ekranda)" kısaltması neyin kısaltmasıdır?|saniyedeki kare sayısı|kişisel kimlik numarası|merkezî işlem birimi|hızlı yanıt
"DNS" kısaltması neyin kısaltmasıdır?|alan adı sistemi|merkezî işlem birimi|bilgisayar destekli tasarım|optik karakter tanıma
"WLAN" kısaltması neyin kısaltmasıdır?|kablosuz yerel ağ|insan ile bilgisayarı ayırma|otomatik para çekme makinesi|hızlı yanıt
"GIF" kısaltması neyin kısaltmasıdır?|grafik değişim biçimi|evrensel seri veri yolu|temel giriş çıkış sistemi|internet protokolü
"CCTV" kısaltması neyin kısaltmasıdır?|kapalı devre televizyon|sabit disk sürücüsü|kısa mesaj hizmeti|hiper metin işaretleme dili
"BIOS" kısaltması neyin kısaltmasıdır?|temel giriş çıkış sistemi|abone kimlik modülü|kısa mesaj hizmeti|merkezî işlem birimi
"API" kısaltması neyin kısaltmasıdır?|uygulama programlama arayüzü|alan adı sistemi|bilgisayar destekli tasarım|saniyedeki kare sayısı
"CAPTCHA" kısaltması neyin kısaltmasıdır?|insan ile bilgisayarı ayırma|hızlı yanıt|katı hâl sürücüsü|optik karakter tanıma
"LASER" kısaltması neyin kısaltmasıdır?|uyarılmış ışınımla ışık güçlendirme|grafik işlem birimi|rastgele erişimli bellek|hiper metin işaretleme dili
"RADAR" kısaltması neyin kısaltmasıdır?|radyoyla algılama ve menzil bulma|katı hâl sürücüsü|hiper metin işaretleme dili|tekdüzen kaynak bulucu
"CAD" kısaltması neyin kısaltmasıdır?|bilgisayar destekli tasarım|kişisel kimlik numarası|uygulama programlama arayüzü|merkezî işlem birimi
"IP" kısaltması neyin kısaltmasıdır?|internet protokolü|uyarılmış ışınımla ışık güçlendirme|otomatik para çekme makinesi|insan ile bilgisayarı ayırma
"PIN" kısaltması neyin kısaltmasıdır?|kişisel kimlik numarası|nesnelerin interneti|ışık yayan diyot|grafik değişim biçimi
"QR" kısaltması neyin kısaltmasıdır?|hızlı yanıt|bilgisayar destekli tasarım|nesnelerin interneti|abone kimlik modülü
"ABS (araçta)" kısaltması neyin kısaltmasıdır?|kilitlenmeyi önleyen fren sistemi|abone kimlik modülü|insan ile bilgisayarı ayırma|internet protokolü
"SUV" kısaltması neyin kısaltmasıdır?|spor amaçlı kullanım aracı|rastgele erişimli bellek|kablosuz yerel ağ|alan adı sistemi
Microsoft kim ya da kimler tarafından kuruldu?|Bill Gates ve Paul Allen|Nevzat Aydın|Jan Koum ve Brian Acton|Michael Dell
Apple kim ya da kimler tarafından kuruldu?|Steve Jobs, Steve Wozniak ve Ronald Wayne/Steve Jobs|Sidar Şahin|James Dyson|Bill Gates ve Paul Allen
Facebook kim ya da kimler tarafından kuruldu?|Mark Zuckerberg|Demet Mutlu|Jensen Huang ve arkadaşları|Daniel Ek ve Martin Lorentzon
Amazon kim ya da kimler tarafından kuruldu?|Jeff Bezos|Larry Ellison|Brian Chesky ve arkadaşları|Mark Zuckerberg
Google kim ya da kimler tarafından kuruldu?|Larry Page ve Sergey Brin|Jan Koum ve Brian Acton|Daniel Ek ve Martin Lorentzon|Reed Hastings ve Marc Randolph
SpaceX kim ya da kimler tarafından kuruldu?|Elon Musk|Larry Page ve Sergey Brin|Pavel Durov|Jensen Huang ve arkadaşları
Alibaba kim ya da kimler tarafından kuruldu?|Jack Ma|Jan Koum ve Brian Acton|Richard Branson|Elon Musk
Telegram kim ya da kimler tarafından kuruldu?|Pavel Durov|Akio Morita ve Masaru Ibuka|Jan Koum ve Brian Acton|Kevin Systrom ve Mike Krieger
Wikipedia kim ya da kimler tarafından kuruldu?|Jimmy Wales ve Larry Sanger|Jensen Huang ve arkadaşları|Michael Dell|Mark Zuckerberg
Linux çekirdeği projesi kim ya da kimler tarafından kuruldu?|Linus Torvalds|Kevin Systrom ve Mike Krieger|Jeff Bezos|Larry Ellison
Dell kim ya da kimler tarafından kuruldu?|Michael Dell|Reed Hastings ve Marc Randolph|Jeff Bezos|Daniel Ek ve Martin Lorentzon
Dyson kim ya da kimler tarafından kuruldu?|James Dyson|Sedat Kapanoğlu|Richard Branson|Steve Jobs, Steve Wozniak ve Ronald Wayne
Sony kim ya da kimler tarafından kuruldu?|Akio Morita ve Masaru Ibuka|Pavel Durov|Özdemir Bayraktar|Evan Spiegel ve arkadaşları
Baykar kim ya da kimler tarafından kuruldu?|Özdemir Bayraktar|Larry Ellison|Richard Branson|Jensen Huang ve arkadaşları
Ekşi Sözlük kim ya da kimler tarafından kuruldu?|Sedat Kapanoğlu|Steve Jobs, Steve Wozniak ve Ronald Wayne|Jimmy Wales ve Larry Sanger|Daniel Ek ve Martin Lorentzon
Yemeksepeti kim ya da kimler tarafından kuruldu?|Nevzat Aydın|Demet Mutlu|Michael Dell|Daniel Ek ve Martin Lorentzon
Peak Games kim ya da kimler tarafından kuruldu?|Sidar Şahin|Evan Spiegel ve arkadaşları|Demet Mutlu|Richard Branson
Trendyol kim ya da kimler tarafından kuruldu?|Demet Mutlu|Elon Musk|Nevzat Aydın|Brian Chesky ve arkadaşları
Netflix kim ya da kimler tarafından kuruldu?|Reed Hastings ve Marc Randolph|Soichiro Honda|Jack Ma|Jensen Huang ve arkadaşları
Airbnb kim ya da kimler tarafından kuruldu?|Brian Chesky ve arkadaşları|Reed Hastings ve Marc Randolph|Pavel Durov|Mark Zuckerberg
Oracle kim ya da kimler tarafından kuruldu?|Larry Ellison|Richard Branson|Brian Chesky ve arkadaşları|Jeff Bezos
WhatsApp kim ya da kimler tarafından kuruldu?|Jan Koum ve Brian Acton|Elon Musk|Kevin Systrom ve Mike Krieger|Richard Branson
Instagram kim ya da kimler tarafından kuruldu?|Kevin Systrom ve Mike Krieger|Nevzat Aydın|Reed Hastings ve Marc Randolph|Larry Ellison
Snapchat kim ya da kimler tarafından kuruldu?|Evan Spiegel ve arkadaşları|Michael Dell|Jeff Bezos|Akio Morita ve Masaru Ibuka
Spotify kim ya da kimler tarafından kuruldu?|Daniel Ek ve Martin Lorentzon|Larry Ellison|Demet Mutlu|Akio Morita ve Masaru Ibuka
Nvidia kim ya da kimler tarafından kuruldu?|Jensen Huang ve arkadaşları|Demet Mutlu|Steve Jobs, Steve Wozniak ve Ronald Wayne|Akio Morita ve Masaru Ibuka
Virgin kim ya da kimler tarafından kuruldu?|Richard Branson|Soichiro Honda|Jack Ma|James Dyson
Honda kim ya da kimler tarafından kuruldu?|Soichiro Honda|Travis Kalanick ve Garrett Camp|Michael Dell|Daniel Ek ve Martin Lorentzon
Uber kim ya da kimler tarafından kuruldu?|Travis Kalanick ve Garrett Camp|Sedat Kapanoğlu|Evan Spiegel ve arkadaşları|Elon Musk
Telefon kimin icadı ya da geliştirmesi olarak bilinir?|Alexander Graham Bell|László Bíró|Mihail Kalaşnikov|Karl Benz
Dinamit kimin icadı ya da geliştirmesi olarak bilinir?|Alfred Nobel|Martin Cooper|King C. Gillette|Guglielmo Marconi
Fonograf kimin icadı ya da geliştirmesi olarak bilinir?|Thomas Edison|James Watt|Tim Berners-Lee|İgor Sikorski
World Wide Web kimin icadı ya da geliştirmesi olarak bilinir?|Tim Berners-Lee|Alessandro Volta|Walter Hunt|Alexander Graham Bell
Buhar makinesinin geliştirilmiş hâli kimin icadı ya da geliştirmesi olarak bilinir?|James Watt|Ernő Rubik|Benjamin Franklin|Martin Cooper
Motorlu ilk uçak kimin icadı ya da geliştirmesi olarak bilinir?|Wright kardeşler|Louis Daguerre|Douglas Engelbart|Samuel Morse
Matbaa (Avrupa'da hareketli harfle) kimin icadı ya da geliştirmesi olarak bilinir?|Johannes Gutenberg|Aleksey Pajitnov|Douglas Engelbart|Wright kardeşler
Telsiz telgraf kimin icadı ya da geliştirmesi olarak bilinir?|Guglielmo Marconi|Ernő Rubik|Louis Daguerre|Johannes Gutenberg
Elektrik pili kimin icadı ya da geliştirmesi olarak bilinir?|Alessandro Volta|Thomas Edison|King C. Gillette|Elisha Otis
Seri üretim bandıyla Model T kimin icadı ya da geliştirmesi olarak bilinir?|Henry Ford|Elisha Otis|King C. Gillette|Guido van Rossum
Benzinli ilk otomobil kimin icadı ya da geliştirmesi olarak bilinir?|Karl Benz|Hans Lippershey|John Logie Baird|Rudolf Diesel
Dizel motor kimin icadı ya da geliştirmesi olarak bilinir?|Rudolf Diesel|Martin Cooper|Johannes Gutenberg|Tim Berners-Lee
Fotoğrafın ilk yaygın yöntemi kimin icadı ya da geliştirmesi olarak bilinir?|Louis Daguerre|Nils Bohlin|Alexander Graham Bell|Walter Hunt
Paratoner kimin icadı ya da geliştirmesi olarak bilinir?|Benjamin Franklin|Johannes Gutenberg|Thomas Edison|Alexander Graham Bell
Mors alfabesi kimin icadı ya da geliştirmesi olarak bilinir?|Samuel Morse|Louis Daguerre|Tim Berners-Lee|İgor Sikorski
Güvenli asansör kimin icadı ya da geliştirmesi olarak bilinir?|Elisha Otis|Spencer Silver|Henry Ford|Martin Cooper
Bilgisayar faresi kimin icadı ya da geliştirmesi olarak bilinir?|Douglas Engelbart|İgor Sikorski|Brendan Eich|Nils Bohlin
Tükenmez kalem kimin icadı ya da geliştirmesi olarak bilinir?|László Bíró|Mihail Kalaşnikov|Samuel Morse|Martin Cooper
Zekâ küpü kimin icadı ya da geliştirmesi olarak bilinir?|Ernő Rubik|King C. Gillette|László Bíró|Rudolf Diesel
Tetris kimin icadı ya da geliştirmesi olarak bilinir?|Aleksey Pajitnov|Brendan Eich|John Logie Baird|El-Cezerî
Helikopterin ilk seri üretilen tipi kimin icadı ya da geliştirmesi olarak bilinir?|İgor Sikorski|Guido van Rossum|Louis Daguerre|James Watt
Kalaşnikof tüfeği kimin icadı ya da geliştirmesi olarak bilinir?|Mihail Kalaşnikov|El-Cezerî|John Logie Baird|Benjamin Franklin
Emniyet kemeri (üç noktalı) kimin icadı ya da geliştirmesi olarak bilinir?|Nils Bohlin|Mihail Kalaşnikov|Charles Babbage|Louis Braille
Mikrodalga fırın kimin icadı ya da geliştirmesi olarak bilinir?|Percy Spencer|George de Mestral|James Watt|Nikola Tesla
Televizyonun ilk halka açık gösterimi kimin icadı ya da geliştirmesi olarak bilinir?|John Logie Baird|İgor Sikorski|Elisha Otis|El-Cezerî
Cırt cırt kimin icadı ya da geliştirmesi olarak bilinir?|George de Mestral|Ernő Rubik|Percy Spencer|El-Cezerî
Post-it yapışkanı kimin icadı ya da geliştirmesi olarak bilinir?|Spencer Silver|Samuel Morse|Benjamin Franklin|Percy Spencer
Sinematograf kimin icadı ya da geliştirmesi olarak bilinir?|Lumière kardeşler|Wright kardeşler|Alessandro Volta|Henry Ford
Cep telefonuyla ilk görüşme kimin icadı ya da geliştirmesi olarak bilinir?|Martin Cooper|Alan Turing|Spencer Silver|Percy Spencer
Modern dalış tüpü (Aqua-Lung) kimin icadı ya da geliştirmesi olarak bilinir?|Jacques Cousteau ve Émile Gagnan|Mihail Kalaşnikov|Martin Cooper|Guglielmo Marconi
Alternatif akım motoru kimin icadı ya da geliştirmesi olarak bilinir?|Nikola Tesla|Guido van Rossum|İgor Sikorski|James Watt
İlk bilgisayar programı kimin icadı ya da geliştirmesi olarak bilinir?|Ada Lovelace|Spencer Silver|Elisha Otis|Alfred Nobel
Analitik makine tasarımı kimin icadı ya da geliştirmesi olarak bilinir?|Charles Babbage|Spencer Silver|Guido van Rossum|Walter Hunt
Enigma'yı çözen Bombe makinesi kimin icadı ya da geliştirmesi olarak bilinir?|Alan Turing|Johannes Gutenberg|Charles Babbage|George de Mestral
Teleskobun 1608'deki patent başvurusu kimin icadı ya da geliştirmesi olarak bilinir?|Hans Lippershey|Alessandro Volta|Henry Ford|Alexander Graham Bell
Çengelli iğne kimin icadı ya da geliştirmesi olarak bilinir?|Walter Hunt|John Logie Baird|Charles Babbage|King C. Gillette
Tıraş bıçağının değiştirilebilir jileti kimin icadı ya da geliştirmesi olarak bilinir?|King C. Gillette|Henry Ford|Wright kardeşler|Ada Lovelace
Körler için kabartma alfabe kimin icadı ya da geliştirmesi olarak bilinir?|Louis Braille|Alexander Graham Bell|László Bíró|George de Mestral
Fil su saati kimin icadı ya da geliştirmesi olarak bilinir?|El-Cezerî|Nils Bohlin|James Watt|Louis Daguerre
Python programlama dili kimin icadı ya da geliştirmesi olarak bilinir?|Guido van Rossum|Alessandro Volta|Ada Lovelace|Johannes Gutenberg
JavaScript kimin icadı ya da geliştirmesi olarak bilinir?|Brendan Eich|Alessandro Volta|Walter Hunt|Percy Spencer
Bilişimde "Bug" ne demektir?|yazılım hatası|yedek kopya|kodu herkese açık yazılım|veri aktarım kapasitesi
Bilişimde "Phishing" ne demektir?|sahte sayfayla bilgi çalma|koyu zeminli ekran görünümü|sitenin tarayıcıda sakladığı küçük kayıt|denenmekte olan sürüm
Bilişimde "Spam" ne demektir?|istenmeyen ileti|tık tuzağı başlık|koyu zeminli ekran görünümü|yazılım hatası
Bilişimde "Çerez" ne demektir?|sitenin tarayıcıda sakladığı küçük kayıt|indirmeden kesintisiz izleme|beden özellikleriyle kimlik doğrulama|ekranı parmakla akıtma
Bilişimde "Bulut depolama" ne demektir?|dosyaları internette saklama|indirmeden kesintisiz izleme|istenmeyen ileti|ekranı parmakla akıtma
Bilişimde "Güvenlik duvarı" ne demektir?|ağ trafiğini denetleyen koruma|kayıtların zincirleme dağıtık tutulması|dosyaları internette saklama|sitenin barındırılması
Bilişimde "Açık kaynak" ne demektir?|kodu herkese açık yazılım|kayıtların zincirleme dağıtık tutulması|oyunda takılma ve gecikme|sitenin tarayıcıda sakladığı küçük kayıt
Bilişimde "Algoritma" ne demektir?|adım adım çözüm yolu|ekrandaki en küçük nokta|indirmeden kesintisiz izleme|insansız uçan araç
Bilişimde "Piksel" ne demektir?|ekrandaki en küçük nokta|ağdaki gecikme süresi|sohbet eden yazılım|internette yayılan mizahi içerik
Bilişimde "Bant genişliği" ne demektir?|veri aktarım kapasitesi|istenmeyen ileti|oyunda takılma ve gecikme|ekranı parmakla akıtma
Bilişimde "Backup" ne demektir?|yedek kopya|sitenin tarayıcıda sakladığı küçük kayıt|kayıtların zincirleme dağıtık tutulması|denenmekte olan sürüm
Bilişimde "Fidye yazılımı" ne demektir?|dosyaları kilitleyip para isteyen yazılım|istenmeyen ileti|sahte sayfayla bilgi çalma|insansız uçan araç
Bilişimde "Truva atı" ne demektir?|yararlı görünüp zarar veren yazılım|insansız uçan araç|sitenin tarayıcıda sakladığı küçük kayıt|kodu herkese açık yazılım
Bilişimde "Hosting" ne demektir?|sitenin barındırılması|indirmeden kesintisiz izleme|yararlı görünüp zarar veren yazılım|dosyaları kilitleyip para isteyen yazılım
Bilişimde "Domain" ne demektir?|sitenin alan adı|yapay zekâyla üretilen sahte görüntü|giyilebilen robotik iskelet|istenmeyen ileti
Bilişimde "Streaming" ne demektir?|indirmeden kesintisiz izleme|donanımın içine gömülü yazılım|insanları kızdırmak için yazan kişi|sohbet eden yazılım
Bilişimde "Podcast" ne demektir?|internetten dinlenen ses yayını|ağdaki gecikme süresi|yapay zekâya verilen yönerge|adım adım çözüm yolu
Bilişimde "Deepfake" ne demektir?|yapay zekâyla üretilen sahte görüntü|tık tuzağı başlık|sitenin barındırılması|adım adım çözüm yolu
Bilişimde "Blokzincir" ne demektir?|kayıtların zincirleme dağıtık tutulması|yapay zekâya verilen yönerge|tık tuzağı başlık|sitenin barındırılması
Bilişimde "Chatbot" ne demektir?|sohbet eden yazılım|yazılım hatası|sahte sayfayla bilgi çalma|insansız uçan araç
Bilişimde "Prompt" ne demektir?|yapay zekâya verilen yönerge|kayıtların zincirleme dağıtık tutulması|ağ trafiğini denetleyen koruma|yararlı görünüp zarar veren yazılım
Bilişimde "Beta" ne demektir?|denenmekte olan sürüm|kodu herkese açık yazılım|oyunda takılma ve gecikme|kayıtların zincirleme dağıtık tutulması
Bilişimde "Firmware" ne demektir?|donanımın içine gömülü yazılım|yedek kopya|ekranı parmakla akıtma|insansız uçan araç
Bilişimde "Kaydırma (scroll)" ne demektir?|ekranı parmakla akıtma|ağdaki gecikme süresi|sitenin alan adı|sohbet eden yazılım
Bilişimde "Hashtag" ne demektir?|diyezle başlayan konu etiketi|ekrandaki en küçük nokta|veri aktarım kapasitesi|ağdaki gecikme süresi
Bilişimde "Emoji" ne demektir?|küçük resimli simge|veri aktarım kapasitesi|ağdaki gecikme süresi|sitenin tarayıcıda sakladığı küçük kayıt
Bilişimde "Meme" ne demektir?|internette yayılan mizahi içerik|yedek kopya|telefonun yazılım kısıtlarını kaldırma|sitenin tarayıcıda sakladığı küçük kayıt
Bilişimde "Trol" ne demektir?|insanları kızdırmak için yazan kişi|kayıtların zincirleme dağıtık tutulması|yapay zekâyla üretilen sahte görüntü|istenmeyen ileti
Bilişimde "Clickbait" ne demektir?|tık tuzağı başlık|oyunda takılma ve gecikme|ağdaki gecikme süresi|giyilebilen robotik iskelet
Bilişimde "Karanlık mod" ne demektir?|koyu zeminli ekran görünümü|yedek kopya|yapay zekâya verilen yönerge|sitenin barındırılması
Bilişimde "Ping" ne demektir?|ağdaki gecikme süresi|küçük resimli simge|kodu herkese açık yazılım|istenmeyen ileti
Bilişimde "Lag" ne demektir?|oyunda takılma ve gecikme|sitenin alan adı|ekranı parmakla akıtma|yapay zekâya verilen yönerge
Bilişimde "Jailbreak" ne demektir?|telefonun yazılım kısıtlarını kaldırma|koyu zeminli ekran görünümü|ekrandaki en küçük nokta|internetten dinlenen ses yayını
Bilişimde "Drone" ne demektir?|insansız uçan araç|kodu herkese açık yazılım|beden özellikleriyle kimlik doğrulama|giyilebilen robotik iskelet
Bilişimde "Exoskeleton" ne demektir?|giyilebilen robotik iskelet|oyunda takılma ve gecikme|ekrandaki en küçük nokta|istenmeyen ileti
Bilişimde "Biyometri" ne demektir?|beden özellikleriyle kimlik doğrulama|ekranı parmakla akıtma|indirmeden kesintisiz izleme|telefonun yazılım kısıtlarını kaldırma
İlk iPhone hangi yıla aittir?|2007|1992|1984|1994
YouTube hangi yıla aittir?|2005|2000|1972|1994
Facebook'un kuruluşu hangi yıla aittir?|2004|2003|1995|2001
Twitter hangi yıla aittir?|2006|1979|1998|2004
Instagram uygulaması hangi yıla aittir?|2010|2008|2005|1989
Windows 95 hangi yıla aittir?|1995|2010|1993|1984
Wikipedia'nın açılışı hangi yıla aittir?|2001|1991|2003|1984
İlk iPod hangi yıla aittir?|2001|2022|2000|1979
İlk iPad hangi yıla aittir?|2010|1980|2001|1993
İlk PlayStation hangi yıla aittir?|1994|2009|2010|2000
Game Boy hangi yıla aittir?|1989|1991|2010|2005
İlk Macintosh hangi yıla aittir?|1984|2007|2009|1992
Sony Walkman hangi yıla aittir?|1979|2010|1995|1980
Google'ın kuruluşu hangi yıla aittir?|1998|2004|2008|1989
Amazon'un kuruluşu hangi yıla aittir?|1994|1991|2004|1972
İlk SMS'in gönderilmesi hangi yıla aittir?|1992|2000|2011|2010
Bitcoin ağı hangi yıla aittir?|2009|1972|2022|2011
ChatGPT hangi yıla aittir?|2022|2001|2009|2006
Nokia 3310 hangi yıla aittir?|2000|2006|1972|1991
İlk Android telefon hangi yıla aittir?|2008|2001|1994|2022
Pac-Man hangi yıla aittir?|1980|2003|2001|2022
Pong hangi yıla aittir?|1972|1992|1993|1991
İlk web sitesi hangi yıla aittir?|1991|2009|1994|2010
Türkiye'nin internete bağlanması hangi yıla aittir?|1993|1989|1984|1994
Steam hangi yıla aittir?|2003|2011|1989|1972
Minecraft'ın tam sürümü hangi yıla aittir?|2011|1994|1972|1991
Walkman hangi şirketin ürünüdür?|Sony|Amazon|OpenAI|Togg
Galaxy telefonlar hangi şirketin ürünüdür?|Samsung|Lenovo|Baykar|Amazon
ThinkPad hangi şirketin ürünüdür?|Lenovo|Nintendo|Baykar|Amazon
Xbox hangi şirketin ürünüdür?|Microsoft|Adobe|Nintendo|Tesla
Switch hangi şirketin ürünüdür?|Nintendo|Tesla|Qualcomm|Amazon
Android hangi şirketin ürünüdür?|Google|Baykar|Amazon|Epic Games
Photoshop hangi şirketin ürünüdür?|Adobe|iRobot|Nintendo|Qualcomm
Kindle hangi şirketin ürünüdür?|Amazon|AMD|Epic Games|Sony
AirPods hangi şirketin ürünüdür?|Apple|iRobot|OpenAI|Sony
GeForce hangi şirketin ürünüdür?|Nvidia|Fujifilm|iRobot|Baykar
Ryzen hangi şirketin ürünüdür?|AMD|Samsung|Fujifilm|Togg
Core i7 hangi şirketin ürünüdür?|Intel|Amazon|Anthropic|Lenovo
Alexa hangi şirketin ürünüdür?|Amazon|Microsoft|Renault|Nintendo
Siri hangi şirketin ürünüdür?|Apple|Meta|Amazon|Nintendo
Roomba hangi şirketin ürünüdür?|iRobot|Intel|Xiaomi|Microsoft
Messenger hangi şirketin ürünüdür?|Meta|Amazon|Samsung|Intel
Clio hangi şirketin ürünüdür?|Renault|Amazon|Samsung|Sega
Model 3 hangi şirketin ürünüdür?|Tesla|Intel|Renault|Xiaomi
Bayraktar TB2 hangi şirketin ürünüdür?|Baykar|Renault|Nintendo|iRobot
Brownie fotoğraf makinesi hangi şirketin ürünüdür?|Kodak|Apple|Epic Games|Togg
Snapdragon hangi şirketin ürünüdür?|Qualcomm|Sony|Tesla|Togg
Redmi hangi şirketin ürünüdür?|Xiaomi|Sega|Meta|Intel
Super Mario hangi şirketin ürünüdür?|Nintendo|Baykar|Amazon|Samsung
Instax hangi şirketin ürünüdür?|Fujifilm|OpenAI|Lenovo|Amazon
T10X hangi şirketin ürünüdür?|Togg|Xiaomi|Meta|Apple
Excel hangi şirketin ürünüdür?|Microsoft|Sony|AMD|Samsung
ChatGPT hangi şirketin ürünüdür?|OpenAI|Apple|Amazon|Adobe
Dreamcast hangi şirketin ürünüdür?|Sega|Apple|Tesla|Xiaomi
Fortnite hangi şirketin ürünüdür?|Epic Games|Amazon|Samsung|Sony
Claude hangi şirketin ürünüdür?|Anthropic|Intel|Microsoft|Baykar
Barometre ne işe yarar?|hava basıncını ölçmeye|depremi kaydetmeye|elektrik üretmeye|yüksekliği ölçmeye
Anemometre ne işe yarar?|rüzgâr hızını ölçmeye|hava basıncını ölçmeye|nemi ölçmeye|internete bağlanmaya
Higrometre ne işe yarar?|nemi ölçmeye|rüzgâr hızını ölçmeye|yakıtla havayı karıştırmaya|araçta aküyü şarj etmeye
Altimetre ne işe yarar?|yüksekliği ölçmeye|küçük uzunlukları hassas ölçmeye|denizde konum bulmaya|gerilimi değiştirmeye
Sismograf ne işe yarar?|depremi kaydetmeye|radyasyonu ölçmeye|ağ trafiğini yönlendirmeye|yakıtla havayı karıştırmaya
Stetoskop ne işe yarar?|iç organları dinlemeye|motor devrini ölçmeye|küçük uzunlukları hassas ölçmeye|basınçlı buharla mikrop öldürmeye
Periskop ne işe yarar?|denizaltından dışarıyı görmeye|rüzgâr hızını ölçmeye|ağ trafiğini yönlendirmeye|sıcaklığı sabit tutmaya
Odometre ne işe yarar?|gidilen yolu ölçmeye|depremi kaydetmeye|denizaltından dışarıyı görmeye|sıcaklığı sabit tutmaya
Takometre ne işe yarar?|motor devrini ölçmeye|nemi ölçmeye|hava basıncını ölçmeye|radyasyonu ölçmeye
Geiger sayacı ne işe yarar?|radyasyonu ölçmeye|sıcaklığı sabit tutmaya|karışımı döndürerek ayırmaya|basınçlı buharla mikrop öldürmeye
Kumpas ne işe yarar?|küçük uzunlukları hassas ölçmeye|internete bağlanmaya|ağ trafiğini yönlendirmeye|motor devrini ölçmeye
Multimetre ne işe yarar?|elektriksel değerleri ölçmeye|ağ trafiğini yönlendirmeye|küçük uzunlukları hassas ölçmeye|şifreli yayını çözmeye
Jeneratör ne işe yarar?|elektrik üretmeye|karışımı döndürerek ayırmaya|küçük uzunlukları hassas ölçmeye|denizaltından dışarıyı görmeye
Transformatör ne işe yarar?|gerilimi değiştirmeye|şifreli yayını çözmeye|hava basıncını ölçmeye|sesle su altını taramaya
Termostat ne işe yarar?|sıcaklığı sabit tutmaya|elektriksel değerleri ölçmeye|karışımı döndürerek ayırmaya|basınçlı buharla mikrop öldürmeye
Karbüratör ne işe yarar?|yakıtla havayı karıştırmaya|yüksekliği ölçmeye|radyasyonu ölçmeye|hava basıncını ölçmeye
Alternatör ne işe yarar?|araçta aküyü şarj etmeye|karışımı döndürerek ayırmaya|gidilen yolu ölçmeye|denizaltından dışarıyı görmeye
Sekstant ne işe yarar?|denizde konum bulmaya|internete bağlanmaya|karışımı döndürerek ayırmaya|şifreli yayını çözmeye
Sonar ne işe yarar?|sesle su altını taramaya|gerilimi değiştirmeye|araçta aküyü şarj etmeye|karışımı döndürerek ayırmaya
Dekoder ne işe yarar?|şifreli yayını çözmeye|küçük uzunlukları hassas ölçmeye|rüzgâr hızını ölçmeye|gidilen yolu ölçmeye
Modem ne işe yarar?|internete bağlanmaya|basınçlı buharla mikrop öldürmeye|elektriksel değerleri ölçmeye|sıcaklığı sabit tutmaya
Router ne işe yarar?|ağ trafiğini yönlendirmeye|denizaltından dışarıyı görmeye|elektriksel değerleri ölçmeye|depremi kaydetmeye
Katalitik konvertör ne işe yarar?|egzoz gazını temizlemeye|depremi kaydetmeye|radyasyonu ölçmeye|küçük uzunlukları hassas ölçmeye
Santrifüj ne işe yarar?|karışımı döndürerek ayırmaya|sıcaklığı sabit tutmaya|internete bağlanmaya|depremi kaydetmeye
Otoklav ne işe yarar?|basınçlı buharla mikrop öldürmeye|internete bağlanmaya|motor devrini ölçmeye|gidilen yolu ölçmeye
İlk bilgisayar "bug"ı olarak deftere yapıştırılan canlı neydi?|güve|hamam böceği|örümcek|sivrisinek
İlk web kamerası neyi izlemek için kuruldu?|kahve makinesini/kahve|bir akvaryumu|otoparkı|bir kediyi
QWERTY adı nereden gelir?|klavyenin ilk harflerinden/klavyedeki harflerden|mucidinin adından|bir şifreden|bir şehirden
Google'ın adı hangi sayıdan esinlenir?|googol/10 üzeri 100|pi|milyar|altın oran
Apple logosundaki elmanın özelliği nedir?|ısırılmış olması/ısırık|yapraksız olması|ikiye bölünmesi|kurtlu olması
Android sürümlerine uzun süre hangi tür adlar verildi?|tatlı|gezegen|hayvan|şehir
"Merhaba" yerine telefonu açarken Bell hangi sözü önermişti?|ahoy|hello|yes|speak
YouTube'a yüklenen ilk videonun çekildiği yer neresidir?|hayvanat bahçesi|plaj|okul|konser
Türkiye'nin yerli ilk otomobilinin adı nedir?|Devrim|Anadol|Tofaş|Togg
Ay'a inen ilk insanlı aracın adı neydi?|Eagle/Kartal|Falcon|Columbia|Voyager
Uzaya çıkan ilk insan kimdir?|Yuri Gagarin|Neil Armstrong|Buzz Aldrin|Valentina Tereşkova
Uzaya gönderilen ilk yapay uydu hangisidir?|Sputnik|Apollo|Hubble|Explorer
Türkiye'nin ilk astronotu kimdir?|Alper Gezeravcı|Tuva Cihangir Atasever|Umut Yıldız|Selçuk Bayraktar
Güneş sistemini terk eden, içinde altın plak bulunan araç hangisidir?|Voyager|Cassini|Galileo|Juno`
};
