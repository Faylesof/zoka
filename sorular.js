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
Google'ın ilk adı neydi?|BackRub|WebCrab|Findİt|PageOne
Bluetooth adını kimden alır?|Bir Danimarka kralından/Danimarka kralı/kral/Harald Bluetooth|Bir diş hekiminden|Bir balina türünden|Mucidinin köpeğinden
Barbie bebeğin soyadı nedir?|Roberts|Miller|Mattel|Anderson
Dünyada marketlerden en çok çalınan yiyecek olarak bilinen ürün nedir?|Peynir|Çikolata|Ton balığı|Sakız
Pringles kutusunu tasarlayan Fredric Baur'un küllerinin bir kısmı neye konuldu?|Pringles kutusuna/Pringles kutusu/cips kutusu|Bir golf topuna|Bir kum saatine|Bir şarap şişesine
1830'larda ABD'de domates ketçabı ne olarak satılıyordu?|İlaç|Saç boyası|Metal parlatıcı|Böcek kovucu
İngilizcede flamingo sürüsüne verilen "flamboyance" adı ne anlama gelir?|Gösteriş|Dans|Pembelik|Dedikodu
Matrix filmindeki akan yeşil kodlar aslında neyden alınmıştır?|Suşi tariflerinden/suşi tarifi/yemek tarifi/suşi|Banka fişlerinden|Bir şiir kitabından|Tren tarifesinden
Hawaii pizzası hangi ülkede icat edildi?|Kanada|Hawaii|Avustralya|Filipinler
LEGO adı Dancada hangi ifadeden gelir?|İyi oyna/iyi oyunlar|Küçük tuğla|Birlikte kur|Renkli ev
İnternet adreslerindeki ".ch" uzantısı hangi ülkenindir?|İsviçre|Güney Afrika|Macaristan|Kolombiya
İnternet adreslerindeki ".de" uzantısı hangi ülkenindir?|Almanya|Belarus|Meksika|İsviçre
İnternet adreslerindeki ".es" uzantısı hangi ülkenindir?|İspanya|Yunanistan|Japonya|Suudi Arabistan
İnternet adreslerindeki ".hr" uzantısı hangi ülkenindir?|Hırvatistan|Almanya|Letonya|Polonya
İnternet adreslerindeki ".tv" uzantısı hangi ülkenindir?|Tuvalu|Portekiz|Polonya|Güney Afrika
İnternet adreslerindeki ".is" uzantısı hangi ülkenindir?|İzlanda|Almanya|Hırvatistan|Belarus
İnternet adreslerindeki ".jp" uzantısı hangi ülkenindir?|Japonya|Mısır|Güney Afrika|İspanya
İnternet adreslerindeki ".at" uzantısı hangi ülkenindir?|Avusturya|Meksika|Romanya|İspanya
İnternet adreslerindeki ".fi" uzantısı hangi ülkenindir?|Finlandiya|Güney Kore|İspanya|Meksika
İnternet adreslerindeki ".za" uzantısı hangi ülkenindir?|Güney Afrika|İsviçre|Hırvatistan|Belarus
İnternet adreslerindeki ".kr" uzantısı hangi ülkenindir?|Güney Kore|Mısır|Cezayir|Hırvatistan
İnternet adreslerindeki ".ee" uzantısı hangi ülkenindir?|Estonya|Cezayir|İsviçre|Kazakistan
İnternet adreslerindeki ".lv" uzantısı hangi ülkenindir?|Letonya|İsveç|Fas|Avusturya
İnternet adreslerindeki ".lt" uzantısı hangi ülkenindir?|Litvanya|Portekiz|Slovakya|Avusturya
İnternet adreslerindeki ".ma" uzantısı hangi ülkenindir?|Fas|Mısır|Kazakistan|Belarus
İnternet adreslerindeki ".dz" uzantısı hangi ülkenindir?|Cezayir|İzlanda|Fas|Litvanya
İnternet adreslerindeki ".cl" uzantısı hangi ülkenindir?|Şili|İzlanda|Hırvatistan|Slovakya
İnternet adreslerindeki ".eg" uzantısı hangi ülkenindir?|Mısır|Meksika|Slovakya|Almanya
İnternet adreslerindeki ".gr" uzantısı hangi ülkenindir?|Yunanistan|Gürcistan|Macaristan|Estonya
İnternet adreslerindeki ".hu" uzantısı hangi ülkenindir?|Macaristan|Polonya|Güney Afrika|Kolombiya
İnternet adreslerindeki ".ie" uzantısı hangi ülkenindir?|İrlanda|Karadağ|Litvanya|Güney Kore
İnternet adreslerindeki ".pt" uzantısı hangi ülkenindir?|Portekiz|Meksika|Romanya|İspanya
İnternet adreslerindeki ".ro" uzantısı hangi ülkenindir?|Romanya|Kolombiya|Kazakistan|Letonya
İnternet adreslerindeki ".se" uzantısı hangi ülkenindir?|İsveç|Macaristan|Romanya|Portekiz
İnternet adreslerindeki ".sk" uzantısı hangi ülkenindir?|Slovakya|Cezayir|Finlandiya|Güney Afrika
İnternet adreslerindeki ".ua" uzantısı hangi ülkenindir?|Ukrayna|İrlanda|İsviçre|Slovakya
İnternet adreslerindeki ".kz" uzantısı hangi ülkenindir?|Kazakistan|Cezayir|Yunanistan|Fas
İnternet adreslerindeki ".ge" uzantısı hangi ülkenindir?|Gürcistan|İzlanda|Macaristan|Cezayir
İnternet adreslerindeki ".sa" uzantısı hangi ülkenindir?|Suudi Arabistan|Ukrayna|Portekiz|Şili
İnternet adreslerindeki ".co" uzantısı hangi ülkenindir?|Kolombiya|Mısır|Fas|Hırvatistan
İnternet adreslerindeki ".me" uzantısı hangi ülkenindir?|Karadağ|Şili|Gürcistan|Cezayir
İnternet adreslerindeki ".pl" uzantısı hangi ülkenindir?|Polonya|Gürcistan|Malezya|Mısır
İnternet adreslerindeki ".my" uzantısı hangi ülkenindir?|Malezya|Suudi Arabistan|Güney Kore|İsveç
İnternet adreslerindeki ".mx" uzantısı hangi ülkenindir?|Meksika|Polonya|Güney Kore|Hırvatistan
İnternet adreslerindeki ".by" uzantısı hangi ülkenindir?|Belarus|Macaristan|Japonya|İsviçre
Uluslararası telefon kodu +90 olan ülke hangisidir?|Türkiye|İran|Avusturya|Arjantin
Uluslararası telefon kodu +49 olan ülke hangisidir?|Almanya|Polonya|Belçika|Hindistan
Uluslararası telefon kodu +33 olan ülke hangisidir?|Fransa|Azerbaycan|Meksika|Almanya
Uluslararası telefon kodu +44 olan ülke hangisidir?|Birleşik Krallık/İngiltere|İsviçre|İspanya|Brezilya
Uluslararası telefon kodu +39 olan ülke hangisidir?|İtalya|Çin|Polonya|Avustralya
Uluslararası telefon kodu +34 olan ülke hangisidir?|İspanya|Azerbaycan|Mısır|Japonya
Uluslararası telefon kodu +30 olan ülke hangisidir?|Yunanistan|Almanya|Polonya|Fransa
Uluslararası telefon kodu +81 olan ülke hangisidir?|Japonya|Almanya|Türkiye|İsviçre
Uluslararası telefon kodu +86 olan ülke hangisidir?|Çin|Japonya|Arjantin|Fransa
Uluslararası telefon kodu +91 olan ülke hangisidir?|Hindistan|Arjantin|Japonya|Türkiye
Uluslararası telefon kodu +55 olan ülke hangisidir?|Brezilya|Hollanda|Türkiye|Yunanistan
Uluslararası telefon kodu +20 olan ülke hangisidir?|Mısır|Norveç|Arjantin|Meksika
Uluslararası telefon kodu +31 olan ülke hangisidir?|Hollanda|Japonya|Birleşik Krallık|Brezilya
Uluslararası telefon kodu +32 olan ülke hangisidir?|Belçika|Meksika|Avusturya|Hindistan
Uluslararası telefon kodu +41 olan ülke hangisidir?|İsviçre|Hindistan|Yunanistan|Türkiye
Uluslararası telefon kodu +43 olan ülke hangisidir?|Avusturya|Hindistan|Almanya|Fransa
Uluslararası telefon kodu +45 olan ülke hangisidir?|Danimarka|İsviçre|Fransa|Çin
Uluslararası telefon kodu +46 olan ülke hangisidir?|İsveç|Birleşik Krallık|Hollanda|İspanya
Uluslararası telefon kodu +47 olan ülke hangisidir?|Norveç|Çin|Yunanistan|Türkiye
Uluslararası telefon kodu +48 olan ülke hangisidir?|Polonya|İsviçre|Brezilya|Fransa
Uluslararası telefon kodu +61 olan ülke hangisidir?|Avustralya|Türkiye|İsviçre|Arjantin
Uluslararası telefon kodu +98 olan ülke hangisidir?|İran|Türkiye|Norveç|İsviçre
Uluslararası telefon kodu +994 olan ülke hangisidir?|Azerbaycan|Polonya|Hindistan|Avusturya
Uluslararası telefon kodu +54 olan ülke hangisidir?|Arjantin|Hindistan|Polonya|Fransa
Uluslararası telefon kodu +52 olan ülke hangisidir?|Meksika|Polonya|Hindistan|Birleşik Krallık
Geleneksel listeye göre Ocak ayının doğum taşı hangisidir?|lal taşı/garnet|turkuaz|yakut|ametist
Geleneksel listeye göre Şubat ayının doğum taşı hangisidir?|ametist|opal|turkuaz|lal taşı
Geleneksel listeye göre Mart ayının doğum taşı hangisidir?|akuamarin|zümrüt|inci|opal
Geleneksel listeye göre Nisan ayının doğum taşı hangisidir?|elmas|ametist|topaz|peridot
Geleneksel listeye göre Mayıs ayının doğum taşı hangisidir?|zümrüt|turkuaz|opal|inci
Geleneksel listeye göre Haziran ayının doğum taşı hangisidir?|inci|peridot|opal|yakut
Geleneksel listeye göre Temmuz ayının doğum taşı hangisidir?|yakut|turkuaz|lal taşı|opal
Geleneksel listeye göre Ağustos ayının doğum taşı hangisidir?|peridot|safir|opal|turkuaz
Geleneksel listeye göre Eylül ayının doğum taşı hangisidir?|safir|turkuaz|peridot|yakut
Geleneksel listeye göre Ekim ayının doğum taşı hangisidir?|opal|turkuaz|zümrüt|lal taşı
Geleneksel listeye göre Kasım ayının doğum taşı hangisidir?|topaz|yakut|ametist|inci
Geleneksel listeye göre Aralık ayının doğum taşı hangisidir?|turkuaz|zümrüt|yakut|lal taşı
Evliliğin 1. yılı geleneksel olarak hangi malzemeyle anılır?|kâğıt|altın|kristal|yakut
Evliliğin 5. yılı geleneksel olarak hangi malzemeyle anılır?|ahşap|inci|kâğıt|teneke
Evliliğin 10. yılı geleneksel olarak hangi malzemeyle anılır?|teneke|porselen|altın|kristal
Evliliğin 15. yılı geleneksel olarak hangi malzemeyle anılır?|kristal|inci|yakut|altın
Evliliğin 20. yılı geleneksel olarak hangi malzemeyle anılır?|porselen|kristal|teneke|yakut
Evliliğin 25. yılı geleneksel olarak hangi malzemeyle anılır?|gümüş|teneke|ahşap|porselen
Evliliğin 30. yılı geleneksel olarak hangi malzemeyle anılır?|inci|altın|kristal|elmas
Evliliğin 40. yılı geleneksel olarak hangi malzemeyle anılır?|yakut|inci|kristal|porselen
Evliliğin 50. yılı geleneksel olarak hangi malzemeyle anılır?|altın|yakut|teneke|elmas
Evliliğin 60. yılı geleneksel olarak hangi malzemeyle anılır?|elmas|kristal|ahşap|altın
Samsung markası işe ilk olarak ne üreterek ya da satarak başladı?|kurutulmuş balık ve erişte|zımpara madeni|kırtasiye|kahve değirmeni ve testere
Lamborghini markası işe ilk olarak ne üreterek ya da satarak başladı?|traktör|kurutulmuş balık ve erişte|sabun ve mum|kırtasiye
Peugeot markası işe ilk olarak ne üreterek ya da satarak başladı?|kahve değirmeni ve testere|kâğıt hamuru|kitap|kabartma tozu
Toyota markası işe ilk olarak ne üreterek ya da satarak başladı?|dokuma tezgâhı|sabun ve mum|kalem ve cüzdan|org
IKEA markası işe ilk olarak ne üreterek ya da satarak başladı?|kalem ve cüzdan|kitap|zımpara madeni|kahve değirmeni ve testere
Colgate markası işe ilk olarak ne üreterek ya da satarak başladı?|sabun ve mum|kabartma tozu|resimli dergi|org
Avon markası işe ilk olarak ne üreterek ya da satarak başladı?|kitap|kahve değirmeni ve testere|dokuma tezgâhı|sabun ve mum
Mazda markası işe ilk olarak ne üreterek ya da satarak başladı?|şişe mantarı|deniz kabuğu|kitap|kırtasiye
Yamaha markası işe ilk olarak ne üreterek ya da satarak başladı?|org|kalem ve cüzdan|kâğıt hamuru|kitap
BMW markası işe ilk olarak ne üreterek ya da satarak başladı?|uçak motoru|kurutulmuş balık ve erişte|kumaş parçaları|traktör
Tiffany markası işe ilk olarak ne üreterek ya da satarak başladı?|kırtasiye|org|kurutulmuş balık ve erişte|deniz kabuğu
Wrigley markası işe ilk olarak ne üreterek ya da satarak başladı?|kabartma tozu|deniz kabuğu|kalem ve cüzdan|sabun ve mum
Marvel markası işe ilk olarak ne üreterek ya da satarak başladı?|resimli dergi|sabun ve mum|dokuma tezgâhı|kabartma tozu
Hasbro markası işe ilk olarak ne üreterek ya da satarak başladı?|kumaş parçaları|kurutulmuş balık ve erişte|dokuma tezgâhı|kabartma tozu
Shell markası işe ilk olarak ne üreterek ya da satarak başladı?|deniz kabuğu|kitap|org|zımpara madeni
Nokia markası işe ilk olarak ne üreterek ya da satarak başladı?|kâğıt hamuru|kumaş parçaları|sabun ve mum|kabartma tozu
3M markası işe ilk olarak ne üreterek ya da satarak başladı?|zımpara madeni|kırtasiye|kabartma tozu|kurutulmuş balık ve erişte
"Çarşamba" sözcüğünün kökeni hangi dile dayanır?|Farsça|Yunanca|Hintçe|İtalyanca
"Bavul" sözcüğünün kökeni hangi dile dayanır?|İtalyanca|Karayip yerli dili|Macarca|Avustralya yerli dili
"Bira" sözcüğünün kökeni hangi dile dayanır?|İtalyanca|İngilizce|Çince|Almanca
"Kravat" sözcüğünün kökeni hangi dile dayanır?|Fransızca|İngilizce|Yunanca|Karayip yerli dili
"Asansör" sözcüğünün kökeni hangi dile dayanır?|Fransızca|Macarca|Farsça|İskandinav dilleri
"Kermes" sözcüğünün kökeni hangi dile dayanır?|Fransızca|Macarca|Arapça|Slav dilleri
"Fırın" sözcüğünün kökeni hangi dile dayanır?|Yunanca|İngilizce|Avustralya yerli dili|Çince
"Kiremit" sözcüğünün kökeni hangi dile dayanır?|Yunanca|Fransızca|Arapça|Slav dilleri
"Fasulye" sözcüğünün kökeni hangi dile dayanır?|Yunanca|İskandinav dilleri|Fransızca|Almanca
"Ispanak" sözcüğünün kökeni hangi dile dayanır?|Farsça|İtalyanca|Çince|Almanca
"Patates (kökü)" sözcüğünün kökeni hangi dile dayanır?|Karayip yerli dili|Fransızca|İzlandaca|İngilizce
"Kanguru" sözcüğünün kökeni hangi dile dayanır?|Avustralya yerli dili|Farsça|Macarca|Slav dilleri
"Votka" sözcüğünün kökeni hangi dile dayanır?|Rusça|Karayip yerli dili|Yunanca|Farsça
"Vals (kökü)" sözcüğünün kökeni hangi dile dayanır?|Almanca|İngilizce|Arapça ve Farsça|Yunanca
"Hamburger" sözcüğünün kökeni hangi dile dayanır?|Almanca|İngilizce|İtalyanca|Farsça
"Geyzer" sözcüğünün kökeni hangi dile dayanır?|İzlandaca|Yunanca|Arapça|Hintçe
"Troll" sözcüğünün kökeni hangi dile dayanır?|İskandinav dilleri|Hintçe|Arapça|Almanca
"Sudoku" sözcüğünün kökeni hangi dile dayanır?|Japonca|Hintçe|Macarca|İtalyanca
"Tayfun (kökü)" sözcüğünün kökeni hangi dile dayanır?|Çince|Farsça|İngilizce|Japonca
"Bungalov (kökü)" sözcüğünün kökeni hangi dile dayanır?|Hintçe|Macarca|İngilizce|Farsça
"Smokin" sözcüğünün kökeni hangi dile dayanır?|İngilizce|Almanca|Yunanca|İtalyanca
"Miting" sözcüğünün kökeni hangi dile dayanır?|İngilizce|İtalyanca|Farsça|Çince
"Merhaba" sözcüğünün kökeni hangi dile dayanır?|Arapça|Almanca|İngilizce|Farsça
"Cumartesi" sözcüğünün kökeni hangi dile dayanır?|Arapça ve Farsça|Japonca|Yunanca|Almanca
"Şemsiye" sözcüğünün kökeni hangi dile dayanır?|Arapça|İtalyanca|Çince|Macarca
"Lodos" sözcüğünün kökeni hangi dile dayanır?|Yunanca|Fransızca|Rusça|Avustralya yerli dili
"Poyraz" sözcüğünün kökeni hangi dile dayanır?|Yunanca|Fransızca|İtalyanca|Farsça
"Iskarta" sözcüğünün kökeni hangi dile dayanır?|İtalyanca|Fransızca|Arapça|Japonca
"Fatura" sözcüğünün kökeni hangi dile dayanır?|İtalyanca|Farsça|Yunanca|Hintçe
"Çoban" sözcüğünün kökeni hangi dile dayanır?|Farsça|İtalyanca|Macarca|Japonca
"Köşe" sözcüğünün kökeni hangi dile dayanır?|Farsça|Fransızca|Çince|Yunanca
"Haydut (kökü)" sözcüğünün kökeni hangi dile dayanır?|Macarca|İngilizce|Fransızca|Yunanca
"Palaska" sözcüğünün kökeni hangi dile dayanır?|Macarca|Fransızca|İtalyanca|Karayip yerli dili
"Soba" sözcüğünün kökeni hangi dile dayanır?|Macarca|Fransızca|Hintçe|Yunanca
"Kral" sözcüğünün kökeni hangi dile dayanır?|Slav dilleri|Almanca|Yunanca|İtalyanca
Volvo hangi ülkenin markasıdır?|İsveç|Almanya|İspanya|İtalya
Hyundai hangi ülkenin markasıdır?|Güney Kore|Japonya|Almanya|Fransa
Peugeot hangi ülkenin markasıdır?|Fransa|İsveç|ABD|Danimarka
Fiat hangi ülkenin markasıdır?|İtalya|Güney Kore|Rusya|İsviçre
Seat hangi ülkenin markasıdır?|İspanya|Japonya|Fransa|Rusya
Bosch hangi ülkenin markasıdır?|Almanya|İtalya|Japonya|Türkiye
Casio hangi ülkenin markasıdır?|Japonya|İsviçre|Danimarka|Güney Kore
Huawei hangi ülkenin markasıdır?|Çin|Rusya|Türkiye|İsviçre
Arçelik hangi ülkenin markasıdır?|Türkiye|İrlanda|Almanya|Fransa
Bic hangi ülkenin markasıdır?|Fransa|İtalya|Türkiye|İsveç
Carlsberg hangi ülkenin markasıdır?|Danimarka|Fransa|Avustralya|Güney Kore
H&M hangi ülkenin markasıdır?|İsveç|Rusya|Güney Kore|Danimarka
Mango hangi ülkenin markasıdır?|İspanya|Avustralya|Fransa|İsviçre
Benetton hangi ülkenin markasıdır?|İtalya|Almanya|Avustralya|İsviçre
Puma hangi ülkenin markasıdır?|Almanya|Fransa|İskoçya|Danimarka
Logitech hangi ülkenin markasıdır?|İsviçre|İsveç|İspanya|İrlanda
Procter & Gamble hangi ülkenin markasıdır?|ABD|İsviçre|Almanya|Danimarka
Lipton'ın kurucusunun ülkesi hangi ülkenin markasıdır?|İskoçya|Almanya|İtalya|İsviçre
Victorinox hangi ülkenin markasıdır?|İsviçre|İskoçya|ABD|Avustralya
Tefal hangi ülkenin markasıdır?|Fransa|Danimarka|ABD|İsviçre
Vestel hangi ülkenin markasıdır?|Türkiye|Fransa|Almanya|İspanya
LG hangi ülkenin markasıdır?|Güney Kore|İtalya|İsviçre|Danimarka
Canon hangi ülkenin markasıdır?|Japonya|İsviçre|Güney Kore|Almanya
Barilla hangi ülkenin markasıdır?|İtalya|İsviçre|Güney Kore|İspanya
Pandora takı hangi ülkenin markasıdır?|Danimarka|Türkiye|İsveç|Fransa
Crocs hangi ülkenin markasıdır?|ABD|İrlanda|Japonya|Avustralya
Billabong hangi ülkenin markasıdır?|Avustralya|Danimarka|Güney Kore|İsviçre
Lada hangi ülkenin markasıdır?|Rusya|Çin|Danimarka|İsviçre
Guinness hangi ülkenin markasıdır?|İrlanda|Rusya|Fransa|İsviçre
Tissot hangi ülkenin markasıdır?|İsviçre|İskoçya|Güney Kore|Almanya
Lindt hangi ülkenin markasıdır?|İsviçre|Güney Kore|Japonya|Almanya
Milka'nın doğduğu yer hangi ülkenin markasıdır?|İsviçre|Japonya|İsveç|Güney Kore
Decathlon hangi ülkenin markasıdır?|Fransa|İsviçre|Çin|İskoçya
Jägermeister hangi ülkenin markasıdır?|Almanya|Çin|Japonya|ABD
TikTok'un sahibi ByteDance hangi ülkenin markasıdır?|Çin|Fransa|İsveç|Japonya
Bayrağında akçaağaç yaprağı bulunan ülke hangisidir?|Kanada|Japonya|Türkmenistan|Kazakistan
Bayrağında sedir ağacı bulunan ülke hangisidir?|Lübnan|Türkmenistan|Kanada|Suudi Arabistan
Bayrağında kırmızı ejderha bulunan ülke hangisidir?|Galler|Lübnan|Kazakistan|Arnavutluk
Bayrağında çift başlı siyah kartal bulunan ülke hangisidir?|Arnavutluk|Kırgızistan|Japonya|Butan
Bayrağında mavi dönen tekerlek (çakra) bulunan ülke hangisidir?|Hindistan|Arnavutluk|Butan|Kıbrıs
Bayrağında yalnızca kırmızı bir daire ve beyaz zemin bulunan ülke hangisidir?|Japonya|Butan|Lübnan|Meksika
Bayrağında kare zemin üzerinde beyaz haç bulunan ülke hangisidir?|İsviçre|Kırgızistan|Japonya|Meksika
Bayrağında kılıç ve kelimeişehadet bulunan ülke hangisidir?|Suudi Arabistan|Kazakistan|Meksika|Kıbrıs
Bayrağında gökyüzü ve üzerinde yirmi yedi yıldızlı küre bulunan ülke hangisidir?|Brezilya|Kırgızistan|Türkmenistan|Hindistan
Bayrağında kaktüse konmuş yılan yiyen kartal bulunan ülke hangisidir?|Meksika|Arnavutluk|Kazakistan|Kıbrıs
Bayrağında altın kanatlı güneş ve bozkır kartalı bulunan ülke hangisidir?|Kazakistan|Güney Kore|Arnavutluk|Japonya
Bayrağında ada haritası ve iki zeytin dalı bulunan ülke hangisidir?|Kıbrıs|Butan|Türkmenistan|Arnavutluk
Bayrağında yin yang simgesi bulunan ülke hangisidir?|Güney Kore|Meksika|Japonya|Butan
Bayrağında beş halı motifi bulunan ülke hangisidir?|Türkmenistan|Hindistan|Meksika|Güney Kore
Bayrağında yıldırım ejderhası bulunan ülke hangisidir?|Butan|Arnavutluk|Kazakistan|İsviçre
Bayrağında ortasında yuvarlak delik gibi duran çadır tepesi bulunan ülke hangisidir?|Kırgızistan|İsviçre|Güney Kore|Butan
Gözler açıkken yapmanın çok zor olduğu söylenen beden tepkisi hangisidir?|hapşırmak/hapşırık|hıçkırmak|esnemek|öksürmek
İnsan vücudunun en güçlü çiğneme kası nerededir?|çenede/çene|boyunda|omuzda|bacakta
Parmak izi insana en çok benzeyen, suç yerini bile karıştırabilecek hayvan hangisidir?|koala|kedi|rakun|sincap
Dışkısı küp biçiminde olan hayvan hangisidir?|vombat|koala|kirpi|lama
Bir golf topunda yaklaşık kaç çukur vardır?|300-400/336|50|1000|100
Papa'nın özel zırhlı aracına ne ad verilir?|papamobil|vatikar|papabüs|kutsaraba
Kurşun kalemin "kurşunu" gerçekte hangi maddedir?|grafit|kurşun|kömür|çinko
Kara kutuların rengi genellikle nedir?|turuncu|siyah|gri|beyaz
Panama şapkası aslında hangi ülkede doğdu?|Ekvador|Panama|Küba|Meksika
Yüz Yıl Savaşları kaç yıl sürdü?|116|100|99|87
Çin böreği sanılan "şans kurabiyesi" hangi ülkede yaygınlaştı?|ABD|Çin|Tayland|Vietnam
Bir günde güneş on altı kez doğup batıyorsa neredesinizdir?|Uluslararası Uzay İstasyonu'nda/uzayda|Kuzey Kutbu'nda|Ay'da|ekvatorda
Everest'e ilk tırmanan ikiliden Tenzing Norgay'ın yanındaki kimdi?|Edmund Hillary|Reinhold Messner|Robert Scott|Roald Amundsen
Bukalemun gibi görünmese de rengini en hızlı değiştiren deniz canlısı hangisidir?|mürekkep balığı/ahtapot|denizanası|ıstakoz|vatoz
Svalbard adasında, dağın içindeki "kıyamet ambarı"nda ne saklanır?|tohum|altın|kitap|buzul çekirdeği
"Çikolata (kökü)" kelimesi Türkçeye hangi dilden geçmiştir?|Nahuatl dili|Svahili dili|Farsça|Japonca
"Robot" kelimesi Türkçeye hangi dilden geçmiştir?|Çekçe|Nahuatl dili|Fransızca|Rusça
"Şampuan (kökü)" kelimesi Türkçeye hangi dilden geçmiştir?|Hintçe|Nahuatl dili|Farsça|Fransızca
"Tsunami" kelimesi Türkçeye hangi dilden geçmiştir?|Japonca|Fince|Farsça|Fransızca
"Sauna" kelimesi Türkçeye hangi dilden geçmiştir?|Fince|Nahuatl dili|Farsça|Fransızca
"Banka" kelimesi Türkçeye hangi dilden geçmiştir?|İtalyanca|Yunanca|Farsça|Arapça
"Penguen" kelimesi Türkçeye hangi dilden geçmiştir?|Fransızca|Yunanca|Norveççe|Almanca
"Efendi (kökü)" kelimesi Türkçeye hangi dilden geçmiştir?|Yunanca|İtalyanca|Fransızca|İngilizce
"Vişne" kelimesi Türkçeye hangi dilden geçmiştir?|Bulgarca|Nahuatl dili|İtalyanca|Fince
"Kitap" kelimesi Türkçeye hangi dilden geçmiştir?|Arapça|Almanca|Yunanca|İtalyanca
"Hafta" kelimesi Türkçeye hangi dilden geçmiştir?|Farsça|Nahuatl dili|Svahili dili|Çince
"Semaver" kelimesi Türkçeye hangi dilden geçmiştir?|Rusça|Svahili dili|Arapça|Farsça
"Futbol" kelimesi Türkçeye hangi dilden geçmiştir?|İngilizce|Fince|Hintçe|İtalyanca
"Haşere" kelimesi Türkçeye hangi dilden geçmiştir?|Arapça|Farsça|İngilizce|İtalyanca
"Kaptan" kelimesi Türkçeye hangi dilden geçmiştir?|İtalyanca|Rusça|Nahuatl dili|Fince
"Kahraman" kelimesi Türkçeye hangi dilden geçmiştir?|Farsça|Nahuatl dili|Rusça|Çekçe
"Anahtar" kelimesi Türkçeye hangi dilden geçmiştir?|Yunanca|Avustralya yerli dili|Hintçe|Arapça
"Şalter" kelimesi Türkçeye hangi dilden geçmiştir?|Almanca|Fransızca|Çekçe|Farsça
"Kuaför" kelimesi Türkçeye hangi dilden geçmiştir?|Fransızca|Norveççe|Nahuatl dili|Hintçe
"Pencere" kelimesi Türkçeye hangi dilden geçmiştir?|Farsça|Bulgarca|Fince|İngilizce
"Iskonto" kelimesi Türkçeye hangi dilden geçmiştir?|İtalyanca|Farsça|Fransızca|Norveççe
"Pijama (kökü)" kelimesi Türkçeye hangi dilden geçmiştir?|Farsça|Avustralya yerli dili|Hintçe|İngilizce
"Safari" kelimesi Türkçeye hangi dilden geçmiştir?|Svahili dili|Japonca|Hintçe|Avustralya yerli dili
"Bumerang" kelimesi Türkçeye hangi dilden geçmiştir?|Avustralya yerli dili|İtalyanca|Fransızca|Hintçe
"Kumandan" kelimesi Türkçeye hangi dilden geçmiştir?|Fransızca|Norveççe|Çince|İtalyanca
"Karaoke" kelimesi Türkçeye hangi dilden geçmiştir?|Japonca|Farsça|İngilizce|İtalyanca
"Çay (kökü)" kelimesi Türkçeye hangi dilden geçmiştir?|Çince|Nahuatl dili|Yunanca|İngilizce
"Fiyort" kelimesi Türkçeye hangi dilden geçmiştir?|Norveççe|Almanca|Çekçe|İtalyanca
"Domates (kökü)" kelimesi Türkçeye hangi dilden geçmiştir?|Nahuatl dili|İngilizce|Japonca|Arapça
IKEA markası hangi ülkede doğdu?|İsveç|Birleşik Arap Emirlikleri|İtalya|Estonya
LEGO markası hangi ülkede doğdu?|Danimarka|Güney Kore|Avusturya|İsveç
Nokia markası hangi ülkede doğdu?|Finlandiya|Güney Kore|Estonya|Hollanda
Samsung markası hangi ülkede doğdu?|Güney Kore|Avusturya|Finlandiya|İsviçre
Adidas markası hangi ülkede doğdu?|Almanya|Birleşik Arap Emirlikleri|İsviçre|Çin
Zara markası hangi ülkede doğdu?|İspanya|İtalya|Brezilya|Güney Kore
Red Bull markası hangi ülkede doğdu?|Avusturya|Finlandiya|İsveç|İsviçre
Nestlé markası hangi ülkede doğdu?|İsviçre|Estonya|İngiltere|Çin
Philips markası hangi ülkede doğdu?|Hollanda|Danimarka|Avusturya|İsveç
Ferrari markası hangi ülkede doğdu?|İtalya|Meksika|Avustralya|Japonya
Toyota markası hangi ülkede doğdu?|Japonya|Meksika|Kanada|Romanya
Lenovo markası hangi ülkede doğdu?|Çin|İsviçre|Fransa|Meksika
Škoda markası hangi ülkede doğdu?|Çekya|Fransa|Danimarka|İtalya
Dacia markası hangi ülkede doğdu?|Romanya|Fransa|Finlandiya|Hindistan
Tata markası hangi ülkede doğdu?|Hindistan|Çin|Hollanda|Meksika
Havaianas markası hangi ülkede doğdu?|Brezilya|Meksika|Hollanda|İsviçre
Lacoste markası hangi ülkede doğdu?|Fransa|İsviçre|Birleşik Arap Emirlikleri|Güney Kore
Rolls-Royce markası hangi ülkede doğdu?|İngiltere|Finlandiya|Meksika|İtalya
Heineken markası hangi ülkede doğdu?|Hollanda|Kanada|Estonya|Meksika
Swarovski markası hangi ülkede doğdu?|Avusturya|Çin|İsveç|Hollanda
Haribo markası hangi ülkede doğdu?|Almanya|Hollanda|Estonya|İsveç
Ferrero Rocher markası hangi ülkede doğdu?|İtalya|Almanya|Avusturya|Güney Kore
Spotify markası hangi ülkede doğdu?|İsveç|Avusturya|Brezilya|İtalya
Skype'ın yazılımının geliştirildiği markası hangi ülkede doğdu?|Estonya|Birleşik Arap Emirlikleri|İtalya|Hollanda
BlackBerry markası hangi ülkede doğdu?|Kanada|Avusturya|Meksika|İspanya
Corona birası markası hangi ülkede doğdu?|Meksika|Finlandiya|Estonya|İspanya
Emirates markası hangi ülkede doğdu?|Birleşik Arap Emirlikleri|Meksika|Finlandiya|Fransa
Pirelli markası hangi ülkede doğdu?|İtalya|İsviçre|Hollanda|Japonya
UGG markası hangi ülkede doğdu?|Avustralya|Japonya|İsviçre|Hollanda
Rolex'in bugünkü merkezi markası hangi ülkede doğdu?|İsviçre|Romanya|İspanya|Brezilya
Yeni Zelanda ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|kivi|bozkurt|altın kartal|inek
Avustralya ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|kanguru|bozkurt|dodo|tapir
Hindistan ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|kaplan|quetzal kuşu|springbok antilobu|boz ayı
Çin ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|dev panda|kaplan|kanguru|tapir
Tayland ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|fil|boz ayı|kaplan|kivi
Bolivya ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|lama|boz ayı|tapir|horoz
Peru ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|vikunya|kanguru|Komodo ejderi|kivi
Kolombiya ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|kondor|quetzal kuşu|at|kunduz
Kanada ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|kunduz|boz ayı|kuğu|dev panda
ABD ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|kel kartal|boz ayı|inek|dev panda
Finlandiya ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|boz ayı|inek|dev panda|kaplan
Fransa ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|horoz|boz ayı|inek|kel kartal
Danimarka ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|kuğu|kunduz|inek|tapir
Güney Afrika ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|springbok antilobu|inek|tapir|lama
Meksika ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|altın kartal|springbok antilobu|vikunya|fil
Guatemala ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|quetzal kuşu|lama|tapir|horoz
Mauritius ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|dodo|inek|bozkurt|fil
Endonezya ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|Komodo ejderi|horoz|dev panda|kunduz
Türkmenistan ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|at|horoz|lama|kaplan
Türkiye ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|bozkurt/kurt|kunduz|horoz|kuğu
Nepal ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|inek|altın kartal|Komodo ejderi|kel kartal
Belize ülkesinin ulusal hayvanı ya da simgesi hayvan hangisidir?|tapir|altın kartal|kaplan|bozkurt
Domates atma festivali La Tomatina hangi ülkede yapılır?|İspanya|Almanya|Çin|Guatemala
Yuvarlanan peyniri kovalama yarışı hangi ülkede yapılır?|İngiltere|Tayland|Finlandiya|Türkiye
Eş taşıma dünya şampiyonası hangi ülkede yapılır?|Finlandiya|Türkiye|Çin|İtalya
Renkli toz bayramı Holi hangi ülkede yapılır?|Hindistan|Güney Kore|İtalya|İspanya
Ölüler Günü şenlikleri hangi ülkede yapılır?|Meksika|Finlandiya|İtalya|İspanya
Songkran su savaşı bayramı hangi ülkede yapılır?|Tayland|Guatemala|İspanya|Brezilya
Oktoberfest hangi ülkede yapılır?|Almanya|Galler|Brezilya|Finlandiya
Maymunlara açık büfe festivali hangi ülkede yapılır?|Tayland|İspanya|Meksika|Guatemala
Çamur festivali Boryeong hangi ülkede yapılır?|Güney Kore|Finlandiya|İtalya|Rusya
Portakal savaşı hangi ülkede yapılır?|İtalya|Guatemala|Tayland|Güney Kore
Buzdan şehir Harbin festivali hangi ülkede yapılır?|Çin|Türkiye|Rusya|Güney Kore
Cep telefonu fırlatma şampiyonası hangi ülkede yapılır?|Finlandiya|Galler|İspanya|Tayland
Beyaz Geceler şenliği hangi ülkede yapılır?|Rusya|Almanya|Galler|İtalya
Bataklıkta şnorkelle yüzme şampiyonası hangi ülkede yapılır?|Galler|Guatemala|Güney Kore|Türkiye
Boğa önünde koşu San Fermín hangi ülkede yapılır?|İspanya|Rusya|Çin|Güney Kore
Rio Karnavalı hangi ülkede yapılır?|Brezilya|Hindistan|İngiltere|Tayland
Mesir macunu saçma şenliği hangi ülkede yapılır?|Türkiye|İngiltere|Guatemala|Tayland
Dev uçurtmalı Ölüler Günü hangi ülkede yapılır?|Guatemala|Brezilya|Rusya|İtalya
Dünya Kadınlar Günü hangi ayda kutlanır?|mart|ağustos|temmuz|haziran
Dünya Su Günü hangi ayda kutlanır?|mart|haziran|nisan|ekim
Dünya Tiyatro Günü hangi ayda kutlanır?|mart|ekim|eylül|kasım
Dünya Kitap Günü hangi ayda kutlanır?|nisan|ağustos|aralık|ekim
Dünya Çevre Günü hangi ayda kutlanır?|haziran|kasım|ağustos|mayıs
Dünya Kedi (8'i) Günü hangi ayda kutlanır?|ağustos|haziran|mart|aralık
Dünya Hayvanları Koruma Günü hangi ayda kutlanır?|ekim|şubat|aralık|nisan
Dünya Çocuk Hakları Günü hangi ayda kutlanır?|kasım|temmuz|mart|şubat
Dünya AIDS Günü hangi ayda kutlanır?|aralık|ekim|nisan|haziran
Dünya Pi Günü hangi ayda kutlanır?|mart|ağustos|ekim|kasım
Dünya İşçi (1'i) Günü hangi ayda kutlanır?|mayıs|ekim|mart|nisan
Dünya Mülteciler Günü hangi ayda kutlanır?|haziran|kasım|eylül|mart
Dünya Çikolata (7'si) Günü hangi ayda kutlanır?|temmuz|ekim|aralık|ağustos
Dünya Emoji Günü hangi ayda kutlanır?|temmuz|mart|haziran|şubat
Dünya Barış (BM) Günü hangi ayda kutlanır?|eylül|nisan|kasım|mart
Dünya Öğretmenler (UNESCO) Günü hangi ayda kutlanır?|ekim|kasım|ağustos|mart
Dünya Gıda Günü hangi ayda kutlanır?|ekim|nisan|haziran|şubat
Dünya Sevgililer Günü hangi ayda kutlanır?|şubat|ekim|mart|kasım
Dünya Sağlık Günü hangi ayda kutlanır?|nisan|aralık|ekim|mart
Dünya İnsan Hakları Günü hangi ayda kutlanır?|aralık|ekim|şubat|kasım
Barut hangi ülkede icat edildi ya da ortaya çıktı?|Çin|Yeni Zelanda|Çekya|Japonya
Kâğıt hangi ülkede icat edildi ya da ortaya çıktı?|Çin|Macaristan|İsveç|Almanya
Hesap makinesi Curta hangi ülkede icat edildi ya da ortaya çıktı?|Lihtenştayn|İsveç|Japonya|Çekya
Karaoke makinesi hangi ülkede icat edildi ya da ortaya çıktı?|Japonya|Kanada|Çin|Yeni Zelanda
QR kod hangi ülkede icat edildi ya da ortaya çıktı?|Japonya|İsveç|Fransa|Macaristan
Üç noktalı emniyet kemeri hangi ülkede icat edildi ya da ortaya çıktı?|İsveç|Avustralya|Rusya|Yeni Zelanda
Dinamit hangi ülkede icat edildi ya da ortaya çıktı?|İsveç|Fransa|Çin|Rusya
Fermuarı geliştiren Sundback'in memleketi hangi ülkede icat edildi ya da ortaya çıktı?|İsveç|Çekya|Almanya|Macaristan
Tükenmez kalemi geliştiren László Bíró'nun memleketi hangi ülkede icat edildi ya da ortaya çıktı?|Macaristan|Japonya|Lihtenştayn|İsveç
Zekâ küpü (Rubik küpü) hangi ülkede icat edildi ya da ortaya çıktı?|Macaristan|İsveç|Çekya|Kanada
Tetris hangi ülkede icat edildi ya da ortaya çıktı?|Rusya/Sovyetler Birliği|Fransa|Japonya|Çin
Sudoku'nun bugünkü adı hangi ülkede icat edildi ya da ortaya çıktı?|Japonya|Çin|İsveç|Etiyopya
Satrancın atası çaturanga hangi ülkede icat edildi ya da ortaya çıktı?|Hindistan|İsveç|Kanada|Japonya
İnsülin tedavisi hangi ülkede icat edildi ya da ortaya çıktı?|Kanada|Çin|Yeni Zelanda|Japonya
Kontak lensi üreten Otto Wichterle'nin memleketi hangi ülkede icat edildi ya da ortaya çıktı?|Çekya|İsveç|Macaristan|Kanada
İlk posta pulu hangi ülkede icat edildi ya da ortaya çıktı?|İngiltere|Macaristan|Japonya|İsveç
Sıcak hava balonuyla insanlı ilk uçuş hangi ülkede icat edildi ya da ortaya çıktı?|Fransa|Çin|Etiyopya|Japonya
Braille alfabesi hangi ülkede icat edildi ya da ortaya çıktı?|Fransa|İsveç|Çin|Japonya
Matbaada metal harf (Gutenberg) hangi ülkede icat edildi ya da ortaya çıktı?|Almanya|Fransa|İngiltere|Çin
Wi-Fi için önemli CSIRO buluşu hangi ülkede icat edildi ya da ortaya çıktı?|Avustralya|Japonya|Macaristan|İsveç
Bungee jumping'in ticari hâli hangi ülkede icat edildi ya da ortaya çıktı?|Yeni Zelanda|Japonya|Rusya|Hindistan
Kahvenin anavatanı hangi ülkede icat edildi ya da ortaya çıktı?|Etiyopya|Almanya|Çin|Japonya
Origami hangi ülkede icat edildi ya da ortaya çıktı?|Japonya|Almanya|Kanada|İngiltere
Marka adı "Adidas" nereden gelir?|kurucusunun adından|Latince dinle sözcüğünden|Latince yuvarlanıyorum sözcüğünden|hazımsızlık anlamındaki dispepsi sözcüğünden
Marka adı "Pepsi" nereden gelir?|hazımsızlık anlamındaki dispepsi sözcüğünden|Yunan zafer tanrıçasından|Moby Dick romanındaki bir karakterden|bir kız çocuğunun adından
Marka adı "Nike" nereden gelir?|Yunan zafer tanrıçasından|Latince ses sözcüğünden|Moby Dick romanındaki bir karakterden|bir kız çocuğunun adından
Marka adı "Mercedes" nereden gelir?|bir kız çocuğunun adından|Latince dinle sözcüğünden|Latince ses sözcüğünden|Moby Dick romanındaki bir karakterden
Marka adı "Volvo" nereden gelir?|Latince yuvarlanıyorum sözcüğünden|dünyanın en büyük nehrinden|gökyüzü ve eşten eşe sözcüklerinden|Gulliver'in Gezileri'ndeki yaratıklardan
Marka adı "Audi" nereden gelir?|Latince dinle sözcüğünden|Yunan zafer tanrıçasından|mitolojik at Pegasus'tan|bir antilop türünden
Marka adı "Starbucks" nereden gelir?|Moby Dick romanındaki bir karakterden|Gulliver'in Gezileri'ndeki yaratıklardan|dünyanın en büyük nehrinden|Korece çağdaşlık sözcüğünden
Marka adı "Amazon" nereden gelir?|dünyanın en büyük nehrinden|Latince yuvarlanıyorum sözcüğünden|bir antilop türünden|kurucusunun adından
Marka adı "Nivea" nereden gelir?|Latince kar beyazı sözcüğünden|bir antilop türünden|dünyanın en büyük nehrinden|mitolojik at Pegasus'tan
Marka adı "Haribo" nereden gelir?|kurucunun adı ve şehrinin ilk hecelerinden|bir kız çocuğunun adından|mitolojik at Pegasus'tan|Moby Dick romanındaki bir karakterden
Marka adı "Yahoo" nereden gelir?|Gulliver'in Gezileri'ndeki yaratıklardan|hazımsızlık anlamındaki dispepsi sözcüğünden|Moby Dick romanındaki bir karakterden|Latince kar beyazı sözcüğünden
Marka adı "Sony" nereden gelir?|Latince ses sözcüğünden|Yunan zafer tanrıçasından|hazımsızlık anlamındaki dispepsi sözcüğünden|bir antilop türünden
Marka adı "Asus" nereden gelir?|mitolojik at Pegasus'tan|bir kız çocuğunun adından|Korece çağdaşlık sözcüğünden|Latince kar beyazı sözcüğünden
Marka adı "Reebok" nereden gelir?|bir antilop türünden|kurucunun adı ve şehrinin ilk hecelerinden|mitolojik at Pegasus'tan|kurucusunun adından
Marka adı "Skype" nereden gelir?|gökyüzü ve eşten eşe sözcüklerinden|dünyanın en büyük nehrinden|Moby Dick romanındaki bir karakterden|Latince kar beyazı sözcüğünden
Marka adı "Hyundai" nereden gelir?|Korece çağdaşlık sözcüğünden|Yunan zafer tanrıçasından|kurucusunun adından|Latince yuvarlanıyorum sözcüğünden
Marka adı "Vodafone" nereden gelir?|ses, veri ve telefon sözcüklerinden|hazımsızlık anlamındaki dispepsi sözcüğünden|Korece çağdaşlık sözcüğünden|Latince ses sözcüğünden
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
İngilizcede "Hare" adıyla bilinen hayvan hangisidir?|yaban tavşanı|sırtlan|hamsi|gergedan
İngilizcede "Goat" adıyla bilinen hayvan hangisidir?|keçi|kara kurbağası|yengeç|denizyıldızı
İngilizcede "Sheep" adıyla bilinen hayvan hangisidir?|koyun|palyaço balığı|midye|denizyıldızı
İngilizcede "Swan" adıyla bilinen hayvan hangisidir?|kuğu|akbaba|kara kurbağası|pars
İngilizcede "Eagle" adıyla bilinen hayvan hangisidir?|kartal|keçi|alabalık|buzağı
İngilizcede "Vulture" adıyla bilinen hayvan hangisidir?|akbaba|istiridye|ton balığı|alabalık
İngilizcede "Crow" adıyla bilinen hayvan hangisidir?|karga|kelebek|karıncayiyen|sivrisinek
İngilizcede "Sparrow" adıyla bilinen hayvan hangisidir?|serçe|kılıç balığı|hamsi|bülbül
İngilizcede "Nightingale" adıyla bilinen hayvan hangisidir?|bülbül|horoz|kurt|gergedan
İngilizcede "Pelican" adıyla bilinen hayvan hangisidir?|pelikan|gergedan|karıncayiyen|hamsi
İngilizcede "Bat" adıyla bilinen hayvan hangisidir?|yarasa|ren geyiği|balina|karga
İngilizcede "Bear" adıyla bilinen hayvan hangisidir?|ayı|kertenkele|iribaş|palyaço balığı
İngilizcede "Fox" adıyla bilinen hayvan hangisidir?|tilki|buzağı|koyun|kurt
İngilizcede "Wolf" adıyla bilinen hayvan hangisidir?|kurt|kuğu|karınca|kokarca
İngilizcede "Deer" adıyla bilinen hayvan hangisidir?|geyik|pelikan|ren geyiği|buzağı
İngilizcede "Moose" adıyla bilinen hayvan hangisidir?|sığın|alabalık|su aygırı|sırtlan
İngilizcede "Camel" adıyla bilinen hayvan hangisidir?|deve|kurt|karga|keçi
İngilizcede "Hippo" adıyla bilinen hayvan hangisidir?|su aygırı|kara kurbağası|hamam böceği|karınca
İngilizcede "Rhino" adıyla bilinen hayvan hangisidir?|gergedan|sırtlan|sığın|ayı
İngilizcede "Leopard" adıyla bilinen hayvan hangisidir?|pars|rakun|kuğu|yaban tavşanı
İngilizcede "Hyena" adıyla bilinen hayvan hangisidir?|sırtlan|su aygırı|yaban tavşanı|iribaş
İngilizcede "Whale" adıyla bilinen hayvan hangisidir?|balina|solucan|karınca|ahtapot
İngilizcede "Shark" adıyla bilinen hayvan hangisidir?|köpek balığı|akbaba|yengeç|pire
İngilizcede "Octopus" adıyla bilinen hayvan hangisidir?|ahtapot|akbaba|geyik|balina
İngilizcede "Squid" adıyla bilinen hayvan hangisidir?|kalamar|katır|tilki|bit
İngilizcede "Jellyfish" adıyla bilinen hayvan hangisidir?|denizanası|kuğu|kara kaplumbağası|keçi
İngilizcede "Starfish" adıyla bilinen hayvan hangisidir?|denizyıldızı|karınca|kurt|istiridye
İngilizcede "Oyster" adıyla bilinen hayvan hangisidir?|istiridye|gergedan|kokarca|arı
İngilizcede "Mussel" adıyla bilinen hayvan hangisidir?|midye|koyun|iribaş|pars
İngilizcede "Crab" adıyla bilinen hayvan hangisidir?|yengeç|ayı|horoz|sırtlan
İngilizcede "Clownfish" adıyla bilinen hayvan hangisidir?|palyaço balığı|tilki|karıncayiyen|pelikan
İngilizcede "Tuna" adıyla bilinen hayvan hangisidir?|ton balığı|kelebek|deve|tembel hayvan
İngilizcede "Trout" adıyla bilinen hayvan hangisidir?|alabalık|örümcek|kalamar|yarasa
İngilizcede "Eel" adıyla bilinen hayvan hangisidir?|yılan balığı|buzağı|yarasa|sığın
İngilizcede "Anchovy" adıyla bilinen hayvan hangisidir?|hamsi|tembel hayvan|iribaş|palyaço balığı
İngilizcede "Swordfish" adıyla bilinen hayvan hangisidir?|kılıç balığı|sığın|kokarca|karga
İngilizcede "Butterfly" adıyla bilinen hayvan hangisidir?|kelebek|hamam böceği|karga|akbaba
İngilizcede "Bee" adıyla bilinen hayvan hangisidir?|arı|su aygırı|sırtlan|gergedan
İngilizcede "Wasp" adıyla bilinen hayvan hangisidir?|yaban arısı|kartal|sığın|kelebek
İngilizcede "Ant" adıyla bilinen hayvan hangisidir?|karınca|yılan balığı|sırtlan|yaban tavşanı
İngilizcede "Spider" adıyla bilinen hayvan hangisidir?|örümcek|kara kaplumbağası|ton balığı|sırtlan
İngilizcede "Mosquito" adıyla bilinen hayvan hangisidir?|sivrisinek|ton balığı|hamsi|geyik
İngilizcede "Cockroach" adıyla bilinen hayvan hangisidir?|hamam böceği|geyik|balina|bit
İngilizcede "Flea" adıyla bilinen hayvan hangisidir?|pire|bülbül|horoz|köpek balığı
İngilizcede "Louse" adıyla bilinen hayvan hangisidir?|bit|ahtapot|alabalık|köpek balığı
İngilizcede "Tick" adıyla bilinen hayvan hangisidir?|kene|katır|yaban tavşanı|solucan
İngilizcede "Earthworm" adıyla bilinen hayvan hangisidir?|solucan|horoz|tembel hayvan|sığın
İngilizcede "Lizard" adıyla bilinen hayvan hangisidir?|kertenkele|katır|tavuk|pars
İngilizcede "Toad" adıyla bilinen hayvan hangisidir?|kara kurbağası|yılan balığı|yaban tavşanı|ahtapot
İngilizcede "Tadpole" adıyla bilinen hayvan hangisidir?|iribaş|kılıç balığı|kelebek|kara kurbağası
İngilizcede "Tortoise" adıyla bilinen hayvan hangisidir?|kara kaplumbağası|bit|kılıç balığı|kurt
İngilizcede "Hen" adıyla bilinen hayvan hangisidir?|tavuk|kara kurbağası|sivrisinek|solucan
İngilizcede "Rooster" adıyla bilinen hayvan hangisidir?|horoz|pars|kertenkele|iribaş
İngilizcede "Calf" adıyla bilinen hayvan hangisidir?|buzağı|rakun|serçe|hamsi
İngilizcede "Cub" adıyla bilinen hayvan hangisidir?|ayı yavrusu|istiridye|kartal|kılıç balığı
İngilizcede "Mule" adıyla bilinen hayvan hangisidir?|katır|kara kurbağası|istiridye|kılıç balığı
İngilizcede "Reindeer" adıyla bilinen hayvan hangisidir?|ren geyiği|alabalık|pars|denizyıldızı
İngilizcede "Raccoon" adıyla bilinen hayvan hangisidir?|rakun|ton balığı|iribaş|midye
İngilizcede "Skunk" adıyla bilinen hayvan hangisidir?|kokarca|rakun|alabalık|yarasa
İngilizcede "Porcupine" adıyla bilinen hayvan hangisidir?|oklu kirpi|kelebek|serçe|hamsi
İngilizcede "Anteater" adıyla bilinen hayvan hangisidir?|karıncayiyen|karga|yengeç|ayı yavrusu
İngilizcede "Sloth" adıyla bilinen hayvan hangisidir?|tembel hayvan|ton balığı|geyik|balina
"Siyam" hangi hayvan türünün ırkıdır?|kedi|koyun|keçi|köpek
"Arap (safkan)" hangi hayvan türünün ırkıdır?|at|kedi|keçi|koyun
"Merinos" hangi hayvan türünün ırkıdır?|koyun|horoz|at|sığır
"Holstein" hangi hayvan türünün ırkıdır?|sığır|at|köpek|koyun
"Saanen" hangi hayvan türünün ırkıdır?|keçi|köpek|kedi|at
"Boz ırk" hangi hayvan türünün ırkıdır?|sığır|koyun|kedi|keçi
"Ragdoll" hangi hayvan türünün ırkıdır?|kedi|köpek|at|keçi
"Appaloosa" hangi hayvan türünün ırkıdır?|at|köpek|kedi|koyun
"Mustang" hangi hayvan türünün ırkıdır?|at|köpek|kedi|keçi
"Angus" hangi hayvan türünün ırkıdır?|sığır|tavuk|at|koyun
"Sakız" hangi hayvan türünün ırkıdır?|koyun|kedi|köpek|sığır
"Karayaka" hangi hayvan türünün ırkıdır?|koyun|köpek|tavuk|kedi
"Leghorn" hangi hayvan türünün ırkıdır?|tavuk|köpek|at|koyun
"Denizli" hangi hayvan türünün ırkıdır?|horoz/tavuk|sığır|at|kedi
"Border Collie" hangi hayvan türünün ırkıdır?|köpek|at|tavuk|güvercin
"Maine Coon" hangi hayvan türünün ırkıdır?|kedi|sığır|köpek|koyun
"Sfenks" hangi hayvan türünün ırkıdır?|kedi|horoz|koyun|köpek
"Labrador" hangi hayvan türünün ırkıdır?|köpek|at|tavuk|kedi
"Haflinger" hangi hayvan türünün ırkıdır?|at|kedi|sığır|tavuk
"Poodle" hangi hayvan türünün ırkıdır?|köpek|kedi|keçi|at
"Kıvırcık" hangi hayvan türünün ırkıdır?|koyun|kedi|köpek|güvercin
"Pug" hangi hayvan türünün ırkıdır?|köpek|sığır|koyun|horoz
"Scottish Fold" hangi hayvan türünün ırkıdır?|kedi|tavuk|köpek|at
"Husky" hangi hayvan türünün ırkıdır?|köpek|at|sığır|güvercin
"Jersey" hangi hayvan türünün ırkıdır?|sığır|tavuk|at|horoz
"Doberman" hangi hayvan türünün ırkıdır?|köpek|kedi|at|tavuk
"Simental" hangi hayvan türünün ırkıdır?|sığır|kedi|at|köpek
"Lipizzan" hangi hayvan türünün ırkıdır?|at|sığır|kedi|horoz
"Taklacı" hangi hayvan türünün ırkıdır?|güvercin|köpek|tavuk|kedi
"Chow Chow" hangi hayvan türünün ırkıdır?|köpek|horoz|sığır|kedi
"Ahal Teke" hangi hayvan türünün ırkıdır?|at|koyun|keçi|sığır
"Vyandot" hangi hayvan türünün ırkıdır?|tavuk|köpek|koyun|keçi
"British Shorthair" hangi hayvan türünün ırkıdır?|kedi|sığır|köpek|horoz
"Kilis" hangi hayvan türünün ırkıdır?|keçi|kedi|at|sığır
Dev panda doğada en çok nerede yaşar?|Çin|Orta Afrika|Batı Avustralya|Yeni Zelanda
Koala doğada en çok nerede yaşar?|Avustralya|Orta Afrika|Kuzey Kutbu|Baykal Gölü
Kutup ayısı doğada en çok nerede yaşar?|Kuzey Kutbu|Yeni Zelanda|Foça çevresi|And Dağları
İmparator penguen doğada en çok nerede yaşar?|Antarktika|Amazon havzası|Kuzey Kutbu|Baykal Gölü
Halka kuyruklu lemur doğada en çok nerede yaşar?|Madagaskar|Japonya|Foça çevresi|Birecik
Dağ gorili doğada en çok nerede yaşar?|Orta Afrika|Antarktika|Avustralya|Kuzey Amerika
Orangutan doğada en çok nerede yaşar?|Borneo ve Sumatra|Kuzey Amerika|Kuzey Kutbu|Galapagos Adaları
Deniz iguanası doğada en çok nerede yaşar?|Galapagos Adaları|Afrika savanı|Amazon havzası|Kuzey Amerika
Kelaynak (Türkiye'de) doğada en çok nerede yaşar?|Birecik|Amazon havzası|Kuzey Amerika|Çin
Akdeniz foku (Türkiye'de) doğada en çok nerede yaşar?|Foça çevresi/Foça|Kuzey Kutbu|Amazon havzası|Antarktika
Kiwi kuşu doğada en çok nerede yaşar?|Yeni Zelanda|Orta Afrika|Birecik|Hindistan
Lama doğada en çok nerede yaşar?|And Dağları|Orta Afrika|Kuzey Kutbu|Afrika savanı
Kar leoparı doğada en çok nerede yaşar?|Orta Asya dağları|Kuzey Kutbu|Baykal Gölü|Avustralya
Anakonda doğada en çok nerede yaşar?|Amazon havzası|Avustralya|Baykal Gölü|Antarktika
Kel kartal doğada en çok nerede yaşar?|Kuzey Amerika|Orta Afrika|Baykal Gölü|Hindistan
Zürafa doğada en çok nerede yaşar?|Afrika savanı|Orta Asya dağları|Baykal Gölü|Borneo ve Sumatra
Japon makağı doğada en çok nerede yaşar?|Japonya|Orta Asya dağları|Foça çevresi|Kuzey Kutbu
Bengal kaplanı doğada en çok nerede yaşar?|Hindistan|Avustralya|Orta Asya dağları|Orta Afrika
Quokka doğada en çok nerede yaşar?|Batı Avustralya|Afrika savanı|And Dağları|Orta Asya dağları
Baykal foku doğada en çok nerede yaşar?|Baykal Gölü|Japonya|Borneo ve Sumatra|Çin
Yarasa hangi hayvan grubundandır?|memeli|kuş|derisi dikenli|balık
Penguen hangi hayvan grubundandır?|kuş|memeli|balık|yumuşakça
Yunus hangi hayvan grubundandır?|memeli|iki yaşamlı|sürüngen|derisi dikenli
Kertenkele hangi hayvan grubundandır?|sürüngen|memeli|balık|örümceğimsi
Semender hangi hayvan grubundandır?|iki yaşamlı/amfibi|memeli|kabuklu|yumuşakça
Deniz atı hangi hayvan grubundandır?|balık|sürüngen|örümceğimsi|halkalı solucan
Akrep hangi hayvan grubundandır?|örümceğimsi|sürüngen|memeli|balık
Istakoz hangi hayvan grubundandır?|kabuklu|memeli|balık|derisi dikenli
Ahtapot hangi hayvan grubundandır?|yumuşakça|sürüngen|kemirgen|keseli
Karınca hangi hayvan grubundandır?|böcek|knidli|sürüngen|örümceğimsi
Kirpi (hayvan) hangi hayvan grubundandır?|memeli|örümceğimsi|kuş|keseli
Deniz kestanesi hangi hayvan grubundandır?|derisi dikenli|keseli|böcek|kuş
Mercan hangi hayvan grubundandır?|knidli|kuş|kabuklu|halkalı solucan
Solucan hangi hayvan grubundandır?|halkalı solucan|böcek|sürüngen|iki yaşamlı
Müren hangi hayvan grubundandır?|balık|memeli|böcek|kabuklu
Kanguru hangi hayvan grubundandır?|keseli|sürüngen|memeli|kuş
Kaplumbağa hangi hayvan grubundandır?|sürüngen|memeli|kabuklu|böcek
Tavuk hangi hayvan grubundandır?|kuş|kabuklu|sürüngen|iki yaşamlı
Sincap hangi hayvan grubundandır?|kemirgen|kuş|örümceğimsi|kabuklu
Koala en çok neyle beslenir?|okaliptüs yaprağı|dut yaprağı|ağaçtaki böcekler|salyangoz
Dev panda en çok neyle beslenir?|bambu|balık ve kalamar|dut yaprağı|denizanası
Kunduz en çok neyle beslenir?|ağaç kabuğu|kan|salyangoz|leş
Karıncayiyen en çok neyle beslenir?|karınca ve termit|salyangoz|ağaç kabuğu|fare
Vampir yarasa en çok neyle beslenir?|kan|salyangoz|denizanası|bambu
Sinek kuşu en çok neyle beslenir?|çiçek özü|kril|ağaçtaki böcekler|okaliptüs yaprağı
Akbaba en çok neyle beslenir?|leş|fare|dev kalamar|balık ve kalamar
Mavi balina en çok neyle beslenir?|kril|bambu|çiçek özü|denizanası
Ateş böceği larvası en çok neyle beslenir?|salyangoz|ağaçtaki böcekler|dut yaprağı|kril
Ağaçkakan en çok neyle beslenir?|ağaçtaki böcekler|dev kalamar|dut yaprağı|karınca ve termit
Deri sırtlı kaplumbağa en çok neyle beslenir?|denizanası|okaliptüs yaprağı|leş|kan
İpek böceği en çok neyle beslenir?|dut yaprağı|leş|ağaç kabuğu|salyangoz
Kaşalot en çok neyle beslenir?|dev kalamar|okaliptüs yaprağı|karınca ve termit|denizanası
Fok en çok neyle beslenir?|balık ve kalamar|dut yaprağı|dev kalamar|kril
Peçeli baykuş en çok neyle beslenir?|fare|dut yaprağı|dev kalamar|kan
Latince adı "Ursus maritimus" olan canlı hangisidir?|kutup ayısı|eşek|zürafa|yaban domuzu
Latince adı "Puma concolor" olan canlı hangisidir?|puma|altın kartal|yeşilbaş ördek|kızıl sincap
Latince adı "Panthera onca" olan canlı hangisidir?|jaguar|somon|tek hörgüçlü deve|eşek
Latince adı "Panthera pardus" olan canlı hangisidir?|pars|kutup ayısı|gökdoğan|altın kartal
Latince adı "Panthera uncia" olan canlı hangisidir?|kar leoparı|afalina yunus|pars|tek hörgüçlü deve
Latince adı "Homo sapiens" olan canlı hangisidir?|insan|kızıl sincap|zürafa|hamsi
Latince adı "Equus asinus" olan canlı hangisidir?|eşek|gökdoğan|insan|beyaz leylek
Latince adı "Sus scrofa" olan canlı hangisidir?|yaban domuzu|yeşilbaş ördek|jaguar|kızıl geyik
Latince adı "Cervus elaphus" olan canlı hangisidir?|kızıl geyik|kutup ayısı|yedi benekli uğur böceği|gökdoğan
Latince adı "Rattus norvegicus" olan canlı hangisidir?|sıçan|yedi benekli uğur böceği|puma|serçe
Latince adı "Sciurus vulgaris" olan canlı hangisidir?|kızıl sincap|engerek|koala|yaban domuzu
Latince adı "Corvus corax" olan canlı hangisidir?|kuzgun|kutup ayısı|engerek|zürafa
Latince adı "Ciconia ciconia" olan canlı hangisidir?|beyaz leylek|sıçan|yedi benekli uğur böceği|kızıl sincap
Latince adı "Aquila chrysaetos" olan canlı hangisidir?|altın kartal|yedi benekli uğur böceği|jaguar|engerek
Latince adı "Falco peregrinus" olan canlı hangisidir?|gökdoğan|kızıl sincap|serçe|engerek
Latince adı "Passer domesticus" olan canlı hangisidir?|serçe|afalina yunus|kuzgun|beyaz leylek
Latince adı "Anas platyrhynchos" olan canlı hangisidir?|yeşilbaş ördek|kızıl sincap|sardalya|serçe
Latince adı "Vipera" olan canlı hangisidir?|engerek|zürafa|afalina yunus|insan
Latince adı "Bombyx mori" olan canlı hangisidir?|ipek böceği|yaban domuzu|sardalya|sıçan
Latince adı "Coccinella septempunctata" olan canlı hangisidir?|yedi benekli uğur böceği|altın kartal|sardalya|sıçan
Latince adı "Giraffa camelopardalis" olan canlı hangisidir?|zürafa|hamsi|somon|afalina yunus
Latince adı "Phascolarctos cinereus" olan canlı hangisidir?|koala|kızıl sincap|ipek böceği|sıçan
Latince adı "Tursiops truncatus" olan canlı hangisidir?|afalina yunus|kuzgun|sardalya|sıçan
Latince adı "Salmo salar" olan canlı hangisidir?|somon|kuzgun|kutup ayısı|kar leoparı
Latince adı "Sardina pilchardus" olan canlı hangisidir?|sardalya|serçe|zürafa|kızıl sincap
Latince adı "Engraulis encrasicolus" olan canlı hangisidir?|hamsi|kar leoparı|insan|yedi benekli uğur böceği
Latince adı "Alces alces" olan canlı hangisidir?|sığın|gökdoğan|kızıl geyik|puma
Latince adı "Camelus dromedarius" olan canlı hangisidir?|tek hörgüçlü deve|jaguar|serçe|yaban domuzu
Ahtapotun kalbi hakkında doğru olan hangisidir?|üç tanedir|siyahtır|insanla aynı sayıdadır|yoktur
İneğin midesi hakkında doğru olan hangisidir?|dört bölmelidir|yoktur|insanla aynı sayıdadır|üç tanedir
Bal arısının iğnesi hakkında doğru olan hangisidir?|soktuktan sonra kopar|ayaklarındadır|insanla aynı sayıdadır|beynin yarısıyla olur
Zürafanın boyun omuru hakkında doğru olan hangisidir?|insanla aynı sayıdadır|270 derece kadar döner|üç tanedir|dört bölmelidir
Kelebeğin tat alma duyusu hakkında doğru olan hangisidir?|ayaklarındadır|kemiksizdir|beynin yarısıyla olur|siyahtır
Su aygırının teri hakkında doğru olan hangisidir?|kırmızımsıdır|siyahtır|kemiksizdir|beynin yarısıyla olur
Baykuşun başı hakkında doğru olan hangisidir?|270 derece kadar döner|soktuktan sonra kopar|dört bölmelidir|beynin yarısıyla olur
Fil hortumunun yapısı hakkında doğru olan hangisidir?|kemiksizdir|üç tanedir|yoktur|insanla aynı sayıdadır
Denizyıldızının beyni hakkında doğru olan hangisidir?|yoktur|beynin yarısıyla olur|soktuktan sonra kopar|siyahtır
Kedinin tatlı tadını alma yetisi hakkında doğru olan hangisidir?|yoktur|kemiksizdir|kırmızımsıdır|beynin yarısıyla olur
Kutup ayısının derisi hakkında doğru olan hangisidir?|siyahtır|yoktur|beynin yarısıyla olur|üç tanedir
Karidesin kalbi hakkında doğru olan hangisidir?|başındadır|kemiksizdir|insanla aynı sayıdadır|üç tanedir
Yunusun uykusu hakkında doğru olan hangisidir?|beynin yarısıyla olur|siyahtır|kemiksizdir|başındadır
Devenin göz kapağı hakkında doğru olan hangisidir?|üç tanedir|insanla aynı sayıdadır|270 derece kadar döner|kırmızımsıdır
Havyar hangi hayvandan elde edilir ya da onun ürünüdür?|mersin balığı|ispermeçet balinası|misk kedisi|Ankara tavşanı
Angora yünü hangi hayvandan elde edilir ya da onun ürünüdür?|Ankara tavşanı|mersin balığı|koşinil böceği|fil
Kopi luwak kahvesini işleyen canlı hangi hayvandan elde edilir ya da onun ürünüdür?|misk kedisi|fil|mersin balığı|koşinil böceği
Fildişi hangi hayvandan elde edilir ya da onun ürünüdür?|fil|ispermeçet balinası|koşinil böceği|misk kedisi
Bal mumu hangi hayvandan elde edilir ya da onun ürünüdür?|bal arısı|Ankara tavşanı|ispermeçet balinası|fil
Amber (ambergris) hangi hayvandan elde edilir ya da onun ürünüdür?|ispermeçet balinası|misk kedisi|koşinil böceği|Ankara tavşanı
Karmin boyası hangi hayvandan elde edilir ya da onun ürünüdür?|koşinil böceği|bal arısı|Ankara tavşanı|ispermeçet balinası
Okapi nasıl bir hayvandır?|zürafanın akrabası|yaban kedisi|ince çeneli timsah|göçmen antilop
Aksolotl nasıl bir hayvandır?|semender|zehirli yılan|deniz memelisi|iri tüylü örümcek
Kapibara nasıl bir hayvandır?|dev kemirgen|ayakta nöbet tutan küçük etçil|Madagaskar primatı|semender
Fennek nasıl bir hayvandır?|çöl tilkisi/tilki|benekli geyik|ince çeneli timsah|dev kertenkele
Dugong nasıl bir hayvandır?|deniz memelisi|yırtıcı balık|uçamayan papağan|küçük maymun
Kakapo nasıl bir hayvandır?|uçamayan papağan|küçük maymun|semender|dev kertenkele
Komodo ejderi nasıl bir hayvandır?|dev kertenkele|göçmen antilop|yumurtlayan memeli|tehlikeli tekmesi olan kuş
Pangolin nasıl bir hayvandır?|pullu memeli|yabani köpek|uçamayan kuş|iri tüylü örümcek
Kivi nasıl bir hayvandır?|uçamayan kuş|boynuzlu balina|zehirli yılan|zürafanın akrabası
Ocelot nasıl bir hayvandır?|yaban kedisi|zürafanın akrabası|tehlikeli tekmesi olan kuş|göçmen antilop
Narval nasıl bir hayvandır?|boynuzlu balina|iri gözlü primat|deniz memelisi|kısa hortumlu otçul
Tarsiyer nasıl bir hayvandır?|iri gözlü primat|yaban kedisi|deniz memelisi|Madagaskar primatı
Ornitorenk nasıl bir hayvandır?|yumurtlayan memeli|zürafanın akrabası|dev kemirgen|iri tüylü örümcek
Marmoset nasıl bir hayvandır?|küçük maymun|yabani köpek|yırtıcı balık|lamanın akrabası
Tapir nasıl bir hayvandır?|kısa hortumlu otçul|deniz memelisi|çöl tilkisi|Madagaskar primatı
Dingo nasıl bir hayvandır?|yabani köpek|boynuzlu balina|dev kertenkele|kısa hortumlu otçul
Bonobo nasıl bir hayvandır?|insansı maymun|dev kertenkele|göçmen antilop|küçük maymun
Mirket nasıl bir hayvandır?|ayakta nöbet tutan küçük etçil|yırtıcı balık|boynuzlu balina|dev vatoz
Vikunya nasıl bir hayvandır?|lamanın akrabası|iri tüylü örümcek|insansı maymun|zürafanın akrabası
Tarantula nasıl bir hayvandır?|iri tüylü örümcek|yaban kedisi|uçamayan kuş|dev vatoz
Mamba nasıl bir hayvandır?|zehirli yılan|yaban kedisi|semender|lamanın akrabası
Barakuda nasıl bir hayvandır?|yırtıcı balık|iri gözlü primat|iri tüylü örümcek|uçamayan papağan
Manta nasıl bir hayvandır?|dev vatoz|zürafanın akrabası|iri gözlü primat|yumurtlayan memeli
Kazuar nasıl bir hayvandır?|tehlikeli tekmesi olan kuş|pullu memeli|deniz memelisi|çöl tilkisi
Axis nasıl bir hayvandır?|benekli geyik|zehirli yılan|pullu memeli|küçük maymun
İbis nasıl bir hayvandır?|uzun kıvrık gagalı kuş|çöl tilkisi|uçamayan papağan|dev kertenkele
Gavial nasıl bir hayvandır?|ince çeneli timsah|iri gözlü primat|zehirli yılan|benekli geyik
Lemur nasıl bir hayvandır?|Madagaskar primatı|yırtıcı balık|pullu memeli|küçük maymun
Opossum nasıl bir hayvandır?|ölü taklidi yapan keseli|benekli geyik|kısa hortumlu otçul|uçamayan kuş
Gnu nasıl bir hayvandır?|göçmen antilop|dev kertenkele|lamanın akrabası|ayakta nöbet tutan küçük etçil
Bilimsel adı "Canis lupus" olan hayvan hangisidir?|kurt|koyun|porsuk|Afrika fili
Bilimsel adı "Panthera leo" olan hayvan hangisidir?|aslan|şempanze|kirpi|dev panda
Bilimsel adı "Panthera tigris" olan hayvan hangisidir?|kaplan|kunduz|deve kuşu|çita
Bilimsel adı "Ursus arctos" olan hayvan hangisidir?|boz ayı|deniz atı|at|sığır
Bilimsel adı "Equus caballus" olan hayvan hangisidir?|at|keçi|sığır|aslan
Bilimsel adı "Bos taurus" olan hayvan hangisidir?|sığır|kunduz|aslan|boz ayı
Bilimsel adı "Gallus gallus domesticus" olan hayvan hangisidir?|tavuk|dev panda|katil balina|büyük beyaz köpek balığı
Bilimsel adı "Apis mellifera" olan hayvan hangisidir?|bal arısı|çita|porsuk|koyun
Bilimsel adı "Vulpes vulpes" olan hayvan hangisidir?|kızıl tilki|kara sinek|at|katil balina
Bilimsel adı "Felis catus" olan hayvan hangisidir?|kedi|kara sinek|deve kuşu|katil balina
Bilimsel adı "Balaenoptera musculus" olan hayvan hangisidir?|mavi balina|su samuru|büyük beyaz köpek balığı|kurt
Bilimsel adı "Orcinus orca" olan hayvan hangisidir?|katil balina|şempanze|porsuk|ev faresi
Bilimsel adı "Loxodonta africana" olan hayvan hangisidir?|Afrika fili|aslan|sığır|bal arısı
Bilimsel adı "Ailuropoda melanoleuca" olan hayvan hangisidir?|dev panda|porsuk|kızıl tilki|tavuk
Bilimsel adı "Acinonyx jubatus" olan hayvan hangisidir?|çita|mavi balina|ev faresi|boz ayı
Bilimsel adı "Pan troglodytes" olan hayvan hangisidir?|şempanze|ev faresi|deve kuşu|kirpi
Bilimsel adı "Bubo bubo" olan hayvan hangisidir?|puhu|Afrika fili|tavuk|dev panda
Bilimsel adı "Lutra lutra" olan hayvan hangisidir?|su samuru|at|katil balina|kara sinek
Bilimsel adı "Mus musculus" olan hayvan hangisidir?|ev faresi|tavuk|kurt|su samuru
Bilimsel adı "Oryctolagus cuniculus" olan hayvan hangisidir?|tavşan|su samuru|mavi balina|ev faresi
Bilimsel adı "Meles meles" olan hayvan hangisidir?|porsuk|katil balina|deve kuşu|su samuru
Bilimsel adı "Capra hircus" olan hayvan hangisidir?|keçi|mavi balina|katil balina|koyun
Bilimsel adı "Ovis aries" olan hayvan hangisidir?|koyun|iribaş deniz kaplumbağası|ev faresi|kızıl tilki
Bilimsel adı "Struthio camelus" olan hayvan hangisidir?|deve kuşu|büyük beyaz köpek balığı|kurt|su samuru
Bilimsel adı "Carcharodon carcharias" olan hayvan hangisidir?|büyük beyaz köpek balığı|kara sinek|iribaş deniz kaplumbağası|mavi balina
Bilimsel adı "Caretta caretta" olan hayvan hangisidir?|iribaş deniz kaplumbağası|kedi|deve kuşu|puhu
Bilimsel adı "Musca domestica" olan hayvan hangisidir?|kara sinek|su samuru|kedi|aslan
Bilimsel adı "Hippocampus" olan hayvan hangisidir?|deniz atı|Afrika fili|mavi balina|tavuk
Bilimsel adı "Erinaceus europaeus" olan hayvan hangisidir?|kirpi|porsuk|kara sinek|at
Bilimsel adı "Castor fiber" olan hayvan hangisidir?|kunduz|porsuk|tavuk|kızıl tilki
Akita köpek ırkının kökeni hangi ülkedir?|Japonya|Fransa|Arjantin|Hırvatistan
Rottweiler köpek ırkının kökeni hangi ülkedir?|Almanya|Kongo|Macaristan|Türkiye
Chihuahua köpek ırkının kökeni hangi ülkedir?|Meksika|Kore|İngiltere|İsviçre
Kangal köpek ırkının kökeni hangi ülkedir?|Türkiye|Fransa|Arjantin|Japonya
Samoyed köpek ırkının kökeni hangi ülkedir?|Rusya|Meksika|Fransa|Türkiye
Dalmaçyalı köpek ırkının kökeni hangi ülkedir?|Hırvatistan|Kore|Türkiye|Meksika
Saint Bernard köpek ırkının kökeni hangi ülkedir?|İsviçre|Kore|Hırvatistan|İngiltere
Beagle köpek ırkının kökeni hangi ülkedir?|İngiltere|Japonya|Kore|Rusya
Corgi köpek ırkının kökeni hangi ülkedir?|Galler|Meksika|Almanya|Türkiye
Komondor köpek ırkının kökeni hangi ülkedir?|Macaristan|Çin|Arjantin|İngiltere
Basenji köpek ırkının kökeni hangi ülkedir?|Kongo|Galler|Arjantin|Japonya
Shih Tzu köpek ırkının kökeni hangi ülkedir?|Çin|Kongo|Japonya|Macaristan
Golden Retriever köpek ırkının kökeni hangi ülkedir?|İskoçya|Arjantin|Kore|Galler
Dogo Argentino köpek ırkının kökeni hangi ülkedir?|Arjantin|Almanya|Kongo|İngiltere
Rhodesian Ridgeback köpek ırkının kökeni hangi ülkedir?|Zimbabve|Arjantin|İskoçya|Kongo
Maltese köpek ırkının kökeni hangi ülkedir?|Malta|Kore|Çin|Galler
Papillon köpek ırkının kökeni hangi ülkedir?|Fransa|İsviçre|Malta|Rusya
Jindo köpek ırkının kökeni hangi ülkedir?|Kore|Galler|İskoçya|Zimbabve
Kurdun çıkardığı sese ne denir?|uluma|böğürme|anırma|tıslama
Atın çıkardığı sese ne denir?|kişneme|kükreme|miyavlama|uluma
Eşeğin çıkardığı sese ne denir?|anırma|ötme|vıraklama|uluma
İneğin çıkardığı sese ne denir?|böğürme|vıraklama|ötme|tıslama
Koyunun çıkardığı sese ne denir?|meleme|dem çekme|vızıldama|vıraklama
Kedinin çıkardığı sese ne denir?|miyavlama|uluma|dem çekme|havlama
Aslanın çıkardığı sese ne denir?|kükreme|havlama|böğürme|miyavlama
Yılanın çıkardığı sese ne denir?|tıslama|ötme|gıdaklama|uluma
Kurbağanın çıkardığı sese ne denir?|vıraklama|gaklama|ötme|dem çekme
Karganın çıkardığı sese ne denir?|gaklama|kükreme|dem çekme|gıdaklama
Horozun çıkardığı sese ne denir?|ötme|vızıldama|anırma|vıraklama
Arının çıkardığı sese ne denir?|vızıldama|ötme|meleme|anırma
Tavuğun çıkardığı sese ne denir?|gıdaklama|cıvıldama|uluma|tıslama
Kumrunun çıkardığı sese ne denir?|dem çekme/kuğurma|meleme|tıslama|vızıldama
Serçenin çıkardığı sese ne denir?|cıvıldama|anırma|tıslama|gaklama
Köpeğin çıkardığı sese ne denir?|havlama|uluma|böğürme|vıraklama
Atın yavrusuna ne ad verilir?|tay|malak|kuzu|köşek
Eşeğin yavrusuna ne ad verilir?|sıpa|malak|köşek|çoçka
İneğin yavrusuna ne ad verilir?|buzağı|malak|çoçka|civciv
Koyunun yavrusuna ne ad verilir?|kuzu|buzağı|civciv|göcen
Keçinin yavrusuna ne ad verilir?|oğlak|palaz|malak|buzağı
Köpeğin yavrusuna ne ad verilir?|enik|oğlak|göcen|köşek
Tavuğun yavrusuna ne ad verilir?|civciv|tay|palaz|malak
Mandanın yavrusuna ne ad verilir?|malak|sıpa|çoçka|kuzu
Devenin yavrusuna ne ad verilir?|köşek/potuk|oğlak|tay|sıpa
Domuzun yavrusuna ne ad verilir?|çoçka|palaz|civciv|köşek
Tavşanın yavrusuna ne ad verilir?|göcen|sıpa|malak|oğlak
Kazın yavrusuna ne ad verilir?|palaz|göcen|buzağı|sıpa
Dünyada en hızlı koşan kara hayvanı hangisidir?|çita|deri sırtlı deniz kaplumbağası|gezgin albatros|balina köpek balığı
Dünyada en büyük hayvan hangisidir?|mavi balina|yarasa|balina köpek balığı|Komodo ejderi
Dünyada en uzun boylu hayvan hangisidir?|zürafa|yarasa|imparator penguen|gökdoğan
Dünyada en büyük kuş hangisidir?|deve kuşu|gökdoğan|arı sinek kuşu|sivrisinek
Dünyada en küçük kuş hangisidir?|arı sinek kuşu|Sibirya kaplanı|kapibara|doğu gorili
Dünyada en hızlı dalış yapan kuş hangisidir?|gökdoğan|çita|balina köpek balığı|Komodo ejderi
Dünyada en büyük balık hangisidir?|balina köpek balığı|yarasa|deri sırtlı deniz kaplumbağası|gezgin albatros
Dünyada en büyük sürüngen hangisidir?|tuzlu su timsahı|deve kuşu|ağsı piton|mavi balina
Dünyada en büyük primat hangisidir?|doğu gorili|Sibirya kaplanı|Komodo ejderi|ağsı piton
Dünyada en ağır kemirgen hangisidir?|kapibara|Grönland köpek balığı|doğu gorili|mavi balina
Dünyada en uzun yılan hangisidir?|ağsı piton|tuzlu su timsahı|sivrisinek|gökdoğan
Dünyada en büyük kedigil hangisidir?|Sibirya kaplanı|yarasa|arı sinek kuşu|doğu gorili
Dünyada kanat açıklığı en geniş kuş hangisidir?|gezgin albatros|kapibara|gökdoğan|Komodo ejderi
Dünyada en büyük kertenkele hangisidir?|Komodo ejderi|imparator penguen|gezgin albatros|sivrisinek
Dünyada en çok insan ölümüne yol açan hayvan hangisidir?|sivrisinek|Sibirya kaplanı|kapibara|çita
Dünyada en büyük penguen hangisidir?|imparator penguen|arı sinek kuşu|yarasa|Sibirya kaplanı
Dünyada en uzun süre yaşayan omurgalı hangisidir?|Grönland köpek balığı|ağsı piton|yarasa|doğu gorili
Dünyada uçabilen tek memeli hangisidir?|yarasa|doğu gorili|arı sinek kuşu|Sibirya kaplanı
Dünyada en büyük deniz kaplumbağası hangisidir?|deri sırtlı deniz kaplumbağası|gezgin albatros|kapibara|arı sinek kuşu
İngilizcede "Hedgehog" hangi hayvandır?|kirpi|güvercin|ıstakoz|vaşak
İngilizcede "Owl" hangi hayvandır?|baykuş|bıldırcın|kırlangıç|salyangoz
İngilizcede "Squirrel" hangi hayvandır?|sincap|fok|karides|güvercin
İngilizcede "Badger" hangi hayvandır?|porsuk|sülük|yusufçuk|ateş böceği
İngilizcede "Seagull" hangi hayvandır?|martı|köstebek|ıstakoz|eşek
İngilizcede "Otter" hangi hayvandır?|su samuru|fok|uğur böceği|karides
İngilizcede "Weasel" hangi hayvandır?|gelincik|baykuş|kaz|kırlangıç
İngilizcede "Donkey" hangi hayvandır?|eşek|köstebek|sülük|mors
İngilizcede "Peacock" hangi hayvandır?|tavus kuşu|şahin|vaşak|eşek
İngilizcede "Turkey" hangi hayvandır?|hindi|güve|karides|salyangoz
İngilizcede "Lobster" hangi hayvandır?|ıstakoz|şahin|porsuk|çekirge
İngilizcede "Shrimp" hangi hayvandır?|karides|fok|çekirge|deve kuşu
İngilizcede "Ladybug" hangi hayvandır?|uğur böceği|tavus kuşu|porsuk|gelincik
İngilizcede "Grasshopper" hangi hayvandır?|çekirge|köstebek|porsuk|tavus kuşu
İngilizcede "Dragonfly" hangi hayvandır?|yusufçuk|martı|ateş böceği|kunduz
İngilizcede "Moth" hangi hayvandır?|güve|kırlangıç|kaz|şahin
İngilizcede "Woodpecker" hangi hayvandır?|ağaçkakan|vaşak|eşek|şahin
İngilizcede "Swallow" hangi hayvandır?|kırlangıç|köstebek|porsuk|deve kuşu
İngilizcede "Pigeon" hangi hayvandır?|güvercin|vaşak|tavus kuşu|karides
İngilizcede "Stork" hangi hayvandır?|leylek|kaz|fok|baykuş
İngilizcede "Beaver" hangi hayvandır?|kunduz|bıldırcın|fok|kaz
İngilizcede "Mole" hangi hayvandır?|köstebek|güve|fok|sülük
İngilizcede "Lynx" hangi hayvandır?|vaşak|hindi|ağaçkakan|baykuş
İngilizcede "Walrus" hangi hayvandır?|mors|cırcır böceği|su samuru|uğur böceği
İngilizcede "Seal" hangi hayvandır?|fok|kırlangıç|gelincik|turna
İngilizcede "Hawk" hangi hayvandır?|şahin|salyangoz|gelincik|uğur böceği
İngilizcede "Cricket" hangi hayvandır?|cırcır böceği|bıldırcın|baykuş|su samuru
İngilizcede "Firefly" hangi hayvandır?|ateş böceği|vaşak|güve|uğur böceği
İngilizcede "Snail" hangi hayvandır?|salyangoz|tavus kuşu|kaz|deve kuşu
İngilizcede "Leech" hangi hayvandır?|sülük|vaşak|kaz|çekirge
İngilizcede "Ostrich" hangi hayvandır?|deve kuşu|gelincik|sülük|kunduz
İngilizcede "Crane" hangi hayvandır?|turna|kırlangıç|bıldırcın|tavus kuşu
İngilizcede "Quail" hangi hayvandır?|bıldırcın|mors|hindi|vaşak
İngilizcede "Goose" hangi hayvandır?|kaz|ıstakoz|vaşak|şahin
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
Köpek balığının iskeleti neyden oluşur?|kıkırdaktan|kemikten|yağdan|kitinden
Ormanlar kralı olarak bilinen hayvan hangisidir?|aslan|at|karınca|tilki
Çölün gemisi olarak bilinen hayvan hangisidir?|deve|leylek|karınca|Afrika fili
İnsanın en sadık dostu olarak bilinen hayvan hangisidir?|köpek|aslan|leylek|deve
Ayakta uyuyabilen binek hayvanı olarak bilinen hayvan hangisidir?|at|aslan|tilki|karınca
Denizin zeki sekiz kollusu olarak bilinen hayvan hangisidir?|ahtapot|güvercin|köpek|tilki
Barışın simgesi olarak bilinen hayvan hangisidir?|güvercin|tilki|ahtapot|karınca
Bebek getirdiğine inanılan olarak bilinen hayvan hangisidir?|leylek|deve|köpek|Afrika fili
Çalışkanlığıyla masallara konu olan olarak bilinen hayvan hangisidir?|karınca|güvercin|tilki|papağan
Kurnazlığıyla masallara konu olan olarak bilinen hayvan hangisidir?|tilki|deve|at|Afrika fili
Yürüyen en büyük kara hayvanı olarak bilinen hayvan hangisidir?|Afrika fili|at|tilki|köpek
Konuşmayı taklit eden kuş olarak bilinen hayvan hangisidir?|papağan|tilki|güvercin|köpek`,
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
Plaka kodu 01 olan ilimiz hangisidir?|Adana|Yalova|Gaziantep|Şanlıurfa
Plaka kodu 06 olan ilimiz hangisidir?|Ankara|Çorum|Kayseri|Sakarya
Plaka kodu 07 olan ilimiz hangisidir?|Antalya|Zonguldak|Gaziantep|Rize
Plaka kodu 10 olan ilimiz hangisidir?|Balıkesir|Van|Yalova|Antalya
Plaka kodu 16 olan ilimiz hangisidir?|Bursa|Muğla|Çanakkale|Konya
Plaka kodu 17 olan ilimiz hangisidir?|Çanakkale|Şanlıurfa|Malatya|Elâzığ
Plaka kodu 19 olan ilimiz hangisidir?|Çorum|Kastamonu|Muğla|Kocaeli
Plaka kodu 20 olan ilimiz hangisidir?|Denizli|Giresun|Kocaeli|Ordu
Plaka kodu 21 olan ilimiz hangisidir?|Diyarbakır|Samsun|Kayseri|Düzce
Plaka kodu 22 olan ilimiz hangisidir?|Edirne|Hatay|Kocaeli|İzmir
Plaka kodu 23 olan ilimiz hangisidir?|Elâzığ|Çorum|Konya|Hatay
Plaka kodu 25 olan ilimiz hangisidir?|Erzurum|Van|Düzce|Gaziantep
Plaka kodu 26 olan ilimiz hangisidir?|Eskişehir|Giresun|Sinop|Samsun
Plaka kodu 27 olan ilimiz hangisidir?|Gaziantep|Çanakkale|Bursa|Balıkesir
Plaka kodu 28 olan ilimiz hangisidir?|Giresun|Yalova|Van|Kayseri
Plaka kodu 31 olan ilimiz hangisidir?|Hatay|Malatya|Erzurum|Van
Plaka kodu 33 olan ilimiz hangisidir?|Mersin|Giresun|Adana|Bursa
Plaka kodu 34 olan ilimiz hangisidir?|İstanbul|Sivas|Hatay|Giresun
Plaka kodu 35 olan ilimiz hangisidir?|İzmir|Yalova|Antalya|Gaziantep
Plaka kodu 36 olan ilimiz hangisidir?|Kars|Malatya|Konya|Düzce
Plaka kodu 37 olan ilimiz hangisidir?|Kastamonu|Muğla|Konya|Mersin
Plaka kodu 38 olan ilimiz hangisidir?|Kayseri|Şanlıurfa|İstanbul|Kütahya
Plaka kodu 41 olan ilimiz hangisidir?|Kocaeli|Düzce|Balıkesir|Şanlıurfa
Plaka kodu 42 olan ilimiz hangisidir?|Konya|Kayseri|Kocaeli|Diyarbakır
Plaka kodu 43 olan ilimiz hangisidir?|Kütahya|Edirne|İzmir|Çorum
Plaka kodu 44 olan ilimiz hangisidir?|Malatya|Denizli|Kütahya|Adana
Plaka kodu 45 olan ilimiz hangisidir?|Manisa|Mersin|Balıkesir|Rize
Plaka kodu 48 olan ilimiz hangisidir?|Muğla|Sinop|Çanakkale|Zonguldak
Plaka kodu 52 olan ilimiz hangisidir?|Ordu|Kütahya|Edirne|Bursa
Plaka kodu 53 olan ilimiz hangisidir?|Rize|Adana|Malatya|Kayseri
Plaka kodu 54 olan ilimiz hangisidir?|Sakarya|Zonguldak|Antalya|Gaziantep
Plaka kodu 55 olan ilimiz hangisidir?|Samsun|Kayseri|Ordu|Sakarya
Plaka kodu 57 olan ilimiz hangisidir?|Sinop|Kütahya|Mersin|Zonguldak
Plaka kodu 58 olan ilimiz hangisidir?|Sivas|Yalova|Çanakkale|Şanlıurfa
Plaka kodu 59 olan ilimiz hangisidir?|Tekirdağ|Erzurum|Eskişehir|Kastamonu
Plaka kodu 61 olan ilimiz hangisidir?|Trabzon|Samsun|Kayseri|Gaziantep
Plaka kodu 63 olan ilimiz hangisidir?|Şanlıurfa|Manisa|Eskişehir|Kastamonu
Plaka kodu 65 olan ilimiz hangisidir?|Van|Sinop|Adana|Diyarbakır
Plaka kodu 67 olan ilimiz hangisidir?|Zonguldak|Düzce|İstanbul|Edirne
Plaka kodu 77 olan ilimiz hangisidir?|Yalova|Antalya|Ordu|Denizli
Plaka kodu 81 olan ilimiz hangisidir?|Düzce|Sinop|Denizli|Samsun
Norveç devletinin başkenti neresidir?|Oslo|Maputo|Prag|Zagreb
Finlandiya devletinin başkenti neresidir?|Helsinki|Reykjavik|Tahran|Sofya
İsveç devletinin başkenti neresidir?|Stockholm|Viyana|Reykjavik|Kotte
Danimarka devletinin başkenti neresidir?|Kopenhag|Stockholm|Maputo|Belgrad
İzlanda devletinin başkenti neresidir?|Reykjavik|Gaborone|Encemine|Niamey
Portekiz devletinin başkenti neresidir?|Lizbon|Bangkok|Abu Dabi|Encemine
Macaristan devletinin başkenti neresidir?|Budapeşte|La Paz|Beyrut|Nassau
Bulgaristan devletinin başkenti neresidir?|Sofya|La Paz|Vientiane|Niamey
Romanya devletinin başkenti neresidir?|Bükreş|Buenos Aires|Budapeşte|Bern
Hırvatistan devletinin başkenti neresidir?|Zagreb|Manama|Port Moresby|Tahran
Sırbistan devletinin başkenti neresidir?|Belgrad|Nassau|Zagreb|Reykjavik
Çekya devletinin başkenti neresidir?|Prag|Buenos Aires|Tahran|Port Moresby
Polonya devletinin başkenti neresidir?|Varşova|Nassau|Malé|Port Moresby
Avusturya devletinin başkenti neresidir?|Viyana|Stockholm|Niamey|Varşova
İsviçre devletinin başkenti neresidir?|Bern|Bükreş|Phnom Penh|Niamey
Belçika devletinin başkenti neresidir?|Brüksel|Bağdat|Yaoundé|Manama
Ukrayna devletinin başkenti neresidir?|Kiev|Riyad|Zagreb|Seul
İran devletinin başkenti neresidir?|Tahran|Brüksel|Bükreş|Bangkok
Irak devletinin başkenti neresidir?|Bağdat|Tahran|Malé|Buenos Aires
Suriye devletinin başkenti neresidir?|Şam|Vientiane|Oslo|Tahran
Lübnan devletinin başkenti neresidir?|Beyrut|Prag|Port Moresby|Encemine
Suudi Arabistan devletinin başkenti neresidir?|Riyad|Phnom Penh|Malé|Pyongyang
Katar devletinin başkenti neresidir?|Doha|Zagreb|Beyrut|Pyongyang
Bahreyn devletinin başkenti neresidir?|Manama|Abu Dabi|San Salvador|Doha
Birleşik Arap Emirlikleri devletinin başkenti neresidir?|Abu Dabi|Gaborone|Oslo|Bangkok
Tayland devletinin başkenti neresidir?|Bangkok|Tegucigalpa|Belgrad|Riyad
Kamboçya devletinin başkenti neresidir?|Phnom Penh|Encemine|Bern|Riyad
Laos devletinin başkenti neresidir?|Vientiane|Kopenhag|Lizbon|Zagreb
Güney Kore devletinin başkenti neresidir?|Seul|Kotte|Prag|Bükreş
Kuzey Kore devletinin başkenti neresidir?|Pyongyang|Libreville|Managua|Kiev
Tayvan devletinin başkenti neresidir?|Taipei|Encemine|Viyana|Yaoundé
Sri Lanka (yasama) devletinin başkenti neresidir?|Kotte|Doha|Şam|Libreville
Maldivler devletinin başkenti neresidir?|Malé|Niamey|Budapeşte|Prag
Arjantin devletinin başkenti neresidir?|Buenos Aires|Kiev|Şam|Niamey
Bolivya (yönetim merkezi) devletinin başkenti neresidir?|La Paz|Brüksel|Managua|Beyrut
Honduras devletinin başkenti neresidir?|Tegucigalpa|Niamey|Maputo|Helsinki
Nikaragua devletinin başkenti neresidir?|Managua|Tahran|San Salvador|Gaborone
El Salvador devletinin başkenti neresidir?|San Salvador|Buenos Aires|Port Moresby|Maputo
Dominik Cumhuriyeti devletinin başkenti neresidir?|Santo Domingo|San Salvador|La Paz|Kotte
Bahamalar devletinin başkenti neresidir?|Nassau|Stockholm|Kotte|Prag
Çad devletinin başkenti neresidir?|Encemine|Seul|Port Moresby|San Salvador
Nijer devletinin başkenti neresidir?|Niamey|Prag|Viyana|Budapeşte
Kamerun devletinin başkenti neresidir?|Yaoundé|Antananarivo|Budapeşte|Stockholm
Gabon devletinin başkenti neresidir?|Libreville|Beyrut|Niamey|Brüksel
Madagaskar devletinin başkenti neresidir?|Antananarivo|Buenos Aires|Belgrad|Kiev
Mozambik devletinin başkenti neresidir?|Maputo|Şam|Bangkok|Kiev
Botsvana devletinin başkenti neresidir?|Gaborone|Phnom Penh|Port Moresby|Oslo
Eritre devletinin başkenti neresidir?|Asmara|Bern|Helsinki|Gaborone
Papua Yeni Gine devletinin başkenti neresidir?|Port Moresby|Encemine|Malé|Viyana
Londra şehrinin içinden ya da kıyısından geçen ünlü akarsu hangisidir?|Thames|Seyhan|Arno|Mississippi
Paris şehrinin içinden ya da kıyısından geçen ünlü akarsu hangisidir?|Sen|Tejo|Neva|Han
Roma şehrinin içinden ya da kıyısından geçen ünlü akarsu hangisidir?|Tiber|Tuna|Meriç|Mississippi
Kahire şehrinin içinden ya da kıyısından geçen ünlü akarsu hangisidir?|Nil|Mississippi|Tuna|Main
Bağdat şehrinin içinden ya da kıyısından geçen ünlü akarsu hangisidir?|Dicle|Sen|Arno|Elbe
Viyana şehrinin içinden ya da kıyısından geçen ünlü akarsu hangisidir?|Tuna|Asi|Seyhan|Potomac
Prag şehrinin içinden ya da kıyısından geçen ünlü akarsu hangisidir?|Vltava|Ganj|Sen|Tiber
Floransa şehrinin içinden ya da kıyısından geçen ünlü akarsu hangisidir?|Arno|Volga|Porsuk|Sen
Varşova şehrinin içinden ya da kıyısından geçen ünlü akarsu hangisidir?|Vistül|Nil|Elbe|Porsuk
Saint Petersburg şehrinin içinden ya da kıyısından geçen ünlü akarsu hangisidir?|Neva|Tejo|Sen|Asi
Köln şehrinin içinden ya da kıyısından geçen ünlü akarsu hangisidir?|Ren|Asi|Nil|Meriç
Hamburg şehrinin içinden ya da kıyısından geçen ünlü akarsu hangisidir?|Elbe|Mississippi|Hudson|Vistül
Adana şehrinin içinden ya da kıyısından geçen ünlü akarsu hangisidir?|Seyhan|Asi|Thames|Ganj
Antakya şehrinin içinden ya da kıyısından geçen ünlü akarsu hangisidir?|Asi|Tiber|Main|Vistül
Eskişehir şehrinin içinden ya da kıyısından geçen ünlü akarsu hangisidir?|Porsuk|Tejo|Tiber|Han
Amasya şehrinin içinden ya da kıyısından geçen ünlü akarsu hangisidir?|Yeşilırmak|Hudson|Meriç|Main
Kiev şehrinin içinden ya da kıyısından geçen ünlü akarsu hangisidir?|Dinyeper|Saint Lawrence|Seyhan|Sen
Lizbon şehrinin içinden ya da kıyısından geçen ünlü akarsu hangisidir?|Tejo|Vistül|Ganj|Sen
Dublin şehrinin içinden ya da kıyısından geçen ünlü akarsu hangisidir?|Liffey|Vistül|Neva|Ganj
Seul şehrinin içinden ya da kıyısından geçen ünlü akarsu hangisidir?|Han|Sen|Volga|Tuna
Edirne şehrinin içinden ya da kıyısından geçen ünlü akarsu hangisidir?|Meriç|Liffey|Ren|Thames
Varanasi şehrinin içinden ya da kıyısından geçen ünlü akarsu hangisidir?|Ganj|Neva|Mississippi|Ren
Washington şehrinin içinden ya da kıyısından geçen ünlü akarsu hangisidir?|Potomac|Mississippi|Vistül|Volga
New Orleans şehrinin içinden ya da kıyısından geçen ünlü akarsu hangisidir?|Mississippi|Thames|Liffey|Yeşilırmak
New York şehrinin içinden ya da kıyısından geçen ünlü akarsu hangisidir?|Hudson|Asi|Main|Seyhan
Volgograd şehrinin içinden ya da kıyısından geçen ünlü akarsu hangisidir?|Volga|Ganj|Neva|Mississippi
Montreal şehrinin içinden ya da kıyısından geçen ünlü akarsu hangisidir?|Saint Lawrence|Mississippi|Dinyeper|Yeşilırmak
Frankfurt şehrinin içinden ya da kıyısından geçen ünlü akarsu hangisidir?|Main|Sen|Neva|Asi
Perge hangi ilimizin sınırları içindedir?|Antalya|Mersin|Mardin|Bursa
Olimpos hangi ilimizin sınırları içindedir?|Antalya|Denizli|Burdur|Muğla
Bodrum Kalesi hangi ilimizin sınırları içindedir?|Muğla|Kars|Sinop|Şanlıurfa
Dalyan hangi ilimizin sınırları içindedir?|Muğla|Bitlis|Samsun|Elâzığ
Kelebekler Vadisi hangi ilimizin sınırları içindedir?|Muğla|Nevşehir|Sakarya|Kayseri
Bergama Akropolü hangi ilimizin sınırları içindedir?|İzmir|Sakarya|Mersin|Kırklareli
Çeşme hangi ilimizin sınırları içindedir?|İzmir|Çanakkale|Mersin|Karabük
Alaçatı hangi ilimizin sınırları içindedir?|İzmir|Van|Antalya|Kayseri
Kuşadası hangi ilimizin sınırları içindedir?|Aydın|Bursa|Mardin|Kastamonu
Didim Apollon Tapınağı hangi ilimizin sınırları içindedir?|Aydın|Kayseri|Ardahan|Kırklareli
Hierapolis hangi ilimizin sınırları içindedir?|Denizli|Isparta|Hatay|Kayseri
Sardes hangi ilimizin sınırları içindedir?|Manisa|İzmir|Nevşehir|Bitlis
Spil Dağı hangi ilimizin sınırları içindedir?|Manisa|Mersin|Bitlis|Muğla
Göreme hangi ilimizin sınırları içindedir?|Nevşehir|Mersin|Antalya|Bolu
Derinkuyu Yeraltı Şehri hangi ilimizin sınırları içindedir?|Nevşehir|Balıkesir|Bursa|Ankara
Ünye hangi ilimizin sınırları içindedir?|Ordu|Burdur|Hatay|Bursa
Karaca Mağarası hangi ilimizin sınırları içindedir?|Gümüşhane|Mardin|Bitlis|Bolu
Sarıkamış hangi ilimizin sınırları içindedir?|Kars|Kastamonu|Hatay|Sakarya
Çıldır Gölü hangi ilimizin sınırları içindedir?|Ardahan|Kırklareli|Sinop|Bitlis
Halfeti hangi ilimizin sınırları içindedir?|Şanlıurfa|Hakkâri|Bitlis|Bolu
Harran hangi ilimizin sınırları içindedir?|Şanlıurfa|Ardahan|Hatay|Sakarya
Balıklıgöl hangi ilimizin sınırları içindedir?|Şanlıurfa|Muğla|Bitlis|Kayseri
Dara Antik Kenti hangi ilimizin sınırları içindedir?|Mardin|Şanlıurfa|Sakarya|Antalya
Midyat hangi ilimizin sınırları içindedir?|Mardin|Manisa|Nevşehir|Bitlis
Ahlat Selçuklu Mezarlığı hangi ilimizin sınırları içindedir?|Bitlis|Van|Sinop|Ordu
Nemrut Krater Gölü hangi ilimizin sınırları içindedir?|Bitlis|Burdur|Antalya|Ardahan
Kapuzbaşı Şelaleleri hangi ilimizin sınırları içindedir?|Kayseri|Gümüşhane|Isparta|Balıkesir
Sultan Sazlığı hangi ilimizin sınırları içindedir?|Kayseri|Çanakkale|Ankara|Mardin
Şereflikoçhisar hangi ilimizin sınırları içindedir?|Ankara|Bitlis|Gümüşhane|Isparta
Beypazarı hangi ilimizin sınırları içindedir?|Ankara|İzmir|Hakkâri|Kastamonu
Yedigöller hangi ilimizin sınırları içindedir?|Bolu|Muğla|Kayseri|Denizli
Ilgaz Dağı Milli Parkı (en bilinen) hangi ilimizin sınırları içindedir?|Kastamonu|Antalya|Aydın|Van
İğneada Longoz Ormanları hangi ilimizin sınırları içindedir?|Kırklareli|Nevşehir|Bolu|Muğla
Bozcaada hangi ilimizin sınırları içindedir?|Çanakkale|Hatay|Şanlıurfa|Ankara
Gökçeada hangi ilimizin sınırları içindedir?|Çanakkale|Isparta|Hatay|Gümüşhane
Ayvalık hangi ilimizin sınırları içindedir?|Balıkesir|Aydın|Antalya|Kayseri
Cunda Adası hangi ilimizin sınırları içindedir?|Balıkesir|Şanlıurfa|Mersin|Çanakkale
Cumalıkızık hangi ilimizin sınırları içindedir?|Bursa|Aydın|Sinop|Muğla
İznik Gölü hangi ilimizin sınırları içindedir?|Bursa|Sinop|Şanlıurfa|Bitlis
Sapanca hangi ilimizin sınırları içindedir?|Sakarya|Şanlıurfa|Bitlis|Mersin
Eğirdir Gölü hangi ilimizin sınırları içindedir?|Isparta|Van|Elâzığ|Hakkâri
Sagalassos hangi ilimizin sınırları içindedir?|Burdur|Hatay|Antalya|Kırklareli
Kızkalesi hangi ilimizin sınırları içindedir?|Mersin|Nevşehir|Aydın|Şanlıurfa
Anamur hangi ilimizin sınırları içindedir?|Mersin|Bitlis|Manisa|Gümüşhane
Titus Tüneli hangi ilimizin sınırları içindedir?|Hatay|Samsun|Denizli|Çanakkale
Harput Kalesi hangi ilimizin sınırları içindedir?|Elâzığ|Hakkâri|Bitlis|Şanlıurfa
Kemaliye hangi ilimizin sınırları içindedir?|Erzincan|Denizli|Mersin|Elâzığ
Muradiye Şelalesi hangi ilimizin sınırları içindedir?|Van|Ankara|Kars|Çanakkale
Cilo Dağları hangi ilimizin sınırları içindedir?|Hakkâri|Şanlıurfa|Balıkesir|Muğla
Hamsilos Koyu hangi ilimizin sınırları içindedir?|Sinop|Şanlıurfa|İzmir|Mardin
Şahinkaya Kanyonu hangi ilimizin sınırları içindedir?|Samsun|Şanlıurfa|Gümüşhane|Isparta
Gideros Koyu hangi ilimizin sınırları içindedir?|Kastamonu|Bursa|Çanakkale|Mersin
Eskipazar hangi ilimizin sınırları içindedir?|Karabük|Elâzığ|Şanlıurfa|Kars
Fuji Dağı hangi ülkenin sınırları içindedir?|Japonya|Güney Afrika|Karadağ|Kuzey Kore
Etna Yanardağı hangi ülkenin sınırları içindedir?|İtalya|Kuzey Kore|Kırgızistan|Çekya
Bled Gölü hangi ülkenin sınırları içindedir?|Slovenya|İran|Yeni Zelanda|Honduras
Loch Ness Gölü hangi ülkenin sınırları içindedir?|İskoçya|Honduras|Tayland|Çekya
Uluru Kayası hangi ülkenin sınırları içindedir?|Avustralya|Güney Afrika|Yunanistan|Özbekistan
Moher Kayalıkları hangi ülkenin sınırları içindedir?|İrlanda|Yeni Zelanda|Avusturya|Çekya
Matmata yeraltı evleri hangi ülkenin sınırları içindedir?|Tunus|Butan|Çekya|Tanzanya
Serengeti hangi ülkenin sınırları içindedir?|Tanzanya|Honduras|Peru|Karadağ
Kruger Milli Parkı hangi ülkenin sınırları içindedir?|Güney Afrika|Yunanistan|Avusturya|ABD
Bali Adası hangi ülkenin sınırları içindedir?|Endonezya|Karadağ|Güney Kore|Yunanistan
Phuket hangi ülkenin sınırları içindedir?|Tayland|Türkiye|İsviçre|İrlanda
Boracay hangi ülkenin sınırları içindedir?|Filipinler|Slovenya|Tunus|Yeni Zelanda
Jeju Adası hangi ülkenin sınırları içindedir?|Güney Kore|Kırgızistan|Tanzanya|Honduras
Kandovan kaya evleri hangi ülkenin sınırları içindedir?|İran|İsviçre|Yeni Zelanda|Filipinler
Persepolis hangi ülkenin sınırları içindedir?|İran|Kırgızistan|Endonezya|Güney Afrika
Palmira hangi ülkenin sınırları içindedir?|Suriye|Tunus|Kuzey Makedonya|Filipinler
Baalbek hangi ülkenin sınırları içindedir?|Lübnan|Suriye|Türkmenistan|Karadağ
Ebu Simbel hangi ülkenin sınırları içindedir?|Mısır|Tanzanya|Çekya|Slovenya
Lalibela kiliseleri hangi ülkenin sınırları içindedir?|Etiyopya|Güney Afrika|İran|Filipinler
Nazca Çizgileri hangi ülkenin sınırları içindedir?|Peru|Yemen|Etiyopya|İtalya
Copán hangi ülkenin sınırları içindedir?|Honduras|Türkmenistan|Yeni Zelanda|Etiyopya
Tikal hangi ülkenin sınırları içindedir?|Guatemala|ABD|Japonya|Güney Kore
Yellowstone hangi ülkenin sınırları içindedir?|ABD|Türkmenistan|Güney Kore|Avustralya
Meteora hangi ülkenin sınırları içindedir?|Yunanistan|Honduras|Sri Lanka|İtalya
Kotor Körfezi hangi ülkenin sınırları içindedir?|Karadağ|Yemen|Güney Kore|Tayland
Ohri kenti hangi ülkenin sınırları içindedir?|Kuzey Makedonya|Yeni Zelanda|Mısır|Karadağ
Butrint hangi ülkenin sınırları içindedir?|Arnavutluk|Türkmenistan|Karadağ|Tunus
Cesky Krumlov hangi ülkenin sınırları içindedir?|Çekya|Avusturya|Yemen|Kuzey Makedonya
Hallstatt hangi ülkenin sınırları içindedir?|Avusturya|Sri Lanka|Lübnan|İsviçre
Matterhorn'un Zermatt yakası hangi ülkenin sınırları içindedir?|İsviçre|Karadağ|İrlanda|Kuzey Kore
Juche Kulesi hangi ülkenin sınırları içindedir?|Kuzey Kore|Japonya|Kuzey Makedonya|Etiyopya
Karakum'daki Cehennem Kapısı hangi ülkenin sınırları içindedir?|Türkmenistan|İtalya|Mısır|Kuzey Kore
Hive hangi ülkenin sınırları içindedir?|Özbekistan|Mısır|Türkiye|Sri Lanka
Issık Göl hangi ülkenin sınırları içindedir?|Kırgızistan|ABD|İskoçya|İtalya
Pamukkale hangi ülkenin sınırları içindedir?|Türkiye|Avustralya|Özbekistan|Arnavutluk
Sigiriya Kayası hangi ülkenin sınırları içindedir?|Sri Lanka|İskoçya|Yeni Zelanda|İrlanda
Paro Taktsang (Kaplan Yuvası) hangi ülkenin sınırları içindedir?|Butan|Guatemala|Slovenya|İran
Milford Sound hangi ülkenin sınırları içindedir?|Yeni Zelanda|Suriye|Tunus|Türkmenistan
Socotra Adası hangi ülkenin sınırları içindedir?|Yemen|İtalya|Yunanistan|İsviçre
Surinam hangi kıtadadır?|Güney Amerika|Avrupa|Asya|Afrika
Benin hangi kıtadadır?|Afrika|Okyanusya|Avrupa|Güney Amerika
Brunei hangi kıtadadır?|Asya|Avrupa|Güney Amerika|Afrika
Andorra hangi kıtadadır?|Avrupa|Afrika|Asya|Kuzey Amerika
Belize hangi kıtadadır?|Kuzey Amerika|Afrika|Asya|Okyanusya
Fiji hangi kıtadadır?|Okyanusya|Asya|Afrika|Avrupa
Togo hangi kıtadadır?|Afrika|Kuzey Amerika|Asya|Avrupa
Guyana hangi kıtadadır?|Güney Amerika|Asya|Avrupa|Okyanusya
Lihtenştayn hangi kıtadadır?|Avrupa|Kuzey Amerika|Afrika|Okyanusya
Doğu Timor hangi kıtadadır?|Asya|Afrika|Güney Amerika|Avrupa
Romanya ülkesinde hangi para kullanılır?|ley|birr|dram|taka
Danimarka ülkesinde hangi para kullanılır?|kron|guarani|dram|riel
Bulgaristan (2025 sonuna kadar) ülkesinde hangi para kullanılır?|leva|guarani|kron|riyal
Meksika ülkesinde hangi para kullanılır?|peso|riyal|kolon|avro
Endonezya ülkesinde hangi para kullanılır?|rupiah|taka|dolar|şilin
Suudi Arabistan ülkesinde hangi para kullanılır?|riyal|quetzal|guarani|tugrik
Nijerya ülkesinde hangi para kullanılır?|naira|dram|kron|riyal
Gana ülkesinde hangi para kullanılır?|cedi|ley|kron|leva
Kenya ülkesinde hangi para kullanılır?|şilin|riel|ley|peso
Moğolistan ülkesinde hangi para kullanılır?|tugrik|birr|riel|cedi
Ermenistan ülkesinde hangi para kullanılır?|dram|kvaça|naira|cedi
Bangladeş ülkesinde hangi para kullanılır?|taka|birr|kolon|naira
Etiyopya ülkesinde hangi para kullanılır?|birr|tugrik|leva|rupiah
Kosta Rika ülkesinde hangi para kullanılır?|kolon|dram|dolar|birr
Guatemala ülkesinde hangi para kullanılır?|quetzal|birr|peso|riyal
Zambiya ülkesinde hangi para kullanılır?|kvaça|kolon|guarani|riyal
Paraguay ülkesinde hangi para kullanılır?|guarani|taka|rupiah|riel
Kamboçya ülkesinde hangi para kullanılır?|riel|tugrik|dolar|şilin
Avustralya ülkesinde hangi para kullanılır?|dolar|şilin|rupiah|kvaça
Karadağ ülkesinde hangi para kullanılır?|avro|taka|guarani|naira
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
Mısır'ın Osmanlı topraklarına katılması hangi padişah döneminde oldu?|Yavuz Sultan Selim|İİ. Selim|İİİ. Ahmed|Kanuni Sultan Süleyman
Rodos'un fethi hangi padişah döneminde oldu?|Kanuni Sultan Süleyman|İİ. Mahmud|Orhan Gazi|İV. Mehmed
Kıbrıs'ın fethi hangi padişah döneminde oldu?|İİ. Selim|İİ. Mahmud|Yıldırım Bayezid|Abdülmecid
Sultanahmet Camii'nin yapımı hangi padişah döneminde oldu?|İ. Ahmed|İV. Mehmed|İİ. Selim|Kanuni Sultan Süleyman
Topkapı Sarayı'nın yapımına başlanması hangi padişah döneminde oldu?|Fatih Sultan Mehmed|İV. Murad|İİ. Abdülhamid|Yavuz Sultan Selim
Dolmabahçe Sarayı'nın yapımı hangi padişah döneminde oldu?|Abdülmecid|Kanuni Sultan Süleyman|Fatih Sultan Mehmed|İİ. Mahmud
Nizam-ı Cedid'in kurulması hangi padişah döneminde oldu?|İİİ. Selim|Kanuni Sultan Süleyman|İİ. Abdülhamid|İ. Murad
Bursa'nın fethi hangi padişah döneminde oldu?|Orhan Gazi|İİ. Selim|İV. Mehmed|İ. Ahmed
Edirne'nin alınması hangi padişah döneminde oldu?|İ. Murad|İİ. Mahmud|İİ. Abdülhamid|İİ. Selim
Anadolu Hisarı'nın yapımı hangi padişah döneminde oldu?|Yıldırım Bayezid|İ. Murad|İİ. Mahmud|Fatih Sultan Mehmed
Bağdat'ın 1638'de geri alınması hangi padişah döneminde oldu?|İV. Murad|Yıldırım Bayezid|İ. Ahmed|İİ. Abdülhamid
Hicaz Demiryolu'nun yapımı hangi padişah döneminde oldu?|İİ. Abdülhamid|Abdülmecid|İ. Ahmed|Kanuni Sultan Süleyman
Lale Devri hangi padişah döneminde oldu?|İİİ. Ahmed|İV. Mehmed|İİİ. Selim|Kanuni Sultan Süleyman
Takvim-i Vekayi'nin çıkması hangi padişah döneminde oldu?|İİ. Mahmud|Yavuz Sultan Selim|Fatih Sultan Mehmed|İV. Mehmed
Girit'in alınmasının tamamlanması hangi padişah döneminde oldu?|İV. Mehmed|Fatih Sultan Mehmed|İİ. Abdülhamid|Yıldırım Bayezid
Demir Leydi kimin lakabıdır ya da unvanıdır?|Margaret Thatcher|İİİ. Vlad|Otto von Bismarck|Hızır Reis
Güneş Kral kimin lakabıdır ya da unvanıdır?|XİV. Louis|İ. Richard|Erwin Rommel|Margaret Thatcher
Aslan Yürekli kimin lakabıdır ya da unvanıdır?|İ. Richard|Otto von Bismarck|Jeanne d'Arc|Gandhi
Korkunç İvan kimin lakabıdır ya da unvanıdır?|İV. İvan|Margaret Thatcher|Manfred von Richthofen|Gandhi
Demir Şansölye kimin lakabıdır ya da unvanıdır?|Otto von Bismarck|İİİ. Vlad|Manfred von Richthofen|Gandhi
Çöl Tilkisi kimin lakabıdır ya da unvanıdır?|Erwin Rommel|Jeanne d'Arc|İ. Richard|T. E. Lawrence
Orléans Bakiresi kimin lakabıdır ya da unvanıdır?|Jeanne d'Arc|XİV. Louis|İ. Elizabeth|Erwin Rommel
Kızıl Baron kimin lakabıdır ya da unvanıdır?|Manfred von Richthofen|Hızır Reis|Erwin Rommel|Margaret Thatcher
Bakire Kraliçe kimin lakabıdır ya da unvanıdır?|İ. Elizabeth|Hasan Paşa|Margaret Thatcher|İİİ. Vlad
Kazıklı Voyvoda kimin lakabıdır ya da unvanıdır?|İİİ. Vlad|Margaret Thatcher|Gandhi|XİV. Louis
Barbaros kimin lakabıdır ya da unvanıdır?|Hızır Reis|Jeanne d'Arc|Erwin Rommel|İ. Richard
Tiryaki kimin lakabıdır ya da unvanıdır?|Hasan Paşa|Hızır Reis|Otto von Bismarck|Margaret Thatcher
Mahatma kimin lakabıdır ya da unvanıdır?|Gandhi|Otto von Bismarck|Jeanne d'Arc|Margaret Thatcher
Arabistanlı kimin lakabıdır ya da unvanıdır?|T. E. Lawrence|Hasan Paşa|İİİ. Vlad|XİV. Louis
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
Türkiye Selçuklu devletinin ya da hanedanının kurucusu kimdir?|Kutalmışoğlu Süleyman Şah|Cengiz Han|Bilge Kül Kadir Han|İİ. Kiros
Moğol İmparatorluğu devletinin ya da hanedanının kurucusu kimdir?|Cengiz Han|Babür Şah|Alp Tegin|Nadir Şah
Babür İmparatorluğu devletinin ya da hanedanının kurucusu kimdir?|Babür Şah|İlteriş Kutluk Kağan|İİ. Kiros|Şah İsmail
Safevi devletinin ya da hanedanının kurucusu kimdir?|Şah İsmail|Tuğrul Bey|İlteriş Kutluk Kağan|Babür Şah
Eyyubi devletinin ya da hanedanının kurucusu kimdir?|Selahaddin Eyyubi|İİ. Kiros|Babür Şah|Tolunoğlu Ahmed
Karahanlı devletinin ya da hanedanının kurucusu kimdir?|Bilge Kül Kadir Han|Abdülaziz bin Suud|Şah İsmail|Bumin Kağan
Göktürk devletinin ya da hanedanının kurucusu kimdir?|Bumin Kağan|Alp Tegin|İlteriş Kutluk Kağan|Kutalmışoğlu Süleyman Şah
İkinci Göktürk devletinin ya da hanedanının kurucusu kimdir?|İlteriş Kutluk Kağan|Nadir Şah|Cengiz Han|Tolunoğlu Ahmed
Gazneli devletinin ya da hanedanının kurucusu kimdir?|Alp Tegin|Abdülaziz bin Suud|Şah İsmail|Chandragupta
Tolunoğulları devletinin ya da hanedanının kurucusu kimdir?|Tolunoğlu Ahmed|Chandragupta|Cengiz Han|Bumin Kağan
Pers Ahameniş İmparatorluğu devletinin ya da hanedanının kurucusu kimdir?|İİ. Kiros|Şah İsmail|Sargon|Osman Gazi
Akad devletinin ya da hanedanının kurucusu kimdir?|Sargon|İlteriş Kutluk Kağan|Tolunoğlu Ahmed|Cengiz Han
Maurya İmparatorluğu devletinin ya da hanedanının kurucusu kimdir?|Chandragupta|Abdülaziz bin Suud|Osman Gazi|İlteriş Kutluk Kağan
Afşar hanedanı devletinin ya da hanedanının kurucusu kimdir?|Nadir Şah|Selahaddin Eyyubi|Abdülaziz bin Suud|İİ. Kiros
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
Otlukbeli Savaşı hangi yılda gerçekleşti?|1473|1968|2002|1492
Ridaniye Savaşı hangi yılda gerçekleşti?|1517|1926|1040|1938
Mercidabık Savaşı hangi yılda gerçekleşti?|1516|1925|1934|1877
Birinci Viyana Kuşatması hangi yılda gerçekleşti?|1529|2005|1718|1979
Pasarofça Antlaşması hangi yılda gerçekleşti?|1718|1968|1945|1979
Küçük Kaynarca Antlaşması hangi yılda gerçekleşti?|1774|1648|1918|1529
Islahat Fermanı hangi yılda gerçekleşti?|1856|1516|1948|1529
Navarin baskını hangi yılda gerçekleşti?|1827|1877|1517|1949
93 Harbi'nin başlaması hangi yılda gerçekleşti?|1877|1473|1516|1774
Trablusgarp Savaşı'nın başlaması hangi yılda gerçekleşti?|1911|1984|1948|1492
Birinci Dünya Savaşı'nın başlaması hangi yılda gerçekleşti?|1914|1473|1948|1925
İkinci Dünya Savaşı'nın başlaması hangi yılda gerçekleşti?|1939|1962|1187|1945
Mondros Mütarekesi hangi yılda gerçekleşti?|1918|1773|1755|1939
Lozan Antlaşması hangi yılda gerçekleşti?|1923|1204|1988|2001
Şapka Kanunu hangi yılda gerçekleşti?|1925|1988|1918|1934
Türk Medeni Kanunu'nun kabulü hangi yılda gerçekleşti?|1926|1718|751|1936
Soyadı Kanunu hangi yılda gerçekleşti?|1934|1923|1926|1347
Atatürk'ün ölümü hangi yılda gerçekleşti?|1938|1988|1950|1755
Hatay'ın Türkiye'ye katılması hangi yılda gerçekleşti?|1939|1984|1516|MÖ 753
Türkiye'nin Birleşmiş Milletler'e kurucu üye olması hangi yılda gerçekleşti?|1945|1984|1755|1911
Türkiye'de Demokrat Parti'nin iktidara gelmesi hangi yılda gerçekleşti?|1950|1517|1827|1856
Montrö Boğazlar Sözleşmesi hangi yılda gerçekleşti?|1936|1948|1914|MÖ 753
Türkiye'de renkli yayına tam geçiş hangi yılda gerçekleşti?|1984|1941|1944|1588
Marmara Depremi hangi yılda gerçekleşti?|1999|2001|1492|1347
Fatih Sultan Mehmet Köprüsü'nün açılması hangi yılda gerçekleşti?|1988|2001|1827|1918
Türk lirasından altı sıfır atılması hangi yılda gerçekleşti?|2005|1941|1755|1939
Pearl Harbor baskını hangi yılda gerçekleşti?|1941|1945|1204|1911
Normandiya Çıkarması hangi yılda gerçekleşti?|1944|1648|1923|1517
İsrail'in kuruluşu hangi yılda gerçekleşti?|1948|1856|1925|1492
Çin Halk Cumhuriyeti'nin kuruluşu hangi yılda gerçekleşti?|1949|1990|1718|1588
Küba Devrimi'nin zaferi hangi yılda gerçekleşti?|1959|1529|1923|1877
Küba Füze Krizi hangi yılda gerçekleşti?|1962|1827|1517|2005
Kennedy suikastı hangi yılda gerçekleşti?|1963|1517|2002|1804
Martin Luther King'in öldürülmesi hangi yılda gerçekleşti?|1968|1187|79|64
İran İslam Devrimi hangi yılda gerçekleşti?|1979|1911|1755|1926
Falkland Savaşı hangi yılda gerçekleşti?|1982|1877|1925|1938
Challenger faciası hangi yılda gerçekleşti?|1986|1187|1529|1938
Nelson Mandela'nın hapisten çıkması hangi yılda gerçekleşti?|1990|1588|1914|1066
Avro banknotlarının dolaşıma girmesi hangi yılda gerçekleşti?|2002|1948|1938|1648
11 Eylül saldırıları hangi yılda gerçekleşti?|2001|1204|1529|1918
Lincoln suikastı hangi yılda gerçekleşti?|1865|1187|1939|476
Boston Çay Partisi hangi yılda gerçekleşti?|1773|1066|1962|1827
Napolyon'un imparator olması hangi yılda gerçekleşti?|1804|1529|1774|1588
Franz Ferdinand suikastı hangi yılda gerçekleşti?|1914|1918|1865|1944
Endülüs'te Gırnata'nın düşmesi hangi yılda gerçekleşti?|1492|476|1865|1773
Talas Savaşı hangi yılda gerçekleşti?|751|1963|1099|1473
Dandanakan Savaşı hangi yılda gerçekleşti?|1040|1914|MÖ 753|1187
Haçlıların Kudüs'ü ilk alması hangi yılda gerçekleşti?|1099|1926|1944|1968
Selahaddin Eyyubi'nin Kudüs'ü geri alması hangi yılda gerçekleşti?|1187|1347|1911|1473
Haçlıların Konstantinopolis'i yağmalaması hangi yılda gerçekleşti?|1204|1950|1529|1948
Luther'in 95 tezi hangi yılda gerçekleşti?|1517|1982|1918|1984
İspanyol Armadası'nın yenilmesi hangi yılda gerçekleşti?|1588|1925|1962|1948
Otuz Yıl Savaşları'nın bitişi hangi yılda gerçekleşti?|1648|1999|1040|1517
Lizbon Depremi hangi yılda gerçekleşti?|1755|2002|1040|1856
Hastings Savaşı hangi yılda gerçekleşti?|1066|1914|1962|1963
Kara Veba'nın Avrupa'ya ulaşması hangi yılda gerçekleşti?|1347|476|1516|1990
Roma'nın efsanevi kuruluşu hangi yılda gerçekleşti?|MÖ 753|1040|1517|64
Roma'da büyük yangın hangi yılda gerçekleşti?|64|1939|1773|1948
Vezüv'ün Pompeii'yi gömmesi hangi yılda gerçekleşti?|79|1914|1934|1944
Batı Roma'nın yıkılışı hangi yılda gerçekleşti?|476|1934|1588|1936
Kleopatra kimdi?|Mısır'ın son Ptolemaios kraliçesi|Bolu Beyi'ne başkaldıran halk kahramanı|fetihten sonra idam edilen sadrazam|Fatih'in hocası
Spartaküs kimdi?|Roma'ya isyan eden gladyatör|üç padişaha sadrazamlık eden devlet adamı|Siyasetname'yi yazan Selçuklu veziri|Çin'e giden Venedikli gezgin
Attila kimdi?|Avrupa Hun hükümdarı|casuslukla suçlanıp idam edilen dansçı|aktrislikten gelen Bizans imparatoriçesi|İstanbul'da rasathane kuran gökbilimci
Hannibal kimdi?|filleriyle Alpleri aşan Kartacalı komutan|İİİ. Selim'i tahttan indiren isyanın önderi|Küba Devrimi'ndeki Arjantinli doktor|üç padişah döneminde güçlü olan valide sultan
Rasputin kimdi?|Çar ailesini etkileyen Rus mistik|Roma yangınıyla anılan imparator|İİ. Mahmud'u tahta çıkaran sadrazam|casuslukla suçlanıp idam edilen dansçı
Mata Hari kimdi?|casuslukla suçlanıp idam edilen dansçı|Terör Dönemi'nin önderi|Siyasetname'yi yazan Selçuklu veziri|Doğu Cephesi komutanı
Anne Frank kimdi?|saklanırken günlük tutan Yahudi kız|onlu ordu düzenini kuran Hun hükümdarı|Çin'e giden Venedikli gezgin|Erzurum savunmasının simge kadını
Rosa Parks kimdi?|otobüste yerini vermeyen siyahi kadın|Galata'dan uçtuğu anlatılan kişi|Sultanahmet mitinginde konuşan yazar|Osman Gazi'nin kayınpederi
Marco Polo kimdi?|Çin'e giden Venedikli gezgin|Mısır'ın son Ptolemaios kraliçesi|İtalya birliğinin halk kahramanı|Erzurum savunmasının simge kadını
İbn Battuta kimdi?|Faslı büyük gezgin|Sultanahmet mitinginde konuşan yazar|üç padişaha sadrazamlık eden devlet adamı|minyatürleriyle ünlü silahşor bilgin
Roald Amundsen kimdi?|Güney Kutbu'na ilk ulaşan kâşif|kendini feda eden kutup kâşifi|Avrupa Hun hükümdarı|Siyasetname'yi yazan Selçuklu veziri
Che Guevara kimdi?|Küba Devrimi'ndeki Arjantinli doktor|Roma yangınıyla anılan imparator|Çar ailesini etkileyen Rus mistik|dünyanın ilk kadın savaş pilotu
Marie Antoinette kimdi?|giyotinle idam edilen Fransa kraliçesi|roketle uçtuğu anlatılan kişi|saklanırken günlük tutan Yahudi kız|Birinci Meşrutiyet'in öncüsü devlet adamı
Robespierre kimdi?|Terör Dönemi'nin önderi|Birinci Meşrutiyet'in öncüsü devlet adamı|kendini feda eden kutup kâşifi|Osman Gazi'nin kayınpederi
Garibaldi kimdi?|İtalya birliğinin halk kahramanı|filleriyle Alpleri aşan Kartacalı komutan|Roma yangınıyla anılan imparator|İİİ. Selim'i tahttan indiren isyanın önderi
Simón Bolívar kimdi?|Güney Amerika'nın kurtarıcısı|Erzurum savunmasının simge kadını|yazıtı olan Göktürk veziri|İtalya birliğinin halk kahramanı
Lawrence Oates kimdi?|kendini feda eden kutup kâşifi|Atatürk'ün tarihçi manevi kızı|Sultanahmet mitinginde konuşan yazar|Güney Kutbu'na ilk ulaşan kâşif
Konstantin kimdi?|Hristiyanlığı serbest bırakan Roma imparatoru|saklanırken günlük tutan Yahudi kız|Sultanahmet mitinginde konuşan yazar|Doğu Cephesi komutanı
Neron kimdi?|Roma yangınıyla anılan imparator|kendini feda eden kutup kâşifi|İzmir'de ilk kurşunu atan gazeteci|Maraş'ta ilk kurşunu atan kişi
Justinianus kimdi?|Ayasofya'yı yaptıran imparator|kendini feda eden kutup kâşifi|giyotinle idam edilen Fransa kraliçesi|Güney Kutbu'na ilk ulaşan kâşif
Theodora kimdi?|aktrislikten gelen Bizans imparatoriçesi|Maraş'ta ilk kurşunu atan kişi|Ayasofya'yı yaptıran imparator|Doğu Cephesi komutanı
Hürrem Sultan kimdi?|Kanuni'nin eşi|onlu ordu düzenini kuran Hun hükümdarı|Atatürk'ün tarihçi manevi kızı|Lale Devri'ni bitiren isyanın önderi
Kösem Sultan kimdi?|üç padişah döneminde güçlü olan valide sultan|Osman Gazi'nin kayınpederi|dünyanın ilk kadın savaş pilotu|Güney Kutbu'na ilk ulaşan kâşif
Piri Reis kimdi?|1513 tarihli ünlü dünya haritasını çizen denizci|Sultanahmet mitinginde konuşan yazar|İİİ. Selim'i tahttan indiren isyanın önderi|Kanuni'nin eşi
Hezarfen Ahmed Çelebi kimdi?|Galata'dan uçtuğu anlatılan kişi|dünyanın ilk kadın savaş pilotu|İtalya birliğinin halk kahramanı|casuslukla suçlanıp idam edilen dansçı
Lagari Hasan Çelebi kimdi?|roketle uçtuğu anlatılan kişi|İzmir'de ilk kurşunu atan gazeteci|Roma yangınıyla anılan imparator|İİİ. Selim'i tahttan indiren isyanın önderi
Matrakçı Nasuh kimdi?|minyatürleriyle ünlü silahşor bilgin|Osman Gazi'nin kayınpederi|Hristiyanlığı serbest bırakan Roma imparatoru|aktrislikten gelen Bizans imparatoriçesi
Takiyüddin kimdi?|İstanbul'da rasathane kuran gökbilimci|ilk Türk matbaasını kuran kişi|roketle uçtuğu anlatılan kişi|Sultanahmet mitinginde konuşan yazar
İbrahim Müteferrika kimdi?|ilk Türk matbaasını kuran kişi|adına yazıt dikilen Göktürk hükümdarı|Çin'e giden Venedikli gezgin|otobüste yerini vermeyen siyahi kadın
Nene Hatun kimdi?|Erzurum savunmasının simge kadını|ilk Türk matbaasını kuran kişi|Bolu Beyi'ne başkaldıran halk kahramanı|Roma'ya isyan eden gladyatör
Sütçü İmam kimdi?|Maraş'ta ilk kurşunu atan kişi|İzmir'de ilk kurşunu atan gazeteci|otobüste yerini vermeyen siyahi kadın|casuslukla suçlanıp idam edilen dansçı
Hasan Tahsin kimdi?|İzmir'de ilk kurşunu atan gazeteci|İstanbul'da rasathane kuran gökbilimci|Kanuni'nin eşi|Kiros'u yendiği anlatılan Saka hükümdarı
Kâzım Karabekir kimdi?|Doğu Cephesi komutanı|otobüste yerini vermeyen siyahi kadın|Çin'e giden Venedikli gezgin|roketle uçtuğu anlatılan kişi
Sabiha Gökçen kimdi?|dünyanın ilk kadın savaş pilotu|Terör Dönemi'nin önderi|Mısır'ın son Ptolemaios kraliçesi|Bolu Beyi'ne başkaldıran halk kahramanı
Afet İnan kimdi?|Atatürk'ün tarihçi manevi kızı|üç padişaha sadrazamlık eden devlet adamı|Osman Gazi'nin kayınpederi|Fatih'in hocası
Halide Edib kimdi?|Sultanahmet mitinginde konuşan yazar|Siyasetname'yi yazan Selçuklu veziri|Bolu Beyi'ne başkaldıran halk kahramanı|Hristiyanlığı serbest bırakan Roma imparatoru
Köroğlu kimdi?|Bolu Beyi'ne başkaldıran halk kahramanı|Terör Dönemi'nin önderi|Kanuni'nin eşi|Hristiyanlığı serbest bırakan Roma imparatoru
Patrona Halil kimdi?|Lale Devri'ni bitiren isyanın önderi|Roma'ya isyan eden gladyatör|dünyanın ilk kadın savaş pilotu|Avrupa Hun hükümdarı
Kabakçı Mustafa kimdi?|İİİ. Selim'i tahttan indiren isyanın önderi|Sultanahmet mitinginde konuşan yazar|Lale Devri'ni bitiren isyanın önderi|otobüste yerini vermeyen siyahi kadın
Alemdar Mustafa Paşa kimdi?|İİ. Mahmud'u tahta çıkaran sadrazam|Roma yangınıyla anılan imparator|filleriyle Alpleri aşan Kartacalı komutan|Doğu Cephesi komutanı
Mithat Paşa kimdi?|Birinci Meşrutiyet'in öncüsü devlet adamı|İzmir'de ilk kurşunu atan gazeteci|Çin'e giden Venedikli gezgin|Kanuni'nin eşi
Sokullu Mehmed Paşa kimdi?|üç padişaha sadrazamlık eden devlet adamı|fetihten sonra idam edilen sadrazam|Güney Amerika'nın kurtarıcısı|Maraş'ta ilk kurşunu atan kişi
Çandarlı Halil Paşa kimdi?|fetihten sonra idam edilen sadrazam|Mısır'ın son Ptolemaios kraliçesi|Hristiyanlığı serbest bırakan Roma imparatoru|Güney Kutbu'na ilk ulaşan kâşif
Akşemseddin kimdi?|Fatih'in hocası|Faslı büyük gezgin|Kiros'u yendiği anlatılan Saka hükümdarı|Siyasetname'yi yazan Selçuklu veziri
Şeyh Edebali kimdi?|Osman Gazi'nin kayınpederi|Faslı büyük gezgin|Fatih'in hocası|Kiros'u yendiği anlatılan Saka hükümdarı
Bilge Kağan kimdi?|adına yazıt dikilen Göktürk hükümdarı|Doğu Cephesi komutanı|roketle uçtuğu anlatılan kişi|Avrupa Hun hükümdarı
Tonyukuk kimdi?|yazıtı olan Göktürk veziri|saklanırken günlük tutan Yahudi kız|ilk Türk matbaasını kuran kişi|otobüste yerini vermeyen siyahi kadın
Mete Han kimdi?|onlu ordu düzenini kuran Hun hükümdarı|Fatih'in hocası|saklanırken günlük tutan Yahudi kız|roketle uçtuğu anlatılan kişi
Tomris Hatun kimdi?|Kiros'u yendiği anlatılan Saka hükümdarı|Küba Devrimi'ndeki Arjantinli doktor|adına yazıt dikilen Göktürk hükümdarı|Bolu Beyi'ne başkaldıran halk kahramanı
Nizamülmülk kimdi?|Siyasetname'yi yazan Selçuklu veziri|Hristiyanlığı serbest bırakan Roma imparatoru|Osman Gazi'nin kayınpederi|Mısır'ın son Ptolemaios kraliçesi
Ankara Savaşı'nda esir düşme hangi padişahın adıyla anılır ya da onun döneminde yaşandı?|Yıldırım Bayezid|Genç Osman|İİİ. Ahmed|İİ. Abdülhamid
İkinci Kosova zaferi hangi padişahın adıyla anılır ya da onun döneminde yaşandı?|İİ. Murad|İİ. Mahmud|Kanuni Sultan Süleyman|Orhan Gazi
Zigetvar Kuşatması hangi padişahın adıyla anılır ya da onun döneminde yaşandı?|Kanuni Sultan Süleyman|Abdülaziz|Vahdettin|Sultan İbrahim
Karadeniz'in Türk gölü olması hangi padişahın adıyla anılır ya da onun döneminde yaşandı?|Fatih Sultan Mehmed|Abdülaziz|İİİ. Ahmed|İİ. Mahmud
Cem Sultan'la taht kavgası hangi padişahın adıyla anılır ya da onun döneminde yaşandı?|İİ. Bayezid|İV. Murad|Kanuni Sultan Süleyman|İİİ. Ahmed
Yedikule'de öldürülen genç padişah olayı hangi padişahın adıyla anılır ya da onun döneminde yaşandı?|Genç Osman|İİ. Murad|Abdülaziz|Çelebi Mehmed
Tütün ve içki yasağı hangi padişahın adıyla anılır ya da onun döneminde yaşandı?|İV. Murad|Kanuni Sultan Süleyman|Yıldırım Bayezid|Genç Osman
Samur kürk merakı hangi padişahın adıyla anılır ya da onun döneminde yaşandı?|Sultan İbrahim|İİ. Mahmud|Çelebi Mehmed|Vahdettin
Yirmi Sekiz Çelebi Mehmed'in Paris'e gönderilmesi hangi padişahın adıyla anılır ya da onun döneminde yaşandı?|İİİ. Ahmed|Yıldırım Bayezid|Genç Osman|İV. Murad
İlk Osmanlı anayasası Kanun-i Esasi hangi padişahın adıyla anılır ya da onun döneminde yaşandı?|İİ. Abdülhamid|İİİ. Ahmed|İİ. Murad|Orhan Gazi
Son Osmanlı padişahı olma hangi padişahın adıyla anılır ya da onun döneminde yaşandı?|Vahdettin|İİ. Mahmud|İİ. Bayezid|Çelebi Mehmed
Avrupa gezisine çıkan padişah hangi padişahın adıyla anılır ya da onun döneminde yaşandı?|Abdülaziz|İİİ. Ahmed|Sultan İbrahim|İİ. Mahmud
İznik'in fethi hangi padişahın adıyla anılır ya da onun döneminde yaşandı?|Orhan Gazi|Genç Osman|Abdülaziz|Vahdettin
Çelebi unvanıyla devleti yeniden toparlama hangi padişahın adıyla anılır ya da onun döneminde yaşandı?|Çelebi Mehmed|Abdülaziz|Yıldırım Bayezid|İV. Murad
Fes zorunluluğu hangi padişahın adıyla anılır ya da onun döneminde yaşandı?|İİ. Mahmud|Yıldırım Bayezid|İİ. Bayezid|Fatih Sultan Mehmed
Versay Antlaşması hangi savaşın ya da çatışmanın sonunda ya da sırasında imzalandı?|Birinci Dünya Savaşı|Kırım Savaşı|Otuz Yıl Savaşları|İkinci Viyana Kuşatması sonrası savaşlar
Lozan Antlaşması hangi savaşın ya da çatışmanın sonunda ya da sırasında imzalandı?|Kurtuluş Savaşı|İkinci Viyana Kuşatması sonrası savaşlar|1711 Osmanlı-Rus Savaşı|Otuz Yıl Savaşları
Uşi Antlaşması hangi savaşın ya da çatışmanın sonunda ya da sırasında imzalandı?|Trablusgarp Savaşı|İkinci Viyana Kuşatması sonrası savaşlar|1711 Osmanlı-Rus Savaşı|Kırım Savaşı
Vestfalya Antlaşması hangi savaşın ya da çatışmanın sonunda ya da sırasında imzalandı?|Otuz Yıl Savaşları|Yunan isyanı ve Osmanlı-Rus Savaşı|İkinci Viyana Kuşatması sonrası savaşlar|Kırım Savaşı
Paris Antlaşması (1856) hangi savaşın ya da çatışmanın sonunda ya da sırasında imzalandı?|Kırım Savaşı|Birinci Afyon Savaşı|İkinci Viyana Kuşatması sonrası savaşlar|Otuz Yıl Savaşları
Kadeş Antlaşması hangi savaşın ya da çatışmanın sonunda ya da sırasında imzalandı?|Mısır-Hitit savaşı|Yunan isyanı ve Osmanlı-Rus Savaşı|Kurtuluş Savaşı|1711 Osmanlı-Rus Savaşı
Prut Antlaşması hangi savaşın ya da çatışmanın sonunda ya da sırasında imzalandı?|1711 Osmanlı-Rus Savaşı|Birinci Dünya Savaşı|Rus-Japon Savaşı|Kırım Savaşı
Edirne Antlaşması (1829) hangi savaşın ya da çatışmanın sonunda ya da sırasında imzalandı?|Yunan isyanı ve Osmanlı-Rus Savaşı|Mısır-Hitit savaşı|Trablusgarp Savaşı|Birinci Dünya Savaşı
Karlofça Antlaşması hangi savaşın ya da çatışmanın sonunda ya da sırasında imzalandı?|İkinci Viyana Kuşatması sonrası savaşlar|Amerikan İç Savaşı|Yunan isyanı ve Osmanlı-Rus Savaşı|Mısır-Hitit savaşı
Nanking Antlaşması hangi savaşın ya da çatışmanın sonunda ya da sırasında imzalandı?|Birinci Afyon Savaşı|1711 Osmanlı-Rus Savaşı|Kırım Savaşı|Yunan isyanı ve Osmanlı-Rus Savaşı
Appomattox teslimi hangi savaşın ya da çatışmanın sonunda ya da sırasında imzalandı?|Amerikan İç Savaşı|Mısır-Hitit savaşı|Trablusgarp Savaşı|İkinci Viyana Kuşatması sonrası savaşlar
Portsmouth Antlaşması hangi savaşın ya da çatışmanın sonunda ya da sırasında imzalandı?|Rus-Japon Savaşı|İkinci Viyana Kuşatması sonrası savaşlar|Yunan isyanı ve Osmanlı-Rus Savaşı|Otuz Yıl Savaşları
Eski dünyada "Agora" neydi?|Yunan kentinin pazar ve toplanma meydanı|Mezopotamya'nın basamaklı tapınağı|Roma'nın danışma meclisi|üç kişinin ortak yönetimi
Eski dünyada "Akropolis" neydi?|kentin yüksekteki kutsal kalesi|Mısır hükümdarı|Türk ve Moğollarda devlet meclisi|sapkınlığı yargılayan kilise mahkemesi
Eski dünyada "Forum" neydi?|Roma kentinin meydanı|deriden yapılan yazı malzemesi|Roma'nın danışma meclisi|Japon savaşçı
Eski dünyada "Gladyatör" neydi?|arenada dövüşen kişi|Roma kentinin meydanı|üç kişinin ortak yönetimi|Japon savaşçı
Eski dünyada "Lejyon" neydi?|Roma'nın büyük askerî birliği|Japon savaşçı|üç kişinin ortak yönetimi|Roma'nın danışma meclisi
Eski dünyada "Senato" neydi?|Roma'nın danışma meclisi|efendisiz samuray|sazdan yapılan yazı malzemesi|kentin yüksekteki kutsal kalesi
Eski dünyada "Papirüs" neydi?|sazdan yapılan yazı malzemesi|Japon savaşçı|kiliseden atılma|eski Yunan parası
Eski dünyada "Parşömen" neydi?|deriden yapılan yazı malzemesi|üç kişinin ortak yönetimi|efendisiz samuray|sapkınlığı yargılayan kilise mahkemesi
Eski dünyada "Firavun" neydi?|Mısır hükümdarı|toprağa bağlı köylü|sapkınlığı yargılayan kilise mahkemesi|Japon savaşçı
Eski dünyada "Ziggurat" neydi?|Mezopotamya'nın basamaklı tapınağı|zırhlı atlı soylu savaşçı|Yunan kentinin pazar ve toplanma meydanı|eski Türklerde cenaze töreni
Eski dünyada "Satraplık" neydi?|Pers eyaleti|eski Türklerde cenaze töreni|efendisiz samuray|Roma kentinin meydanı
Eski dünyada "Falanks" neydi?|uzun mızraklı sıkı piyade düzeni|arenada dövüşen kişi|Roma'nın danışma meclisi|Yunan kentinin pazar ve toplanma meydanı
Eski dünyada "Trireme" neydi?|üç sıra kürekli savaş gemisi|kentin yüksekteki kutsal kalesi|ticaret yolundaki konaklama yapısı|Japon savaşçı
Eski dünyada "Şogun" neydi?|Japonya'nın askerî yöneticisi|efendisiz samuray|Japon savaşçı|Türk ve Moğollarda devlet meclisi
Eski dünyada "Samuray" neydi?|Japon savaşçı|Roma'nın büyük askerî birliği|Roma kentinin meydanı|efendisiz samuray
Eski dünyada "Ronin" neydi?|efendisiz samuray|Japonya'nın askerî yöneticisi|ticaret yolundaki konaklama yapısı|sapkınlığı yargılayan kilise mahkemesi
Eski dünyada "Kervansaray" neydi?|ticaret yolundaki konaklama yapısı|üç kişinin ortak yönetimi|Japonya'nın askerî yöneticisi|eski Yunan parası
Eski dünyada "Kurultay" neydi?|Türk ve Moğollarda devlet meclisi|zırhlı atlı soylu savaşçı|kentin yüksekteki kutsal kalesi|Pers eyaleti
Eski dünyada "Kut" neydi?|hükümdarlığın Tanrı'dan geldiği inancı|deriden yapılan yazı malzemesi|üç sıra kürekli savaş gemisi|eski Türklerde cenaze töreni
Eski dünyada "Balbal" neydi?|kurgan çevresine dikilen taş|sazdan yapılan yazı malzemesi|deriden yapılan yazı malzemesi|eski Yunan parası
Eski dünyada "Kurgan" neydi?|toprak yığılarak yapılan mezar|kurgan çevresine dikilen taş|Japonya'nın askerî yöneticisi|zırhlı atlı soylu savaşçı
Eski dünyada "Yuğ" neydi?|eski Türklerde cenaze töreni|toprağa bağlı köylü|sazdan yapılan yazı malzemesi|zırhlı atlı soylu savaşçı
Eski dünyada "Şövalye" neydi?|zırhlı atlı soylu savaşçı|deriden yapılan yazı malzemesi|Yunan kentinin pazar ve toplanma meydanı|Pers eyaleti
Eski dünyada "Serf" neydi?|toprağa bağlı köylü|kiliseden atılma|efendisiz samuray|idam makinesi
Eski dünyada "Guillotine" neydi?|idam makinesi|Pers eyaleti|Yunan kentinin pazar ve toplanma meydanı|arenada dövüşen kişi
Eski dünyada "Aforoz" neydi?|kiliseden atılma|deriden yapılan yazı malzemesi|zırhlı atlı soylu savaşçı|Roma kentinin meydanı
Eski dünyada "Engizisyon" neydi?|sapkınlığı yargılayan kilise mahkemesi|uzun mızraklı sıkı piyade düzeni|eski Türklerde cenaze töreni|üç kişinin ortak yönetimi
Eski dünyada "Drahma" neydi?|eski Yunan parası|üç kişinin ortak yönetimi|Japon savaşçı|deriden yapılan yazı malzemesi
Eski dünyada "Akçe" neydi?|Osmanlı'nın gümüş parası|Japon savaşçı|ticaret yolundaki konaklama yapısı|deriden yapılan yazı malzemesi
Eski dünyada "Triumvirlik" neydi?|üç kişinin ortak yönetimi|sapkınlığı yargılayan kilise mahkemesi|arenada dövüşen kişi|Mısır hükümdarı
Tac Mahal kimin emriyle ya da öncülüğünde yapıldı?|Şah Cihan|XİV. Louis|Kanuni Sultan Süleyman|Fatih Sultan Mehmed
Versay Sarayı kimin emriyle ya da öncülüğünde yapıldı?|XİV. Louis|Abdülaziz|İ. Abdurrahman|İİ. Abdülhamid
Topraktan asker heykelleri ordusu kimin emriyle ya da öncülüğünde yapıldı?|Çin Şi Huang|İİ. Artemisia|İİ. Ludwig|XİV. Louis
Rumeli Hisarı kimin emriyle ya da öncülüğünde yapıldı?|Fatih Sultan Mehmed|Hadrianus|Büyük İskender|İİ. Abdülhamid
Süleymaniye Camii kimin emriyle ya da öncülüğünde yapıldı?|Kanuni Sultan Süleyman|Abdülaziz|İİ. Ludwig|İİ. Artemisia
Yıldız Sarayı'nda yaşama ve Yıldız Camii kimin emriyle ya da öncülüğünde yapıldı?|İİ. Abdülhamid|Halife Mansur|Abdülaziz|İİ. Ludwig
Beylerbeyi Sarayı kimin emriyle ya da öncülüğünde yapıldı?|Abdülaziz|Vespasianus|Çin Şi Huang|İİ. Abdülhamid
Saint Petersburg kentinin kurulması kimin emriyle ya da öncülüğünde yapıldı?|Büyük Petro|Kanuni Sultan Süleyman|Fatih Sultan Mehmed|Halife Mansur
Neuschwanstein Şatosu kimin emriyle ya da öncülüğünde yapıldı?|İİ. Ludwig|Vespasianus|Kanuni Sultan Süleyman|Büyük İskender
İskenderiye kentinin kurulması kimin emriyle ya da öncülüğünde yapıldı?|Büyük İskender|Kanuni Sultan Süleyman|İİ. Abdülhamid|Vespasianus
Halikarnas Mozolesi kimin emriyle ya da öncülüğünde yapıldı?|İİ. Artemisia|Ferdinand de Lesseps|İİ. Abdülhamid|Kanuni Sultan Süleyman
Bağdat kentinin kurulması kimin emriyle ya da öncülüğünde yapıldı?|Halife Mansur|Kanuni Sultan Süleyman|Vespasianus|Büyük Petro
Endülüs'teki Kurtuba Camii'nin başlanması kimin emriyle ya da öncülüğünde yapıldı?|İ. Abdurrahman|Büyük Petro|İİ. Ludwig|Fatih Sultan Mehmed
Hadrian Duvarı kimin emriyle ya da öncülüğünde yapıldı?|Hadrianus|XİV. Louis|Halife Mansur|Vespasianus
Kolezyum'un başlanması kimin emriyle ya da öncülüğünde yapıldı?|Vespasianus|Çin Şi Huang|İİ. Artemisia|Büyük Petro
Süveyş Kanalı kimin emriyle ya da öncülüğünde yapıldı?|Ferdinand de Lesseps|İİ. Artemisia|Halife Mansur|Abdülaziz
Tarihte "Rönesans" adıyla bilinen olay ya da dönem nedir?|sanat ve bilimin yeniden doğuşu|Yeniçeri Ocağı'nın kaldırılması|siyahi Amerikalıların kültür atılımı|Gorbaçov'un yeniden yapılandırma siyaseti
Tarihte "Reform" adıyla bilinen olay ya da dönem nedir?|kiliseye karşı dinde yenilenme|Hunların ittiği halkların Avrupa'ya yayılması|siyahi Amerikalıların kültür atılımı|sanat ve bilimin yeniden doğuşu
Tarihte "Sanayi Devrimi" adıyla bilinen olay ya da dönem nedir?|makineli üretime geçiş|İslam dünyasının önderliği makamı|İkinci Meşrutiyet'e karşı ayaklanma|Nazilerin Yahudi soykırımı
Tarihte "Soğuk Savaş" adıyla bilinen olay ya da dönem nedir?|ABD ile Sovyetler arasındaki gerginlik dönemi|Çekoslovakya'da bastırılan özgürleşme|Hindistan'dan Avrupa'ya uzanan ticaret hattı|İslam dünyasının önderliği makamı
Tarihte "Kavimler Göçü" adıyla bilinen olay ya da dönem nedir?|Hunların ittiği halkların Avrupa'ya yayılması|İkinci Meşrutiyet'e karşı ayaklanma|Çekoslovakya'da bastırılan özgürleşme|Anadolu'daki köylü ve asker ayaklanmaları
Tarihte "Haçlı Seferleri" adıyla bilinen olay ya da dönem nedir?|Avrupalıların Kudüs için düzenlediği seferler|kiliseye karşı dinde yenilenme|Filistin'de Yahudi yurdunu destekleyen İngiliz mektubu|ABD ile Sovyetler arasındaki gerginlik dönemi
Tarihte "Fetret Devri" adıyla bilinen olay ya da dönem nedir?|Yıldırım'ın oğullarının taht kavgası|Kurtuluş Savaşı'nda halktan yardım toplanması|Çin'den Avrupa'ya uzanan ticaret hattı|Gorbaçov'un yeniden yapılandırma siyaseti
Tarihte "Lale Devri" adıyla bilinen olay ya da dönem nedir?|eğlence ve yeniliklerle anılan Osmanlı dönemi|Yıldırım'ın oğullarının taht kavgası|Hindistan'dan Avrupa'ya uzanan ticaret hattı|siyahi Amerikalıların kültür atılımı
Tarihte "Vaka-i Hayriye" adıyla bilinen olay ya da dönem nedir?|Yeniçeri Ocağı'nın kaldırılması|Çin'den Avrupa'ya uzanan ticaret hattı|Filistin'de Yahudi yurdunu destekleyen İngiliz mektubu|Yıldırım'ın oğullarının taht kavgası
Tarihte "Tekâlif-i Milliye" adıyla bilinen olay ya da dönem nedir?|Kurtuluş Savaşı'nda halktan yardım toplanması|Çin'den Avrupa'ya uzanan ticaret hattı|Anadolu'daki köylü ve asker ayaklanmaları|Filistin'de Yahudi yurdunu destekleyen İngiliz mektubu
Tarihte "Kristal Gece" adıyla bilinen olay ya da dönem nedir?|Nazilerin Yahudi dükkânlarına saldırısı|kiliseye karşı dinde yenilenme|İslam dünyasının önderliği makamı|Doğu ve Batı Avrupa arasındaki siyasi sınır
Tarihte "Holokost" adıyla bilinen olay ya da dönem nedir?|Nazilerin Yahudi soykırımı|1684'te Osmanlı'ya karşı kurulan birlik|Gorbaçov'un açıklık siyaseti|savaş sonrası hızlı ekonomik kalkınma
Tarihte "Perestroyka" adıyla bilinen olay ya da dönem nedir?|Gorbaçov'un yeniden yapılandırma siyaseti|eğlence ve yeniliklerle anılan Osmanlı dönemi|Çekoslovakya'da bastırılan özgürleşme|siyahi Amerikalıların kültür atılımı
Tarihte "Prag Baharı" adıyla bilinen olay ya da dönem nedir?|Çekoslovakya'da bastırılan özgürleşme|ABD ile Sovyetler arasındaki gerginlik dönemi|Filistin'de Yahudi yurdunu destekleyen İngiliz mektubu|Avrupalıların Kudüs için düzenlediği seferler
Tarihte "Glasnost" adıyla bilinen olay ya da dönem nedir?|Gorbaçov'un açıklık siyaseti|Doğu ve Batı Avrupa arasındaki siyasi sınır|1684'te Osmanlı'ya karşı kurulan birlik|Çin'den Avrupa'ya uzanan ticaret hattı
Tarihte "Marshall Planı" adıyla bilinen olay ya da dönem nedir?|Avrupa'ya ABD ekonomik yardımı|Filistin'de Yahudi yurdunu destekleyen İngiliz mektubu|Yıldırım'ın oğullarının taht kavgası|İkinci Meşrutiyet'e karşı ayaklanma
Tarihte "Balfour Bildirisi" adıyla bilinen olay ya da dönem nedir?|Filistin'de Yahudi yurdunu destekleyen İngiliz mektubu|Avrupalıların Kudüs için düzenlediği seferler|Gorbaçov'un yeniden yapılandırma siyaseti|Avrupa'ya ABD ekonomik yardımı
Tarihte "Harlem Rönesansı" adıyla bilinen olay ya da dönem nedir?|siyahi Amerikalıların kültür atılımı|savaş sonrası hızlı ekonomik kalkınma|Gorbaçov'un açıklık siyaseti|Kurtuluş Savaşı'nda halktan yardım toplanması
Tarihte "Kutsal İttifak" adıyla bilinen olay ya da dönem nedir?|1684'te Osmanlı'ya karşı kurulan birlik|Nazilerin Yahudi soykırımı|savaş sonrası hızlı ekonomik kalkınma|İkinci Meşrutiyet'e karşı ayaklanma
Tarihte "Celali İsyanları" adıyla bilinen olay ya da dönem nedir?|Anadolu'daki köylü ve asker ayaklanmaları|Gorbaçov'un açıklık siyaseti|Kurtuluş Savaşı'nda halktan yardım toplanması|ABD ile Sovyetler arasındaki gerginlik dönemi
Tarihte "31 Mart Vakası" adıyla bilinen olay ya da dönem nedir?|İkinci Meşrutiyet'e karşı ayaklanma|Çekoslovakya'da bastırılan özgürleşme|Avrupa'ya ABD ekonomik yardımı|Filistin'de Yahudi yurdunu destekleyen İngiliz mektubu
Tarihte "Halifelik" adıyla bilinen olay ya da dönem nedir?|İslam dünyasının önderliği makamı|sanat ve bilimin yeniden doğuşu|Hunların ittiği halkların Avrupa'ya yayılması|ABD ile Sovyetler arasındaki gerginlik dönemi
Tarihte "İpek Yolu" adıyla bilinen olay ya da dönem nedir?|Çin'den Avrupa'ya uzanan ticaret hattı|eğlence ve yeniliklerle anılan Osmanlı dönemi|sanat ve bilimin yeniden doğuşu|1684'te Osmanlı'ya karşı kurulan birlik
Tarihte "Baharat Yolu" adıyla bilinen olay ya da dönem nedir?|Hindistan'dan Avrupa'ya uzanan ticaret hattı|siyahi Amerikalıların kültür atılımı|İkinci Meşrutiyet'e karşı ayaklanma|İslam dünyasının önderliği makamı
Tarihte "Coğrafi Keşifler" adıyla bilinen olay ya da dönem nedir?|yeni kıta ve deniz yollarının bulunması|İslam dünyasının önderliği makamı|Gorbaçov'un açıklık siyaseti|Avrupalıların Kudüs için düzenlediği seferler
Tarihte "Alman mucizesi" adıyla bilinen olay ya da dönem nedir?|savaş sonrası hızlı ekonomik kalkınma|İslam dünyasının önderliği makamı|Nazilerin Yahudi dükkânlarına saldırısı|yeni kıta ve deniz yollarının bulunması
Tarihte "Demir Perde" adıyla bilinen olay ya da dönem nedir?|Doğu ve Batı Avrupa arasındaki siyasi sınır|Yeniçeri Ocağı'nın kaldırılması|eğlence ve yeniliklerle anılan Osmanlı dönemi|makineli üretime geçiş
Kadife Devrim hangi ülkede gerçekleşti?|Çekoslovakya|Tunus|ABD|Kuzey İrlanda
Karanfil Devrimi hangi ülkede gerçekleşti?|Portekiz|Tunus|Çin|Fransa
Kültür Devrimi hangi ülkede gerçekleşti?|Çin|Rusya|Japonya|Fransa
Meiji Restorasyonu hangi ülkede gerçekleşti?|Japonya|Gürcistan|Çin|Kuzey İrlanda
Apartheid rejimi hangi ülkede gerçekleşti?|Güney Afrika|ABD|Rusya|Fransa
Watergate skandalı hangi ülkede gerçekleşti?|ABD|Gürcistan|Çin|Fransa
Turuncu Devrim hangi ülkede gerçekleşti?|Ukrayna|Fransa|Tunus|Rusya
Gül Devrimi hangi ülkede gerçekleşti?|Gürcistan|Güney Afrika|Tunus|Çin
Yasemin Devrimi hangi ülkede gerçekleşti?|Tunus|Çin|Hindistan|Kuzey İrlanda
Tuz Yürüyüşü hangi ülkede gerçekleşti?|Hindistan|Portekiz|Çin|Rusya
Paris Komünü hangi ülkede gerçekleşti?|Fransa|Kuzey İrlanda|Rusya|Çin
Tiananmen olayları hangi ülkede gerçekleşti?|Çin|Portekiz|ABD|Japonya
Boksör Ayaklanması hangi ülkede gerçekleşti?|Çin|Fransa|ABD|Güney Afrika
Dekabrist Ayaklanması hangi ülkede gerçekleşti?|Rusya|Gürcistan|Portekiz|Çin
Kanlı Pazar (1972) hangi ülkede gerçekleşti?|Kuzey İrlanda|Çin|Japonya|Güney Afrika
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
İngilizcede "Eggplant" hangi yiyecek ya da içecektir?|patlıcan|zencefil|kestane|maya
İngilizcede "Zucchini" hangi yiyecek ya da içecektir?|kabak|lahana|bal|böğürtlen
İngilizcede "Spinach" hangi yiyecek ya da içecektir?|ıspanak|ceviz|Antep fıstığı|zerdeçal
İngilizcede "Leek" hangi yiyecek ya da içecektir?|pırasa|fındık|ceviz|ayva
İngilizcede "Cauliflower" hangi yiyecek ya da içecektir?|karnabahar|un|nane|lahana
İngilizcede "Cabbage" hangi yiyecek ya da içecektir?|lahana|bal|kayısı|fındık
İngilizcede "Radish" hangi yiyecek ya da içecektir?|turp|sarımsak|fındık|mercimek
İngilizcede "Beetroot" hangi yiyecek ya da içecektir?|pancar|ceviz|karnabahar|un
İngilizcede "Celery" hangi yiyecek ya da içecektir?|kereviz|ayva|kabak|incir
İngilizcede "Garlic" hangi yiyecek ya da içecektir?|sarımsak|mısır|erik|yer fıstığı
İngilizcede "Parsley" hangi yiyecek ya da içecektir?|maydanoz|greyfurt|dut|patlıcan
İngilizcede "Dill" hangi yiyecek ya da içecektir?|dereotu|sarımsak|kestane|kereviz
İngilizcede "Mint" hangi yiyecek ya da içecektir?|nane|karnabahar|kayısı|pancar
İngilizcede "Basil" hangi yiyecek ya da içecektir?|fesleğen|yulaf|fındık|erik
İngilizcede "Thyme" hangi yiyecek ya da içecektir?|kekik|bezelye|dut|fındık
İngilizcede "Cinnamon" hangi yiyecek ya da içecektir?|tarçın|zerdeçal|lahana|ayva
İngilizcede "Ginger" hangi yiyecek ya da içecektir?|zencefil|fesleğen|turp|maydanoz
İngilizcede "Clove" hangi yiyecek ya da içecektir?|karanfil|barbunya|karpuz|patlıcan
İngilizcede "Cumin" hangi yiyecek ya da içecektir?|kimyon|erik|maydanoz|yer fıstığı
İngilizcede "Turmeric" hangi yiyecek ya da içecektir?|zerdeçal|turp|kekik|patlıcan
İngilizcede "Lentil" hangi yiyecek ya da içecektir?|mercimek|sirke|bal|pancar
İngilizcede "Chickpea" hangi yiyecek ya da içecektir?|nohut|erik|kestane|fındık
İngilizcede "Kidney bean" hangi yiyecek ya da içecektir?|barbunya|kiraz|ıspanak|lahana
İngilizcede "Pea" hangi yiyecek ya da içecektir?|bezelye|kayısı|badem|maydanoz
İngilizcede "Corn" hangi yiyecek ya da içecektir?|mısır|nohut|kabak|dereotu
İngilizcede "Barley" hangi yiyecek ya da içecektir?|arpa|kayısı|nohut|kekik
İngilizcede "Oat" hangi yiyecek ya da içecektir?|yulaf|kayısı|kereviz|pırasa
İngilizcede "Rye" hangi yiyecek ya da içecektir?|çavdar|kestane|erik|turp
İngilizcede "Walnut" hangi yiyecek ya da içecektir?|ceviz|yulaf|kestane|karpuz
İngilizcede "Hazelnut" hangi yiyecek ya da içecektir?|fındık|pırasa|bal|sarımsak
İngilizcede "Almond" hangi yiyecek ya da içecektir?|badem|ceviz|çavdar|böğürtlen
İngilizcede "Pistachio" hangi yiyecek ya da içecektir?|Antep fıstığı|nohut|mercimek|zerdeçal
İngilizcede "Chestnut" hangi yiyecek ya da içecektir?|kestane|tarçın|armut|nane
İngilizcede "Peanut" hangi yiyecek ya da içecektir?|yer fıstığı|ayva|çavdar|dereotu
İngilizcede "Fig" hangi yiyecek ya da içecektir?|incir|bal|mercimek|barbunya
İngilizcede "Plum" hangi yiyecek ya da içecektir?|erik|patlıcan|kimyon|Antep fıstığı
İngilizcede "Apricot" hangi yiyecek ya da içecektir?|kayısı|bal|karanfil|kereviz
İngilizcede "Cherry" hangi yiyecek ya da içecektir?|kiraz|mercimek|ahududu|ıspanak
İngilizcede "Quince" hangi yiyecek ya da içecektir?|ayva|karnabahar|patlıcan|un
İngilizcede "Pomegranate" hangi yiyecek ya da içecektir?|nar|kekik|kabak|erik
İngilizcede "Mulberry" hangi yiyecek ya da içecektir?|dut|yulaf|incir|karnabahar
İngilizcede "Raspberry" hangi yiyecek ya da içecektir?|ahududu|kabak|kiraz|zerdeçal
İngilizcede "Blackberry" hangi yiyecek ya da içecektir?|böğürtlen|dereotu|nohut|armut
İngilizcede "Watermelon" hangi yiyecek ya da içecektir?|karpuz|pırasa|dereotu|nar
İngilizcede "Grapefruit" hangi yiyecek ya da içecektir?|greyfurt|ceviz|sarımsak|maya
İngilizcede "Pear" hangi yiyecek ya da içecektir?|armut|mercimek|zencefil|zerdeçal
İngilizcede "Vinegar" hangi yiyecek ya da içecektir?|sirke|mercimek|ceviz|dereotu
İngilizcede "Honey" hangi yiyecek ya da içecektir?|bal|nohut|nane|bezelye
İngilizcede "Yeast" hangi yiyecek ya da içecektir?|maya|mercimek|turp|çavdar
İngilizcede "Flour" hangi yiyecek ya da içecektir?|un|karanfil|karnabahar|patlıcan
Lasagna hangi ülkenin yemeğidir?|İtalya|Hollanda|Fas|Arjantin
Kaiserschmarrn hangi ülkenin yemeğidir?|Avusturya|Lübnan|Finlandiya|Hindistan
Pelmeni hangi ülkenin yemeğidir?|Rusya|Meksika|Küba|Çekya
Khinkali hangi ülkenin yemeğidir?|Gürcistan|Arjantin|Fransa|Çekya
Ramen hangi ülkenin yemeğidir?|Japonya|Lübnan|Hollanda|İspanya
Okonomiyaki hangi ülkenin yemeğidir?|Japonya|Jamaika|İrlanda|İsviçre
Bulgogi hangi ülkenin yemeğidir?|Kore|İran|Almanya|Küba
Pekin ördeği hangi ülkenin yemeğidir?|Çin|Avusturya|İrlanda|Japonya
Dim sum hangi ülkenin yemeğidir?|Çin|Norveç|ABD|Endonezya
Satay hangi ülkenin yemeğidir?|Endonezya|İran|Japonya|ABD
Rendang hangi ülkenin yemeğidir?|Endonezya|Brezilya|Mısır|Meksika
Bánh mì hangi ülkenin yemeğidir?|Vietnam|Peru|Almanya|Çekya
Masala dosa hangi ülkenin yemeğidir?|Hindistan|Lübnan|Endonezya|Almanya
Naan hangi ülkenin yemeğidir?|Hindistan|İngiltere|Çin|Meksika
Çelo kebap hangi ülkenin yemeğidir?|İran|Japonya|Hindistan|Almanya
Fettuş salatası hangi ülkenin yemeğidir?|Lübnan|Peru|İsviçre|Meksika
Kibbeh hangi ülkenin yemeğidir?|Lübnan|Hindistan|Fransa|Rusya
Ful medames hangi ülkenin yemeğidir?|Mısır|Çin|Nijerya|İsveç
Harira çorbası hangi ülkenin yemeğidir?|Fas|Rusya|Almanya|Finlandiya
Bunny chow hangi ülkenin yemeğidir?|Güney Afrika|İsviçre|Romanya|Fransa
Biltong hangi ülkenin yemeğidir?|Güney Afrika|Bulgaristan|Polonya|Avusturya
Jollof pilavı hangi ülkenin yemeğidir?|Nijerya|İsviçre|Küba|İngiltere
Chimichurri sos hangi ülkenin yemeğidir?|Arjantin|Bosna-Hersek|Peru|Avusturya
Empanada (ulusal yemek sayan) hangi ülkenin yemeğidir?|Arjantin|Bosna-Hersek|Lübnan|İtalya
Churrasco hangi ülkenin yemeğidir?|Brezilya|Vietnam|Fransa|Hindistan
Lomo saltado hangi ülkenin yemeğidir?|Peru|Nijerya|Kore|Çekya
Mole poblano hangi ülkenin yemeğidir?|Meksika|Lübnan|Afganistan|Peru
Tamale hangi ülkenin yemeğidir?|Meksika|Almanya|Japonya|Arjantin
Enchilada hangi ülkenin yemeğidir?|Meksika|Afganistan|İran|İsviçre
Gumbo hangi ülkenin yemeğidir?|ABD|İrlanda|Lübnan|İspanya
Clam chowder hangi ülkenin yemeğidir?|ABD|Fransa|Jamaika|Almanya
Jerk tavuk hangi ülkenin yemeğidir?|Jamaika|Güney Afrika|Fransa|Endonezya
Ropa vieja hangi ülkenin yemeğidir?|Küba|Peru|Hollanda|Çekya
Bandeja paisa hangi ülkenin yemeğidir?|Kolombiya|İsviçre|Portekiz|Rusya
Quiche Lorraine hangi ülkenin yemeğidir?|Fransa|Bosna-Hersek|Endonezya|ABD
Bouillabaisse hangi ülkenin yemeğidir?|Fransa|Arjantin|Peru|Meksika
Cassoulet hangi ülkenin yemeğidir?|Fransa|Çin|Nijerya|Japonya
Raclette hangi ülkenin yemeğidir?|İsviçre|Almanya|Fransa|Jamaika
Rösti hangi ülkenin yemeğidir?|İsviçre|Fransa|İsveç|Hindistan
Currywurst hangi ülkenin yemeğidir?|Almanya|Brezilya|Fas|Vietnam
Sauerbraten hangi ülkenin yemeğidir?|Almanya|Norveç|İzlanda|Çin
Moules-frites (midye ve patates) hangi ülkenin yemeğidir?|Belçika|İsveç|Endonezya|Arjantin
Stamppot hangi ülkenin yemeğidir?|Hollanda|ABD|Fas|Polonya
Lutefisk hangi ülkenin yemeğidir?|Norveç|Finlandiya|Nijerya|Lübnan
Surströmming (kokulu balık) hangi ülkenin yemeğidir?|İsveç|Arjantin|Çin|Almanya
Karelya böreği hangi ülkenin yemeğidir?|Finlandiya|Fransa|Japonya|Portekiz
Hákarl (mayalanmış köpek balığı) hangi ülkenin yemeğidir?|İzlanda|Arjantin|Güney Afrika|Afganistan
Ćevapi hangi ülkenin yemeğidir?|Bosna-Hersek|Rusya|Arjantin|İsviçre
Şopska salatası hangi ülkenin yemeğidir?|Bulgaristan|İsviçre|Güney Afrika|Kore
Mămăligă hangi ülkenin yemeğidir?|Romanya|Hindistan|Küba|Polonya
Bigos hangi ülkenin yemeğidir?|Polonya|Kolombiya|Güney Afrika|Avusturya
Svíčková hangi ülkenin yemeğidir?|Çekya|Güney Afrika|ABD|Kolombiya
Yorkshire puding hangi ülkenin yemeğidir?|İngiltere|İsviçre|Endonezya|Çin
Irish stew hangi ülkenin yemeğidir?|İrlanda|Arjantin|İngiltere|Hollanda
Tortilla española hangi ülkenin yemeğidir?|İspanya|Kolombiya|İrlanda|Bosna-Hersek
Francesinha hangi ülkenin yemeğidir?|Portekiz|Fransa|İtalya|Finlandiya
Mansaf hangi ülkenin yemeğidir?|Ürdün|Lübnan|Afganistan|Norveç
Kabuli palaw hangi ülkenin yemeğidir?|Afganistan|İsviçre|Kore|Meksika
Kadayıf dolması hangi ilimizle ünlenmiştir?|Erzurum|Balıkesir|Şanlıurfa|Çanakkale
Pestil ve köme hangi ilimizle ünlenmiştir?|Gümüşhane|Balıkesir|Kastamonu|Rize
Tepsi kebabı hangi ilimizle ünlenmiştir?|Hatay|Samsun|Malatya|Erzurum
Oruk hangi ilimizle ünlenmiştir?|Hatay|Kırklareli|Mersin|Eskişehir
Kumru sandviçi hangi ilimizle ünlenmiştir?|İzmir|Manisa|Konya|Ordu
Lokma ve gevrek hangi ilimizle ünlenmiştir?|İzmir|Rize|Kastamonu|Hatay
Pide (Bafra) hangi ilimizle ünlenmiştir?|Samsun|Balıkesir|Şanlıurfa|Gaziantep
Fındık (en çok üretim) hangi ilimizle ünlenmiştir?|Ordu|Gaziantep|Tokat|Konya
Çay hangi ilimizle ünlenmiştir?|Rize|Gaziantep|İzmir|Afyonkarahisar
Vakfıkebir ekmeği hangi ilimizle ünlenmiştir?|Trabzon|Konya|Manisa|Eskişehir
Ekmek kadayıfı ve sucuk hangi ilimizle ünlenmiştir?|Afyonkarahisar|Kastamonu|Isparta|Manisa
Kestane balı hangi ilimizle ünlenmiştir?|Zonguldak|Erzurum|İzmir|Aydın
Bamya çorbası hangi ilimizle ünlenmiştir?|Konya|Ordu|Zonguldak|Gümüşhane
Fırın kebabı hangi ilimizle ünlenmiştir?|Konya|Gaziantep|Balıkesir|Eskişehir
Mevlâna şekeri hangi ilimizle ünlenmiştir?|Konya|Zonguldak|Gümüşhane|Kastamonu
Ali Nazik hangi ilimizle ünlenmiştir?|Gaziantep|Zonguldak|Manisa|Rize
Katmer (fıstıklı kaymaklı) hangi ilimizle ünlenmiştir?|Gaziantep|Manisa|Kırklareli|Şanlıurfa
Yuvalama hangi ilimizle ünlenmiştir?|Gaziantep|Bursa|Tokat|Balıkesir
Lahmacunun isotlu hâli ve çiğ köfte hangi ilimizle ünlenmiştir?|Şanlıurfa|Isparta|İzmir|Afyonkarahisar
Zile pekmezi hangi ilimizle ünlenmiştir?|Tokat|Rize|Samsun|Malatya
Gemlik zeytini hangi ilimizle ünlenmiştir?|Bursa|Konya|Gaziantep|Manisa
Ayvalık tostu hangi ilimizle ünlenmiştir?|Balıkesir|Ordu|Konya|Aydın
Hayrabolu tatlısı hangi ilimizle ünlenmiştir?|Tekirdağ|Balıkesir|Gaziantep|Kırklareli
Ezine peyniri hangi ilimizle ünlenmiştir?|Çanakkale|Ordu|Tokat|Afyonkarahisar
Hardaliye hangi ilimizle ünlenmiştir?|Kırklareli|Hatay|Balıkesir|Ankara
Edremit zeytinyağı hangi ilimizle ünlenmiştir?|Balıkesir|Hatay|Malatya|İzmir
Mesir macunu hangi ilimizle ünlenmiştir?|Manisa|İzmir|Konya|Ankara
Sultaniye üzümü hangi ilimizle ünlenmiştir?|Manisa|Balıkesir|Mersin|Afyonkarahisar
Kuru incir hangi ilimizle ünlenmiştir?|Aydın|Manisa|Kayseri|Afyonkarahisar
Gül reçeli hangi ilimizle ünlenmiştir?|Isparta|Gaziantep|Antalya|Tekirdağ
Anamur muzu hangi ilimizle ünlenmiştir?|Mersin|Çanakkale|Samsun|Kırklareli
Finike portakalı hangi ilimizle ünlenmiştir?|Antalya|Kastamonu|Kayseri|Trabzon
Çubuk turşusu hangi ilimizle ünlenmiştir?|Ankara|İzmir|Kastamonu|Trabzon
Beypazarı kurusu hangi ilimizle ünlenmiştir?|Ankara|Balıkesir|Malatya|Hatay
Pastırma ve sucuk hangi ilimizle ünlenmiştir?|Kayseri|Mersin|Antalya|Tekirdağ
İçli köfte ve kâğıt kebabı hangi ilimizle ünlenmiştir?|Malatya|Balıkesir|Mersin|Konya
Taşköprü sarımsağı hangi ilimizle ünlenmiştir?|Kastamonu|Zonguldak|Çanakkale|Konya
Tosya pirinci hangi ilimizle ünlenmiştir?|Kastamonu|Manisa|Kırklareli|Ankara
Met helvası hangi ilimizle ünlenmiştir?|Eskişehir|Kastamonu|İzmir|Gümüşhane
Tzatziki neyden yapılır?|yoğurt ve salatalık|biber salçası ve ceviz|sarımsak ve yağ|süt ve pirinç unu
Hollandaise sos neyden yapılır?|yumurta sarısı ve tereyağı|mayalanmış darı|domates|havuç
Beşamel sos neyden yapılır?|süt, un ve tereyağı|nohut|üzüm şırası ve ceviz|yumurta ve un
Mayonez neyden yapılır?|yumurta ve yağ|kuru fasulye|süzme yoğurt|üzüm suyu
Ketçap neyden yapılır?|domates|patlıcan ve kıyma|nişasta yaprağı ve süt|süt ve pirinç unu
Soya sosu neyden yapılır?|soya fasulyesi|un, yağ ve pudra şekeri|şeker kamışı|süzme yoğurt
Tabasco neyden yapılır?|acı biber|yumurta sarısı ve tereyağı|şeker kamışı|eritilmiş tereyağı
Wasabi neyden yapılır?|Japon yaban turbu|elma|kabak çiçeği ve pirinç|meyve ve baharat
Chutney neyden yapılır?|meyve ve baharat|yumurta ve yoğurt|yumurta ve yağ|mayalanmış darı
Aioli neyden yapılır?|sarımsak ve yağ|acı biber|süt ve pirinç unu|biber salçası ve ceviz
Ghee neyden yapılır?|eritilmiş tereyağı|süt ve tavuk|patates|buğday irmiği
Bulgur neyden yapılır?|buğday|mısır|nişasta yaprağı ve süt|elma
Nişasta (en yaygın) neyden yapılır?|mısır|yumurta ve un|acı biber|meyve ve baharat
Kuskus neyden yapılır?|buğday irmiği|un, yağ ve pudra şekeri|süt, un ve tereyağı|acı biber
Rom neyden yapılır?|şeker kamışı|yumurta sarısı ve tereyağı|üzüm|süt ve tavuk
Konyak neyden yapılır?|üzüm|un, yağ ve pudra şekeri|biber salçası ve ceviz|kuzu midesi
Bourbon viski neyden yapılır?|mısır|kuzu bağırsağı|buğday irmiği|elma
Cider neyden yapılır?|elma|Japon yaban turbu|süzme yoğurt|kuzu bağırsağı
Calvados neyden yapılır?|elma|domates|üzüm şırası ve ceviz|biber salçası ve ceviz
Boza neyden yapılır?|mayalanmış darı|üzüm şırası ve ceviz|patlıcan ve kıyma|patates
Şıra neyden yapılır?|üzüm suyu|yumurta ve yoğurt|Japon yaban turbu|patlıcan ve soğan
Köpüklü şarap neyden yapılır?|üzüm|süzme yoğurt|süt ve tavuk|yumurta ve yoğurt
Leblebi neyden yapılır?|nohut|buğday|yoğurt ve salatalık|yumurta ve yağ
Cezerye neyden yapılır?|havuç|meyve ve baharat|nohut|patlıcan ezmesi ve et
Sucuk (cevizli) neyden yapılır?|üzüm şırası ve ceviz|kuzu midesi|acı biber|un, yağ ve şeker
Pişmaniye neyden yapılır?|un, yağ ve şeker|yoğurt ve salatalık|kabak çiçeği ve pirinç|yumurta ve yoğurt
Güllaç neyden yapılır?|nişasta yaprağı ve süt|patates|biber salçası ve ceviz|kuzu bağırsağı
Kazandibi neyden yapılır?|süt ve pirinç unu|elma|sarımsak ve yağ|Japon yaban turbu
Tavukgöğsü tatlısı neyden yapılır?|süt ve tavuk|üzüm suyu|nişasta yaprağı ve süt|un, yağ ve şeker
Kabak çiçeği dolması neyden yapılır?|kabak çiçeği ve pirinç|şeker kamışı|mayalanmış darı|domates
İmam bayıldı neyden yapılır?|patlıcan ve soğan|süt ve tavuk|yoğurt ve salatalık|şeker kamışı
Hünkârbeğendi neyden yapılır?|patlıcan ezmesi ve et|biber salçası ve ceviz|meyve ve baharat|yoğurt ve salatalık
Karnıyarık neyden yapılır?|patlıcan ve kıyma|süzme yoğurt|süt, un ve tereyağı|süt ve pirinç unu
Piyaz neyden yapılır?|kuru fasulye|elma|un, yağ ve pudra şekeri|patlıcan ve kıyma
Çılbır neyden yapılır?|yumurta ve yoğurt|meyve ve baharat|patlıcan ve soğan|un, yağ ve şeker
Kumpir neyden yapılır?|patates|mayalanmış darı|elma|soya fasulyesi
Kokoreç neyden yapılır?|kuzu bağırsağı|üzüm|meyve ve baharat|mayalanmış darı
Şırdan neyden yapılır?|kuzu midesi|kabak çiçeği ve pirinç|eritilmiş tereyağı|yumurta ve yoğurt
Haydari neyden yapılır?|süzme yoğurt|kuzu bağırsağı|nohut|süt ve tavuk
Acuka neyden yapılır?|biber salçası ve ceviz|patlıcan ve soğan|üzüm|süt, un ve tereyağı
Kaygana neyden yapılır?|yumurta ve un|un, yağ ve şeker|üzüm şırası ve ceviz|kuzu midesi
Un kurabiyesi neyden yapılır?|un, yağ ve pudra şekeri|süt, un ve tereyağı|eritilmiş tereyağı|üzüm
Mutfakta "Al dente" ne demektir?|makarnanın hafif diri pişmesi|kahve hazırlayan kişi|üst düzey lüks yemek sunumu|alkolle alevlendirme
Mutfakta "Julyen" ne demektir?|ince uzun çubuk doğrama|kısa süre haşlayıp soğuk suya alma|makarnanın hafif diri pişmesi|delikli aletle ufalamak
Mutfakta "Marine etmek" ne demektir?|sosta bekletmek|sıcak su üstünde eritme|şarap uzmanı|kendi yağında ağır pişirme
Mutfakta "Sote" ne demektir?|az yağda hızla pişirme|ince uzun çubuk doğrama|sıcak su üstünde eritme|kahvaltı ile öğle yemeği arası öğün
Mutfakta "Flambe" ne demektir?|alkolle alevlendirme|makarnanın hafif diri pişmesi|kendi yağında ağır pişirme|şarap uzmanı
Mutfakta "Benmari" ne demektir?|sıcak su üstünde eritme|delikli aletle ufalamak|sunulan yemeklerin listesi|alkolle alevlendirme
Mutfakta "Blanşe" ne demektir?|kısa süre haşlayıp soğuk suya alma|şekeri kavurup kahverengileştirme|sıcak su üstünde eritme|az yağda hızla pişirme
Mutfakta "Karamelize" ne demektir?|şekeri kavurup kahverengileştirme|sıcak su üstünde eritme|ana yemeğin yanındaki ek|alkolle alevlendirme
Mutfakta "Terbiye (çorbada)" ne demektir?|yumurta ve limonla bağlama|şarap uzmanı|az yağda hızla pişirme|sunulan yemeklerin listesi
Mutfakta "Poşe" ne demektir?|suda kabuksuz pişirme|az yağda hızla pişirme|sıcak su üstünde eritme|ana yemeğin yanındaki ek
Mutfakta "Rendelemek" ne demektir?|delikli aletle ufalamak|kahvaltı ile öğle yemeği arası öğün|yemek öncesi iştah açıcı|şekeri kavurup kahverengileştirme
Mutfakta "Konfi" ne demektir?|kendi yağında ağır pişirme|şarap uzmanı|kahve hazırlayan kişi|içki ya da yemek öncesi küçük tabak
Mutfakta "Garnitür" ne demektir?|ana yemeğin yanındaki ek|üst düzey lüks yemek sunumu|kahve hazırlayan kişi|sunulan yemeklerin listesi
Mutfakta "Meze" ne demektir?|içki ya da yemek öncesi küçük tabak|kahvaltı ile öğle yemeği arası öğün|az yağda hızla pişirme|şekeri kavurup kahverengileştirme
Mutfakta "Aperatif" ne demektir?|yemek öncesi iştah açıcı|suda kabuksuz pişirme|alkolle alevlendirme|şarap uzmanı
Mutfakta "Menü" ne demektir?|sunulan yemeklerin listesi|yumurta ve limonla bağlama|kısa süre haşlayıp soğuk suya alma|şekeri kavurup kahverengileştirme
Mutfakta "Brunch" ne demektir?|kahvaltı ile öğle yemeği arası öğün|delikli aletle ufalamak|sunulan yemeklerin listesi|ince uzun çubuk doğrama
Mutfakta "Sommelier" ne demektir?|şarap uzmanı|kahvaltı ile öğle yemeği arası öğün|yumurta ve limonla bağlama|az yağda hızla pişirme
Mutfakta "Barista" ne demektir?|kahve hazırlayan kişi|ana yemeğin yanındaki ek|şekeri kavurup kahverengileştirme|üst düzey lüks yemek sunumu
Mutfakta "Fine dining" ne demektir?|üst düzey lüks yemek sunumu|ince uzun çubuk doğrama|sunulan yemeklerin listesi|şarap uzmanı
Suşi hangi ülke mutfağından gelir?|Japonya|İsviçre|İskoçya|Vietnam
Paella hangi ülke mutfağından gelir?|İspanya|İsviçre|İskoçya|İran
Tako hangi ülke mutfağından gelir?|Meksika|Mısır|Almanya|Japonya
Pierogi hangi ülke mutfağından gelir?|Polonya|Etiyopya|Fas|İngiltere
Kimchi hangi ülke mutfağından gelir?|Kore|Afganistan|Yunanistan|Meksika
Pad thai hangi ülke mutfağından gelir?|Tayland|İspanya|Almanya|Vietnam
Gulaş hangi ülke mutfağından gelir?|Macaristan|Gürcistan|İsviçre|Ukrayna
Fondü hangi ülke mutfağından gelir?|İsviçre|Peru|Malezya|Hindistan
Ceviche hangi ülke mutfağından gelir?|Peru|İspanya|İngiltere|Kanada
Feijoada hangi ülke mutfağından gelir?|Brezilya|Ermenistan|Portekiz|Lübnan
Biryani hangi ülke mutfağından gelir?|Hindistan|Fransa|Güney Afrika|Afganistan
Pho hangi ülke mutfağından gelir?|Vietnam|Güney Afrika|Almanya|Rusya
Borş çorbası hangi ülke mutfağından gelir?|Ukrayna|İran|Özbekistan|Vietnam
Risotto hangi ülke mutfağından gelir?|İtalya|Japonya|Fransa|Almanya
Spanakopita hangi ülke mutfağından gelir?|Yunanistan|Peru|Polonya|Venezuela
Haggis hangi ülke mutfağından gelir?|İskoçya|Etiyopya|Güney Afrika|Avusturya
Bacalhau hangi ülke mutfağından gelir?|Portekiz|Rusya|Brezilya|İtalya
Asado hangi ülke mutfağından gelir?|Arjantin|Macaristan|Yunanistan|Fas
Tajin hangi ülke mutfağından gelir?|Fas|Japonya|İran|Yeni Zelanda
İnjera hangi ülke mutfağından gelir?|Etiyopya|Venezuela|Güney Afrika|Tayland
Poutine hangi ülke mutfağından gelir?|Kanada|Yunanistan|Gürcistan|Kore
Schnitzel (Viyana usulü) hangi ülke mutfağından gelir?|Avusturya|Fas|Peru|Vietnam
Pretzel hangi ülke mutfağından gelir?|Almanya|Rusya|İsveç|Ermenistan
Smørrebrød hangi ülke mutfağından gelir?|Danimarka|Japonya|Lübnan|Macaristan
Nasi goreng hangi ülke mutfağından gelir?|Endonezya|Ermenistan|Fransa|Venezuela
Arepa hangi ülke mutfağından gelir?|Venezuela|Kore|Hindistan|Danimarka
Haçapuri hangi ülke mutfağından gelir?|Gürcistan|Kanada|Kore|Polonya
Plov (ulusal yemek) hangi ülke mutfağından gelir?|Özbekistan|Kazakistan|İspanya|Yeni Zelanda
Waffle (Brüksel usulü) hangi ülke mutfağından gelir?|Belçika|Polonya|Endonezya|Filipinler
Koşari hangi ülke mutfağından gelir?|Mısır|Vietnam|İskoçya|Kore
Pavlova tatlısı hangi ülke mutfağından gelir?|Yeni Zelanda|Venezuela|Filipinler|Avusturya
Laksa hangi ülke mutfağından gelir?|Malezya|Belçika|Filipinler|Danimarka
Adobo hangi ülke mutfağından gelir?|Filipinler|Kore|Endonezya|İsveç
Fish and chips hangi ülke mutfağından gelir?|İngiltere|Fransa|Kore|Tayland
Ratatouille hangi ülke mutfağından gelir?|Fransa|Mısır|Arjantin|Rusya
Khash çorbası hangi ülke mutfağından gelir?|Ermenistan|Arjantin|Fransa|Tayland
Beşparmak hangi ülke mutfağından gelir?|Kazakistan|Yunanistan|Fransa|Güney Afrika
Tabule hangi ülke mutfağından gelir?|Lübnan|Brezilya|Japonya|Rusya
Stroganof hangi ülke mutfağından gelir?|Rusya|Almanya|Fas|Hindistan
Köttbullar köfteleri hangi ülke mutfağından gelir?|İsveç|İsviçre|Portekiz|Rusya
Tamago hangi ülke mutfağından gelir?|Japonya|Avusturya|Kazakistan|Lübnan
Gazpaço hangi ülke mutfağından gelir?|İspanya|Japonya|Kazakistan|Portekiz
Bibimbap hangi ülke mutfağından gelir?|Kore|Japonya|Almanya|İtalya
Tom yum çorbası hangi ülke mutfağından gelir?|Tayland|Vietnam|Kanada|İsveç
Tiramisu hangi ülke mutfağından gelir?|İtalya|İspanya|Gürcistan|Fas
Profiterol hangi ülke mutfağından gelir?|Fransa|Hindistan|İspanya|Rusya
Bobotie hangi ülke mutfağından gelir?|Güney Afrika|Malezya|Özbekistan|Polonya
Ghormeh sabzi hangi ülke mutfağından gelir?|İran|İtalya|İngiltere|İskoçya
Mantu hangi ülke mutfağından gelir?|Afganistan|Belçika|Endonezya|İskoçya
Künefe hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Hatay|Çanakkale|Gaziantep|Malatya
İskender kebap hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Bursa|Adana|Trabzon|Sivas
Mantı hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Kayseri|Gaziantep|Çanakkale|Trabzon
Leblebi hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Çorum|Bursa|İzmir|Rize
Höşmerim hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Balıkesir|Bursa|Erzincan|Çanakkale
Etli ekmek hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Konya|Gaziantep|Kars|Erzincan
Kestane şekeri hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Bursa|Muğla|Konya|Edirne
Akçaabat köftesi hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Trabzon|Bursa|Antalya|Şanlıurfa
İnegöl köfte hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Bursa|Eskişehir|Antalya|Trabzon
Lokum (Safranbolu) hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Karabük|Trabzon|Edirne|Şanlıurfa
Pişmaniye hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Kocaeli|Malatya|Edirne|Bursa
Tantuni hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Mersin|Kars|Çorum|Balıkesir
Çiğ börek hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Eskişehir|Şanlıurfa|Van|Antalya
Boyoz hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|İzmir|Ağrı|Şanlıurfa|Adana
Ciğer sarma ve tava ciğer hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Edirne|Çanakkale|Adana|Diyarbakır
Büryan hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Bitlis|Malatya|Konya|Çanakkale
Otlu peynir hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Van|Bursa|Mersin|Trabzon
Mırra hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Şanlıurfa|Trabzon|Rize|Bursa
Kayısı hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Malatya|Hatay|Karabük|Bitlis
Laz böreği hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Rize|Kars|Bitlis|Bursa
Beyran çorbası hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Gaziantep|Balıkesir|Bitlis|Rize
Kaz eti hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Kars|Adana|Karabük|Diyarbakır
Peynir helvası hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Çanakkale|Trabzon|Şanlıurfa|Bitlis
Hamsiköy sütlacı hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Trabzon|Antalya|Balıkesir|Kocaeli
Piyaz (tahinli) hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Antalya|Karabük|Çanakkale|Edirne
Çökertme kebabı hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Muğla|Balıkesir|Diyarbakır|Adana
Madımak hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Sivas|Çorum|Trabzon|Adana
Kaburga dolması hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Diyarbakır|Adana|Çorum|Trabzon
Abdigör köftesi hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Ağrı|Bitlis|Çorum|Muğla
Şalgam hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Adana|Van|Antalya|Şanlıurfa
Bici bici hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Adana|Diyarbakır|Antalya|Hatay
Tulum peyniri (en ünlüsü) hangi ilimizin ya da onun ilçesinin yöresel lezzetidir?|Erzincan|Malatya|Muğla|Diyarbakır
Humus yapımının temel malzemesi nedir?|nohut|tahin|şeker|karabuğday
Tofu yapımının temel malzemesi nedir?|soya fasulyesi|manyok kökü|fesleğen|kırmızı mercimek
Guacamole yapımının temel malzemesi nedir?|avokado|mısır unu|fesleğen|susam
Tahin yapımının temel malzemesi nedir?|susam|dana eti|hayvan kemiği ve derisi|kuru bakla
Pesto yapımının temel malzemesi nedir?|fesleğen|pirinç ve safran|lahana|patlıcan
Tekila yapımının temel malzemesi nedir?|mavi agave|fındık|nohut|avokado
Saki yapımının temel malzemesi nedir?|pirinç|fındık|ince bulgur|soya fasulyesi
Marzipan yapımının temel malzemesi nedir?|badem|pirinç|manda sütü|ceviz
Falafel yapımının temel malzemesi nedir?|nohut|dana eti|badem|fesleğen
Polenta yapımının temel malzemesi nedir?|mısır unu|pirinç ve safran|nohut|kabak
Baba gannuş yapımının temel malzemesi nedir?|patlıcan|manda sütü|çay|kırmızı mercimek
Tarama yapımının temel malzemesi nedir?|balık yumurtası|kırmızı biber ve ceviz|ceviz|soya fasulyesi
Cacık yapımının temel malzemesi nedir?|yoğurt|kuru bakla|avokado|manyok kökü
Nutella (kuruyemişi) yapımının temel malzemesi nedir?|fındık|patlıcan|mısır unu|manyok kökü
Menemen yapımının temel malzemesi nedir?|yumurta ve domates|ince bulgur|şeker|üzüm
Mücver yapımının temel malzemesi nedir?|kabak|kuru bakla|hayvan kemiği ve derisi|pirinç
Ayran yapımının temel malzemesi nedir?|yoğurt|mısır unu|fesleğen|yumurta ve domates
Salep yapımının temel malzemesi nedir?|orkide yumrusu|kırmızı biber ve ceviz|tahin|manyok kökü
Mozzarella (geleneksel) yapımının temel malzemesi nedir?|manda sütü|orkide yumrusu|badem|şeker
Rokfor yapımının temel malzemesi nedir?|koyun sütü|patlıcan|kırmızı biber ve ceviz|orkide yumrusu
Karamel yapımının temel malzemesi nedir?|şeker|çay|üzüm|avokado
Pekmez (en yaygın) yapımının temel malzemesi nedir?|üzüm|ince bulgur|kırmızı mercimek|tahin
Tapyoka yapımının temel malzemesi nedir?|manyok kökü|orkide yumrusu|avokado|kuru bakla
Soba eriştesi yapımının temel malzemesi nedir?|karabuğday|koyun sütü|patlıcan|ceviz
Miso yapımının temel malzemesi nedir?|soya fasulyesi|mısır unu|kuru bakla|pirinç
Jelatin yapımının temel malzemesi nedir?|hayvan kemiği ve derisi|şeker|tahin|manyok kökü
Kapuska yapımının temel malzemesi nedir?|lahana|nohut|ince bulgur|kırmızı biber ve ceviz
Pastırma yapımının temel malzemesi nedir?|dana eti|tahin|hayvan kemiği ve derisi|badem
Çerkez tavuğu sosu yapımının temel malzemesi nedir?|ceviz|nohut|avokado|pirinç ve safran
Fava yapımının temel malzemesi nedir?|kuru bakla|koyun sütü|lahana|avokado
Hibeş yapımının temel malzemesi nedir?|tahin|çay|avokado|badem
Kısır yapımının temel malzemesi nedir?|ince bulgur|orkide yumrusu|pirinç|badem
Zerde yapımının temel malzemesi nedir?|pirinç ve safran|mavi agave|lahana|yoğurt
Kombucha yapımının temel malzemesi nedir?|çay|kırmızı biber ve ceviz|soya fasulyesi|nohut
Ezogelin çorbası yapımının temel malzemesi nedir?|kırmızı mercimek|karabuğday|avokado|mavi agave
Muhammara yapımının temel malzemesi nedir?|kırmızı biber ve ceviz|kuru bakla|hayvan kemiği ve derisi|yumurta ve domates
"Espresso" nasıl bir yiyecek ya da içecektir?|yoğun kahve|salyangoz yemeği|yer altı mantarı|mayalanmış süt
"Matcha" nasıl bir yiyecek ya da içecektir?|toz yeşil çay|kurutulmuş jambon|kelebek makarna|kıvırcık yapraklı lahana
"Gorgonzola" nasıl bir yiyecek ya da içecektir?|küflü peynir|salamura çiçek tomurcuğu|uzun ekmek|tüylü tropik meyve
"Prosciutto" nasıl bir yiyecek ya da içecektir?|kurutulmuş jambon|sütsüz meyveli dondurma|küflü peynir|yulaflı kahvaltılık
"Farfalle" nasıl bir yiyecek ya da içecektir?|kelebek makarna|hamurlu kızartma|tropik meyve|tüylü tropik meyve
"Penne" nasıl bir yiyecek ya da içecektir?|kalem makarna|kurutulmuş jambon|dev turunçgil|yumuşak peynir
"Baget" nasıl bir yiyecek ya da içecektir?|uzun ekmek|kıvırcık yapraklı lahana|mantar|yarı oksitlenmiş çay
"Brie" nasıl bir yiyecek ya da içecektir?|yumuşak peynir|domatesli mozzarellalı salata|dev turunçgil|yer altı mantarı
"Kefir" nasıl bir yiyecek ya da içecektir?|mayalanmış süt|kıvırcık yapraklı lahana|kavrulmuş yeşil çay|domatesli mozzarellalı salata
"Sorbe" nasıl bir yiyecek ya da içecektir?|sütsüz meyveli dondurma|kavrulmuş yeşil çay|dev turunçgil|tüylü tropik meyve
"Kapari" nasıl bir yiyecek ya da içecektir?|salamura çiçek tomurcuğu|mayalanmış süt|mantar|hamurlu kızartma
"Şitake" nasıl bir yiyecek ya da içecektir?|mantar|tüylü tropik meyve|kurutulmuş jambon|kelebek makarna
"Papaya" nasıl bir yiyecek ya da içecektir?|tropik meyve|domatesli mozzarellalı salata|yulaflı kahvaltılık|kavrulmuş yeşil çay
"Trüf" nasıl bir yiyecek ya da içecektir?|yer altı mantarı|mayalanmış süt|kelebek makarna|uzun ekmek
"Kale" nasıl bir yiyecek ya da içecektir?|kıvırcık yapraklı lahana|toz yeşil çay|kavrulmuş yeşil çay|mantar
"Pomelo" nasıl bir yiyecek ya da içecektir?|dev turunçgil|hamurlu kızartma|mayalanmış süt|yoğun kahve
"Rambutan" nasıl bir yiyecek ya da içecektir?|tüylü tropik meyve|küflü peynir|dev turunçgil|sütsüz meyveli dondurma
"Tempura" nasıl bir yiyecek ya da içecektir?|hamurlu kızartma|kurutulmuş jambon|tüylü tropik meyve|yoğun kahve
"Hojicha" nasıl bir yiyecek ya da içecektir?|kavrulmuş yeşil çay|peynirli jambonlu tost|yarı oksitlenmiş çay|toz yeşil çay
"Muesli" nasıl bir yiyecek ya da içecektir?|yulaflı kahvaltılık|salamura çiçek tomurcuğu|tropik meyve|sütlü kahve
"Oolong" nasıl bir yiyecek ya da içecektir?|yarı oksitlenmiş çay|mayalanmış süt|tropik meyve|kelebek makarna
"Escargot" nasıl bir yiyecek ya da içecektir?|salyangoz yemeği|yarı oksitlenmiş çay|yulaflı kahvaltılık|sütlü kahve
"Caprese" nasıl bir yiyecek ya da içecektir?|domatesli mozzarellalı salata|sütlü kahve|yer altı mantarı|dev turunçgil
"Croque monsieur" nasıl bir yiyecek ya da içecektir?|peynirli jambonlu tost|tropik meyve|yoğun kahve|domatesli mozzarellalı salata
"Latte" nasıl bir yiyecek ya da içecektir?|sütlü kahve|yoğun kahve|mantar|salamura çiçek tomurcuğu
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
Feta en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|Yunanistan|Fransa|Kıbrıs|İtalya
Gouda en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|Hollanda|İspanya|Norveç|Kıbrıs
Çedar en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|İngiltere|İtalya|Brezilya|Arjantin
Gravyer (Gruyère) en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|İsviçre|Kıbrıs|İspanya|Hindistan
Camembert en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|Fransa|Rusya|Avustralya|İsviçre
Parmesan en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|İtalya|Arjantin|Japonya|Fransa
Halloumi (hellim) en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|Kıbrıs|Portekiz|Fransa|İtalya
Manchego en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|İspanya|Avustralya|Fransa|Norveç
Brunost (kahverengi peynir) en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|Norveç|İspanya|Meksika|Arjantin
Mate çayı en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|Arjantin|Portekiz|İtalya|Fransa
Tekila en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|Meksika|Arjantin|İngiltere|Brezilya
Kvas en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|Rusya|Fransa|Norveç|İspanya
Sake en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|Japonya|Norveç|İsviçre|Arjantin
Sachertorte en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|Avusturya|Japonya|Meksika|Arjantin
Mochi en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|Japonya|Arjantin|Brezilya|Meksika
Pastel de nata en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|Portekiz|Arjantin|Brezilya|Norveç
Lamington en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|Avustralya|Kıbrıs|Japonya|Meksika
Churros en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|İspanya|Hollanda|İsviçre|Arjantin
Dulce de leche en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|Arjantin|Meksika|Brezilya|Rusya
Gulab jamun en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|Hindistan|Hollanda|İtalya|Avustralya
Brigadeiro en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|Brezilya|Fransa|İtalya|İngiltere
Medovik (ballı pasta) en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|Rusya|İspanya|Avustralya|Japonya
Stroopwafel en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|Hollanda|İngiltere|Rusya|İtalya
Panna cotta en çok hangi ülkenin peyniri, içeceği ya da tatlısı olarak bilinir?|İtalya|Hindistan|Arjantin|Brezilya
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
Periyodik tabloda 1 atom numaralı element hangisidir?|hidrojen|sezyum|iridyum|toryum
Periyodik tabloda 6 atom numaralı element hangisidir?|karbon|osmiyum|brom|zirkonyum
Periyodik tabloda 7 atom numaralı element hangisidir?|azot|toryum|bizmut|stronsiyum
Periyodik tabloda 8 atom numaralı element hangisidir?|oksijen|talyum|berilyum|rubidyum
Periyodik tabloda 4 atom numaralı element hangisidir?|berilyum|polonyum|bizmut|germanyum
Periyodik tabloda 34 atom numaralı element hangisidir?|selenyum|molibden|neodimyum|vanadyum
Periyodik tabloda 35 atom numaralı element hangisidir?|brom|vanadyum|molibden|kadmiyum
Periyodik tabloda 37 atom numaralı element hangisidir?|rubidyum|vanadyum|kadmiyum|osmiyum
Periyodik tabloda 38 atom numaralı element hangisidir?|stronsiyum|zirkonyum|oksijen|talyum
Periyodik tabloda 40 atom numaralı element hangisidir?|zirkonyum|berilyum|vanadyum|oksijen
Periyodik tabloda 42 atom numaralı element hangisidir?|molibden|skandiyum|karbon|talyum
Periyodik tabloda 48 atom numaralı element hangisidir?|kadmiyum|molibden|sezyum|karbon
Periyodik tabloda 55 atom numaralı element hangisidir?|sezyum|stronsiyum|polonyum|toryum
Periyodik tabloda 60 atom numaralı element hangisidir?|neodimyum|selenyum|polonyum|kadmiyum
Periyodik tabloda 76 atom numaralı element hangisidir?|osmiyum|aynştaynyum|sezyum|kadmiyum
Periyodik tabloda 77 atom numaralı element hangisidir?|iridyum|hidrojen|zirkonyum|berilyum
Periyodik tabloda 81 atom numaralı element hangisidir?|talyum|neodimyum|bizmut|polonyum
Periyodik tabloda 83 atom numaralı element hangisidir?|bizmut|stronsiyum|toryum|rubidyum
Periyodik tabloda 84 atom numaralı element hangisidir?|polonyum|aynştaynyum|kadmiyum|stronsiyum
Periyodik tabloda 90 atom numaralı element hangisidir?|toryum|iridyum|oksijen|sezyum
Periyodik tabloda 31 atom numaralı element hangisidir?|galyum|sezyum|germanyum|aynştaynyum
Periyodik tabloda 32 atom numaralı element hangisidir?|germanyum|sezyum|vanadyum|rubidyum
Periyodik tabloda 23 atom numaralı element hangisidir?|vanadyum|zirkonyum|sezyum|osmiyum
Periyodik tabloda 21 atom numaralı element hangisidir?|skandiyum|oksijen|karbon|galyum
Periyodik tabloda 99 atom numaralı element hangisidir?|aynştaynyum|molibden|hidrojen|osmiyum
Kimyasal formülü H₂O olan madde hangisidir?|su|amonyak|hidroklorik asit|demir pası
Kimyasal formülü CO₂ olan madde hangisidir?|karbondioksit|karbonmonoksit|amonyak|sofra tuzu
Kimyasal formülü NaCl olan madde hangisidir?|sofra tuzu|kuvars|metan|hidroklorik asit
Kimyasal formülü NH₃ olan madde hangisidir?|amonyak|hidroklorik asit|kireç taşı|demir pası
Kimyasal formülü CH₄ olan madde hangisidir?|metan|kuvars|kireç taşı|karbonmonoksit
Kimyasal formülü HCl olan madde hangisidir?|hidroklorik asit/tuz ruhu|karbonmonoksit|kireç taşı|demir pası
Kimyasal formülü H₂SO₄ olan madde hangisidir?|sülfürik asit|sofra tuzu|su|kireç taşı
Kimyasal formülü HNO₃ olan madde hangisidir?|nitrik asit/kezzap|oksijenli su|su|karbonmonoksit
Kimyasal formülü O₃ olan madde hangisidir?|ozon|karbonmonoksit|metan|glikoz
Kimyasal formülü CO olan madde hangisidir?|karbonmonoksit|propan|karbondioksit|metan
Kimyasal formülü C₆H₁₂O₆ olan madde hangisidir?|glikoz|amonyak|propan|kuvars
Kimyasal formülü C₂H₅OH olan madde hangisidir?|etil alkol|ozon|demir pası|oksijenli su
Kimyasal formülü CaCO₃ olan madde hangisidir?|kireç taşı|propan|nitrik asit|su
Kimyasal formülü NaOH olan madde hangisidir?|sudkostik|sofra tuzu|ozon|karbonmonoksit
Kimyasal formülü Fe₂O₃ olan madde hangisidir?|demir pası|propan|kireç taşı|nitrik asit
Kimyasal formülü SiO₂ olan madde hangisidir?|kuvars/kum|sülfürik asit|karbonmonoksit|sofra tuzu
Kimyasal formülü C₃H₈ olan madde hangisidir?|propan|metan|ozon|nitrik asit
Kimyasal formülü H₂O₂ olan madde hangisidir?|oksijenli su|karbonmonoksit|demir pası|metan
Botanik neyi inceler?|bitkileri|hayvan davranışını|sinir sistemini|kalıtımı
Zooloji neyi inceler?|hayvanları|konuşma seslerini|vücudun yapısını|toplumu
Genetik neyi inceler?|kalıtımı|ısı ve enerjiyi|eski uygarlık kalıntılarını|havanın hareketini
Ekoloji neyi inceler?|canlıların çevreyle ilişkisini|vücudun işleyişini|insanın kökenini ve kültürünü|dil ve metinleri
Anatomi neyi inceler?|vücudun yapısını|vücudun işleyişini|ölçmeyi|idrar yollarını
Fizyoloji neyi inceler?|vücudun işleyişini|ışığı|davranış ve zihni|gök cisimlerini
Patoloji neyi inceler?|hastalıkların yapısını|bakterileri|biyolojik saati|çocuk sağlığını
Psikoloji neyi inceler?|davranış ve zihni|mide ve bağırsakları|karıncaları|konuşma seslerini
Sosyoloji neyi inceler?|toplumu|hayvanları|vücudun yapısını|biyolojik saati
Antropoloji neyi inceler?|insanın kökenini ve kültürünü|gök cisimlerini|yaşlı sağlığını|konuşma seslerini
Arkeoloji neyi inceler?|eski uygarlık kalıntılarını|canlıların çevreyle ilişkisini|karıncaları|vücudun işleyişini
Jeoloji neyi inceler?|yer kabuğunu|karıncaları|vücudun yapısını|biçimlerin değişmeyen özelliklerini
Nöroloji neyi inceler?|sinir sistemini|insanın kökenini ve kültürünü|biyolojik saati|hormonları
Üroloji neyi inceler?|idrar yollarını|karıncaları|kalıtımı|gök cisimlerini
Pediatri neyi inceler?|çocuk sağlığını|vücudun yapısını|bakterileri|idrar yollarını
Geriatri neyi inceler?|yaşlı sağlığını|vücudun yapısını|yer kabuğunu|gök cisimlerini
Bakteriyoloji neyi inceler?|bakterileri|hormonları|mide ve bağırsakları|vücudun işleyişini
İmmünoloji neyi inceler?|bağışıklığı|bitkileri|sinir sistemini|bakterileri
Endokrinoloji neyi inceler?|hormonları|ışığı|havanın hareketini|konuşma seslerini
Gastroenteroloji neyi inceler?|mide ve bağırsakları|havanın hareketini|hormonları|eski uygarlık kalıntılarını
Filoloji neyi inceler?|dil ve metinleri|hormonları|bakterileri|ışığı
Etoloji neyi inceler?|hayvan davranışını|asmaları|gök cisimlerini|sinir sistemini
Odontoloji neyi inceler?|dişleri|davranış ve zihni|yer kabuğunu|biçimlerin değişmeyen özelliklerini
Astronomi neyi inceler?|gök cisimlerini|bitkileri|ısı ve enerjiyi|yer kabuğunu
Termodinamik neyi inceler?|ısı ve enerjiyi|gök cisimlerini|karıncaları|yaşlı sağlığını
Optik neyi inceler?|ışığı|eski uygarlık kalıntılarını|canlıların çevreyle ilişkisini|dil ve metinleri
Aerodinamik neyi inceler?|havanın hareketini|sinir sistemini|asmaları|bağışıklığı
Metroloji neyi inceler?|ölçmeyi|canlıların çevreyle ilişkisini|yer kabuğunu|vücudun işleyişini
Topoloji neyi inceler?|biçimlerin değişmeyen özelliklerini|hayvan davranışını|hayvanları|ısı ve enerjiyi
Kronobiyoloji neyi inceler?|biyolojik saati|bakterileri|gök cisimlerini|dişleri
Fonetik neyi inceler?|konuşma seslerini|bağışıklığı|karıncaları|canlıların çevreyle ilişkisini
Ampeloloji neyi inceler?|asmaları|ışığı|sinir sistemini|yer kabuğunu
Myrmekoloji neyi inceler?|karıncaları|bitkileri|bağışıklığı|insanın kökenini ve kültürünü
Bilimde "Fotosentez" ne demektir?|bitkinin ışıkla besin üretmesi|yalnız otla beslenen|metallerin karışımı|hiç bireyi kalmamış tür
Bilimde "Ozmoz" ne demektir?|suyun yarı geçirgen zardan geçmesi|iki türün birlikte yaşaması|gece ile gündüzün eşitlenmesi|ağrı duyusunun ilaçla kaldırılması
Bilimde "Mitoz" ne demektir?|hücrenin iki eş hücreye bölünmesi|enerjinin en küçük paketi|mikroba karşı üretilen savunma proteini|incelemek için doku alma
Bilimde "Mutasyon" ne demektir?|genetik yapıda kalıcı değişme|sınanmamış bilimsel öngörü|başkalaşım|mikropların şekeri parçalaması
Bilimde "Simbiyoz" ne demektir?|iki türün birlikte yaşaması|yer kabuğundaki kırık|bitkinin ışıkla besin üretmesi|etkisiz sahte ilaç
Bilimde "Katalizör" ne demektir?|tepkimeyi hızlandıran madde|yalnız otla beslenen|yere düşen gök taşı|deprem kaynaklı dev dalga
Bilimde "İzotop" ne demektir?|nötron sayısı farklı aynı element|cismin hareket durumunu koruma isteği|buharlaştırıp yoğunlaştırarak ayırma|katının doğrudan gaza geçmesi
Bilimde "Süblimleşme" ne demektir?|katının doğrudan gaza geçmesi|gece ile gündüzün eşitlenmesi|kış uykusu|enerjinin en küçük paketi
Bilimde "Atalet" ne demektir?|cismin hareket durumunu koruma isteği|düzensizliğin ölçüsü|ışığın bile kaçamadığı bölge|ağrı duyusunun ilaçla kaldırılması
Bilimde "Entropi" ne demektir?|düzensizliğin ölçüsü|yalnız belirli bölgede yaşayan|metallerin karışımı|metalin paslanıp aşınması
Bilimde "Süpernova" ne demektir?|yıldızın patlayarak ölmesi|başka hücrelere dönüşebilen hücre|enerjinin en küçük paketi|gece etkin olan
Bilimde "Kara delik" ne demektir?|ışığın bile kaçamadığı bölge|iki türün birlikte yaşaması|günün en uzun ya da en kısa olması|akmaya karşı direnç
Bilimde "Nebula" ne demektir?|uzaydaki gaz ve toz bulutu|başkalaşım|yıldızın patlayarak ölmesi|deprem kaynaklı dev dalga
Bilimde "Ekinoks" ne demektir?|gece ile gündüzün eşitlenmesi|mikroba karşı üretilen savunma proteini|Güneş'e yaklaşınca kuyruk oluşturan buzlu cisim|günün en uzun ya da en kısa olması
Bilimde "Gündönümü" ne demektir?|günün en uzun ya da en kısa olması|yalnız belirli bölgede yaşayan|Güneş'e yaklaşınca kuyruk oluşturan buzlu cisim|hem et hem ot yiyen
Bilimde "Endemik" ne demektir?|yalnız belirli bölgede yaşayan|tepkimeyi hızlandıran madde|metallerin karışımı|başka hücrelere dönüşebilen hücre
Bilimde "Nesli tükenmiş" ne demektir?|hiç bireyi kalmamış tür|enerjinin en küçük paketi|hem et hem ot yiyen|incelemek için doku alma
Bilimde "Omnivor" ne demektir?|hem et hem ot yiyen|etkisiz sahte ilaç|genetik yapıda kalıcı değişme|Güneş'e yaklaşınca kuyruk oluşturan buzlu cisim
Bilimde "Herbivor" ne demektir?|yalnız otla beslenen|mikropların şekeri parçalaması|Güneş'e yaklaşınca kuyruk oluşturan buzlu cisim|ışığın bile kaçamadığı bölge
Bilimde "Karnivor" ne demektir?|yalnız etle beslenen|yer kabuğundaki kırık|yer altındaki erimiş kaya|salgının dünyaya yayılması
Bilimde "Nokturnal" ne demektir?|gece etkin olan|nötron sayısı farklı aynı element|bitkinin ışıkla besin üretmesi|günün en uzun ya da en kısa olması
Bilimde "Hibernasyon" ne demektir?|kış uykusu|buharlaştırıp yoğunlaştırarak ayırma|hiç bireyi kalmamış tür|hastalığın bir bölgede hızla yayılması
Bilimde "Biyolüminesans" ne demektir?|canlının ışık üretmesi|hem et hem ot yiyen|iki türün birlikte yaşaması|yere düşen gök taşı
Bilimde "Metamorfoz" ne demektir?|başkalaşım|enerjinin en küçük paketi|hiç bireyi kalmamış tür|ölümün nedenini bulmak için ceset inceleme
Bilimde "Alaşım" ne demektir?|metallerin karışımı|buharlaştırıp yoğunlaştırarak ayırma|kış uykusu|mikropların şekeri parçalaması
Bilimde "Viskozite" ne demektir?|akmaya karşı direnç|başka hücrelere dönüşebilen hücre|ağrı duyusunun ilaçla kaldırılması|mikroba karşı üretilen savunma proteini
Bilimde "Korozyon" ne demektir?|metalin paslanıp aşınması|tepkimeyi hızlandıran madde|metallerin karışımı|yer altındaki erimiş kaya
Bilimde "Fermantasyon" ne demektir?|mikropların şekeri parçalaması|tepkimeyi hızlandıran madde|düzensizliğin ölçüsü|gece etkin olan
Bilimde "Damıtma" ne demektir?|buharlaştırıp yoğunlaştırarak ayırma|incelemek için doku alma|iki türün birlikte yaşaması|ağrı duyusunun ilaçla kaldırılması
Bilimde "Kuantum" ne demektir?|enerjinin en küçük paketi|iki türün birlikte yaşaması|yalnız otla beslenen|nötron sayısı farklı aynı element
Bilimde "Hipotez" ne demektir?|sınanmamış bilimsel öngörü|suyun yarı geçirgen zardan geçmesi|metallerin karışımı|etkisiz sahte ilaç
Bilimde "Placebo" ne demektir?|etkisiz sahte ilaç|buharlaştırıp yoğunlaştırarak ayırma|sınanmamış bilimsel öngörü|yıldızın patlayarak ölmesi
Bilimde "Antikor" ne demektir?|mikroba karşı üretilen savunma proteini|yıldızın patlayarak ölmesi|mikropların şekeri parçalaması|bitkinin ışıkla besin üretmesi
Bilimde "Kök hücre" ne demektir?|başka hücrelere dönüşebilen hücre|kış uykusu|metallerin karışımı|incelemek için doku alma
Bilimde "Kuyruklu yıldız" ne demektir?|Güneş'e yaklaşınca kuyruk oluşturan buzlu cisim|ölümün nedenini bulmak için ceset inceleme|katının doğrudan gaza geçmesi|yalnız belirli bölgede yaşayan
Bilimde "Meteorit" ne demektir?|yere düşen gök taşı|başkalaşım|iki türün birlikte yaşaması|başka hücrelere dönüşebilen hücre
Bilimde "Tsunami" ne demektir?|deprem kaynaklı dev dalga|tepkimeyi hızlandıran madde|günün en uzun ya da en kısa olması|hiç bireyi kalmamış tür
Bilimde "Artçı" ne demektir?|büyük sarsıntıdan sonraki deprem|tepkimeyi hızlandıran madde|yalnız belirli bölgede yaşayan|günün en uzun ya da en kısa olması
Bilimde "Fay" ne demektir?|yer kabuğundaki kırık|metallerin karışımı|incelemek için doku alma|ağrı duyusunun ilaçla kaldırılması
Bilimde "Magma" ne demektir?|yer altındaki erimiş kaya|deprem kaynaklı dev dalga|yalnız otla beslenen|yere düşen gök taşı
Bilimde "Epidemi" ne demektir?|hastalığın bir bölgede hızla yayılması|düzensizliğin ölçüsü|katının doğrudan gaza geçmesi|günün en uzun ya da en kısa olması
Bilimde "Pandemi" ne demektir?|salgının dünyaya yayılması|metalin paslanıp aşınması|nötron sayısı farklı aynı element|sınanmamış bilimsel öngörü
Bilimde "Anestezi" ne demektir?|ağrı duyusunun ilaçla kaldırılması|canlının ışık üretmesi|suyun yarı geçirgen zardan geçmesi|bitkinin ışıkla besin üretmesi
Bilimde "Biyopsi" ne demektir?|incelemek için doku alma|bitkinin ışıkla besin üretmesi|salgının dünyaya yayılması|ölümün nedenini bulmak için ceset inceleme
Bilimde "Otopsi" ne demektir?|ölümün nedenini bulmak için ceset inceleme|katının doğrudan gaza geçmesi|akmaya karşı direnç|bitkinin ışıkla besin üretmesi
İnsülin hangi organda bulunur ya da üretilir?|pankreas|beyin|kalp|tiroit bezi
Safra hangi organda bulunur ya da üretilir?|karaciğer|akciğer|deri|tiroit bezi
Örs ve çekiç kemikleri hangi organda bulunur ya da üretilir?|kulak|mide|kalp|gırtlak
Retina hangi organda bulunur ya da üretilir?|göz|deri|ince bağırsak|böbrek üstü bezi
Alveol hangi organda bulunur ya da üretilir?|akciğer|gırtlak|mide|kulak
Nefron hangi organda bulunur ya da üretilir?|böbrek|akciğer|pankreas|deri
Hipokampus hangi organda bulunur ya da üretilir?|beyin|kalp|ağız|göz
Mitral kapak hangi organda bulunur ya da üretilir?|kalp|göz|karaciğer|gırtlak
Adrenalin hangi organda bulunur ya da üretilir?|böbrek üstü bezi|ince bağırsak|beyin|gırtlak
Tiroksin hangi organda bulunur ya da üretilir?|tiroit bezi|böbrek üstü bezi|kalp|mide
Mine tabakası hangi organda bulunur ya da üretilir?|diş|mide|kalp|akciğer
Melanin hangi organda bulunur ya da üretilir?|deri|ağız|kulak|karaciğer
Villus hangi organda bulunur ya da üretilir?|ince bağırsak|karaciğer|pankreas|gırtlak
Hidroklorik asit salgısı hangi organda bulunur ya da üretilir?|mide|beyin|ince bağırsak|akciğer
Ses telleri hangi organda bulunur ya da üretilir?|gırtlak|ince bağırsak|pankreas|ağız
Uvula (küçük dil) hangi organda bulunur ya da üretilir?|ağız|diş|kalp|mide
Güneş merkezli evren modeli çalışmasıyla ya da buluşuyla tanınan bilim insanı kimdir?|Kopernik|Jane Goodall|Robert Koch|Öklid
Elektromanyetik denklemler çalışmasıyla ya da buluşuyla tanınan bilim insanı kimdir?|James Clerk Maxwell|Kopernik|Robert Koch|Fermat
Elektromanyetik indüksiyon çalışmasıyla ya da buluşuyla tanınan bilim insanı kimdir?|Michael Faraday|Enrico Fermi|Antonie van Leeuwenhoek|Uğur Şahin ve Özlem Türeci
Oksijenle yanmanın açıklanması çalışmasıyla ya da buluşuyla tanınan bilim insanı kimdir?|Antoine Lavoisier|J. J. Thomson|William Harvey|James Chadwick
Kuantum kuramının başlangıcı çalışmasıyla ya da buluşuyla tanınan bilim insanı kimdir?|Max Planck|Kopernik|Antonie van Leeuwenhoek|Michael Faraday
Atom çekirdeğinin keşfi çalışmasıyla ya da buluşuyla tanınan bilim insanı kimdir?|Ernest Rutherford|Sigmund Freud|Carl Sagan|William Thomson
Elektronun keşfi çalışmasıyla ya da buluşuyla tanınan bilim insanı kimdir?|J. J. Thomson|Kurt Gödel|Carl Sagan|Frederick Banting
Nötronun keşfi çalışmasıyla ya da buluşuyla tanınan bilim insanı kimdir?|James Chadwick|Carl Sagan|İbn Sina|Enrico Fermi
Çift sarmal modeli çalışmasıyla ya da buluşuyla tanınan bilim insanı kimdir?|Watson ve Crick|Sigmund Freud|Christiaan Barnard|James Chadwick
DNA'nın 51 numaralı fotoğrafı çalışmasıyla ya da buluşuyla tanınan bilim insanı kimdir?|Rosalind Franklin|Cahit Arf|İbn Sina|Sigmund Freud
Evrenin genişlemesi çalışmasıyla ya da buluşuyla tanınan bilim insanı kimdir?|Edwin Hubble|Ernest Rutherford|İbnü'l-Heysem|Max Planck
Tüberküloz basilinin bulunması çalışmasıyla ya da buluşuyla tanınan bilim insanı kimdir?|Robert Koch|Michael Faraday|William Thomson|Fermat
Kan dolaşımının açıklanması çalışmasıyla ya da buluşuyla tanınan bilim insanı kimdir?|William Harvey|Carl Linnaeus|İbn Sina|Carl Sagan
Kendi yaptığı mikroskopla bakterileri görmesi çalışmasıyla ya da buluşuyla tanınan bilim insanı kimdir?|Antonie van Leeuwenhoek|Eratosthenes|Carl Sagan|İbn Sina
Canlıları ikili adlandırma çalışmasıyla ya da buluşuyla tanınan bilim insanı kimdir?|Carl Linnaeus|İbn Sina|Enrico Fermi|Robert Koch
El-Kanun fi't-Tıb çalışmasıyla ya da buluşuyla tanınan bilim insanı kimdir?|İbn Sina|Christiaan Barnard|William Harvey|Öklid
Cebirin kurucusu sayılma çalışmasıyla ya da buluşuyla tanınan bilim insanı kimdir?|Harezmî|Rosalind Franklin|İbnü'l-Heysem|Carl Linnaeus
Kitabü'l-Menazır ve optik çalışmasıyla ya da buluşuyla tanınan bilim insanı kimdir?|İbnü'l-Heysem|Carl Sagan|Gazi Yaşargil|Uğur Şahin ve Özlem Türeci
Dik üçgen teoremi çalışmasıyla ya da buluşuyla tanınan bilim insanı kimdir?|Pisagor|William Thomson|İbnü'l-Heysem|Rosalind Franklin
Elementler adlı geometri kitabı çalışmasıyla ya da buluşuyla tanınan bilim insanı kimdir?|Öklid|Antonie van Leeuwenhoek|İbn Sina|William Harvey
Son teoremini sayfa kenarına yazma çalışmasıyla ya da buluşuyla tanınan bilim insanı kimdir?|Fermat|Carl Linnaeus|Max Planck|Antoine Lavoisier
Eksiklik teoremleri çalışmasıyla ya da buluşuyla tanınan bilim insanı kimdir?|Kurt Gödel|William Harvey|Edwin Hubble|Sigmund Freud
Psikanaliz çalışmasıyla ya da buluşuyla tanınan bilim insanı kimdir?|Sigmund Freud|Robert Oppenheimer|İbnü'l-Heysem|Uğur Şahin ve Özlem Türeci
Şempanzelerle yaşayıp araştırma çalışmasıyla ya da buluşuyla tanınan bilim insanı kimdir?|Jane Goodall|James Clerk Maxwell|Michael Faraday|Fermat
Kozmos belgeseli çalışmasıyla ya da buluşuyla tanınan bilim insanı kimdir?|Carl Sagan|Enrico Fermi|Robert Oppenheimer|Michael Faraday
Atom bombası projesi Manhattan'ın bilim lideri çalışmasıyla ya da buluşuyla tanınan bilim insanı kimdir?|Robert Oppenheimer|Fermat|Antoine Lavoisier|Christiaan Barnard
Nükleer zincirleme tepkimeli ilk reaktör çalışmasıyla ya da buluşuyla tanınan bilim insanı kimdir?|Enrico Fermi|Harezmî|Michael Faraday|İbn Sina
Kuyruklu yıldızın dönüşünü öngörme çalışmasıyla ya da buluşuyla tanınan bilim insanı kimdir?|Edmond Halley|Watson ve Crick|Carl Sagan|Antoine Lavoisier
Mutlak sıcaklık ölçeği (Lord Kelvin) çalışmasıyla ya da buluşuyla tanınan bilim insanı kimdir?|William Thomson|Robert Oppenheimer|Pisagor|Kurt Gödel
Dünya'nın çevresini gölgeyle ölçme çalışmasıyla ya da buluşuyla tanınan bilim insanı kimdir?|Eratosthenes|Michael Faraday|Robert Oppenheimer|Edmond Halley
Beyin cerrahisinde mikrocerrahi çalışmasıyla ya da buluşuyla tanınan bilim insanı kimdir?|Gazi Yaşargil|William Thomson|Harezmî|Enrico Fermi
COVID-19 aşısında mRNA (BioNTech) çalışmasıyla ya da buluşuyla tanınan bilim insanı kimdir?|Uğur Şahin ve Özlem Türeci|Robert Oppenheimer|Edmond Halley|Antoine Lavoisier
Arf değişmezi çalışmasıyla ya da buluşuyla tanınan bilim insanı kimdir?|Cahit Arf|James Chadwick|J. J. Thomson|Kopernik
İnsülini Best ile bulma çalışmasıyla ya da buluşuyla tanınan bilim insanı kimdir?|Frederick Banting|Rosalind Franklin|Robert Oppenheimer|Michael Faraday
İlk kalp nakli çalışmasıyla ya da buluşuyla tanınan bilim insanı kimdir?|Christiaan Barnard|Max Planck|Michael Faraday|William Harvey
Skorbüt vücutta en çok neyin eksikliğinden doğar?|C vitamini|demir|iyot|kalsiyum
Raşitizm vücutta en çok neyin eksikliğinden doğar?|D vitamini|demir|iyot|kalsiyum
Gece körlüğü vücutta en çok neyin eksikliğinden doğar?|A vitamini|demir|B1 vitamini|B3 vitamini
Beriberi vücutta en çok neyin eksikliğinden doğar?|B1 vitamini|iyot|C vitamini|kalsiyum
Kansızlık (en yaygını) vücutta en çok neyin eksikliğinden doğar?|demir|D vitamini|B3 vitamini|iyot
Guatr vücutta en çok neyin eksikliğinden doğar?|iyot|kalsiyum|C vitamini|B3 vitamini
Pellagra vücutta en çok neyin eksikliğinden doğar?|B3 vitamini|B1 vitamini|D vitamini|demir
Osteoporoz vücutta en çok neyin eksikliğinden doğar?|kalsiyum|C vitamini|B3 vitamini|demir
İnsan vücudundaki en büyük organ hangisidir?|deri|karaciğer|akciğer|beyin
Yetişkin bir insanda kaç kemik vardır?|206|186|250|300
İnsan hücresinde kaç kromozom vardır?|46|23|48|64
Atmosferde en çok bulunan gaz hangisidir?|azot|oksijen|karbondioksit|argon
Bilinen en sert doğal madde hangisidir?|elmas|çelik|kuvars|granit
Oda sıcaklığında sıvı olan metal hangisidir?|cıva|kurşun|kalay|çinko
Evrende en çok bulunan element hangisidir?|hidrojen|helyum|oksijen|demir
Dünya'nın Güneş çevresindeki turu yaklaşık kaç gün sürer?|365|28|180|400
Periyodik tabloda "Fe" sembolü hangi elementindir?|demir|antimon|arsenik|magnezyum
Periyodik tabloda "Au" sembolü hangi elementindir?|altın|baryum|lityum|potasyum
Periyodik tabloda "Ag" sembolü hangi elementindir?|gümüş|kobalt|klor|potasyum
Periyodik tabloda "Pb" sembolü hangi elementindir?|kurşun|krom|lityum|altın
Periyodik tabloda "Hg" sembolü hangi elementindir?|cıva|manganez|krom|klor
Periyodik tabloda "Na" sembolü hangi elementindir?|sodyum|cıva|titanyum|plütonyum
Periyodik tabloda "K" sembolü hangi elementindir?|potasyum|platin|radon|bakır
Periyodik tabloda "W" sembolü hangi elementindir?|tungsten/volfram|bor|ksenon|silisyum
Periyodik tabloda "Sn" sembolü hangi elementindir?|kalay|sodyum|kripton|argon
Periyodik tabloda "Cu" sembolü hangi elementindir?|bakır|baryum|silisyum|krom
Periyodik tabloda "Sb" sembolü hangi elementindir?|antimon|fosfor|neon|plütonyum
Periyodik tabloda "Zn" sembolü hangi elementindir?|çinko|kripton|nikel|manganez
Periyodik tabloda "Mg" sembolü hangi elementindir?|magnezyum|nikel|uranyum|cıva
Periyodik tabloda "Mn" sembolü hangi elementindir?|manganez|fosfor|alüminyum|platin
Periyodik tabloda "Ca" sembolü hangi elementindir?|kalsiyum|argon|alüminyum|bakır
Periyodik tabloda "Cl" sembolü hangi elementindir?|klor|ksenon|fosfor|helyum
Periyodik tabloda "Si" sembolü hangi elementindir?|silisyum|bor|helyum|radyum
Periyodik tabloda "P" sembolü hangi elementindir?|fosfor|kükürt|çinko|sodyum
Periyodik tabloda "S" sembolü hangi elementindir?|kükürt|kalsiyum|alüminyum|silisyum
Periyodik tabloda "He" sembolü hangi elementindir?|helyum|arsenik|neon|lityum
Periyodik tabloda "Ne" sembolü hangi elementindir?|neon|sodyum|magnezyum|kalay
Periyodik tabloda "Ar" sembolü hangi elementindir?|argon|bakır|magnezyum|platin
Periyodik tabloda "Kr" sembolü hangi elementindir?|kripton|fosfor|sodyum|bor
Periyodik tabloda "Xe" sembolü hangi elementindir?|ksenon|kükürt|baryum|antimon
Periyodik tabloda "Rn" sembolü hangi elementindir?|radon|flor|potasyum|iyot
Periyodik tabloda "U" sembolü hangi elementindir?|uranyum|fosfor|radon|kalay
Periyodik tabloda "Pu" sembolü hangi elementindir?|plütonyum|manganez|silisyum|sodyum
Periyodik tabloda "Co" sembolü hangi elementindir?|kobalt|argon|plütonyum|kripton
Periyodik tabloda "Ni" sembolü hangi elementindir?|nikel|magnezyum|klor|cıva
Periyodik tabloda "Ti" sembolü hangi elementindir?|titanyum|arsenik|uranyum|platin
Periyodik tabloda "Cr" sembolü hangi elementindir?|krom|magnezyum|alüminyum|uranyum
Periyodik tabloda "As" sembolü hangi elementindir?|arsenik|nikel|titanyum|kurşun
Periyodik tabloda "I" sembolü hangi elementindir?|iyot|potasyum|klor|altın
Periyodik tabloda "Li" sembolü hangi elementindir?|lityum|arsenik|kalsiyum|plütonyum
Periyodik tabloda "B" sembolü hangi elementindir?|bor|kalay|kripton|neon
Periyodik tabloda "F" sembolü hangi elementindir?|flor|kobalt|magnezyum|platin
Periyodik tabloda "Pt" sembolü hangi elementindir?|platin|kalsiyum|iyot|ksenon
Periyodik tabloda "Al" sembolü hangi elementindir?|alüminyum|kripton|potasyum|titanyum
Periyodik tabloda "Ba" sembolü hangi elementindir?|baryum|uranyum|manganez|arsenik
Periyodik tabloda "Ra" sembolü hangi elementindir?|radyum|magnezyum|silisyum|plütonyum
Entomoloji neyi inceleyen bilim dalıdır?|böcekleri|sesi|mermilerin hareketini|karaciğeri
Ornitoloji neyi inceleyen bilim dalıdır?|kuşları|böbrekleri|okyanusları|paraları
İhtiyoloji neyi inceleyen bilim dalıdır?|balıkları|mağaraları|yanardağları|maymunları
Mikoloji neyi inceleyen bilim dalıdır?|mantarları|yazıtları|şifreleri|maymunları
Seismoloji neyi inceleyen bilim dalıdır?|depremleri|kelimelerin kökenini|deriyi|sürüngenleri ve amfibileri
Vulkanoloji neyi inceleyen bilim dalıdır?|yanardağları|toprağı|gölleri|böcekleri
Speleoloji neyi inceleyen bilim dalıdır?|mağaraları|kemikleri|mermilerin hareketini|saçı
Paleontoloji neyi inceleyen bilim dalıdır?|fosilleri|kanseri|toprağı|evrenin yapısını
Dendrokronoloji neyi inceleyen bilim dalıdır?|ağaç halkalarını|şifreleri|kelimelerin kökenini|böbrekleri
Glasyoloji neyi inceleyen bilim dalıdır?|buzulları|böbrekleri|fosilleri|kuşları
Meteoroloji neyi inceleyen bilim dalıdır?|hava olaylarını|balıkları|şifreleri|kemikleri
Oşinografi neyi inceleyen bilim dalıdır?|okyanusları|karaciğeri|kalbi|kanseri
Nümizmatik neyi inceleyen bilim dalıdır?|paraları|gözü|kalbi|kemikleri
Etimoloji neyi inceleyen bilim dalıdır?|kelimelerin kökenini|mermilerin hareketini|mağaraları|şifreleri
Kardiyoloji neyi inceleyen bilim dalıdır?|kalbi|böbrekleri|buzulları|suyun hareketini
Nefroloji neyi inceleyen bilim dalıdır?|böbrekleri|kanseri|yanardağları|kanı
Hepatoloji neyi inceleyen bilim dalıdır?|karaciğeri|toprağı|böbrekleri|sesi
Hematoloji neyi inceleyen bilim dalıdır?|kanı|kemikleri|kalbi|sesi
Dermatoloji neyi inceleyen bilim dalıdır?|deriyi|kelimelerin kökenini|mermilerin hareketini|sürüngenleri ve amfibileri
Osteoloji neyi inceleyen bilim dalıdır?|kemikleri|insan hareketlerini|depremleri|şifreleri
Oftalmoloji neyi inceleyen bilim dalıdır?|gözü|karaciğeri|yazıtları|kalbi
Onkoloji neyi inceleyen bilim dalıdır?|kanseri|yanardağları|depremleri|kelimelerin kökenini
Herpetoloji neyi inceleyen bilim dalıdır?|sürüngenleri ve amfibileri|mağaraları|zehirleri|gözü
Primatoloji neyi inceleyen bilim dalıdır?|maymunları|yumuşakçaları|ağaç halkalarını|buzulları
Toksikoloji neyi inceleyen bilim dalıdır?|zehirleri|gölleri|bayrakları|böcekleri
Limnoloji neyi inceleyen bilim dalıdır?|gölleri|sürüngenleri ve amfibileri|fosilleri|karaciğeri
Hidroloji neyi inceleyen bilim dalıdır?|suyun hareketini|fosilleri|böbrekleri|toprağı
Kozmoloji neyi inceleyen bilim dalıdır?|evrenin yapısını|mantarları|kanı|suyun hareketini
Trikoloji neyi inceleyen bilim dalıdır?|saçı|paraları|gözü|buzulları
Onomastik neyi inceleyen bilim dalıdır?|özel adları|şifreleri|evrenin yapısını|toprağı
Epigrafi neyi inceleyen bilim dalıdır?|yazıtları|özel adları|sesi|mağaraları
Helmintoloji neyi inceleyen bilim dalıdır?|parazit solucanları|kemikleri|bayrakları|deriyi
Malakoloji neyi inceleyen bilim dalıdır?|yumuşakçaları|toprağı|kelimelerin kökenini|kanseri
Pedoloji (toprak bilimi) neyi inceleyen bilim dalıdır?|toprağı|yumuşakçaları|suyun hareketini|maymunları
Gerontoloji neyi inceleyen bilim dalıdır?|yaşlılığı|sürüngenleri ve amfibileri|toprağı|zehirleri
Kinesiyoloji neyi inceleyen bilim dalıdır?|insan hareketlerini|buzulları|okyanusları|saçı
Veksiloloji neyi inceleyen bilim dalıdır?|bayrakları|evrenin yapısını|maymunları|saçı
Balistik neyi inceleyen bilim dalıdır?|mermilerin hareketini|kemikleri|depremleri|sürüngenleri ve amfibileri
Akustik neyi inceleyen bilim dalıdır?|sesi|paraları|karaciğeri|gözü
Kriptoloji neyi inceleyen bilim dalıdır?|şifreleri|balıkları|mantarları|insan hareketlerini
"Akrofobi" neyin korkusudur?|yüksekliğin|karanlığın|yabancıların|gök gürültüsünün
"Klostrofobi" neyin korkusudur?|kapalı alanın|kanın|böceğin|sakalın
"Araknofobi" neyin korkusudur?|örümceğin|karanlığın|uçağa binmenin|suyun
"Agorafobi" neyin korkusudur?|açık ve kalabalık alanın|kitabın|kapalı alanın|iğnenin
"Hidrofobi" neyin korkusudur?|suyun|gök gürültüsünün|örümceğin|yılanın
"Ofidiyofobi" neyin korkusudur?|yılanın|çiçeğin|ateşin|zamanın geçmesinin
"Nomofobi" neyin korkusudur?|telefonsuz kalmanın|topluluk önünde konuşmanın|mikrobun|kapalı alanın
"Triskaidekafobi" neyin korkusudur?|13 sayısının|yılanın|telefonsuz kalmanın|örümceğin
"Koulrofobi" neyin korkusudur?|palyaçonun|örümceğin|köpeğin|yılanın
"Tripofobi" neyin korkusudur?|sık deliklerin|topluluk önünde konuşmanın|kapalı alanın|örümceğin
"Aerofobi" neyin korkusudur?|uçağa binmenin|diri diri gömülmenin|mikrobun|böceğin
"Niktofobi" neyin korkusudur?|karanlığın|kapalı alanın|uçağa binmenin|örümceğin
"Hemofobi" neyin korkusudur?|kanın|örümceğin|yabancıların|zamanın geçmesinin
"Kinofobi" neyin korkusudur?|köpeğin|iğnenin|uçağa binmenin|gök gürültüsünün
"Ailurofobi" neyin korkusudur?|kedinin|mikrobun|yılanın|örümceğin
"Pirofobi" neyin korkusudur?|ateşin|diş hekiminin|köpeğin|çiçeğin
"Ksenofobi" neyin korkusudur?|yabancıların|sık deliklerin|diri diri gömülmenin|böceğin
"Tripanofobi" neyin korkusudur?|iğnenin|yabancıların|suyun|açık ve kalabalık alanın
"Dentofobi" neyin korkusudur?|diş hekiminin|diri diri gömülmenin|kitabın|yabancıların
"Glossofobi" neyin korkusudur?|topluluk önünde konuşmanın|kedinin|zamanın geçmesinin|gök gürültüsünün
"Pogonofobi" neyin korkusudur?|sakalın|mikrobun|kapalı alanın|diş hekiminin
"Bibliyofobi" neyin korkusudur?|kitabın|köpeğin|evliliğin|iğnenin
"Kronofobi" neyin korkusudur?|zamanın geçmesinin|kapalı alanın|kuşun|köpeğin
"Gamofobi" neyin korkusudur?|evliliğin|yılanın|13 sayısının|kapalı alanın
"Astrafobi" neyin korkusudur?|gök gürültüsünün|kedinin|iğnenin|yüksekliğin
"Entomofobi" neyin korkusudur?|böceğin|iğnenin|zamanın geçmesinin|gök gürültüsünün
"Antofobi" neyin korkusudur?|çiçeğin|yüksekliğin|iğnenin|köpeğin
"Ornitofobi" neyin korkusudur?|kuşun|palyaçonun|açık ve kalabalık alanın|yüksekliğin
"Mizofobi" neyin korkusudur?|mikrobun|kanın|gök gürültüsünün|iğnenin
"Tafofobi" neyin korkusudur?|diri diri gömülmenin|zamanın geçmesinin|kapalı alanın|diş hekiminin
Volt neyin ölçü birimidir?|elektrik geriliminin|basıncın|gemi hızının|madde miktarının
Amper neyin ölçü birimidir?|elektrik akımının|madde miktarının|biberin acılığının|ses hızına göre hızın
Ohm neyin ölçü birimidir?|elektrik direncinin|su derinliğinin|enerjinin|sıcaklığın
Hertz neyin ölçü birimidir?|frekansın|bilginin|enerjinin|radyoaktivitenin
Pascal neyin ölçü birimidir?|basıncın|ses şiddetinin|bilginin|ışık akısının
Newton neyin ölçü birimidir?|kuvvetin|elektrik geriliminin|elektrik direncinin|gemi hızının
Joule neyin ölçü birimidir?|enerjinin|değerli taş ağırlığının|biberin acılığının|bilginin
Watt neyin ölçü birimidir?|gücün|elektrik direncinin|frekansın|biberin acılığının
Desibel neyin ölçü birimidir?|ses şiddetinin|ses hızına göre hızın|gücün|kuvvetin
Kelvin neyin ölçü birimidir?|sıcaklığın|elektrik direncinin|değerli taş ağırlığının|gemi hızının
Knot neyin ölçü birimidir?|gemi hızının|manyetik alanın|ses şiddetinin|gücün
Karat neyin ölçü birimidir?|değerli taş ağırlığının|mercek gücünün|sıcaklığın|basıncın
Lümen neyin ölçü birimidir?|ışık akısının|kuvvetin|su derinliğinin|enerjinin
Işık yılı neyin ölçü birimidir?|uzaklığın|bilginin|elektrik akımının|değerli taş ağırlığının
Bekerel neyin ölçü birimidir?|radyoaktivitenin|gücün|mercek gücünün|frekansın
Diyoptri neyin ölçü birimidir?|mercek gücünün|ses hızına göre hızın|radyoaktivitenin|biberin acılığının
Tesla neyin ölçü birimidir?|manyetik alanın|biberin acılığının|sıcaklığın|mercek gücünün
Mol neyin ölçü birimidir?|madde miktarının|ışık akısının|basıncın|enerjinin
Kulaç neyin ölçü birimidir?|su derinliğinin|basıncın|elektrik direncinin|mercek gücünün
Mach neyin ölçü birimidir?|ses hızına göre hızın|bilginin|elektrik geriliminin|manyetik alanın
Scoville neyin ölçü birimidir?|biberin acılığının|madde miktarının|su derinliğinin|ses şiddetinin
Bit neyin ölçü birimidir?|bilginin|mercek gücünün|gücün|ses hızına göre hızın
"Femur" halk arasında nasıl bilinir?|uyluk kemiği|oksijenli su|sirke|burun kanaması
"Patella" halk arasında nasıl bilinir?|diz kapağı|aşırı terleme|morluk|uzağı görememe
"Klavikula" halk arasında nasıl bilinir?|köprücük kemiği|oksijenli su|uzağı görememe|boğmaca
"Skapula" halk arasında nasıl bilinir?|kürek kemiği|burun iltihabı|sofra tuzu|yemek borusu
"Mandibula" halk arasında nasıl bilinir?|alt çene kemiği|burun kanaması|soluk borusu|mide yanması
"Sternum" halk arasında nasıl bilinir?|göğüs kemiği|tebeşir|alt çene kemiği|hazımsızlık
"Trakea" halk arasında nasıl bilinir?|soluk borusu|burun kanaması|tebeşir|burun iltihabı
"Özofagus" halk arasında nasıl bilinir?|yemek borusu|burun kanaması|alt çene kemiği|diş gıcırdatma
"Hipertansiyon" halk arasında nasıl bilinir?|yüksek tansiyon|kızamıkçık|çil|kürek kemiği
"Rinit" halk arasında nasıl bilinir?|burun iltihabı|uykusuzluk|baş ağrısı|baş dönmesi
"Varisella" halk arasında nasıl bilinir?|suçiçeği|morluk|kızamıkçık|diz kapağı
"Rubella" halk arasında nasıl bilinir?|kızamıkçık|sirke|soluk borusu|morluk
"Pertussis" halk arasında nasıl bilinir?|boğmaca|sirke|hazımsızlık|uyurgezerlik
"Alopesi" halk arasında nasıl bilinir?|saç dökülmesi|tebeşir|köprücük kemiği|C vitamini
"Miyopi" halk arasında nasıl bilinir?|uzağı görememe|burun kanaması|aşırı terleme|baş ağrısı
"Epistaksis" halk arasında nasıl bilinir?|burun kanaması|suçiçeği|uzağı görememe|gülme gazı
"İnsomnia" halk arasında nasıl bilinir?|uykusuzluk|diz kapağı|aşırı terleme|sirke
"Bruksizm" halk arasında nasıl bilinir?|diş gıcırdatma|uzağı görememe|kürek kemiği|boğmaca
"Vertigo" halk arasında nasıl bilinir?|baş dönmesi|mide yanması|köprücük kemiği|çil
"Efelid" halk arasında nasıl bilinir?|çil|kürek kemiği|mide yanması|morluk
"Sefalji" halk arasında nasıl bilinir?|baş ağrısı|saç dökülmesi|mide yanması|suçiçeği
"Pirozis" halk arasında nasıl bilinir?|mide yanması|hazımsızlık|kürek kemiği|uzağı görememe
"Ekimoz" halk arasında nasıl bilinir?|morluk|gülme gazı|burun iltihabı|yemek borusu
"Hiperhidroz" halk arasında nasıl bilinir?|aşırı terleme|burun kanaması|saç dökülmesi|diş gıcırdatma
"Dispepsi" halk arasında nasıl bilinir?|hazımsızlık|uykusuzluk|çil|uyurgezerlik
"Somnambulizm" halk arasında nasıl bilinir?|uyurgezerlik|uyluk kemiği|yüksek tansiyon|kızamıkçık
"Askorbik asit" halk arasında nasıl bilinir?|C vitamini|yemek borusu|köprücük kemiği|kürek kemiği
"Sodyum klorür" halk arasında nasıl bilinir?|sofra tuzu|alt çene kemiği|yemek borusu|boğmaca
"Hidrojen peroksit" halk arasında nasıl bilinir?|oksijenli su|diş gıcırdatma|burun kanaması|hazımsızlık
"Asetik asit çözeltisi" halk arasında nasıl bilinir?|sirke|baş ağrısı|morluk|alt çene kemiği
"Nitröz oksit" halk arasında nasıl bilinir?|gülme gazı|diz kapağı|oksijenli su|sirke
"Kalsiyum karbonatlı yumuşak kayaç" halk arasında nasıl bilinir?|tebeşir|hazımsızlık|gülme gazı|kızamıkçık
Görelilik kuramı hangi bilim insanıyla özdeşleşmiştir?|Albert Einstein|Jonas Salk|Johannes Kepler|Wilhelm Röntgen
Evrim kuramı hangi bilim insanıyla özdeşleşmiştir?|Charles Darwin|Gregor Mendel|Alexander Fleming|Jonas Salk
Penisilin hangi bilim insanıyla özdeşleşmiştir?|Alexander Fleming|Stephen Hawking|Gregor Mendel|Louis Pasteur
Radyum hangi bilim insanıyla özdeşleşmiştir?|Marie Curie|Alfred Wegener|Werner Heisenberg|Aziz Sancar
Kuduz aşısı hangi bilim insanıyla özdeşleşmiştir?|Louis Pasteur|İsaac Newton|Albert Einstein|Jonas Salk
Bezelye deneyleri ve kalıtım hangi bilim insanıyla özdeşleşmiştir?|Gregor Mendel|Louis Pasteur|Jonas Salk|Johannes Kepler
Periyodik tablo hangi bilim insanıyla özdeşleşmiştir?|Dmitri Mendeleyev|Stephen Hawking|Edward Jenner|Karl Landsteiner
Suyun kaldırma kuvveti hangi bilim insanıyla özdeşleşmiştir?|Arşimet|Louis Pasteur|Stephen Hawking|Erwin Schrödinger
Kütle çekim yasası hangi bilim insanıyla özdeşleşmiştir?|İsaac Newton|Aziz Sancar|Wilhelm Röntgen|Alfred Wegener
Çiçek aşısı hangi bilim insanıyla özdeşleşmiştir?|Edward Jenner|Jonas Salk|Stephen Hawking|İvan Pavlov
X ışınları hangi bilim insanıyla özdeşleşmiştir?|Wilhelm Röntgen|Marie Curie|Karl Landsteiner|Werner Heisenberg
Belirsizlik ilkesi hangi bilim insanıyla özdeşleşmiştir?|Werner Heisenberg|İgnaz Semmelweis|Gregor Mendel|Karl Landsteiner
Kutudaki kedi düşünce deneyi hangi bilim insanıyla özdeşleşmiştir?|Erwin Schrödinger|Johannes Kepler|Edward Jenner|İgnaz Semmelweis
Jüpiter'in dört büyük uydusunun keşfi hangi bilim insanıyla özdeşleşmiştir?|Galileo Galilei|Louis Pasteur|İgnaz Semmelweis|Jonas Salk
Kıtaların kayması kuramı hangi bilim insanıyla özdeşleşmiştir?|Alfred Wegener|Alexander Fleming|Werner Heisenberg|Wilhelm Röntgen
Şartlı refleks ve köpek deneyleri hangi bilim insanıyla özdeşleşmiştir?|İvan Pavlov|Arşimet|Werner Heisenberg|Charles Darwin
Çocuk felcinin ilk etkili aşısı hangi bilim insanıyla özdeşleşmiştir?|Jonas Salk|Arşimet|İvan Pavlov|Wilhelm Röntgen
Kan gruplarının keşfi hangi bilim insanıyla özdeşleşmiştir?|Karl Landsteiner|İvan Pavlov|İsaac Newton|Alexander Fleming
Zamanın Kısa Tarihi hangi bilim insanıyla özdeşleşmiştir?|Stephen Hawking|Charles Darwin|Jonas Salk|Alfred Wegener
Gezegen hareketleri yasaları hangi bilim insanıyla özdeşleşmiştir?|Johannes Kepler|Karl Landsteiner|Stephen Hawking|Alfred Wegener
El yıkamanın önemini savunması hangi bilim insanıyla özdeşleşmiştir?|İgnaz Semmelweis|Edward Jenner|Wilhelm Röntgen|Karl Landsteiner
DNA onarımı ile Nobel hangi bilim insanıyla özdeşleşmiştir?|Aziz Sancar|Alexander Fleming|Albert Einstein|İsaac Newton
Güneş sisteminde en büyük gezegen hangisidir?|Jüpiter|Uranüs|Titan|Merkür
Güneş sisteminde en küçük gezegen hangisidir?|Merkür|Neptün|Mars|Venüs
Güneş sisteminde en sıcak gezegen hangisidir?|Venüs|Satürn|Mars|Jüpiter
Güneş sisteminde yan yatmış biçimde dönen gezegen hangisidir?|Uranüs|Satürn|Plüton|Jüpiter
Güneş sisteminde Olympus Mons yanardağının bulunduğu gezegen hangisidir?|Mars|Titan|Jüpiter|Ganymede
Güneş sisteminde Güneş'e en uzak gezegen hangisidir?|Neptün|Satürn|Merkür|Uranüs
Güneş sisteminde 2006'da cüce gezegen sayılan gök cismi hangisidir?|Plüton|Venüs|Jüpiter|Ganymede
Güneş sisteminde Titan adlı uydunun gezegeni hangisidir?|Satürn|Titan|Uranüs|Venüs
Güneş sisteminde en büyük uydu hangisidir?|Ganymede|Mars|Titan|Plüton
Güneş sisteminde yoğun atmosferiyle ünlü uydu hangisidir?|Titan|Merkür|Mars|Plüton
Suyun deniz seviyesinde kaynama derecesi yaklaşık kaçtır?|100|24|90|7
İnsanın normal beden sıcaklığı yaklaşık kaçtır?|36,5|180|8|4
Yetişkin ağzındaki yirmilikler dahil diş sayısı yaklaşık kaçtır?|32|180|8|-273
Güneş sistemindeki gezegen sayısı yaklaşık kaçtır?|8|4|32|36,5
Saf suyun pH değeri yaklaşık kaçtır?|7|36,5|90|32
İnsan kalbinin odacık sayısı yaklaşık kaçtır?|4|7|144|-273
DNA'daki baz çeşidi sayısı yaklaşık kaçtır?|4|36,5|90|100
Mutlak sıfırın santigrat değeri yaklaşık kaçtır?|-273|8|32|90
Bir düzine düzinenin (gros) sayısı yaklaşık kaçtır?|144|90|4|7
Dik açının derecesi yaklaşık kaçtır?|90|100|144|32
Üçgenin iç açıları toplamı yaklaşık kaçtır?|180|24|32|4
Bir insanın kaburga sayısı yaklaşık kaçtır?|24|100|-273|180
Phobos hangi gök cisminin uydusudur?|Mars|Plüton|Satürn|Jüpiter
Europa hangi gök cisminin uydusudur?|Jüpiter|Uranüs|Satürn|Plüton
Enceladus hangi gök cisminin uydusudur?|Satürn|Uranüs|Plüton|Mars
Triton hangi gök cisminin uydusudur?|Neptün|Mars|Uranüs|Jüpiter
Titania hangi gök cisminin uydusudur?|Uranüs|Neptün|Jüpiter|Plüton
Charon (cüce gezegen) hangi gök cisminin uydusudur?|Plüton|Jüpiter|Uranüs|Mars`,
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
"müzakere" sözcüğünün bugünkü karşılığı nedir?|görüşme|öfkelenme|ölçülülük|düzeltme
"acuze" sözü ne anlama gelir?|huysuz yaşlı kadın|yararlanma|çekici|kanıtlama
"adavet" sözü ne anlama gelir?|düşmanlık|bilgin|hazır|yurt özlemi
"afaki" sözü ne anlama gelir?|belli bir konuya bağlı olmayan|huysuz yaşlı kadın|yabancı|askıda
"ahenk" sözü ne anlama gelir?|uyum|tersine|yıkıntı|bayağı
"akıbet" sözü ne anlama gelir?|son|anı|talih|vurgun
"alamet" sözü ne anlama gelir?|belirti|hoşlanma|öfke|inanç
"âlim" sözü ne anlama gelir?|bilgin|katılma|saygınlık|çabuk kavrama
"alil" sözü ne anlama gelir?|hasta|sonradan gelen|korkulu rüya|elindekiyle yetinme
"amade" sözü ne anlama gelir?|hazır|üzücü|kapalı çarşı|yoğun
"amiyane" sözü ne anlama gelir?|bayağı|hasımlık|olumsuz|yol gösterme
"asil" sözü ne anlama gelir?|soylu|askıda|ayrı düşme|katılma
"âsude" sözü ne anlama gelir?|sakin|coşup taşma|ağır yenilgi|hakkından vazgeçme
"atıf" sözü ne anlama gelir?|gönderme|olumsuz|sağgörü|yerini bulma
"aziz" sözü ne anlama gelir?|sevgide üstün tutulan|olay|ayrıcalık|kendisi
"azim" sözü ne anlama gelir?|kararlılık|istenç|suç|vurgun
"bahis" sözü ne anlama gelir?|konu|olumsuz|aşırı istek|gerek
"bakir" sözü ne anlama gelir?|el değmemiş|içkili eğlence|yük|dinlenme
"bakiye" sözü ne anlama gelir?|artan bölüm|önce|gerek|boy bos
"bariz" sözü ne anlama gelir?|belirgin|temelsiz inanç|elindekiyle yetinme|süreli
"basiret" sözü ne anlama gelir?|sağgörü|nasip|yıkıntı|yapılması zorunlu
"batıl" sözü ne anlama gelir?|temelsiz inanç|eşsiz güzel|ülke|tersine
"bedesten" sözü ne anlama gelir?|kapalı çarşı|duru|algılama|üretim
"belagat" sözü ne anlama gelir?|etkili konuşma|iyilik|sakin|yabancı
"bereket" sözü ne anlama gelir?|bolluk|çıkar|talih|saygınlık
"berrak" sözü ne anlama gelir?|duru|öfke|bayındır|bolluk
"beşer" sözü ne anlama gelir?|insan|yetinme|olay|açgözlü
"beyan" sözü ne anlama gelir?|açıklama|hasımlık|yaratılış|düşmanlık
"bezm" sözü ne anlama gelir?|içkili eğlence|iç açıcı|koruma|oturma
"bilakis" sözü ne anlama gelir?|tersine|adı geçen|iyilik|kerelerce
"bilhassa" sözü ne anlama gelir?|özellikle|ölümlü|konu|ülke
"bilmukabele" sözü ne anlama gelir?|karşılıklı olarak|tutsaklık|yolcu topluluğu|ipucu
"binaenaleyh" sözü ne anlama gelir?|bundan dolayı|izlenim|delikanlı|dalgınlık
"bizzat" sözü ne anlama gelir?|kendisi|önlem|namus|naz
"bizar" sözü ne anlama gelir?|bıkmış|çekici|izlenim|yetenek
"burhan" sözü ne anlama gelir?|kanıt|olay|çabuk kavrama|hoşlanma
"cahil" sözü ne anlama gelir?|bilgisiz|istenç|tersine|olay
"cazip" sözü ne anlama gelir?|çekici|utanma|sakin|izlenim
"cebren" sözü ne anlama gelir?|zorla|sağgörü|açıklama|hazır
"cefa" sözü ne anlama gelir?|eziyet|artan bölüm|belirti|atalar
"celse" sözü ne anlama gelir?|oturum|keder|yurtseverlik|dünya
"cemiyet" sözü ne anlama gelir?|topluluk|anlaşmazlık|özenme|kıskançlık
"cenah" sözü ne anlama gelir?|kanat|temelsiz inanç|boşa harcama|deli
"cereyan" sözü ne anlama gelir?|akım|korkulu rüya|olay|topluluk
"cesamet" sözü ne anlama gelir?|irilik|özellikle|keder|sonradan gelen
"cihan" sözü ne anlama gelir?|dünya|milletvekili|kaçak|gerek
"cilve" sözü ne anlama gelir?|naz|bilmece|hazır|sakınca
"civan" sözü ne anlama gelir?|delikanlı|çıkar|yıkıntı|uygarlık
"cürüm" sözü ne anlama gelir?|suç|yetinme|onur|okul
"dair" sözü ne anlama gelir?|ilgili|işe alma|istenç|karanlık uzun geçit
"daüssıla" sözü ne anlama gelir?|yurt özlemi|bundan dolayı|vurgun|yaratılış
"debdebe" sözü ne anlama gelir?|gösteriş|çağdaş|boy bos|karşılıklı olarak
"defaat" sözü ne anlama gelir?|kerelerce|sevgide üstün tutulan|yıkık yapı|zorla alan
"dehliz" sözü ne anlama gelir?|karanlık uzun geçit|yeterlik|keder|ipucu
"delalet" sözü ne anlama gelir?|yol gösterme|geçilen yol|dalgınlık|yapılması zorunlu
"dergâh" sözü ne anlama gelir?|tarikat yapısı|yer|ürün|oturum
"derun" sözü ne anlama gelir?|iç|ayrı düşme|yumuşak ve hoş|el değmemiş
"devasa" sözü ne anlama gelir?|çok iri|hasımlık|ürün|önce
"dirayet" sözü ne anlama gelir?|beceriklilik|nasip|yerini bulma|dış görünüş
"divane" sözü ne anlama gelir?|deli|oturum|yer|tutuklu
"diyar" sözü ne anlama gelir?|ülke|onur|imrenme|mutlu olan
"ebedi" sözü ne anlama gelir?|sonsuz|evren|huy|bilmece
"ecdat" sözü ne anlama gelir?|atalar|dil|özellikle|deli
"ecel" sözü ne anlama gelir?|ölüm vakti|katılma|soylu|korkulu rüya
"ecnebi" sözü ne anlama gelir?|yabancı|topluluk|yurtseverlik|karanlık uzun geçit
"eda" sözü ne anlama gelir?|davranış biçimi|diyelim ki|söz|iyilik
"efkâr" sözü ne anlama gelir?|kaygı|sonsuz|dil|birleşme
"ehemmiyet" sözü ne anlama gelir?|önem|istenç|çok iri|özenme
"ehven" sözü ne anlama gelir?|daha az kötü|yerini bulma|yumuşak ve hoş|çekici
"elem" sözü ne anlama gelir?|keder|boşa harcama|sonsuza dek|açgözlü
"elzem" sözü ne anlama gelir?|çok gerekli|taşıyan|başlangıcı olmayan|bundan dolayı
"emare" sözü ne anlama gelir?|ipucu|başlangıcı olmayan|eşsiz güzel|gönderme
"endam" sözü ne anlama gelir?|boy bos|gerek|karşılıklı olarak|üzücü
"enkaz" sözü ne anlama gelir?|yıkıntı|evren|izlenim|atalar
"erbap" sözü ne anlama gelir?|işin ustası|birleşme|çabuk kavrama|hazır
"esaret" sözü ne anlama gelir?|tutsaklık|hakkından vazgeçme|yaratılış|açgözlü
"esrarengiz" sözü ne anlama gelir?|gizemli|ölümlü|çok iri|taşıyan
"eşkâl" sözü ne anlama gelir?|dış görünüş|bilgisiz|yeterlik|talih
"evham" sözü ne anlama gelir?|kuruntu|yapılması zorunlu|çabuk kavrama|huysuz yaşlı kadın
"evvela" sözü ne anlama gelir?|önce|açıklama|çabuk kavrama|an
"ezeli" sözü ne anlama gelir?|başlangıcı olmayan|yararlanma|aşırı istek|naz
"fâni" sözü ne anlama gelir?|ölümlü|kerelerce|değersiz topluluk|işe alma
"fasıl" sözü ne anlama gelir?|bölüm|yerini bulma|kararlılık|hoşlanma
"faraza" sözü ne anlama gelir?|diyelim ki|iyilik|bolluk|çağdaş
"fariza" sözü ne anlama gelir?|yapılması zorunlu|mutlu olan|suç|güçlük
"feraset" sözü ne anlama gelir?|çabuk kavrama|memnun|hakkından vazgeçme|gönderme
"feragat" sözü ne anlama gelir?|hakkından vazgeçme|bölüm|kural dışı|ağır yenilgi
"ferahfeza" sözü ne anlama gelir?|iç açıcı|yaraşır|oturum|sevgide üstün tutulan
"feryat" sözü ne anlama gelir?|haykırış|işin ustası|etkili konuşma|bolluk
"firkat" sözü ne anlama gelir?|ayrı düşme|kıskançlık|askıda|düzen
"figan" sözü ne anlama gelir?|inleme|kerelerce|boşa harcama|dil
"firari" sözü ne anlama gelir?|kaçak|mutlu olan|kanıt|yazıklanmak
"fitne" sözü ne anlama gelir?|karışıklık|dalgınlık|süreli|belirti
"gaflet" sözü ne anlama gelir?|dalgınlık|ölüm vakti|zorla|yalnız kalma
"galeyan" sözü ne anlama gelir?|coşup taşma|yazıklanmak|içkili eğlence|öfke
"garabet" sözü ne anlama gelir?|tuhaflık|yer|belli bir konuya bağlı olmayan|namus
"gark olmak" sözü ne anlama gelir?|batmak|duru|yetenek|namus
"gasıp" sözü ne anlama gelir?|zorla alan|eşsiz güzel|bayağı|algılama
"gayya" sözü ne anlama gelir?|içinden çıkılmaz kuyu|çekici|naz|anı
"gıpta" sözü ne anlama gelir?|imrenme|konu|olumsuz|kerelerce
"gulam" sözü ne anlama gelir?|genç köle|hata|adı geçen|evren
"güruh" sözü ne anlama gelir?|değersiz topluluk|yararlanma|düzen|kapalı çarşı
"güzergâh" sözü ne anlama gelir?|geçilen yol|üretim|aşama|kendisi
"hacet" sözü ne anlama gelir?|gereksinim|aşırı istek|sonsuz|taşıyan
"hadise" sözü ne anlama gelir?|olay|kaçak|kanıtlama|yetenek
"haiz" sözü ne anlama gelir?|taşıyan|atalar|dalgınlık|tersine
"halef" sözü ne anlama gelir?|sonradan gelen|yaratık|eziyet|saygınlık
"halet" sözü ne anlama gelir?|ruh durumu|yabancı|namus|çağdaş
"halvet" sözü ne anlama gelir?|yalnız kalma|aşırı istek|dalgınlık|yaratılış
"hamiyet" sözü ne anlama gelir?|yurtseverlik|sağgörü|gönderme|olay
"harabe" sözü ne anlama gelir?|yıkık yapı|kanıtlama|olay|çok gerekli
"haris" sözü ne anlama gelir?|açgözlü|iyilik|önem|hasımlık
"harikulade" sözü ne anlama gelir?|eşsiz güzel|görkem|düşmanlık|ipucu
"haset" sözü ne anlama gelir?|kıskançlık|ölümlü|yaraşır|elindekiyle yetinme
"haslet" sözü ne anlama gelir?|doğuştan iyi huy|haykırış|işe alma|bayağı
"haşmet" sözü ne anlama gelir?|görkem|karşılıklı olarak|suç|yoğun
"hatıra" sözü ne anlama gelir?|anı|suç|elindekiyle yetinme|yapılması zorunlu
"havadis" sözü ne anlama gelir?|haber|saygınlık|kerelerce|hata
"haysiyet" sözü ne anlama gelir?|onur|askıda|belirti|uyum
"hayıflanmak" sözü ne anlama gelir?|yazıklanmak|iç|haber|beceriklilik
"hayâ" sözü ne anlama gelir?|utanma|karışıklık|kapalı çarşı|yük
"haz" sözü ne anlama gelir?|hoşlanma|izlenim|övünme|kaçak
"hazin" sözü ne anlama gelir?|üzücü|ölümlü|gösteriş|önem
"hezeyan" sözü ne anlama gelir?|saçmalama|yaratılış|kaçak|düzen
"hezimet" sözü ne anlama gelir?|ağır yenilgi|öfke|uyum|atalar
"hiddet" sözü ne anlama gelir?|öfke|boşa harcama|kaçak|soylu
"hilkat" sözü ne anlama gelir?|yaratılış|delikanlı|belli bir konuya bağlı olmayan|kaygı
"himaye" sözü ne anlama gelir?|koruma|imrenme|ilgili|kararlılık
"hoşnut" sözü ne anlama gelir?|memnun|dalgınlık|yabancı|haykırış
"hulasa" sözü ne anlama gelir?|kısacası|söz|uygarlık|sonradan gelen
"husumet" sözü ne anlama gelir?|hasımlık|genç köle|iç|el değmemiş
"hür" sözü ne anlama gelir?|özgür|ekonomi|kuruntu|kendisi
"hüsran" sözü ne anlama gelir?|büyük düş kırıklığı|dinlenme|ölümlü|süreli
"icap" sözü ne anlama gelir?|gerek|işe alma|övücü söz|utanma
"icat" sözü ne anlama gelir?|buluş|bayağı|çağdaş|içinden çıkılmaz kuyu
"idrak" sözü ne anlama gelir?|algılama|kararlılık|yararlanma|yer
"iffet" sözü ne anlama gelir?|namus|kaçak|huy|inleme
"iftihar" sözü ne anlama gelir?|övünme|bıkmış|yetenek|imrenme
"ihtilaf" sözü ne anlama gelir?|anlaşmazlık|kanıtlama|elindekiyle yetinme|yıkık yapı
"ihtimam" sözü ne anlama gelir?|özen|duru|belirgin|yaratık
"ihtiras" sözü ne anlama gelir?|aşırı istek|sınav|yararlanma|doğuştan iyi huy
"ihtiyat" sözü ne anlama gelir?|önlem|gösteriş|dış görünüş|yurt özlemi
"ikamet" sözü ne anlama gelir?|oturma|irilik|hazır|dünya
"ikbal" sözü ne anlama gelir?|talih|düşmanlık|huysuz yaşlı kadın|beceriklilik
"iktifa" sözü ne anlama gelir?|yetinme|hoşlanma|gereksinim|özen
"iktisat" sözü ne anlama gelir?|ekonomi|gerekli gereçler|tutuklu|belirti
"ilelebet" sözü ne anlama gelir?|sonsuza dek|yıkık yapı|üzücü|bıkmış
"iltica" sözü ne anlama gelir?|sığınma|büyük düş kırıklığı|yurt özlemi|eşsiz güzel
"iltifat" sözü ne anlama gelir?|övücü söz|düşmanlık|mutlu olan|son
"iman" sözü ne anlama gelir?|inanç|sakınca|milletvekili|dünya
"imtihan" sözü ne anlama gelir?|sınav|karışıklık|yaratılış|sonsuza dek
"imtiyaz" sözü ne anlama gelir?|ayrıcalık|iç açıcı|diyelim ki|açıklama
"intiba" sözü ne anlama gelir?|izlenim|bayağı|sakınca|saygınlık
"intikal" sözü ne anlama gelir?|geçiş|dinlenme|akım|okul
"intizam" sözü ne anlama gelir?|düzen|elindekiyle yetinme|artan bölüm|temelsiz inanç
"irade" sözü ne anlama gelir?|istenç|coşup taşma|tuhaflık|süreli
"isabet" sözü ne anlama gelir?|yerini bulma|hata|çabuk kavrama|yalnız kalma
"ispat" sözü ne anlama gelir?|kanıtlama|daha az kötü|talih|olay
"israf" sözü ne anlama gelir?|boşa harcama|çok iri|kısacası|hakkından vazgeçme
"istidat" sözü ne anlama gelir?|yetenek|kanıtlama|can sıkıntısı|çıkar
"istifade" sözü ne anlama gelir?|yararlanma|davranış biçimi|sağgörü|inleme
"istihdam" sözü ne anlama gelir?|işe alma|kanıt|talih|önce
"istihsal" sözü ne anlama gelir?|üretim|son|hasımlık|keder
"istirahat" sözü ne anlama gelir?|dinlenme|algılama|kaçak|övünme
"istisna" sözü ne anlama gelir?|kural dışı|diyelim ki|çağdaş|ürün
"iştirak" sözü ne anlama gelir?|katılma|tersine|bundan dolayı|iyilik
"itibar" sözü ne anlama gelir?|saygınlık|huy|yetenek|yıkıntı
"itina" sözü ne anlama gelir?|özenme|kararlılık|kuruntu|doğuştan iyi huy
"ittifak" sözü ne anlama gelir?|birleşme|dinlenme|önlem|yeterlik
"kabahat" sözü ne anlama gelir?|hata|inleme|engel|davranış biçimi
"kabil" sözü ne anlama gelir?|olanaklı|eziyet|kanıt|hakkından vazgeçme
"kâbus" sözü ne anlama gelir?|korkulu rüya|katılma|yük|yetinme
"kafile" sözü ne anlama gelir?|yolcu topluluğu|engel|özellikle|sevgide üstün tutulan
"kâfi" sözü ne anlama gelir?|yeterli|yetenek|gönderme|askıda
"kâinat" sözü ne anlama gelir?|evren|dil|bilgin|inanç
"kanaat" sözü ne anlama gelir?|elindekiyle yetinme|hasta|yaratık|bilgin
"kasvet" sözü ne anlama gelir?|iç sıkıntısı|ipucu|daha az kötü|ağır yenilgi
"kelam" sözü ne anlama gelir?|söz|eşsiz güzel|karmakarışıklık|yalnız kalma
"kesif" sözü ne anlama gelir?|yoğun|atalar|çıkar|engel
"keşmekeş" sözü ne anlama gelir?|karmakarışıklık|inanç|olanaklı|konu
"kifayet" sözü ne anlama gelir?|yeterlik|saçmalama|geçiş|yumuşak ve hoş
"kısmet" sözü ne anlama gelir?|nasip|saygınlık|ekonomi|hoşlanma
"külfet" sözü ne anlama gelir?|yük|yer|zorla|kısacası
"lahza" sözü ne anlama gelir?|an|namus|etkili konuşma|keder
"latif" sözü ne anlama gelir?|yumuşak ve hoş|çabuk kavrama|zorla|imrenme
"layık" sözü ne anlama gelir?|yaraşır|yetenek|ağır yenilgi|gereksinim
"levazım" sözü ne anlama gelir?|gerekli gereçler|işin ustası|uyum|bundan dolayı
"lisan" sözü ne anlama gelir?|dil|ağır yenilgi|çok gerekli|an
"lütuf" sözü ne anlama gelir?|iyilik|açıklama|ilgili|yoğun
"mahal" sözü ne anlama gelir?|yer|ölümlü|son|sakınca
"mahlûk" sözü ne anlama gelir?|yaratık|sonsuza dek|bayındır|insan
"mahpus" sözü ne anlama gelir?|tutuklu|oturma|duru|tuhaflık
"mahsul" sözü ne anlama gelir?|ürün|anlaşmazlık|açgözlü|yıkık yapı
"mahzur" sözü ne anlama gelir?|sakınca|imrenme|iç açıcı|yaraşır
"malul" sözü ne anlama gelir?|sakat|yer|ölüm vakti|zorla
"mamur" sözü ne anlama gelir?|bayındır|işin ustası|dil|batmak
"mani" sözü ne anlama gelir?|engel|uyum|karışıklık|yetenek
"mebus" sözü ne anlama gelir?|milletvekili|hata|açıklama|bilmece
"medeniyet" sözü ne anlama gelir?|uygarlık|özgür|buluş|soylu
"meftun" sözü ne anlama gelir?|vurgun|gerek|düşmanlık|daha az kötü
"mektep" sözü ne anlama gelir?|okul|zorla alan|nasip|tören
"melal" sözü ne anlama gelir?|can sıkıntısı|özgür|coşup taşma|milletvekili
"menfaat" sözü ne anlama gelir?|çıkar|hoşlanma|insan|olanaklı
"menfi" sözü ne anlama gelir?|olumsuz|okul|atalar|boy bos
"merasim" sözü ne anlama gelir?|tören|gönderme|dinlenme|ilgili
"merhale" sözü ne anlama gelir?|aşama|kaçak|işin ustası|dil
"meskûn" sözü ne anlama gelir?|oturulan|taşıyan|gerek|atalar
"mesut" sözü ne anlama gelir?|mutlu olan|ürün|sonsuz|olanaklı
"meşakkat" sözü ne anlama gelir?|güçlük|süreli|ipucu|belirti
"mevkut" sözü ne anlama gelir?|süreli|gösteriş|kural dışı|davranış biçimi
"mezkûr" sözü ne anlama gelir?|adı geçen|zorla alan|zorla|üretim
"mizaç" sözü ne anlama gelir?|huy|önem|akım|ürün
"muallak" sözü ne anlama gelir?|askıda|gerekli gereçler|aşama|doğuştan iyi huy
"muamma" sözü ne anlama gelir?|bilmece|iç sıkıntısı|çok gerekli|oturum
"muasır" sözü ne anlama gelir?|çağdaş|gereksinim|an|bayındır`,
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
"Rezervuar Köpekleri" adlı filmi kim yönetti?|Quentin Tarantino|Yılmaz Erdoğan ve Ömer Faruk Sorak|Frank Darabont|Özcan Alper
"Kara Şövalye" adlı filmi kim yönetti?|Christopher Nolan|Ferzan Özpetek|Coen kardeşler|Damien Chazelle
"Er Ryan'ı Kurtarmak" adlı filmi kim yönetti?|Steven Spielberg|Wes Craven|Metin Erksan|John Carpenter
"Sıkı Dostlar" adlı filmi kim yönetti?|Martin Scorsese|Clint Eastwood|M. Night Shyamalan|Denis Villeneuve
"Cinnet" adlı filmi kim yönetti?|Stanley Kubrick|David Lynch|Denis Villeneuve|Andrey Tarkovski
"Yedi (Se7en)" adlı filmi kim yönetti?|David Fincher|Richard Donner|Çağan Irmak|Lütfi Akad
"Yaratık (Alien)" adlı filmi kim yönetti?|Ridley Scott|Miloš Forman|Pete Docter|Yılmaz Erdoğan ve Ömer Faruk Sorak
"Titanic" adlı filmi kim yönetti?|James Cameron|Danny Boyle|Stanley Kubrick|Andrey Tarkovski
"Geleceğe Dönüş" adlı filmi kim yönetti?|Robert Zemeckis|Bryan Singer|Akira Kurosawa|David Lynch
"Esaretin Bedeli" adlı filmi kim yönetti?|Frank Darabont|Nuri Bilge Ceylan|George Miller|Coen kardeşler
"Sapık" adlı filmi kim yönetti?|Alfred Hitchcock|Danny Boyle|George Miller|Robert Zemeckis
"Büyük Diktatör" adlı filmi kim yönetti?|Charlie Chaplin|Denis Villeneuve|John G. Avildsen|Guillermo del Toro
"Rashomon" adlı filmi kim yönetti?|Akira Kurosawa|Özcan Alper|Semih Kaplanoğlu|Coen kardeşler
"Komşum Totoro" adlı filmi kim yönetti?|Hayao Miyazaki|Ferzan Özpetek|Richard Donner|Alfonso Cuarón
"Cinayet Günlüğü" adlı filmi kim yönetti?|Bong Joon-ho|Danny Boyle|Wachowski kardeşler|Martin Scorsese
"Beşinci Element" adlı filmi kim yönetti?|Luc Besson|Andrew Stanton|Coen kardeşler|Guy Ritchie
"Bir Rüya İçin Ağıt" adlı filmi kim yönetti?|Darren Aronofsky|Tom McCarthy|John G. Avildsen|Kartal Tibet
"Whiplash" adlı filmi kim yönetti?|Damien Chazelle|Denis Villeneuve|Hayao Miyazaki|Emile Ardolino
"Isle of Dogs" adlı filmi kim yönetti?|Wes Anderson|Christopher Nolan|Zeki Demirkubuz|Roman Polanski
"Beterböcek" adlı filmi kim yönetti?|Tim Burton|Steven Spielberg|Ferzan Özpetek|John G. Avildsen
"Rosemary'nin Bebeği" adlı filmi kim yönetti?|Roman Polanski|İngmar Bergman|Coen kardeşler|Peter Weir
"Sekiz Buçuk" adlı filmi kim yönetti?|Federico Fellini|Darren Aronofsky|Andrew Stanton|Zeki Demirkubuz
"Persona" adlı filmi kim yönetti?|İngmar Bergman|Sergio Leone|Nuri Bilge Ceylan|Miloš Forman
"Solaris" adlı filmi kim yönetti?|Andrey Tarkovski|Alfonso Cuarón|Coen kardeşler|Yılmaz Erdoğan ve Ömer Faruk Sorak
"Bir Zamanlar Amerika" adlı filmi kim yönetti?|Sergio Leone|Darren Aronofsky|Emile Ardolino|Coen kardeşler
"Manhattan" adlı filmi kim yönetti?|Woody Allen|Sergio Leone|Yavuz Turgul|James Cameron
"Suyun Sesi" adlı filmi kim yönetti?|Guillermo del Toro|David Fincher|Luc Besson|Wes Craven
"Roma (2018)" adlı filmi kim yönetti?|Alfonso Cuarón|Alfred Hitchcock|Lars von Trier|George Miller
"Birdman" adlı filmi kim yönetti?|Alejandro González İñárritu|Peter Weir|Metin Erksan|John G. Avildsen
"Affedilmeyen" adlı filmi kim yönetti?|Clint Eastwood|David Fincher|Andrey Tarkovski|Zeki Demirkubuz
"M (1931)" adlı filmi kim yönetti?|Fritz Lang|Todd Phillips|James Cameron|David Fincher
"Protesto (La Haine)" adlı filmi kim yönetti?|Mathieu Kassovitz|Luc Besson|Ang Lee|Guy Ritchie
"Blade Runner 2049" adlı filmi kim yönetti?|Denis Villeneuve|John G. Avildsen|Luc Besson|John Carpenter
"Mulholland Çıkmazı" adlı filmi kim yönetti?|David Lynch|Charlie Chaplin|Fatih Akın|Guillermo del Toro
"Brokeback Dağı" adlı filmi kim yönetti?|Ang Lee|Sergio Leone|Fritz Lang|Roman Polanski
"Kış Uykusu" adlı filmi kim yönetti?|Nuri Bilge Ceylan|Lütfi Akad|Alfonso Cuarón|Richard Donner
"Muhsin Bey" adlı filmi kim yönetti?|Yavuz Turgul|William Friedkin|Michael Haneke|Frank Darabont
"Issız Adam" adlı filmi kim yönetti?|Çağan Irmak|Nuri Bilge Ceylan|Frank Darabont|Bryan Singer
"Kader" adlı filmi kim yönetti?|Zeki Demirkubuz|Barry Jenkins|Ridley Scott|İvan Reitman
"Sevmek Zamanı" adlı filmi kim yönetti?|Metin Erksan|Fatih Akın|Roman Polanski|Özcan Alper
"Sürü" adlı filmi kim yönetti?|Zeki Ökten|Darren Aronofsky|Zhang Yimou|Fritz Lang
"Vizontele" adlı filmi kim yönetti?|Yılmaz Erdoğan ve Ömer Faruk Sorak/Yılmaz Erdoğan|Coen kardeşler|Guillermo del Toro|Ryan Coogler
"Süt" adlı filmi kim yönetti?|Semih Kaplanoğlu|Ridley Scott|Steven Spielberg|Özcan Alper
"Yaşamın Kıyısında" adlı filmi kim yönetti?|Fatih Akın|Martin Scorsese|Alfred Hitchcock|Ertem Eğilmez
"Karşı Pencere" adlı filmi kim yönetti?|Ferzan Özpetek|Yavuz Turgul|Roman Polanski|Darren Aronofsky
"Şaban Oğlu Şaban" adlı filmi kim yönetti?|Ertem Eğilmez|Sergio Leone|William Friedkin|Miloš Forman
"Zübük" adlı filmi kim yönetti?|Kartal Tibet|Bong Joon-ho|Çağan Irmak|Yavuz Turgul
"Sonbahar" adlı filmi kim yönetti?|Özcan Alper|Ron Howard|Andrey Tarkovski|Guillermo del Toro
"Gelin (1973)" adlı filmi kim yönetti?|Lütfi Akad|Emile Ardolino|Federico Fellini|Yılmaz Erdoğan ve Ömer Faruk Sorak
"Beyaz Melek" adlı filmi kim yönetti?|Mahsun Kırmızıgül|Zhang Yimou|Guy Ritchie|Fritz Lang
"Dedemin İnsanları" adlı filmi kim yönetti?|Çağan Irmak|Christopher Nolan|Ron Howard|Tim Burton
"Hokkabaz" adlı filmi kim yönetti?|Cem Yılmaz ve Ali Taner Baltacı/Cem Yılmaz|Semih Kaplanoğlu|İvan Reitman|Alfred Hitchcock
"İhtiyarlara Yer Yok" adlı filmi kim yönetti?|Coen kardeşler|Yavuz Turgul|Charlie Chaplin|Zeki Demirkubuz
"Matrix" adlı filmi kim yönetti?|Wachowski kardeşler|Ron Howard|Peter Weir|Stanley Kubrick
"Mad Max: Öfkeli Yollar" adlı filmi kim yönetti?|George Miller|Nuri Bilge Ceylan|Barry Jenkins|Wachowski kardeşler
"Truman Show" adlı filmi kim yönetti?|Peter Weir|Alejandro González İñárritu|Guy Ritchie|Todd Phillips
"Guguk Kuşu" adlı filmi kim yönetti?|Miloš Forman|Ron Howard|David Fincher|Tobe Hooper
"Akıl Oyunları" adlı filmi kim yönetti?|Ron Howard|Woody Allen|Guillermo del Toro|Clint Eastwood
"Olağan Şüpheliler" adlı filmi kim yönetti?|Bryan Singer|Clint Eastwood|Andrey Tarkovski|Özcan Alper
"The Goonies" adlı filmi kim yönetti?|Richard Donner|Ridley Scott|Lütfi Akad|Andrey Tarkovski
"Altıncı His" adlı filmi kim yönetti?|M. Night Shyamalan|Tim Burton|Quentin Tarantino|Bong Joon-ho
"Hayalet Avcıları" adlı filmi kim yönetti?|İvan Reitman|Fritz Lang|Mahsun Kırmızıgül|Luc Besson
"Dirty Dancing" adlı filmi kim yönetti?|Emile Ardolino|İngmar Bergman|Mathieu Kassovitz|Nuri Bilge Ceylan
"Rocky" adlı filmi kim yönetti?|John G. Avildsen|Damien Chazelle|Ang Lee|Alfred Hitchcock
"Yaralı Yüz (1983)" adlı filmi kim yönetti?|Brian De Palma|Alfred Hitchcock|Yılmaz Erdoğan ve Ömer Faruk Sorak|James Cameron
"Teksas Katliamı" adlı filmi kim yönetti?|Tobe Hooper|Alfred Hitchcock|Wes Anderson|Ang Lee
"Çığlık (1996)" adlı filmi kim yönetti?|Wes Craven|Federico Fellini|Lütfi Akad|Alfonso Cuarón
"Cadılar Bayramı (1978)" adlı filmi kim yönetti?|John Carpenter|Lütfi Akad|Özcan Alper|Andrey Tarkovski
"Şeytan (The Exorcist)" adlı filmi kim yönetti?|William Friedkin|Charlie Chaplin|Todd Phillips|Lars von Trier
"Fargo" adlı filmi kim yönetti?|Coen kardeşler|Alfonso Cuarón|Andrey Tarkovski|Ang Lee
"Lobster" adlı filmi kim yönetti?|Yorgos Lanthimos|Richard Donner|Wes Anderson|Coen kardeşler
"Moonlight" adlı filmi kim yönetti?|Barry Jenkins|Lars von Trier|Andrew Stanton|George Miller
"Spotlight" adlı filmi kim yönetti?|Tom McCarthy|Damien Chazelle|Frank Darabont|M. Night Shyamalan
"Kara Panter" adlı filmi kim yönetti?|Ryan Coogler|Yılmaz Erdoğan ve Ömer Faruk Sorak|Damien Chazelle|Woody Allen
"Kayıp Balık Nemo" adlı filmi kim yönetti?|Andrew Stanton|Damien Chazelle|Peter Weir|David Fincher
"Yukarı Bak" adlı filmi kim yönetti?|Pete Docter|Zeki Demirkubuz|Lars von Trier|Stanley Kubrick
"Joker (2019)" adlı filmi kim yönetti?|Todd Phillips|Wes Anderson|Quentin Tarantino|Nuri Bilge Ceylan
"Aşk (Amour)" adlı filmi kim yönetti?|Michael Haneke|Çağan Irmak|Christopher Nolan|Tim Burton
"Dogville" adlı filmi kim yönetti?|Lars von Trier|Denis Villeneuve|İvan Reitman|Alfred Hitchcock
"Trainspotting" adlı filmi kim yönetti?|Danny Boyle|Kartal Tibet|Wachowski kardeşler|Mathieu Kassovitz
"Sherlock Holmes (2009)" adlı filmi kim yönetti?|Guy Ritchie|Yavuz Turgul|Semih Kaplanoğlu|Özcan Alper
"Hero (2002)" adlı filmi kim yönetti?|Zhang Yimou|M. Night Shyamalan|Frank Darabont|İngmar Bergman
Morticia Addams (Wednesday dizisi) rolünde hangi oyuncuyu izledik?|Catherine Zeta-Jones|Leonardo DiCaprio|Kıvanç Tatlıtuğ|Tom Felton
Wednesday Addams (2022) rolünde hangi oyuncuyu izledik?|Jenna Ortega|Sean Astin|Meryl Streep|Jodie Foster
Örümcek Adam (2002) rolünde hangi oyuncuyu izledik?|Tobey Maguire|Morgan Freeman|Bob Odenkirk|Tuncel Kurtiz
Örümcek Adam (2017 sonrası) rolünde hangi oyuncuyu izledik?|Tom Holland|Keira Knightley|Matt Damon|Leonardo DiCaprio
Hulk (Yenilmezler) rolünde hangi oyuncuyu izledik?|Mark Ruffalo|Daniel Craig|İlker Kaleli|Julia Roberts
Loki rolünde hangi oyuncuyu izledik?|Tom Hiddleston|Liv Tyler|Ercan Kesal|Michael Clarke Duncan
Doktor Strange rolünde hangi oyuncuyu izledik?|Benedict Cumberbatch|Michael Clarke Duncan|Cengiz Bozkurt|Pierce Brosnan
Thanos rolünde hangi oyuncuyu izledik?|Josh Brolin|Catherine Zeta-Jones|Pierce Brosnan|Julia Roberts
Superman (1978) rolünde hangi oyuncuyu izledik?|Christopher Reeve|Jodie Foster|Angelina Jolie|Pierce Brosnan
Superman (2013) rolünde hangi oyuncuyu izledik?|Henry Cavill|Oktay Kaynarca|Aras Bulut İynemli|Harrison Ford
Joker (1989) rolünde hangi oyuncuyu izledik?|Jack Nicholson|Michael C. Hall|Ercan Kesal|Sarah Jessica Parker
Harley Quinn rolünde hangi oyuncuyu izledik?|Margot Robbie|Meryl Streep|Burak Özçivit|Jodie Foster
Kedi Kadın (1992) rolünde hangi oyuncuyu izledik?|Michelle Pfeiffer|Morgan Freeman|Orlando Bloom|Edward Norton
Voldemort rolünde hangi oyuncuyu izledik?|Ralph Fiennes|Mel Gibson|Julia Roberts|Benedict Cumberbatch
Ron Weasley rolünde hangi oyuncuyu izledik?|Rupert Grint|Benedict Cumberbatch|Tobey Maguire|Tom Holland
Draco Malfoy rolünde hangi oyuncuyu izledik?|Tom Felton|Michael Clarke Duncan|Keanu Reeves|Josh Brolin
Hagrid rolünde hangi oyuncuyu izledik?|Robbie Coltrane|Helena Bonham Carter|Timothée Chalamet|Steve Carell
Bellatrix Lestrange rolünde hangi oyuncuyu izledik?|Helena Bonham Carter|Mark Ruffalo|Brad Pitt|Daisy Ridley
Samwise Gamgee rolünde hangi oyuncuyu izledik?|Sean Astin|Macaulay Culkin|Gürkan Uygun|Ali Atay
Arwen rolünde hangi oyuncuyu izledik?|Liv Tyler|Gürkan Uygun|Matt Damon|Jenna Ortega
Galadriel rolünde hangi oyuncuyu izledik?|Cate Blanchett|Neil Patrick Harris|Aras Bulut İynemli|Lisa Kudrow
Bilbo Baggins (Hobbit) rolünde hangi oyuncuyu izledik?|Martin Freeman|Catherine Zeta-Jones|Serkan Keskin|Neil Patrick Harris
Han Solo rolünde hangi oyuncuyu izledik?|Harrison Ford|Mel Gibson|Pierce Brosnan|Aaron Paul
Rey (Yıldız Savaşları) rolünde hangi oyuncuyu izledik?|Daisy Ridley|Rowan Atkinson|Tuncel Kurtiz|Christopher Reeve
Will Turner rolünde hangi oyuncuyu izledik?|Orlando Bloom|Mel Gibson|Ali Atay|Meryl Streep
Elizabeth Swann rolünde hangi oyuncuyu izledik?|Keira Knightley|Ralph Fiennes|Serkan Keskin|Morgan Freeman
Lara Croft (2001) rolünde hangi oyuncuyu izledik?|Angelina Jolie|Meryl Streep|Cillian Murphy|Cengiz Bozkurt
Jason Bourne rolünde hangi oyuncuyu izledik?|Matt Damon|Matt LeBlanc|Morgan Freeman|Daniel Craig
John Wick rolünde hangi oyuncuyu izledik?|Keanu Reeves|Burak Özçivit|Mark Ruffalo|Kenan İmirzalıoğlu
Dominic Toretto rolünde hangi oyuncuyu izledik?|Vin Diesel|Orlando Bloom|Sarah Jessica Parker|Michael C. Hall
Willy Wonka (2005) rolünde hangi oyuncuyu izledik?|Johnny Depp|Lisa Kudrow|Matt Damon|Timothée Chalamet
Willy Wonka (2023) rolünde hangi oyuncuyu izledik?|Timothée Chalamet|İlker Kaleli|Daisy Ridley|Robbie Coltrane
James Bond (Casino Royale) rolünde hangi oyuncuyu izledik?|Daniel Craig|Neil Patrick Harris|Aras Bulut İynemli|Kenan İmirzalıoğlu
James Bond (GoldenEye) rolünde hangi oyuncuyu izledik?|Pierce Brosnan|Rowan Atkinson|Neil Patrick Harris|Matthew Perry
Tyler Durden rolünde hangi oyuncuyu izledik?|Brad Pitt|Tom Hiddleston|Mel Gibson|Christopher Reeve
Dövüş Kulübü'nün anlatıcısı rolünde hangi oyuncuyu izledik?|Edward Norton|Neil Patrick Harris|Tom Hiddleston|Robbie Coltrane
Clarice Starling rolünde hangi oyuncuyu izledik?|Jodie Foster|Tuncel Kurtiz|Leonardo DiCaprio|Pierce Brosnan
Annie Wilkes (Ölüm Kitabı) rolünde hangi oyuncuyu izledik?|Kathy Bates|Pierce Brosnan|Harrison Ford|Aras Bulut İynemli
Jack Torrance rolünde hangi oyuncuyu izledik?|Jack Nicholson|Leonardo DiCaprio|Lisa Kudrow|Liv Tyler
Andy Dufresne rolünde hangi oyuncuyu izledik?|Tim Robbins|Robbie Coltrane|Macaulay Culkin|Daisy Ridley
Red (Esaretin Bedeli) rolünde hangi oyuncuyu izledik?|Morgan Freeman|İlker Kaleli|Macaulay Culkin|Catherine Zeta-Jones
John Coffey rolünde hangi oyuncuyu izledik?|Michael Clarke Duncan|Jodie Foster|Kathy Bates|Lisa Kudrow
William Wallace rolünde hangi oyuncuyu izledik?|Mel Gibson|Orlando Bloom|Benedict Cumberbatch|Audrey Tautou
Jordan Belfort rolünde hangi oyuncuyu izledik?|Leonardo DiCaprio|Christopher Reeve|Benedict Cumberbatch|Tom Hiddleston
Cobb (Başlangıç) rolünde hangi oyuncuyu izledik?|Leonardo DiCaprio|Daisy Ridley|Matt Damon|Pierce Brosnan
Miranda Priestly rolünde hangi oyuncuyu izledik?|Meryl Streep|Mark Ruffalo|Tuncel Kurtiz|Matt Damon
Vivian Ward (Pretty Woman) rolünde hangi oyuncuyu izledik?|Julia Roberts|Oktay Kaynarca|Matt LeBlanc|Audrey Tautou
Amélie Poulain rolünde hangi oyuncuyu izledik?|Audrey Tautou|Meryem Uzerli|Tom Holland|Matt LeBlanc
Kevin (Evde Tek Başına) rolünde hangi oyuncuyu izledik?|Macaulay Culkin|Pierce Brosnan|Henry Cavill|Leonardo DiCaprio
Mr. Bean rolünde hangi oyuncuyu izledik?|Rowan Atkinson|Gürkan Uygun|Kenan İmirzalıoğlu|Sarah Jessica Parker
Jesse Pinkman rolünde hangi oyuncuyu izledik?|Aaron Paul|Jenna Ortega|Keanu Reeves|Jack Nicholson
Saul Goodman rolünde hangi oyuncuyu izledik?|Bob Odenkirk|Macaulay Culkin|Martin Freeman|Pierce Brosnan
Dexter Morgan rolünde hangi oyuncuyu izledik?|Michael C. Hall|Edward Norton|Michelle Pfeiffer|Daniel Craig
Michael Scott rolünde hangi oyuncuyu izledik?|Steve Carell|Timothée Chalamet|Josh Brolin|Daisy Ridley
Chandler Bing rolünde hangi oyuncuyu izledik?|Matthew Perry|Courteney Cox|Benedict Cumberbatch|Tobey Maguire
Joey Tribbiani rolünde hangi oyuncuyu izledik?|Matt LeBlanc|Henry Cavill|Tuncel Kurtiz|Lisa Kudrow
Phoebe Buffay rolünde hangi oyuncuyu izledik?|Lisa Kudrow|Neil Patrick Harris|Bob Odenkirk|Meryl Streep
Monica Geller rolünde hangi oyuncuyu izledik?|Courteney Cox|Oktay Kaynarca|Tobey Maguire|Meryem Uzerli
Barney Stinson rolünde hangi oyuncuyu izledik?|Neil Patrick Harris|Meryl Streep|Tom Felton|Pierce Brosnan
Thomas Shelby rolünde hangi oyuncuyu izledik?|Cillian Murphy|Aaron Paul|Bob Odenkirk|Cate Blanchett
Carrie Bradshaw rolünde hangi oyuncuyu izledik?|Sarah Jessica Parker|Tobey Maguire|Aras Bulut İynemli|Oktay Kaynarca
Seyit (Kurt Seyit ve Şura) rolünde hangi oyuncuyu izledik?|Kıvanç Tatlıtuğ|Michelle Pfeiffer|Kathy Bates|Rowan Atkinson
Hürrem (Muhteşem Yüzyıl) rolünde hangi oyuncuyu izledik?|Meryem Uzerli|Aras Bulut İynemli|Ralph Fiennes|Matt Damon
Ezel rolünde hangi oyuncuyu izledik?|Kenan İmirzalıoğlu|Julia Roberts|Cillian Murphy|Benedict Cumberbatch
Ramiz Dayı rolünde hangi oyuncuyu izledik?|Tuncel Kurtiz|Vin Diesel|Daniel Craig|Macaulay Culkin
Poyraz Karayel rolünde hangi oyuncuyu izledik?|İlker Kaleli|Michelle Pfeiffer|Johnny Depp|Bob Odenkirk
Yusuf Miroğlu (Deli Yürek) rolünde hangi oyuncuyu izledik?|Kenan İmirzalıoğlu|Angelina Jolie|Aras Bulut İynemli|Meryem Uzerli
İdris Koçovalı rolünde hangi oyuncuyu izledik?|Ercan Kesal|Jenna Ortega|Tobey Maguire|Cillian Murphy
Yamaç Koçovalı rolünde hangi oyuncuyu izledik?|Aras Bulut İynemli|Audrey Tautou|Macaulay Culkin|Aaron Paul
Memo (7. Koğuştaki Mucize) rolünde hangi oyuncuyu izledik?|Aras Bulut İynemli|Bob Odenkirk|Kenan İmirzalıoğlu|Courteney Cox
Osman Bey (Kuruluş Osman) rolünde hangi oyuncuyu izledik?|Burak Özçivit|Sean Astin|Morgan Freeman|Tuncel Kurtiz
Mecnun (Leyla ile Mecnun) rolünde hangi oyuncuyu izledik?|Ali Atay|Helena Bonham Carter|Serkan Keskin|Jodie Foster
İsmail Abi rolünde hangi oyuncuyu izledik?|Serkan Keskin|Daisy Ridley|Courteney Cox|Matt LeBlanc
Erdal Bakkal rolünde hangi oyuncuyu izledik?|Cengiz Bozkurt|Vin Diesel|Jack Nicholson|Pierce Brosnan
Süleyman Çakır rolünde hangi oyuncuyu izledik?|Oktay Kaynarca|Serkan Keskin|Martin Freeman|Keanu Reeves
Memati rolünde hangi oyuncuyu izledik?|Gürkan Uygun|Daniel Craig|Tom Hiddleston|Edward Norton
Bikini Kasabası hangi yapımda karşımıza çıkar?|SüngerBob|Shrek|Mulan|Batman
Hogwarts hangi yapımda karşımıza çıkar?|Harry Potter|SüngerBob|Ters Yüz|How İ Met Your Mother
Batcave hangi yapımda karşımıza çıkar?|Batman|Kazablanka|SüngerBob|Jurassic Park
Orta Dünya hangi yapımda karşımıza çıkar?|Yüzüklerin Efendisi|SüngerBob|Mulan|Harry Potter
Central Perk kafesi hangi yapımda karşımıza çıkar?|Friends|Game of Thrones|Shrek|How İ Met Your Mother
MacLaren's barı hangi yapımda karşımıza çıkar?|How İ Met Your Mother|Güzel ve Çirkin|Geleceğe Dönüş|Friends
Winterfell hangi yapımda karşımıza çıkar?|Game of Thrones|Stranger Things|Harry Potter|Batman
Isla Nublar hangi yapımda karşımıza çıkar?|Jurassic Park|Batman|Çukur|Avrupa Yakası
Nakatomi Plaza hangi yapımda karşımıza çıkar?|Zor Ölüm|Buz Devri|Kung Fu Panda|Batman
Hill Valley kasabası hangi yapımda karşımıza çıkar?|Geleceğe Dönüş|Breaking Bad|Mulan|Çukur
Rick'in Barı hangi yapımda karşımıza çıkar?|Kazablanka|Ters Yüz|Stranger Things|Çukur
Simba'nın amcası Scar hangi yapımda karşımıza çıkar?|Aslan Kral|Karlar Ülkesi|Yüzüklerin Efendisi|How İ Met Your Mother
Buzz Lightyear hangi yapımda karşımıza çıkar?|Oyuncak Hikâyesi|Kazablanka|Orman Çocuğu|Süper Baba
Dory adlı balık hangi yapımda karşımıza çıkar?|Kayıp Balık Nemo|Süper Baba|Friends|Avrupa Yakası
Olaf adlı kardan adam hangi yapımda karşımıza çıkar?|Karlar Ülkesi|Stranger Things|Süper Baba|Harry Potter
Mushu adlı ejderha hangi yapımda karşımıza çıkar?|Mulan|Perihan Abla|Jurassic Park|Kayıp Balık Nemo
Lumière adlı şamdan hangi yapımda karşımıza çıkar?|Güzel ve Çirkin|Yukarı Bak|Buz Devri|Breaking Bad
Baloo adlı ayı hangi yapımda karşımıza çıkar?|Orman Çocuğu|Stranger Things|Shrek|Güzel ve Çirkin
Ejderha Savaşçısı Po hangi yapımda karşımıza çıkar?|Kung Fu Panda|Breaking Bad|Stranger Things|Friends
Eşek ve Prenses Fiona hangi yapımda karşımıza çıkar?|Shrek|Yukarı Bak|Friends|Zor Ölüm
Neşe, Üzüntü ve Öfke hangi yapımda karşımıza çıkar?|Ters Yüz|Çukur|Batman|Karlar Ülkesi
Carl Fredricksen'in balonlu evi hangi yapımda karşımıza çıkar?|Yukarı Bak|Çukur|Güzel ve Çirkin|Shrek
Sid adlı tembel hayvan hangi yapımda karşımıza çıkar?|Buz Devri|Breaking Bad|Güzel ve Çirkin|Oyuncak Hikâyesi
Baby Yoda (Grogu) hangi yapımda karşımıza çıkar?|The Mandalorian|Harry Potter|Batman|Avrupa Yakası
Vecna hangi yapımda karşımıza çıkar?|Stranger Things|Avrupa Yakası|Geleceğe Dönüş|Aslan Kral
Gus Fring hangi yapımda karşımıza çıkar?|Breaking Bad|Batman|Kung Fu Panda|Harry Potter
White Walker'lar hangi yapımda karşımıza çıkar?|Game of Thrones|Yüzüklerin Efendisi|Stranger Things|Oyuncak Hikâyesi
Upside Down (Baş Aşağı dünya) hangi yapımda karşımıza çıkar?|Stranger Things|Buz Devri|Süper Baba|Perihan Abla
Koçovalı ailesi hangi yapımda karşımıza çıkar?|Çukur|Geleceğe Dönüş|Aslan Kral|Yukarı Bak
Şakir ve Perihan aşkı hangi yapımda karşımıza çıkar?|Perihan Abla|Harry Potter|Karlar Ülkesi|Oyuncak Hikâyesi
Fiko ile üç çocuğu hangi yapımda karşımıza çıkar?|Süper Baba|Geleceğe Dönüş|Game of Thrones|Güzel ve Çirkin
Gaffur hangi yapımda karşımıza çıkar?|Avrupa Yakası|Ters Yüz|Geleceğe Dönüş|Buz Devri
Titanic (Cameron) hangi yılda gösterime girdi ya da yayına başladı?|1997|1937|2001|1989
Matrix hangi yılda gösterime girdi ya da yayına başladı?|1999|2009|1972|2011
Avatar hangi yılda gösterime girdi ya da yayına başladı?|2009|2011|1989|2021
Baba (ilk film) hangi yılda gösterime girdi ya da yayına başladı?|1972|2008|1994|1996
Jurassic Park hangi yılda gösterime girdi ya da yayına başladı?|1993|2003|2001|2016
Jaws hangi yılda gösterime girdi ya da yayına başladı?|1975|2009|1999|1993
E.T. hangi yılda gösterime girdi ya da yayına başladı?|1982|1972|1937|1989
Pamuk Prenses (Disney) hangi yılda gösterime girdi ya da yayına başladı?|1937|1989|2021|2008
Friends dizisi hangi yılda gösterime girdi ya da yayına başladı?|1994|1982|2003|2016
Game of Thrones hangi yılda gösterime girdi ya da yayına başladı?|2011|1989|2001|1975
Breaking Bad hangi yılda gösterime girdi ya da yayına başladı?|2008|1994|2011|1989
Simpsonlar hangi yılda gösterime girdi ya da yayına başladı?|1989|2001|2011|2003
Stranger Things hangi yılda gösterime girdi ya da yayına başladı?|2016|1937|1982|2009
Kurtlar Vadisi hangi yılda gösterime girdi ya da yayına başladı?|2003|2008|2001|2011
Muhteşem Yüzyıl hangi yılda gösterime girdi ya da yayına başladı?|2011|1993|2016|1972
Oyuncak Hikâyesi hangi yılda gösterime girdi ya da yayına başladı?|1995|1996|1975|2003
Aslan Kral (çizgi film) hangi yılda gösterime girdi ya da yayına başladı?|1994|1972|1995|1982
Harry Potter ve Felsefe Taşı hangi yılda gösterime girdi ya da yayına başladı?|2001|1994|2009|2011
Eşkıya hangi yılda gösterime girdi ya da yayına başladı?|1996|2003|1989|1997
Squid Game hangi yılda gösterime girdi ya da yayına başladı?|2021|1982|1972|1994
Shrek (ilk film) hangi yılda gösterime girdi ya da yayına başladı?|2001|1993|1989|2021
"Baba" filminin yönetmeni kimdir?|Francis Ford Coppola|Luc Besson|Wong Kar-wai|Christopher Nolan
"Ucuz Roman" filminin yönetmeni kimdir?|Quentin Tarantino|Jordan Peele|Guillermo del Toro|Roman Polanski
"Başlangıç (Inception)" filminin yönetmeni kimdir?|Christopher Nolan|Guillermo del Toro|Metin Erksan|Nuri Bilge Ceylan
"Schindler'in Listesi" filminin yönetmeni kimdir?|Steven Spielberg|Martin Scorsese|Jordan Peele|Denis Villeneuve
"Taksi Şoförü" filminin yönetmeni kimdir?|Martin Scorsese|Semih Kaplanoğlu|Alfonso Cuarón|Steven Spielberg
"2001: Uzay Macerası" filminin yönetmeni kimdir?|Stanley Kubrick|Vittorio De Sica|Kartal Tibet|Steven Spielberg
"Dövüş Kulübü" filminin yönetmeni kimdir?|David Fincher|Frank Darabont|Çağan Irmak|Quentin Tarantino
"Gladyatör" filminin yönetmeni kimdir?|Ridley Scott|Francis Ford Coppola|Lütfi Akad|Abbas Kiyarüstemi
"Avatar" filminin yönetmeni kimdir?|James Cameron|Ömer Faruk Sorak|Yavuz Turgul|Akira Kurosawa
"Forrest Gump" filminin yönetmeni kimdir?|Robert Zemeckis|Ertem Eğilmez|Steven Spielberg|Roman Polanski
"Yeşil Yol" filminin yönetmeni kimdir?|Frank Darabont|Yüksel Aksu|Lütfi Akad|David Fincher
"Yüzüklerin Efendisi" filminin yönetmeni kimdir?|Peter Jackson|Kartal Tibet|Denis Villeneuve|Christopher Nolan
"Yıldız Savaşları (1977)" filminin yönetmeni kimdir?|George Lucas|Orson Welles|Steven Spielberg|Guillermo del Toro
"Kuşlar" filminin yönetmeni kimdir?|Alfred Hitchcock|Luc Besson|Guillermo del Toro|Vittorio De Sica
"Yurttaş Kane" filminin yönetmeni kimdir?|Orson Welles|Lütfi Akad|Stanley Kubrick|Hayao Miyazaki
"Şehir Işıkları" filminin yönetmeni kimdir?|Charlie Chaplin|Alfonso Cuarón|Lütfi Akad|Fritz Lang
"Yedi Samuray" filminin yönetmeni kimdir?|Akira Kurosawa|Robert Zemeckis|Andrey Tarkovski|Bong Joon-ho
"Ruhların Kaçışı" filminin yönetmeni kimdir?|Hayao Miyazaki|Quentin Tarantino|François Truffaut|Abbas Kiyarüstemi
"Parazit" filminin yönetmeni kimdir?|Bong Joon-ho|Ömer Faruk Sorak|Yavuz Turgul|Frank Darabont
"Amélie" filminin yönetmeni kimdir?|Jean-Pierre Jeunet|Akira Kurosawa|James Cameron|Quentin Tarantino
"Leon" filminin yönetmeni kimdir?|Luc Besson|Alfonso Cuarón|Şerif Gören|David Lynch
"Siyah Kuğu" filminin yönetmeni kimdir?|Darren Aronofsky|Giuseppe Tornatore|Denis Villeneuve|Luc Besson
"Aşıklar Şehri (La La Land)" filminin yönetmeni kimdir?|Damien Chazelle|Ridley Scott|Quentin Tarantino|Can Ulkay
"Büyük Budapeşte Oteli" filminin yönetmeni kimdir?|Wes Anderson|Can Ulkay|Luc Besson|Jean-Pierre Jeunet
"Makas Eller" filminin yönetmeni kimdir?|Tim Burton|Yavuz Turgul|Jean-Luc Godard|Clint Eastwood
"Piyanist (2002)" filminin yönetmeni kimdir?|Roman Polanski|David Fincher|Wong Kar-wai|Orson Welles
"Hayat Güzeldir" filminin yönetmeni kimdir?|Roberto Benigni|Semih Kaplanoğlu|Jean-Pierre Jeunet|Michael Curtiz
"Cennet Sineması" filminin yönetmeni kimdir?|Giuseppe Tornatore|Federico Fellini|Fatih Akın|Alejandro González İñárritu
"Tatlı Hayat" filminin yönetmeni kimdir?|Federico Fellini|Zeki Demirkubuz|Hayao Miyazaki|Christopher Nolan
"Yedinci Mühür" filminin yönetmeni kimdir?|İngmar Bergman|Wes Anderson|Peter Jackson|François Truffaut
"Stalker" filminin yönetmeni kimdir?|Andrey Tarkovski|Woody Allen|Stanley Kubrick|Yılmaz Erdoğan
"İyi, Kötü ve Çirkin" filminin yönetmeni kimdir?|Sergio Leone|Tim Burton|Damien Chazelle|Yılmaz Erdoğan
"Annie Hall" filminin yönetmeni kimdir?|Woody Allen|Lütfi Akad|James Cameron|Şerif Gören
"Oldboy (2003)" filminin yönetmeni kimdir?|Park Chan-wook|Mel Gibson|Christopher Nolan|Alfonso Cuarón
"Pan'ın Labirenti" filminin yönetmeni kimdir?|Guillermo del Toro|Woody Allen|Jean-Pierre Jeunet|Denis Villeneuve
"Yerçekimi" filminin yönetmeni kimdir?|Alfonso Cuarón|Damien Chazelle|Stanley Kubrick|Frank Darabont
"Diriliş (The Revenant)" filminin yönetmeni kimdir?|Alejandro González İñárritu|Lütfi Akad|Wong Kar-wai|Orson Welles
"Milyonluk Bebek" filminin yönetmeni kimdir?|Clint Eastwood|Asgar Ferhadi|David Fincher|Jean-Luc Godard
"Cesur Yürek" filminin yönetmeni kimdir?|Mel Gibson|Stanley Kubrick|Yılmaz Erdoğan|Semih Kaplanoğlu
"Metropolis (1927)" filminin yönetmeni kimdir?|Fritz Lang|Yavuz Turgul|Vittorio De Sica|Ferzan Özpetek
"Potemkin Zırhlısı" filminin yönetmeni kimdir?|Sergey Ayzenştayn|Ang Lee|Yavuz Turgul|Quentin Tarantino
"400 Darbe" filminin yönetmeni kimdir?|François Truffaut|Martin Scorsese|Akira Kurosawa|Fatih Akın
"Serseri Aşıklar" filminin yönetmeni kimdir?|Jean-Luc Godard|Yavuz Turgul|Derviş Zaim|Woody Allen
"Bisiklet Hırsızları" filminin yönetmeni kimdir?|Vittorio De Sica|Peter Jackson|François Truffaut|Denis Villeneuve
"Kirazın Tadı" filminin yönetmeni kimdir?|Abbas Kiyarüstemi|Alejandro González İñárritu|Greta Gerwig|Fritz Lang
"Bir Ayrılık" filminin yönetmeni kimdir?|Asgar Ferhadi|Wong Kar-wai|Roberto Benigni|Can Ulkay
"Barbie (2023)" filminin yönetmeni kimdir?|Greta Gerwig|Peter Jackson|Akira Kurosawa|Michael Curtiz
"Dune (2021)" filminin yönetmeni kimdir?|Denis Villeneuve|Steven Spielberg|Zeki Demirkubuz|Nuri Bilge Ceylan
"Kapan (Get Out)" filminin yönetmeni kimdir?|Jordan Peele|Yılmaz Güney|Wes Anderson|Roberto Benigni
"Kazablanka" filminin yönetmeni kimdir?|Michael Curtiz|Bong Joon-ho|Wes Anderson|Metin Erksan
"Mavi Kadife" filminin yönetmeni kimdir?|David Lynch|Ferzan Özpetek|İngmar Bergman|Mel Gibson
"Aşk Zamanı" filminin yönetmeni kimdir?|Wong Kar-wai|Clint Eastwood|Roman Polanski|Damien Chazelle
"Kaplan ve Ejderha" filminin yönetmeni kimdir?|Ang Lee|François Truffaut|Steven Spielberg|İngmar Bergman
"Bir Zamanlar Anadolu'da" filminin yönetmeni kimdir?|Nuri Bilge Ceylan|Sergio Leone|Damien Chazelle|David Fincher
"Eşkıya" filminin yönetmeni kimdir?|Yavuz Turgul|Guillermo del Toro|Alfonso Cuarón|Nuri Bilge Ceylan
"Babam ve Oğlum" filminin yönetmeni kimdir?|Çağan Irmak|Tim Burton|Martin Scorsese|Sergio Leone
"Masumiyet" filminin yönetmeni kimdir?|Zeki Demirkubuz|Jean-Pierre Jeunet|Park Chan-wook|David Lynch
"Susuz Yaz" filminin yönetmeni kimdir?|Metin Erksan|Nuri Bilge Ceylan|Frank Darabont|Fatih Akın
"Umut" filminin yönetmeni kimdir?|Yılmaz Güney|Christopher Nolan|Tim Burton|Derviş Zaim
"Yol" filminin yönetmeni kimdir?|Şerif Gören|Nuri Bilge Ceylan|Ang Lee|Federico Fellini
"Hababam Sınıfı (1975)" filminin yönetmeni kimdir?|Ertem Eğilmez|Yavuz Turgul|Denis Villeneuve|Wong Kar-wai
"Kelebeğin Rüyası" filminin yönetmeni kimdir?|Yılmaz Erdoğan|Giuseppe Tornatore|Nuri Bilge Ceylan|James Cameron
"G.O.R.A." filminin yönetmeni kimdir?|Ömer Faruk Sorak|Alfonso Cuarón|Ertem Eğilmez|Metin Erksan
"Bal" filminin yönetmeni kimdir?|Semih Kaplanoğlu|Woody Allen|Guillermo del Toro|Stanley Kubrick
"Duvara Karşı" filminin yönetmeni kimdir?|Fatih Akın|Ridley Scott|Steven Spielberg|Asgar Ferhadi
"Ayla" filminin yönetmeni kimdir?|Can Ulkay|Giuseppe Tornatore|Wong Kar-wai|Orson Welles
"Vesikalı Yarim" filminin yönetmeni kimdir?|Lütfi Akad|Derviş Zaim|Akira Kurosawa|Bong Joon-ho
"Tabutta Rövaşata" filminin yönetmeni kimdir?|Derviş Zaim|Stanley Kubrick|Robert Zemeckis|Mel Gibson
"Hamam" filminin yönetmeni kimdir?|Ferzan Özpetek|Bong Joon-ho|Frank Darabont|Özer Kızıltan
"Takva" filminin yönetmeni kimdir?|Özer Kızıltan|Ridley Scott|Derviş Zaim|Wes Anderson
"Mustang" filminin yönetmeni kimdir?|Deniz Gamze Ergüven|Denis Villeneuve|George Lucas|Derviş Zaim
"Tosun Paşa" filminin yönetmeni kimdir?|Kartal Tibet|Roberto Benigni|Park Chan-wook|Christopher Nolan
"Çöpçüler Kralı" filminin yönetmeni kimdir?|Zeki Ökten|Abbas Kiyarüstemi|Francis Ford Coppola|Vittorio De Sica
"Dondurmam Gaymak" filminin yönetmeni kimdir?|Yüksel Aksu|Akira Kurosawa|Alejandro González İñárritu|Can Ulkay
Filmde ya da dizide Jack Sparrow karakterini kim canlandırdı?|Johnny Depp|Michael J. Fox|Tom Hanks|Cillian Murphy
Filmde ya da dizide Harry Potter karakterini kim canlandırdı?|Daniel Radcliffe|Münir Özkul|Halit Ergenç|Julie Andrews
Filmde ya da dizide Hermione Granger karakterini kim canlandırdı?|Emma Watson|Robert De Niro|Robert Downey Jr.|Gal Gadot
Filmde ya da dizide Gandalf karakterini kim canlandırdı?|İan McKellen|Renée Zellweger|Julie Andrews|Peter Dinklage
Filmde ya da dizide Frodo Baggins karakterini kim canlandırdı?|Elijah Wood|Şahan Gökbakar|Robert Pattinson|Bruce Willis
Filmde ya da dizide Aragorn karakterini kim canlandırdı?|Viggo Mortensen|Tarık Akan|James Gandolfini|Bryan Cranston
Filmde ya da dizide Legolas karakterini kim canlandırdı?|Orlando Bloom|Kate Winslet|James Gandolfini|Carrie-Anne Moss
Filmde ya da dizide Gollum karakterini kim canlandırdı?|Andy Serkis|Tarık Akan|Kristen Stewart|Uma Thurman
Filmde ya da dizide Iron Man karakterini kim canlandırdı?|Robert Downey Jr.|Alan Rickman|Al Pacino|Hugh Jackman
Filmde ya da dizide Thor karakterini kim canlandırdı?|Chris Hemsworth|Harrison Ford|Tom Cruise|Engin Altan Düzyatan
Filmde ya da dizide Kaptan Amerika karakterini kim canlandırdı?|Chris Evans|Cillian Murphy|Christian Bale|Renée Zellweger
Filmde ya da dizide Kara Dul karakterini kim canlandırdı?|Scarlett Johansson|Halit Akçatepe|Russell Crowe|Münir Özkul
Filmde ya da dizide Wolverine karakterini kim canlandırdı?|Hugh Jackman|Russell Crowe|Harrison Ford|Marlon Brando
Filmde ya da dizide Neo (Matrix) karakterini kim canlandırdı?|Keanu Reeves|Laurence Fishburne|Kıvanç Tatlıtuğ|Leonardo DiCaprio
Filmde ya da dizide Trinity (Matrix) karakterini kim canlandırdı?|Carrie-Anne Moss|Halit Ergenç|Anthony Hopkins|Selçuk Yöntem
Filmde ya da dizide Morpheus (Matrix) karakterini kim canlandırdı?|Laurence Fishburne|John Travolta|Engin Altan Düzyatan|James Gandolfini
Filmde ya da dizide Forrest Gump karakterini kim canlandırdı?|Tom Hanks|Şahan Gökbakar|Elijah Wood|Julie Andrews
Filmde ya da dizide Terminatör karakterini kim canlandırdı?|Arnold Schwarzenegger|Cem Yılmaz|Sean Connery|Gal Gadot
Filmde ya da dizide Rocky Balboa karakterini kim canlandırdı?|Sylvester Stallone|Hugh Jackman|Sigourney Weaver|Selçuk Yöntem
Filmde ya da dizide Indiana Jones karakterini kim canlandırdı?|Harrison Ford|Heath Ledger|Orlando Bloom|Chris Hemsworth
Filmde ya da dizide Prenses Leia karakterini kim canlandırdı?|Carrie Fisher|Erdal Beşikçioğlu|Al Pacino|Carrie-Anne Moss
Filmde ya da dizide Luke Skywalker karakterini kim canlandırdı?|Mark Hamill|John Travolta|Hugh Laurie|Uma Thurman
Filmde ya da dizide Hannibal Lecter (Kuzuların Sessizliği) karakterini kim canlandırdı?|Anthony Hopkins|Emma Watson|Carrie-Anne Moss|Robert De Niro
Filmde ya da dizide Joker (Kara Şövalye) karakterini kim canlandırdı?|Heath Ledger|Laurence Fishburne|Peter Dinklage|Russell Crowe
Filmde ya da dizide Joker (2019) karakterini kim canlandırdı?|Joaquin Phoenix|İan McKellen|Engin Altan Düzyatan|Beren Saat
Filmde ya da dizide Batman (Kara Şövalye) karakterini kim canlandırdı?|Christian Bale|Beren Saat|Robert Downey Jr.|Gal Gadot
Filmde ya da dizide Maximus (Gladyatör) karakterini kim canlandırdı?|Russell Crowe|Hugh Laurie|Jim Parsons|James Gandolfini
Filmde ya da dizide Vito Corleone (Baba) karakterini kim canlandırdı?|Marlon Brando|Ryan Reynolds|Arnold Schwarzenegger|Renée Zellweger
Filmde ya da dizide Michael Corleone karakterini kim canlandırdı?|Al Pacino|David Schwimmer|Anthony Hopkins|Keanu Reeves
Filmde ya da dizide Travis Bickle (Taksi Şoförü) karakterini kim canlandırdı?|Robert De Niro|Uma Thurman|Daniel Radcliffe|Joaquin Phoenix
Filmde ya da dizide Katniss Everdeen karakterini kim canlandırdı?|Jennifer Lawrence|Sean Connery|Robert Downey Jr.|Arnold Schwarzenegger
Filmde ya da dizide Bella Swan karakterini kim canlandırdı?|Kristen Stewart|Sadri Alışık|İan McKellen|Sylvester Stallone
Filmde ya da dizide Edward Cullen karakterini kim canlandırdı?|Robert Pattinson|Bryan Cranston|Margot Robbie|Cem Yılmaz
Filmde ya da dizide Rose (Titanic) karakterini kim canlandırdı?|Kate Winslet|Necati Şaşmaz|Emma Watson|Robert Pattinson
Filmde ya da dizide Jack (Titanic) karakterini kim canlandırdı?|Leonardo DiCaprio|Hugh Laurie|Cillian Murphy|Andy Serkis
Filmde ya da dizide John McClane (Zor Ölüm) karakterini kim canlandırdı?|Bruce Willis|Andy Serkis|Kit Harington|Robert Pattinson
Filmde ya da dizide Ethan Hunt karakterini kim canlandırdı?|Tom Cruise|Peter Dinklage|Christian Bale|Heath Ledger
Filmde ya da dizide Ellen Ripley (Yaratık) karakterini kim canlandırdı?|Sigourney Weaver|Elijah Wood|Tarık Akan|Robert De Niro
Filmde ya da dizide Vincent Vega (Ucuz Roman) karakterini kim canlandırdı?|John Travolta|Halit Ergenç|Mark Hamill|Viggo Mortensen
Filmde ya da dizide Mia Wallace (Ucuz Roman) karakterini kim canlandırdı?|Uma Thurman|Jim Carrey|Arnold Schwarzenegger|Chris Hemsworth
Filmde ya da dizide Deadpool karakterini kim canlandırdı?|Ryan Reynolds|Münir Özkul|Erdal Beşikçioğlu|Margot Robbie
Filmde ya da dizide Wonder Woman karakterini kim canlandırdı?|Gal Gadot|Christian Bale|Sadri Alışık|Hugh Jackman
Filmde ya da dizide Marty McFly karakterini kim canlandırdı?|Michael J. Fox|Laurence Fishburne|Scarlett Johansson|Tarık Akan
Filmde ya da dizide Truman Burbank karakterini kim canlandırdı?|Jim Carrey|Laurence Fishburne|Bruce Willis|Mark Hamill
Filmde ya da dizide Mary Poppins (1964) karakterini kim canlandırdı?|Julie Andrews|Halit Ergenç|Chris Hemsworth|Gal Gadot
Filmde ya da dizide Dorothy (Oz Büyücüsü) karakterini kim canlandırdı?|Judy Garland|Kıvanç Tatlıtuğ|Andy Serkis|Marlon Brando
Filmde ya da dizide Sinemanın ilk James Bond'u karakterini kim canlandırdı?|Sean Connery|Heath Ledger|Margot Robbie|Keanu Reeves
Filmde ya da dizide J. Robert Oppenheimer (2023) karakterini kim canlandırdı?|Cillian Murphy|Jim Carrey|Michael J. Fox|Viggo Mortensen
Filmde ya da dizide Barbie (2023) karakterini kim canlandırdı?|Margot Robbie|Joaquin Phoenix|Jim Carrey|Cem Yılmaz
Filmde ya da dizide Severus Snape karakterini kim canlandırdı?|Alan Rickman|Renée Zellweger|Carrie Fisher|Julie Andrews
Filmde ya da dizide Bridget Jones karakterini kim canlandırdı?|Renée Zellweger|Hugh Jackman|Scarlett Johansson|Orlando Bloom
Filmde ya da dizide Walter White karakterini kim canlandırdı?|Bryan Cranston|Kıvanç Tatlıtuğ|Uma Thurman|Marlon Brando
Filmde ya da dizide Sheldon Cooper karakterini kim canlandırdı?|Jim Parsons|Cem Yılmaz|Christian Bale|Sean Connery
Filmde ya da dizide Ross Geller karakterini kim canlandırdı?|David Schwimmer|Joaquin Phoenix|Robert Pattinson|Carrie-Anne Moss
Filmde ya da dizide Rachel Green karakterini kim canlandırdı?|Jennifer Aniston|Hugh Jackman|Russell Crowe|Jim Carrey
Filmde ya da dizide Tony Soprano karakterini kim canlandırdı?|James Gandolfini|Millie Bobby Brown|Engin Altan Düzyatan|Kate Winslet
Filmde ya da dizide Jon Snow karakterini kim canlandırdı?|Kit Harington|Robert De Niro|Gal Gadot|Heath Ledger
Filmde ya da dizide Daenerys Targaryen karakterini kim canlandırdı?|Emilia Clarke|İan McKellen|Bruce Willis|Tom Cruise
Filmde ya da dizide Tyrion Lannister karakterini kim canlandırdı?|Peter Dinklage|Tom Hanks|Bryan Cranston|Benedict Cumberbatch
Filmde ya da dizide Dr. Gregory House karakterini kim canlandırdı?|Hugh Laurie|Al Pacino|Michael J. Fox|Carrie Fisher
Filmde ya da dizide Eleven (Stranger Things) karakterini kim canlandırdı?|Millie Bobby Brown|Chris Hemsworth|Robert Pattinson|Tom Hanks
Filmde ya da dizide Sherlock (BBC dizisi) karakterini kim canlandırdı?|Benedict Cumberbatch|Hugh Jackman|Laurence Fishburne|Necati Şaşmaz
Filmde ya da dizide İnek Şaban karakterini kim canlandırdı?|Kemal Sunal|Şahan Gökbakar|Johnny Depp|Viggo Mortensen
Filmde ya da dizide Güdük Necmi karakterini kim canlandırdı?|Halit Akçatepe|Keanu Reeves|Millie Bobby Brown|Bryan Cranston
Filmde ya da dizide Damat Ferit karakterini kim canlandırdı?|Tarık Akan|Jim Carrey|Şahan Gökbakar|Renée Zellweger
Filmde ya da dizide Hafize Ana karakterini kim canlandırdı?|Adile Naşit|Kristen Stewart|Peter Dinklage|Russell Crowe
Filmde ya da dizide Mahmut Hoca karakterini kim canlandırdı?|Münir Özkul|Jennifer Lawrence|Halit Akçatepe|Viggo Mortensen
Filmde ya da dizide Arif (G.O.R.A.) karakterini kim canlandırdı?|Cem Yılmaz|Cillian Murphy|Robert De Niro|Daniel Radcliffe
Filmde ya da dizide Polat Alemdar karakterini kim canlandırdı?|Necati Şaşmaz|Münir Özkul|Emma Watson|Christian Bale
Filmde ya da dizide Behzat Ç. karakterini kim canlandırdı?|Erdal Beşikçioğlu|Alan Rickman|Carrie-Anne Moss|Sadri Alışık
Filmde ya da dizide Kanuni (Muhteşem Yüzyıl) karakterini kim canlandırdı?|Halit Ergenç|Robert Downey Jr.|Jim Carrey|Bruce Willis
Filmde ya da dizide Burhan Altıntop karakterini kim canlandırdı?|Engin Günaydın|Chris Hemsworth|Robert De Niro|Peter Dinklage
Filmde ya da dizide Recep İvedik karakterini kim canlandırdı?|Şahan Gökbakar|Alan Rickman|Tom Cruise|Erdal Beşikçioğlu
Filmde ya da dizide Ertuğrul Gazi (Diriliş) karakterini kim canlandırdı?|Engin Altan Düzyatan|Chris Evans|Joaquin Phoenix|İan McKellen
Filmde ya da dizide Bihter Ziyagil (2008) karakterini kim canlandırdı?|Beren Saat|Şahan Gökbakar|Jim Parsons|Keanu Reeves
Filmde ya da dizide Behlül (2008) karakterini kim canlandırdı?|Kıvanç Tatlıtuğ|Jim Parsons|Judy Garland|Renée Zellweger
Filmde ya da dizide Adnan Ziyagil (2008) karakterini kim canlandırdı?|Selçuk Yöntem|Laurence Fishburne|Judy Garland|John Travolta
Filmde ya da dizide Turist Ömer karakterini kim canlandırdı?|Sadri Alışık|Daniel Radcliffe|Gal Gadot|Selçuk Yöntem
Springfield kasabası hangi film ya da dizidendir?|Simpsonlar|Buz Devri|Geleceğe Dönüş|Ratatuy
Wakanda hangi film ya da dizidendir?|Kara Panter|La Casa de Papel|Ratatuy|101 Dalmaçyalı
Pandora gezegeni hangi film ya da dizidendir?|Avatar|Geleceğe Dönüş|Breaking Bad|Olağan Şüpheliler
Westeros hangi film ya da dizidendir?|Game of Thrones|La Casa de Papel|Squid Game|Oyuncak Hikâyesi
Tatooine gezegeni hangi film ya da dizidendir?|Yıldız Savaşları|Cinnet|Peaky Blinders|101 Dalmaçyalı
Simba hangi film ya da dizidendir?|Aslan Kral|Breaking Bad|Matrix|Buz Devri
Şerif Woody hangi film ya da dizidendir?|Oyuncak Hikâyesi|Squid Game|La Casa de Papel|Stranger Things
Elsa hangi film ya da dizidendir?|Karlar Ülkesi|Kara Panter|Simpsonlar|The Office
Aşçı fare Remy hangi film ya da dizidendir?|Ratatuy|Aslan Kral|Kara Panter|Çılgın Hırsız
Şimşek McQueen hangi film ya da dizidendir?|Arabalar|Peaky Blinders|Breaking Bad|Yeni Hayat
Sulley ve Mike hangi film ya da dizidendir?|Sevimli Canavarlar|Squid Game|Karlar Ülkesi|Sapık
HAL 9000 hangi film ya da dizidendir?|2001: Uzay Macerası|Olağan Şüpheliler|Buz Devri|Squid Game
Wilson adlı voleybol topu hangi film ya da dizidendir?|Yeni Hayat|Kara Panter|2001: Uzay Macerası|Cinnet
Overlook Oteli hangi film ya da dizidendir?|Cinnet|Kara Panter|Stranger Things|Matrix
Hawkins kasabası hangi film ya da dizidendir?|Stranger Things|2001: Uzay Macerası|Simpsonlar|Sapık
Dunder Mifflin şirketi hangi film ya da dizidendir?|The Office|Olağan Şüpheliler|Simpsonlar|Dövüş Kulübü
Los Pollos Hermanos hangi film ya da dizidendir?|Breaking Bad|Dövüş Kulübü|Stranger Things|Game of Thrones
Bates Moteli hangi film ya da dizidendir?|Sapık|Karlar Ülkesi|Terminatör|Stranger Things
Skynet hangi film ya da dizidendir?|Terminatör|Matrix|Ratatuy|Stranger Things
Tyler Durden hangi film ya da dizidendir?|Dövüş Kulübü|Kara Panter|Breaking Bad|Avatar
Keyser Söze hangi film ya da dizidendir?|Olağan Şüpheliler|Karlar Ülkesi|Arabalar|101 Dalmaçyalı
Ursula hangi film ya da dizidendir?|Küçük Deniz Kızı|101 Dalmaçyalı|Ratatuy|La Casa de Papel
Cruella de Vil hangi film ya da dizidendir?|101 Dalmaçyalı|Buz Devri|Sapık|Stranger Things
DeLorean zaman makinesi hangi film ya da dizidendir?|Geleceğe Dönüş|Çılgın Hırsız|101 Dalmaçyalı|Oyuncak Hikâyesi
Minyonlar hangi film ya da dizidendir?|Çılgın Hırsız|Geleceğe Dönüş|Simpsonlar|Yıldız Savaşları
Toothless adlı ejderha hangi film ya da dizidendir?|Ejderhanı Nasıl Eğitirsin|Küçük Deniz Kızı|Buz Devri|Aslan Kral
Scrat adlı sincap hangi film ya da dizidendir?|Buz Devri|Dövüş Kulübü|The Office|La Casa de Papel
Kırmızı ve mavi hap hangi film ya da dizidendir?|Matrix|Karlar Ülkesi|Ejderhanı Nasıl Eğitirsin|Game of Thrones
Professor (Álvaro Morte) hangi film ya da dizidendir?|La Casa de Papel|Olağan Şüpheliler|Ratatuy|Breaking Bad
Yeşil ışık kırmızı ışık oynatan dev bebek hangi film ya da dizidendir?|Squid Game|Matrix|Karlar Ülkesi|Yeni Hayat
Shelby ailesi hangi film ya da dizidendir?|Peaky Blinders|Matrix|Olağan Şüpheliler|Ratatuy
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
Serena Williams hangi sporun ünlü adıdır?|tenis|atletizm|basketbol|judo
Rafael Nadal hangi sporun ünlü adıdır?|tenis|yelken|satranç|karma dövüş sanatları
Rory McIlroy hangi sporun ünlü adıdır?|golf|tenis|atletizm|kaya tırmanışı
Mike Tyson hangi sporun ünlü adıdır?|boks|ralli|beyzbol|buz hokeyi
Bobby Fischer hangi sporun ünlü adıdır?|satranç|futbol|güreş|hentbol
Lewis Hamilton hangi sporun ünlü adıdır?|Formula 1|satranç|jimnastik|tenis
Ayrton Senna hangi sporun ünlü adıdır?|Formula 1|karma dövüş sanatları|buz hokeyi|tenis
Eddy Merckx hangi sporun ünlü adıdır?|bisiklet|tenis|ralli|güreş
Simone Biles hangi sporun ünlü adıdır?|jimnastik|satranç|kayak|güreş
Alexander Ovechkin hangi sporun ünlü adıdır?|buz hokeyi|masa tenisi|güreş|dart
Joe DiMaggio hangi sporun ünlü adıdır?|beyzbol|boks|futbol|jimnastik
Patrick Mahomes hangi sporun ünlü adıdır?|Amerikan futbolu|sırıkla atlama|basketbol|voleybol
Taha Akgül hangi sporun ünlü adıdır?|güreş|kürek|Formula 1|bisiklet
Naim Süleymanoğlu hangi sporun ünlü adıdır?|halter|tenis|yüzme|futbol
Ronnie O'Sullivan hangi sporun ünlü adıdır?|snooker|Amerikan futbolu|kayak|motosiklet yarışı
Toprak Razgatlıoğlu hangi sporun ünlü adıdır?|motosiklet yarışı|biatlon|boks|yelken
Zehra Güneş hangi sporun ünlü adıdır?|voleybol|kriket|halter|kaya tırmanışı
Alperen Şengün hangi sporun ünlü adıdır?|basketbol|masa tenisi|buz hokeyi|judo
Michael Jordan hangi sporun ünlü adıdır?|basketbol|ralli|atletizm|artistik patinaj
Lionel Messi hangi sporun ünlü adıdır?|futbol|halter|sırıkla atlama|motosiklet yarışı
Nur Tatar hangi sporun ünlü adıdır?|tekvando|sırıkla atlama|boks|artistik patinaj
Marc Márquez hangi sporun ünlü adıdır?|motosiklet yarışı|yelken|tenis|judo
Gabriel Medina hangi sporun ünlü adıdır?|sörf|motosiklet yarışı|Amerikan futbolu|karma dövüş sanatları
Jonny Wilkinson hangi sporun ünlü adıdır?|ragbi|biatlon|kayak|yüzme
Shane Warne hangi sporun ünlü adıdır?|kriket|Amerikan futbolu|ralli|hentbol
Jan-Ove Waldner hangi sporun ünlü adıdır?|masa tenisi|ralli|voleybol|motosiklet yarışı
Yasuhiro Yamashita hangi sporun ünlü adıdır?|judo|biatlon|güreş|buz hokeyi
Mikaela Shiffrin hangi sporun ünlü adıdır?|kayak|artistik patinaj|golf|yüzme
Yuzuru Hanyu hangi sporun ünlü adıdır?|artistik patinaj|tekvando|sörf|atletizm
Tom Daley hangi sporun ünlü adıdır?|tramplen atlama|jimnastik|masa tenisi|judo
Colin McRae hangi sporun ünlü adıdır?|ralli|sırıkla atlama|kaya tırmanışı|kriket
Ferhat Arıcan hangi sporun ünlü adıdır?|jimnastik|voleybol|kriket|dart
Buse Naz Çakıroğlu hangi sporun ünlü adıdır?|boks|ralli|yüzme|kaya tırmanışı
Mahmut Demir hangi sporun ünlü adıdır?|güreş|futbol|ragbi|bisiklet
Mo Farah hangi sporun ünlü adıdır?|atletizm|jimnastik|Formula 1|futbol
Armand Duplantis hangi sporun ünlü adıdır?|sırıkla atlama|sörf|basketbol|hentbol
Ramil Guliyev hangi sporun ünlü adıdır?|atletizm|artistik patinaj|satranç|tekvando
Katie Ledecky hangi sporun ünlü adıdır?|yüzme|kürek|yelken|dart
Conor McGregor hangi sporun ünlü adıdır?|karma dövüş sanatları|basketbol|Formula 1|Amerikan futbolu
Khabib Nurmagomedov hangi sporun ünlü adıdır?|karma dövüş sanatları|basketbol|kayak|voleybol
Luke Littler hangi sporun ünlü adıdır?|dart|atletizm|ralli|Formula 1
Michael van Gerwen hangi sporun ünlü adıdır?|dart|boks|Formula 1|kaykay
Alex Honnold hangi sporun ünlü adıdır?|kaya tırmanışı|artistik patinaj|sırıkla atlama|Formula 1
Rodney Mullen hangi sporun ünlü adıdır?|kaykay|beyzbol|tramplen atlama|Amerikan futbolu
Ole Einar Bjørndalen hangi sporun ünlü adıdır?|biatlon|tramplen atlama|motosiklet yarışı|sırıkla atlama
Mikkel Hansen hangi sporun ünlü adıdır?|hentbol|basketbol|tenis|kaykay
Karch Kiraly hangi sporun ünlü adıdır?|voleybol|ralli|kürek|halter
Steve Redgrave hangi sporun ünlü adıdır?|kürek|tramplen atlama|voleybol|bisiklet
Ben Ainslie hangi sporun ünlü adıdır?|yelken|karma dövüş sanatları|basketbol|satranç
Şeref Eroğlu hangi sporun ünlü adıdır?|güreş|jimnastik|satranç|atletizm
Porto hangi ülkenin futbol kulübüdür?|Portekiz|Kazakistan|Şili|Uruguay
Galatasaray hangi ülkenin futbol kulübüdür?|Türkiye|Norveç|Hollanda|Danimarka
Olympiakos hangi ülkenin futbol kulübüdür?|Yunanistan|Uruguay|Polonya|Mısır
Dinamo Zagreb hangi ülkenin futbol kulübüdür?|Hırvatistan|Fas|Meksika|Kazakistan
Basel hangi ülkenin futbol kulübüdür?|İsviçre|Galler|Bulgaristan|Portekiz
Rosenborg hangi ülkenin futbol kulübüdür?|Norveç|İsviçre|Meksika|ABD
Malmö hangi ülkenin futbol kulübüdür?|İsveç|Meksika|Hırvatistan|Uruguay
Kopenhag hangi ülkenin futbol kulübüdür?|Danimarka|Finlandiya|Sırbistan|ABD
Club Brugge hangi ülkenin futbol kulübüdür?|Belçika|Kolombiya|İsveç|Arjantin
PSV Eindhoven hangi ülkenin futbol kulübüdür?|Hollanda|Şili|Galler|Rusya
Rangers hangi ülkenin futbol kulübüdür?|İskoçya|Yunanistan|Romanya|Sırbistan
Sparta Prag hangi ülkenin futbol kulübüdür?|Çekya|Rusya|Güney Afrika|Portekiz
Legia Varşova hangi ülkenin futbol kulübüdür?|Polonya|Rusya|Romanya|Finlandiya
Rapid Wien hangi ülkenin futbol kulübüdür?|Avusturya|İsveç|Norveç|Sırbistan
Dinamo Kiev hangi ülkenin futbol kulübüdür?|Ukrayna|İsrail|Azerbaycan|Norveç
CSKA Moskova hangi ülkenin futbol kulübüdür?|Rusya|Kazakistan|Suudi Arabistan|Katar
CFR Cluj hangi ülkenin futbol kulübüdür?|Romanya|Azerbaycan|Avusturya|Mısır
Partizan hangi ülkenin futbol kulübüdür?|Sırbistan|Azerbaycan|Türkiye|Portekiz
Ludogorets hangi ülkenin futbol kulübüdür?|Bulgaristan|Yunanistan|Portekiz|Suudi Arabistan
Karabağ hangi ülkenin futbol kulübüdür?|Azerbaycan|Portekiz|Hollanda|Finlandiya
Sheriff Tiraspol hangi ülkenin futbol kulübüdür?|Moldova|Ukrayna|Galler|Mısır
Maccabi Haifa hangi ülkenin futbol kulübüdür?|İsrail|Romanya|Bulgaristan|Galler
HJK hangi ülkenin futbol kulübüdür?|Finlandiya|Meksika|Romanya|İskoçya
River Plate hangi ülkenin futbol kulübüdür?|Arjantin|Ukrayna|Mısır|İsveç
Corinthians hangi ülkenin futbol kulübüdür?|Brezilya|Bulgaristan|Katar|Türkiye
Peñarol hangi ülkenin futbol kulübüdür?|Uruguay|Güney Afrika|Avusturya|Romanya
Colo-Colo hangi ülkenin futbol kulübüdür?|Şili|Bulgaristan|Güney Afrika|Rusya
América de Cali hangi ülkenin futbol kulübüdür?|Kolombiya|Norveç|Arjantin|Moldova
El Hilal hangi ülkenin futbol kulübüdür?|Suudi Arabistan|Kolombiya|Norveç|Yunanistan
Zamalek hangi ülkenin futbol kulübüdür?|Mısır|İsveç|Japonya|Şili
Kaizer Chiefs hangi ülkenin futbol kulübüdür?|Güney Afrika|Moldova|İskoçya|Brezilya
Urawa Red Diamonds hangi ülkenin futbol kulübüdür?|Japonya|ABD|Danimarka|Mısır
LA Galaxy hangi ülkenin futbol kulübüdür?|ABD|Rusya|Tunus|Yunanistan
Club América hangi ülkenin futbol kulübüdür?|Meksika|Norveç|Suudi Arabistan|Katar
Astana hangi ülkenin futbol kulübüdür?|Kazakistan|Avusturya|Meksika|Arjantin
Al Sadd hangi ülkenin futbol kulübüdür?|Katar|Kazakistan|Uruguay|Norveç
Wydad hangi ülkenin futbol kulübüdür?|Fas|Danimarka|İskoçya|İsviçre
Espérance hangi ülkenin futbol kulübüdür?|Tunus|Portekiz|Galler|Şili
New Saints hangi ülkenin futbol kulübüdür?|Galler|Yunanistan|Şili|Meksika
Bodø/Glimt hangi ülkenin futbol kulübüdür?|Norveç|Moldova|Bulgaristan|Sırbistan
Lakabı "Gök Mavililer (Azzurri)" olan millî futbol takımı hangi ülkenindir?|İtalya|Hollanda|Almanya|Kamerun
Lakabı "Kırmızı Öfke (La Roja)" olan millî futbol takımı hangi ülkenindir?|İspanya|Kamerun|Gana|Senegal
Lakabı "Üç Aslanlar" olan millî futbol takımı hangi ülkenindir?|İngiltere|Arjantin|Güney Afrika|İskoçya
Lakabı "Horozlar" olan millî futbol takımı hangi ülkenindir?|Fransa|Almanya|Japonya|Avustralya
Lakabı "Portakallar" olan millî futbol takımı hangi ülkenindir?|Hollanda|Hırvatistan|Güney Afrika|Gana
Lakabı "Bizim Çocuklar" olan millî futbol takımı hangi ülkenindir?|Türkiye|Gana|Fildişi Sahili|İngiltere
Lakabı "Kırmızı Şeytanlar" olan millî futbol takımı hangi ülkenindir?|Belçika|Hırvatistan|Fas|İspanya
Lakabı "Samba takımı (Seleção)" olan millî futbol takımı hangi ülkenindir?|Brezilya|Hollanda|Güney Afrika|Belçika
Lakabı "Mavi-beyazlılar (Albiceleste)" olan millî futbol takımı hangi ülkenindir?|Arjantin|İspanya|Galler|Türkiye
Lakabı "Ateşliler (Vatreni)" olan millî futbol takımı hangi ülkenindir?|Hırvatistan|Fransa|Japonya|İspanya
Lakabı "Panzerler" olan millî futbol takımı hangi ülkenindir?|Almanya|Brezilya|Gana|Nijerya
Lakabı "Aslanlar (Teranga)" olan millî futbol takımı hangi ülkenindir?|Senegal|Hırvatistan|Galler|Belçika
Lakabı "Süper Kartallar" olan millî futbol takımı hangi ülkenindir?|Nijerya|İskoçya|Kamerun|Fildişi Sahili
Lakabı "Yılmaz Aslanlar" olan millî futbol takımı hangi ülkenindir?|Kamerun|Hırvatistan|Brezilya|Almanya
Lakabı "Filler" olan millî futbol takımı hangi ülkenindir?|Fildişi Sahili|İtalya|Hollanda|Arjantin
Lakabı "Atlas Aslanları" olan millî futbol takımı hangi ülkenindir?|Fas|Mısır|Galler|Almanya
Lakabı "Kara Yıldızlar" olan millî futbol takımı hangi ülkenindir?|Gana|Hollanda|Güney Afrika|Kamerun
Lakabı "Bafana Bafana" olan millî futbol takımı hangi ülkenindir?|Güney Afrika|Fildişi Sahili|İngiltere|Belçika
Lakabı "Socceroos" olan millî futbol takımı hangi ülkenindir?|Avustralya|İskoçya|İtalya|Japonya
Lakabı "Firavunlar" olan millî futbol takımı hangi ülkenindir?|Mısır|Galler|Fildişi Sahili|Arjantin
Lakabı "Mavi Samuraylar" olan millî futbol takımı hangi ülkenindir?|Japonya|Güney Afrika|Almanya|Türkiye
Lakabı "Ejderhalar" olan millî futbol takımı hangi ülkenindir?|Galler|Brezilya|İngiltere|Hollanda
Lakabı "Tartan Ordusu" olan millî futbol takımı hangi ülkenindir?|İskoçya|Kamerun|İngiltere|Avustralya
Karşıyaka hangi Türk şehrinin futbol takımıdır?|İzmir|Rize|Hatay|İstanbul
Altay hangi Türk şehrinin futbol takımıdır?|İzmir|Diyarbakır|Bursa|Kocaeli
Başakşehir hangi Türk şehrinin futbol takımıdır?|İstanbul|Muğla|Samsun|Trabzon
Kasımpaşa hangi Türk şehrinin futbol takımıdır?|İstanbul|Mersin|Hatay|Bursa
Beşiktaş hangi Türk şehrinin futbol takımıdır?|İstanbul|Muğla|İzmir|Hatay
1461 adlı kulüp hangi Türk şehrinin futbol takımıdır?|Trabzon|Bursa|Hatay|İstanbul
Akhisarspor hangi Türk şehrinin futbol takımıdır?|Manisa|İstanbul|Hatay|Samsun
Alanyaspor hangi Türk şehrinin futbol takımıdır?|Antalya|Balıkesir|Bursa|Diyarbakır
İskenderunspor hangi Türk şehrinin futbol takımıdır?|Hatay|Rize|Manisa|Mersin
Bandırmaspor hangi Türk şehrinin futbol takımıdır?|Balıkesir|Mersin|Antalya|Samsun
Çarşambaspor hangi Türk şehrinin futbol takımıdır?|Samsun|Bursa|İstanbul|İzmir
Nazillispor hangi Türk şehrinin futbol takımıdır?|Aydın|Muğla|Manisa|İstanbul
Tarsus İdman Yurdu hangi Türk şehrinin futbol takımıdır?|Mersin|Bursa|İzmir|Hatay
Fethiyespor hangi Türk şehrinin futbol takımıdır?|Muğla|Samsun|İzmir|Mersin
İnegölspor hangi Türk şehrinin futbol takımıdır?|Bursa|İstanbul|İzmir|Rize
Gebzespor hangi Türk şehrinin futbol takımıdır?|Kocaeli|Bursa|İstanbul|Antalya
Karacabey Belediyespor hangi Türk şehrinin futbol takımıdır?|Bursa|Trabzon|İstanbul|Hatay
Pazarspor hangi Türk şehrinin futbol takımıdır?|Rize|Antalya|Manisa|Mersin
Amedspor hangi Türk şehrinin futbol takımıdır?|Diyarbakır|Samsun|Kocaeli|Manisa
Emirates Stadyumu hangi futbol takımının sahasıdır?|Arsenal|Wolverhampton|Bayer Leverkusen|Porto
Etihad Stadyumu hangi futbol takımının sahasıdır?|Manchester City|Atlético Madrid|Napoli|Fenerbahçe
Johan Cruijff Arena hangi futbol takımının sahasıdır?|Ajax|Napoli|Leeds United|Crystal Palace
Ibrox hangi futbol takımının sahasıdır?|Rangers|Porto|Everton|Athletic Bilbao
Philippsstadion hangi futbol takımının sahasıdır?|PSV Eindhoven|Napoli|Atlético Madrid|Porto
Do Dragão hangi futbol takımının sahasıdır?|Porto|Rangers|Fenerbahçe|Athletic Bilbao
José Alvalade hangi futbol takımının sahasıdır?|Sporting Lizbon|Athletic Bilbao|Bayer Leverkusen|Rangers
Vélodrome hangi futbol takımının sahasıdır?|Marsilya|Athletic Bilbao|Crystal Palace|Fenerbahçe
San Mamés hangi futbol takımının sahasıdır?|Athletic Bilbao|Galatasaray|Crystal Palace|Wolverhampton
Metropolitano hangi futbol takımının sahasıdır?|Atlético Madrid|Sporting Lizbon|Porto|Juventus
Craven Cottage hangi futbol takımının sahasıdır?|Fulham|PSV Eindhoven|Rangers|Marsilya
Goodison Park (2025'e dek) hangi futbol takımının sahasıdır?|Everton|Leeds United|Napoli|Fenerbahçe
Elland Road hangi futbol takımının sahasıdır?|Leeds United|Ajax|Fenerbahçe|Marsilya
Selhurst Park hangi futbol takımının sahasıdır?|Crystal Palace|Bayer Leverkusen|Juventus|Marsilya
BayArena hangi futbol takımının sahasıdır?|Bayer Leverkusen|Sporting Lizbon|Fulham|Arsenal
Rams Park hangi futbol takımının sahasıdır?|Galatasaray|Everton|Rangers|Juventus
Şükrü Saracoğlu hangi futbol takımının sahasıdır?|Fenerbahçe|Wolverhampton|Leeds United|Porto
Allianz Stadium (Torino) hangi futbol takımının sahasıdır?|Juventus|Atlético Madrid|Leeds United|Crystal Palace
Molineux hangi futbol takımının sahasıdır?|Wolverhampton|Fenerbahçe|Ajax|PSV Eindhoven
Diego Armando Maradona Stadı hangi futbol takımının sahasıdır?|Napoli|Wolverhampton|Everton|Marsilya
"Triple-double" hangi sporla ilgilidir?|basketbol|snowboard|yüzme|jimnastik
"Lob ve drop shot" hangi sporla ilgilidir?|tenis|golf|Amerikan futbolu|binicilik
"Hole in one" hangi sporla ilgilidir?|golf|atlı cirit|akarsu sporu|tenis
"Knockout" hangi sporla ilgilidir?|boks|masa tenisi|kürek|futbol
"Şah mat" hangi sporla ilgilidir?|satranç|Amerikan futbolu|curling|masa tenisi
"DRS kanadı" hangi sporla ilgilidir?|Formula 1|paraşüt|tenis|atletizm
"Grand slam vuruşu ve inning" hangi sporla ilgilidir?|beyzbol|Formula 1|futbol|atlı cirit
"Field goal" hangi sporla ilgilidir?|Amerikan futbolu|kayakla atlama|kürek|tenis
"Köprüye gelmek ve künde" hangi sporla ilgilidir?|güreş|kürek|kayakla atlama|hentbol
"Barfiks ve halka aleti" hangi sporla ilgilidir?|jimnastik|Formula 1|boks|curling
"Telemark inişi" hangi sporla ilgilidir?|kayakla atlama|atletizm|eskrim|hentbol
"Taç atışı" hangi sporla ilgilidir?|futbol|beyzbol|boks|basketbol
"Pivot ve yedi metre atışı" hangi sporla ilgilidir?|hentbol|snowboard|Formula 1|güreş
"Kesme servis ve küçük raket" hangi sporla ilgilidir?|masa tenisi|pist bisikleti|atlı cirit|kürek
"Süpürücü ve taş" hangi sporla ilgilidir?|curling|kürek|Amerikan futbolu|yüzme
"Flöre" hangi sporla ilgilidir?|eskrim|yağlı güreş|masa tenisi|yüzme
"Dan ve kumite" hangi sporla ilgilidir?|karate|tenis|beyzbol|güreş
"Keirin yarışı" hangi sporla ilgilidir?|pist bisikleti|beyzbol|binicilik|karate
"Engel atlama (atla)" hangi sporla ilgilidir?|binicilik|okçuluk|yüzme|atletizm
"Bayrak yarışı" hangi sporla ilgilidir?|atletizm|kürek|tenis|satranç
"Kurbağalama" hangi sporla ilgilidir?|yüzme|golf|masa tenisi|curling
"Dümenci ve sekiz tek" hangi sporla ilgilidir?|kürek|yüzme|tenis|karate
"Rafting botu" hangi sporla ilgilidir?|akarsu sporu|güreş|basketbol|binicilik
"Yamaç uçuşu" hangi sporla ilgilidir?|paraşüt|binicilik|akarsu sporu|masa tenisi
"Kemankeş ve menzil" hangi sporla ilgilidir?|okçuluk|hentbol|jimnastik|kayakla atlama
"Peşrev ve kispet" hangi sporla ilgilidir?|yağlı güreş|boks|Formula 1|atletizm
"Cirit değneği" hangi sporla ilgilidir?|atlı cirit|yağlı güreş|akarsu sporu|jimnastik
"Halfpipe" hangi sporla ilgilidir?|snowboard|curling|akarsu sporu|masa tenisi
Monza pisti ya da yarışı hangi ülkededir?|İtalya|Avusturya|Avustralya|Macaristan
Silverstone pisti ya da yarışı hangi ülkededir?|İngiltere|Singapur|Belçika|Hollanda
Spa-Francorchamps pisti ya da yarışı hangi ülkededir?|Belçika|Macaristan|Brezilya|Japonya
Suzuka pisti ya da yarışı hangi ülkededir?|Japonya|Macaristan|Hollanda|Belçika
Interlagos pisti ya da yarışı hangi ülkededir?|Brezilya|Singapur|Kanada|ABD
Zandvoort pisti ya da yarışı hangi ülkededir?|Hollanda|Singapur|Avusturya|İngiltere
Hungaroring pisti ya da yarışı hangi ülkededir?|Macaristan|İtalya|Singapur|Kanada
Hockenheim pisti ya da yarışı hangi ülkededir?|Almanya|Avustralya|Birleşik Arap Emirlikleri|Singapur
Marina Bay pisti ya da yarışı hangi ülkededir?|Singapur|İtalya|Japonya|Belçika
Gilles Villeneuve pisti pisti ya da yarışı hangi ülkededir?|Kanada|Singapur|Hollanda|ABD
Red Bull Ring pisti ya da yarışı hangi ülkededir?|Avusturya|Avustralya|Japonya|Kanada
Le Mans 24 Saat pisti ya da yarışı hangi ülkededir?|Fransa|Birleşik Arap Emirlikleri|Hollanda|Almanya
Indianapolis 500 pisti ya da yarışı hangi ülkededir?|ABD|Kanada|Birleşik Arap Emirlikleri|Avustralya
Albert Park pisti ya da yarışı hangi ülkededir?|Avustralya|Hollanda|Birleşik Arap Emirlikleri|Kanada
Yas Marina pisti ya da yarışı hangi ülkededir?|Birleşik Arap Emirlikleri|İtalya|Macaristan|Singapur
Yağlı güreşin en ünlü şenliği Kırkpınar hangi ilimizde yapılır?|Edirne|Bursa|Antalya|Balıkesir
"Vuelta" adlı bisiklet turu hangi ülkenindir?|İspanya|İtalya|Portekiz|Belçika
Türkiye 2002 Dünya Kupası'nı kaçıncı bitirdi?|üçüncü/3|dördüncü|ikinci|beşinci
"Tanrı'nın eli" golünü atan futbolcu kimdir?|Diego Maradona/Maradona|Pelé|Zico|Lionel Messi
2006 Dünya Kupası finalinde Materazzi'ye kafa atan futbolcu kimdir?|Zinedine Zidane/Zidane|Thierry Henry|Patrick Vieira|Franck Ribéry
Filenin Sultanları hangi sporun millî takımıdır?|voleybol|basketbol|hentbol|tenis
12 Dev Adam hangi sporun millî takımıdır?|basketbol|futbol|güreş|voleybol
Bir futbol maçında uzatmasız süre kaç dakikadır?|90|80|100|120
Basketbolda uzak mesafe çizgisinin gerisinden atılan basket kaç sayıdır?|3|2|4|1
"Kelebek gibi uçar, arı gibi sokarım" sözüyle ya da lakabıyla anılan sporcu kimdir?|Muhammed Ali|Metin Oktay|Usain Bolt|Pelé
"His Airness" sözüyle ya da lakabıyla anılan sporcu kimdir?|Michael Jordan|Fatih Terim|Franz Beckenbauer|Metin Oktay
"Kara İnci" sözüyle ya da lakabıyla anılan sporcu kimdir?|Pelé|Michael Jordan|Cristiano Ronaldo|Franz Beckenbauer
"CR7" sözüyle ya da lakabıyla anılan sporcu kimdir?|Cristiano Ronaldo|Franz Beckenbauer|Fatih Terim|Ronaldo Nazário
"Şimşek (en hızlı insan)" sözüyle ya da lakabıyla anılan sporcu kimdir?|Usain Bolt|Franz Beckenbauer|Michael Jordan|Fatih Terim
"Taçsız Kral" sözüyle ya da lakabıyla anılan sporcu kimdir?|Metin Oktay|Michael Jordan|Pelé|Kobe Bryant
"Kaiser" sözüyle ya da lakabıyla anılan sporcu kimdir?|Franz Beckenbauer|Michael Jordan|Muhammed Ali|Fatih Terim
"Fenomen" sözüyle ya da lakabıyla anılan sporcu kimdir?|Ronaldo Nazário|Fatih Terim|Pelé|Franz Beckenbauer
"Kara Mamba" sözüyle ya da lakabıyla anılan sporcu kimdir?|Kobe Bryant|Cristiano Ronaldo|Rafael Nadal|Ronaldo Nazário
"Toprak kortun kralı" sözüyle ya da lakabıyla anılan sporcu kimdir?|Rafael Nadal|Franz Beckenbauer|Pelé|Ronaldo Nazário
"İmparator (Türk teknik adam)" sözüyle ya da lakabıyla anılan sporcu kimdir?|Fatih Terim|Usain Bolt|Franz Beckenbauer|Pelé
Tiger Woods hangi spor dalıyla tanınır?|golf|voleybol|badminton|yüzme
Usain Bolt hangi spor dalıyla tanınır?|atletizm|satranç|kriket|buz hokeyi
Michael Phelps hangi spor dalıyla tanınır?|yüzme|tenis|ragbi|masa tenisi
Roger Federer hangi spor dalıyla tanınır?|tenis|kaykay|judo|ralli
Muhammed Ali hangi spor dalıyla tanınır?|boks|buz hokeyi|kayak|bilardo
Garry Kasparov hangi spor dalıyla tanınır?|satranç|motosiklet yarışı|badminton|basketbol
Michael Schumacher hangi spor dalıyla tanınır?|Formula 1|atletizm|ragbi|judo
Lance Armstrong hangi spor dalıyla tanınır?|bisiklet|tekvando|jimnastik|golf
Nadia Comăneci hangi spor dalıyla tanınır?|jimnastik|kriket|Amerikan futbolu|dart
Wayne Gretzky hangi spor dalıyla tanınır?|buz hokeyi|ragbi|badminton|halter
Babe Ruth hangi spor dalıyla tanınır?|beyzbol|kayak|masa tenisi|motosiklet yarışı
Tom Brady hangi spor dalıyla tanınır?|Amerikan futbolu|masa tenisi|badminton|ragbi
Hamza Yerlikaya hangi spor dalıyla tanınır?|güreş|serbest dalış|judo|bilardo
Halil Mutlu hangi spor dalıyla tanınır?|halter|sörf|Formula 1|dart
Semih Saygıner hangi spor dalıyla tanınır?|bilardo|halter|motosiklet yarışı|atletizm
Tony Hawk hangi spor dalıyla tanınır?|kaykay|Formula 1|kriket|tramplen atlama
Kenan Sofuoğlu hangi spor dalıyla tanınır?|motosiklet yarışı|kayak|okçuluk|masa tenisi
Mete Gazoz hangi spor dalıyla tanınır?|okçuluk|atletizm|bisiklet|voleybol
Yusuf Dikeç hangi spor dalıyla tanınır?|atıcılık|snowboard|tramplen atlama|sumo
Eda Erdem hangi spor dalıyla tanınır?|voleybol|güreş|basketbol|jimnastik
Hidayet Türkoğlu hangi spor dalıyla tanınır?|basketbol|serbest dalış|buz hokeyi|masa tenisi
Servet Tazegül hangi spor dalıyla tanınır?|tekvando|atletizm|beyzbol|artistik patinaj
Valentino Rossi hangi spor dalıyla tanınır?|motosiklet yarışı|atıcılık|satranç|snowboard
Kelly Slater hangi spor dalıyla tanınır?|sörf|sumo|halter|bisiklet
Shaun White hangi spor dalıyla tanınır?|snowboard|badminton|ralli|halter
Lin Dan hangi spor dalıyla tanınır?|badminton|satranç|yüzme|atletizm
Jonah Lomu hangi spor dalıyla tanınır?|ragbi|sumo|artistik patinaj|tramplen atlama
Sachin Tendulkar hangi spor dalıyla tanınır?|kriket|serbest dalış|ragbi|atletizm
Ma Long hangi spor dalıyla tanınır?|masa tenisi|bilardo|judo|güreş
Teddy Riner hangi spor dalıyla tanınır?|judo|dart|ragbi|atıcılık
Lindsey Vonn hangi spor dalıyla tanınır?|kayak|atıcılık|Amerikan futbolu|badminton
Katarina Witt hangi spor dalıyla tanınır?|artistik patinaj|satranç|atletizm|jimnastik
Greg Louganis hangi spor dalıyla tanınır?|tramplen atlama|artistik patinaj|satranç|motosiklet yarışı
Şahika Ercümen hangi spor dalıyla tanınır?|serbest dalış|satranç|boks|kayak
Sébastien Loeb hangi spor dalıyla tanınır?|ralli|tekvando|masa tenisi|bisiklet
İbrahim Çolak hangi spor dalıyla tanınır?|jimnastik|voleybol|sörf|tenis
Busenaz Sürmeneli hangi spor dalıyla tanınır?|boks|buz hokeyi|ragbi|golf
Rıza Kayaalp hangi spor dalıyla tanınır?|güreş|judo|bisiklet|ragbi
Hakuhō hangi spor dalıyla tanınır?|sumo|kriket|jimnastik|snowboard
Phil Taylor hangi spor dalıyla tanınır?|dart|sörf|basketbol|kriket
Magnus Carlsen hangi spor dalıyla tanınır?|satranç|tramplen atlama|badminton|motosiklet yarışı
Süreyya Ayhan hangi spor dalıyla tanınır?|atletizm|Amerikan futbolu|yüzme|boks
"Smaç ve libero" terimi hangi spor dalında kullanılır?|voleybol|satranç|halter|kaykay
"Ribaunt" terimi hangi spor dalında kullanılır?|basketbol|bisiklet|yelken|güreş
"Ofsayt" terimi hangi spor dalında kullanılır?|futbol|buz hokeyi|tenis|binicilik
"Çift hata" terimi hangi spor dalında kullanılır?|tenis|halter|atletizm|boks
"Birdie" terimi hangi spor dalında kullanılır?|golf|halter|güreş|binicilik
"Strike ve spare" terimi hangi spor dalında kullanılır?|bowling|bilardo|badminton|atletizm
"Touchdown" terimi hangi spor dalında kullanılır?|Amerikan futbolu|dart|boks|kaya tırmanışı
"Home run" terimi hangi spor dalında kullanılır?|beyzbol|halter|dart|basketbol
"Rok" terimi hangi spor dalında kullanılır?|satranç|güreş|sumo|halter
"Pit stop" terimi hangi spor dalında kullanılır?|Formula 1|Amerikan futbolu|badminton|eskrim
"Kroşe" terimi hangi spor dalında kullanılır?|boks|kayak|yüzme|satranç
"Koparma ve silkme" terimi hangi spor dalında kullanılır?|halter|güreş|bowling|kayak
"Tuş (sırtı yere değdirme)" terimi hangi spor dalında kullanılır?|güreş|halter|yelken|Amerikan futbolu
"İppon" terimi hangi spor dalında kullanılır?|judo|kayak|artistik patinaj|tenis
"Scrum" terimi hangi spor dalında kullanılır?|ragbi|basketbol|voleybol|tenis
"Wicket" terimi hangi spor dalında kullanılır?|kriket|yelken|eskrim|futbol
"Power play" terimi hangi spor dalında kullanılır?|buz hokeyi|kriket|tenis|ragbi
"Kulplu beygir" terimi hangi spor dalında kullanılır?|jimnastik|kano|ragbi|yüzme
"Slalom" terimi hangi spor dalında kullanılır?|kayak|boks|ragbi|buz hokeyi
"Axel" terimi hangi spor dalında kullanılır?|artistik patinaj|basketbol|golf|kriket
"Ollie" terimi hangi spor dalında kullanılır?|kaykay|tenis|artistik patinaj|buz hokeyi
"Karambol" terimi hangi spor dalında kullanılır?|bilardo|eskrim|tekvando|dart
"Epe" terimi hangi spor dalında kullanılır?|eskrim|yelken|buz hokeyi|golf
"Bullseye" terimi hangi spor dalında kullanılır?|dart|artistik patinaj|kano|futbol
"Kata" terimi hangi spor dalında kullanılır?|karate|kaya tırmanışı|tekvando|eskrim
"Peloton" terimi hangi spor dalında kullanılır?|bisiklet|halter|dart|futbol
"Dresaj" terimi hangi spor dalında kullanılır?|binicilik|dart|futbol|kayak
"Kelebek stil" terimi hangi spor dalında kullanılır?|yüzme|bisiklet|badminton|yelken
"Skif" terimi hangi spor dalında kullanılır?|kürek|sumo|kriket|tenis
"Çekiç atma" terimi hangi spor dalında kullanılır?|atletizm|bilardo|eskrim|sumo
"Spinnaker" terimi hangi spor dalında kullanılır?|yelken|artistik patinaj|kaykay|binicilik
"Mavaşi kuşağı" terimi hangi spor dalında kullanılır?|sumo|judo|buz hokeyi|kano
"Poomsae" terimi hangi spor dalında kullanılır?|tekvando|bowling|kaykay|badminton
"Bolder" terimi hangi spor dalında kullanılır?|kaya tırmanışı|buz hokeyi|kürek|güreş
"Eskimo dönüşü" terimi hangi spor dalında kullanılır?|kano|badminton|voleybol|bisiklet
"Tüylü top" terimi hangi spor dalında kullanılır?|badminton|kayak|jimnastik|bilardo
Juventus futbol kulübü hangi şehrin takımıdır?|Torino|Atina|Split|Berlin
Ajax futbol kulübü hangi şehrin takımıdır?|Amsterdam|Londra|İzmir|Arnhem
Everton futbol kulübü hangi şehrin takımıdır?|Liverpool|Budapeşte|Bergamo|Bükreş
Benfica futbol kulübü hangi şehrin takımıdır?|Lizbon|Atina|Rio de Janeiro|Berlin
Celtic futbol kulübü hangi şehrin takımıdır?|Glasgow|Bern|Rotterdam|Selanik
Feyenoord futbol kulübü hangi şehrin takımıdır?|Rotterdam|Sevilla|Barselona|Londra
Lazio futbol kulübü hangi şehrin takımıdır?|Roma|Liverpool|Londra|Lizbon
Boca Juniors futbol kulübü hangi şehrin takımıdır?|Buenos Aires|Torino|Atina|Londra
Flamengo futbol kulübü hangi şehrin takımıdır?|Rio de Janeiro|Donetsk|Birmingham|Ankara
Arsenal futbol kulübü hangi şehrin takımıdır?|Londra|Brüksel|Bergamo|Bern
Espanyol futbol kulübü hangi şehrin takımıdır?|Barselona|Berlin|Londra|Ankara
Sampdoria futbol kulübü hangi şehrin takımıdır?|Cenova|Enschede|Ankara|Bern
Kızılyıldız futbol kulübü hangi şehrin takımıdır?|Belgrad|Gelsenkirchen|Rotterdam|Cenova
Panathinaikos futbol kulübü hangi şehrin takımıdır?|Atina|Donetsk|Liverpool|Brüksel
PAOK futbol kulübü hangi şehrin takımıdır?|Selanik|Rio de Janeiro|Atina|Bükreş
Şahtar futbol kulübü hangi şehrin takımıdır?|Donetsk|Selanik|Arnhem|Londra
Anderlecht futbol kulübü hangi şehrin takımıdır?|Brüksel|İzmir|Belgrad|Selanik
Young Boys futbol kulübü hangi şehrin takımıdır?|Bern|Hamburg|Lizbon|Atina
Grasshoppers futbol kulübü hangi şehrin takımıdır?|Zürih|Torino|Ankara|İzmir
Aston Villa futbol kulübü hangi şehrin takımıdır?|Birmingham|Belgrad|Sevilla|Londra
Real Betis futbol kulübü hangi şehrin takımıdır?|Sevilla|Rotterdam|İzmir|Roma
Hertha futbol kulübü hangi şehrin takımıdır?|Berlin|Brüksel|Glasgow|Budapeşte
Schalke 04 futbol kulübü hangi şehrin takımıdır?|Gelsenkirchen|Glasgow|Enschede|Budapeşte
Steaua futbol kulübü hangi şehrin takımıdır?|Bükreş|Torino|Rotterdam|Glasgow
Ferencváros futbol kulübü hangi şehrin takımıdır?|Budapeşte|Birmingham|Bergamo|Gelsenkirchen
El Ehli futbol kulübü hangi şehrin takımıdır?|Kahire|Buenos Aires|Liverpool|Budapeşte
Hajduk futbol kulübü hangi şehrin takımıdır?|Split|Belgrad|Torino|Bern
Göztepe futbol kulübü hangi şehrin takımıdır?|İzmir|Buenos Aires|Bergamo|Birmingham
Gençlerbirliği futbol kulübü hangi şehrin takımıdır?|Ankara|Berlin|Arnhem|Glasgow
Atalanta futbol kulübü hangi şehrin takımıdır?|Bergamo|Birmingham|Kahire|Cenova
Vitesse futbol kulübü hangi şehrin takımıdır?|Arnhem|Bergamo|Roma|Kahire
Twente futbol kulübü hangi şehrin takımıdır?|Enschede|Bern|Bükreş|Donetsk
St. Pauli futbol kulübü hangi şehrin takımıdır?|Hamburg|Lizbon|Bükreş|Selanik
1896 Yaz Olimpiyatları hangi şehirde yapıldı?|Atina|Sidney|Seul|Amsterdam
1904 Yaz Olimpiyatları hangi şehirde yapıldı?|St. Louis|Roma|Münih|Pekin
1908 Yaz Olimpiyatları hangi şehirde yapıldı?|Londra|Atina|Paris|St. Louis
1912 Yaz Olimpiyatları hangi şehirde yapıldı?|Stockholm|Melbourne|Rio de Janeiro|Moskova
1920 Yaz Olimpiyatları hangi şehirde yapıldı?|Anvers|Barselona|Los Angeles|Melbourne
1928 Yaz Olimpiyatları hangi şehirde yapıldı?|Amsterdam|Roma|Münih|Atlanta
1932 Yaz Olimpiyatları hangi şehirde yapıldı?|Los Angeles|Seul|Stockholm|Atlanta
1936 Yaz Olimpiyatları hangi şehirde yapıldı?|Berlin|Atlanta|Tokyo|Münih
1952 Yaz Olimpiyatları hangi şehirde yapıldı?|Helsinki|Tokyo|Amsterdam|Londra
1956 Yaz Olimpiyatları hangi şehirde yapıldı?|Melbourne|Helsinki|Stockholm|Paris
1960 Yaz Olimpiyatları hangi şehirde yapıldı?|Roma|Melbourne|Moskova|Tokyo
1964 Yaz Olimpiyatları hangi şehirde yapıldı?|Tokyo|Barselona|Rio de Janeiro|Anvers
1968 Yaz Olimpiyatları hangi şehirde yapıldı?|Mexico City|Helsinki|Berlin|Tokyo
1972 Yaz Olimpiyatları hangi şehirde yapıldı?|Münih|Montreal|Moskova|Mexico City
1976 Yaz Olimpiyatları hangi şehirde yapıldı?|Montreal|Anvers|Münih|Seul
1980 Yaz Olimpiyatları hangi şehirde yapıldı?|Moskova|Pekin|Roma|Tokyo
1988 Yaz Olimpiyatları hangi şehirde yapıldı?|Seul|Roma|Stockholm|Rio de Janeiro
1992 Yaz Olimpiyatları hangi şehirde yapıldı?|Barselona|Berlin|Pekin|Paris
1996 Yaz Olimpiyatları hangi şehirde yapıldı?|Atlanta|St. Louis|Londra|Pekin
2000 Yaz Olimpiyatları hangi şehirde yapıldı?|Sidney|Pekin|Barselona|Münih
2008 Yaz Olimpiyatları hangi şehirde yapıldı?|Pekin|Atlanta|Los Angeles|Rio de Janeiro
2016 Yaz Olimpiyatları hangi şehirde yapıldı?|Rio de Janeiro|Berlin|Pekin|Londra
2024 Yaz Olimpiyatları hangi şehirde yapıldı?|Paris|Mexico City|Melbourne|Barselona
1930 FIFA Dünya Kupası'nı hangi ülke kazandı?|Uruguay|Brezilya|Arjantin|Batı Almanya
1934 FIFA Dünya Kupası'nı hangi ülke kazandı?|İtalya|Batı Almanya|Uruguay|Brezilya
1954 FIFA Dünya Kupası'nı hangi ülke kazandı?|Batı Almanya/Almanya|Brezilya|Arjantin|İtalya
1958 FIFA Dünya Kupası'nı hangi ülke kazandı?|Brezilya|İngiltere|İspanya|Uruguay
1966 FIFA Dünya Kupası'nı hangi ülke kazandı?|İngiltere|Arjantin|İtalya|Batı Almanya
1974 FIFA Dünya Kupası'nı hangi ülke kazandı?|Batı Almanya/Almanya|İspanya|Arjantin|Brezilya
1978 FIFA Dünya Kupası'nı hangi ülke kazandı?|Arjantin|Fransa|Brezilya|İtalya
1982 FIFA Dünya Kupası'nı hangi ülke kazandı?|İtalya|Arjantin|İngiltere|Uruguay
1986 FIFA Dünya Kupası'nı hangi ülke kazandı?|Arjantin|Uruguay|İngiltere|Almanya
1994 FIFA Dünya Kupası'nı hangi ülke kazandı?|Brezilya|Batı Almanya|Fransa|İtalya
1998 FIFA Dünya Kupası'nı hangi ülke kazandı?|Fransa|Arjantin|Batı Almanya|İtalya
2006 FIFA Dünya Kupası'nı hangi ülke kazandı?|İtalya|Brezilya|Fransa|Batı Almanya
2010 FIFA Dünya Kupası'nı hangi ülke kazandı?|İspanya|Arjantin|İtalya|İngiltere
2014 FIFA Dünya Kupası'nı hangi ülke kazandı?|Almanya|İtalya|Fransa|Brezilya
2018 FIFA Dünya Kupası'nı hangi ülke kazandı?|Fransa|İngiltere|İtalya|Arjantin
2022 FIFA Dünya Kupası'nı hangi ülke kazandı?|Arjantin|İtalya|Almanya|Fransa
1960 Avrupa Futbol Şampiyonası'nı hangi ülke kazandı?|Sovyetler Birliği|İtalya|Danimarka|Yunanistan
1976 Avrupa Futbol Şampiyonası'nı hangi ülke kazandı?|Çekoslovakya|Danimarka|Portekiz|Fransa
1984 Avrupa Futbol Şampiyonası'nı hangi ülke kazandı?|Fransa|Sovyetler Birliği|Almanya|İtalya
1988 Avrupa Futbol Şampiyonası'nı hangi ülke kazandı?|Hollanda|Portekiz|Danimarka|İspanya
1992 Avrupa Futbol Şampiyonası'nı hangi ülke kazandı?|Danimarka|Hollanda|Yunanistan|Sovyetler Birliği
1996 Avrupa Futbol Şampiyonası'nı hangi ülke kazandı?|Almanya|Çekoslovakya|Hollanda|İspanya
2004 Avrupa Futbol Şampiyonası'nı hangi ülke kazandı?|Yunanistan|Çekoslovakya|Fransa|Danimarka
2008 Avrupa Futbol Şampiyonası'nı hangi ülke kazandı?|İspanya|Yunanistan|Çekoslovakya|Hollanda
2016 Avrupa Futbol Şampiyonası'nı hangi ülke kazandı?|Portekiz|Almanya|Fransa|İtalya
2020 Avrupa Futbol Şampiyonası'nı hangi ülke kazandı?|İtalya|Çekoslovakya|Hollanda|Portekiz
Camp Nou stadı hangi takımın evidir?|Barcelona|Benfica|Chelsea|Manchester United
Old Trafford stadı hangi takımın evidir?|Manchester United|Boca Juniors|Feyenoord|Newcastle United
Anfield stadı hangi takımın evidir?|Liverpool|Boca Juniors|Barcelona|Benfica
Santiago Bernabéu stadı hangi takımın evidir?|Real Madrid|Paris Saint-Germain|Borussia Dortmund|Liverpool
Signal Iduna Park stadı hangi takımın evidir?|Borussia Dortmund|Manchester United|Paris Saint-Germain|Chelsea
Stamford Bridge stadı hangi takımın evidir?|Chelsea|Valencia|Benfica|Aston Villa
Allianz Arena stadı hangi takımın evidir?|Bayern Münih|Real Madrid|Aston Villa|Boca Juniors
Parc des Princes stadı hangi takımın evidir?|Paris Saint-Germain|Borussia Dortmund|Chelsea|Manchester United
St James' Park stadı hangi takımın evidir?|Newcastle United|Chelsea|Aston Villa|Liverpool
De Kuip stadı hangi takımın evidir?|Feyenoord|Bayern Münih|Manchester United|Aston Villa
La Bombonera stadı hangi takımın evidir?|Boca Juniors|Manchester United|Barcelona|Aston Villa
Villa Park stadı hangi takımın evidir?|Aston Villa|Newcastle United|Manchester United|Chelsea
Mestalla stadı hangi takımın evidir?|Valencia|Bayern Münih|Aston Villa|Real Madrid
Estádio da Luz stadı hangi takımın evidir?|Benfica|Boca Juniors|Paris Saint-Germain|Feyenoord
Voleybol takımı sahaya ya da oyun alanına kaç kişiyle çıkar?|6|11|15|7
Hentbol takımı sahaya ya da oyun alanına kaç kişiyle çıkar?|7|4|2|13
Beyzbol takımı sahaya ya da oyun alanına kaç kişiyle çıkar?|9|13|11|2
Rugby union takımı sahaya ya da oyun alanına kaç kişiyle çıkar?|15|13|6|7
Rugby league takımı sahaya ya da oyun alanına kaç kişiyle çıkar?|13|11|9|4
Curling takımı sahaya ya da oyun alanına kaç kişiyle çıkar?|4|9|5|13
Kriket takımı sahaya ya da oyun alanına kaç kişiyle çıkar?|11|4|13|2
Basketbol takımı sahaya ya da oyun alanına kaç kişiyle çıkar?|5|7|9|2
Plaj voleybolu takımı sahaya ya da oyun alanına kaç kişiyle çıkar?|2|5|11|15
Maraton koşusunun uzunluğu yaklaşık kaç kilometredir?|42|40|35|50
Olimpiyat bayrağında kaç halka vardır?|5|6|7|4
Golfte par'ın bir altında bitirmeye "birdie" denir; iki altına ne denir?|eagle/kartal|falcon|hawk|swan
Tenis maçında sıfır puana İngilizcede ne denir?|love|zero|nil|duck
Dünya satranç şampiyonu bilgisayar Deep Blue'yu hangi şirket yaptı?|İBM|Microsoft|Apple|İntel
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
"abuk sabuk konuşmak" ne demektir?|anlamsız sözler söylemek|çok istemek|ciddi ve olgun|çok meşgul olmak
"adam sarrafı" ne demektir?|insanı iyi tanıyan|sorunun kaynağı|kavgacı kadın|konuşamaz olmak
"ağır başlı" ne demektir?|ciddi ve olgun|öfkeden ne yaptığını bilmemek|olduğundan zor sanmak|kimseyi dinlememek
"ağzı bozuk" ne demektir?|küfürlü konuşan|acıya sessizce katlanmak|işini engellemek|sık sık konu değiştirmek
"ağzı sıkı" ne demektir?|sır saklayan|rastgele sözle doğruyu öğrenmek|sürekli kavga ederek|benzer görüşte konuşmak
"ağzı sulanmak" ne demektir?|çok imrenmek|şaşıp kalmak|belli etmeden alay etmek|çok pişman olmak
"ağzı açık kalmak" ne demektir?|şaşıp kalmak|birine hemen ısınmak|benzer görüşte konuşmak|sert karşılık verip susturmak
"ağzının payını vermek" ne demektir?|sert karşılık verip susturmak|önem vermemek|çok pişman olmak|yakışıksız iş yapmak
"akıl hocası" ne demektir?|yol gösteren kişi|yüzü kıpkırmızı|konuşamaz olmak|geçim sıkıntısından kurtulamamak
"aklını peynir ekmekle yemek" ne demektir?|delice işler yapmak|çok emek vermek|herkesçe konuşulmak|bir iş sahibi olmak
"alı al moru mor" ne demektir?|yüzü kıpkırmızı|sürekli aynı şeyi söylemek|umulmadık iyi şans|önem vermemek
"alın teri dökmek" ne demektir?|çok emek vermek|evli ya da nişanlı|geçimi yerinde olan|her şeyin yolunda olması
"alttan almak" ne demektir?|yumuşak davranmak|aşırı zayıf|dayanamaz olmak|rastgele sözle doğruyu öğrenmek
"ara bulucu olmak" ne demektir?|küsleri barıştırmak|derin derin dalıp gitmek|pek az kalmak|çok istemek
"arap saçı gibi" ne demektir?|karmakarışık|herkesçe konuşulmak|gizlice tuzak hazırlamak|bilmediği işe girişmek
"arpacı kumrusu gibi düşünmek" ne demektir?|derin derin dalıp gitmek|bilmediği işe girişmek|yumuşak davranmak|işini engellemek
"aslan payı" ne demektir?|en büyük bölüm|gururu kırılıp uslanmak|ne yapacağını bilememek|çok pişman olmak
"ayak bağı olmak" ne demektir?|işini engellemek|birine hemen ısınmak|söylemesi basit yapması zor|yumuşak davranmak
"ayak diremek" ne demektir?|isteğinde ısrar etmek|sürekli söylenip bıktırmak|öfkeden ne yaptığını bilmemek|iri yarı insan
"ayak uydurmak" ne demektir?|ortama uyum sağlamak|yaşamı bilen kişi|belli etmeden alay etmek|pek az kalmak
"ayakları yere basmak" ne demektir?|gerçekçi olmak|umulmadık iyi şans|sürekli söylenip bıktırmak|sorunun kaynağı
"aynı telden çalmak" ne demektir?|benzer görüşte konuşmak|ne yapacağını bilememek|her şeyden uzaklaşmak|güvenip umut etmek
"bağrına taş basmak" ne demektir?|acıya sessizce katlanmak|aşırı zayıf|önemsememek|çok istemek
"başının etini yemek" ne demektir?|sürekli söylenip bıktırmak|derin derin dalıp gitmek|rastgele sözle doğruyu öğrenmek|geçim sıkıntısından kurtulamamak
"başa kakmak" ne demektir?|iyiliğini yüzüne vurmak|hiçbir işte kalıcı olamamak|sık sık konu değiştirmek|sorunun kaynağı
"başı bağlı" ne demektir?|evli ya da nişanlı|çok yaramaz olmak|en önemli noktası|suçun yüklendiği kişi
"başı dönmek" ne demektir?|sersemlemek|sert karşılık verip susturmak|çok meşgul olmak|geçimi yerinde olan
"başı göğe ermek" ne demektir?|çok mutlu olmak|çok istemek|geçim sıkıntısından kurtulamamak|aşırı zayıf
"başını kaşıyacak vakti olmamak" ne demektir?|çok meşgul olmak|birinin uygun ve iyi zamanı|küsleri barıştırmak|sürekli aynı şeyi söylemek
"bel bağlamak" ne demektir?|güvenip umut etmek|insandan her kötülük beklenmek|konuşamaz olmak|pek az kalmak
"beş parasız" ne demektir?|hiç parası olmayan|insandan her kötülük beklenmek|sık sık konu değiştirmek|yaşlı ama dinç
"bıyık altından gülmek" ne demektir?|belli etmeden alay etmek|sabrı taşmak|birine çok benzeyen|saygısızca söz söylemek
"bir taşla iki kuş vurmak" ne demektir?|tek işle iki sonuç almak|delice işler yapmak|küsleri barıştırmak|istemeden birinin işine yaramak
"bir baltaya sap olmak" ne demektir?|bir iş sahibi olmak|değersiz ve kötü insan|önem vermemek|sürekli aynı şeyi söylemek
"bir deri bir kemik" ne demektir?|aşırı zayıf|karmakarışık|küfürlü konuşan|sert karşılık verip susturmak
"boş atıp dolu tutmak" ne demektir?|rastgele sözle doğruyu öğrenmek|aşırı zayıf|gizlice|çok dikkat etmek
"boyundan büyük işe kalkışmak" ne demektir?|gücünü aşan işe girişmek|gerçekçi olmak|yaşlı ama dinç|sert karşılık verip susturmak
"boyunun ölçüsünü almak" ne demektir?|yetersizliğini acı biçimde anlamak|yakışıksız iş yapmak|her şeyin yolunda olması|çok pişman olmak
"burnunun dikine gitmek" ne demektir?|kimseyi dinlememek|acıya sessizce katlanmak|birine hemen ısınmak|güvenip umut etmek
"burnu sürtülmek" ne demektir?|gururu kırılıp uslanmak|isteğinde ısrar etmek|önemsememek|çok pişman olmak
"burun kıvırmak" ne demektir?|beğenmemek|uygunsuz iş yapmak|bilmediği işe girişmek|hileli iş yapmak
"can atmak" ne demektir?|çok istemek|insanı iyi tanıyan|suçun yüklendiği kişi|titizlikle incelemek
"can damarı" ne demektir?|en önemli noktası|elde edemediğini istemeyi sürdürmek|tek işle iki sonuç almak|gururu kırılıp uslanmak
"canı burnunda olmak" ne demektir?|çok bunalmış olmak|birine çok benzeyen|uygunsuz iş yapmak|kavgacı kadın
"canına tak etmek" ne demektir?|dayanamaz olmak|işine son verilmek|istemeden birinin işine yaramak|her söze yanıt bulan
"ciğeri beş para etmez" ne demektir?|değersiz ve kötü insan|kimseyi dinlememek|isteğinde ısrar etmek|birine çok benzeyen
"cin fikirli" ne demektir?|çok kurnaz|büyük şeyler istemek|gücünü aşan işe girişmek|işini engellemek
"çam yarması" ne demektir?|iri yarı insan|aşırı zayıf|her söze yanıt bulan|gizlice
"çıban başı" ne demektir?|sorunun kaynağı|her söze yanıt bulan|çok emek vermek|güvenip umut etmek
"çiğ süt emmek" ne demektir?|insandan her kötülük beklenmek|sabrı taşmak|benzer görüşte konuşmak|birine hemen ısınmak
"çileden çıkmak" ne demektir?|sabrı taşmak|her söze yanıt bulan|çok mutlu olmak|evli ya da nişanlı
"çocuk oyuncağı" ne demektir?|çok kolay iş|dayanamaz olmak|bilmediği işe girişmek|iri yapılı
"çorap örmek" ne demektir?|gizlice tuzak hazırlamak|ne yapacağını bilememek|belli etmeden üzülmek|acısını gizlemek
"daldan dala konmak" ne demektir?|sık sık konu değiştirmek|uygunsuz iş yapmak|çok emek vermek|tek işle iki sonuç almak
"damdan düşer gibi" ne demektir?|birdenbire ve yersizce|hiçbir işte kalıcı olamamak|uygunsuz iş yapmak|sürekli söylenip bıktırmak
"dara düşmek" ne demektir?|para sıkıntısına girmek|çok dikkat etmek|istemeden birinin işine yaramak|kavgacı kadın
"defteri dürülmek" ne demektir?|işine son verilmek|yaşlı ama dinç|şaşıp kalmak|geçim sıkıntısından kurtulamamak
"deliye dönmek" ne demektir?|ne yapacağını bilememek|çok kurnaz|isteğinde ısrar etmek|ciddi ve olgun
"demir atmak" ne demektir?|bir yerde uzun süre kalmak|sürekli söylenip bıktırmak|işine son verilmek|para sıkıntısına girmek
"devede kulak kalmak" ne demektir?|pek az kalmak|şaşıp kalmak|çok istemek|çok kurnaz
"dikiş tutturamamak" ne demektir?|hiçbir işte kalıcı olamamak|hileli iş yapmak|birinin uygun ve iyi zamanı|delice işler yapmak
"dil uzatmak" ne demektir?|saygısızca söz söylemek|insandan her kötülük beklenmek|geçim sıkıntısından kurtulamamak|ne yapacağına karar verememek
"dile kolay" ne demektir?|söylemesi basit yapması zor|sürekli kavga ederek|yumuşak davranmak|leke sürmek
"dili tutulmak" ne demektir?|konuşamaz olmak|önemsememek|küfürlü konuşan|sorunun kaynağı
"dillere destan olmak" ne demektir?|herkesçe konuşulmak|sersemlemek|elde edemediğini istemeyi sürdürmek|sabrı taşmak
"diline dolamak" ne demektir?|sürekli aynı şeyi söylemek|buna inanmam|leke sürmek|öfkeden ne yaptığını bilmemek
"dizini dövmek" ne demektir?|çok pişman olmak|hileli iş yapmak|sorunun kaynağı|suçun yüklendiği kişi
"dolap çevirmek" ne demektir?|hileli iş yapmak|derin derin dalıp gitmek|isteğinde ısrar etmek|evli ya da nişanlı
"dudak bükmek" ne demektir?|önemsememek|en büyük bölüm|çok emek vermek|suçun yüklendiği kişi
"düşeş gelmek" ne demektir?|umulmadık iyi şans|çok mutlu olmak|suçun yüklendiği kişi|anlamsız sözler söylemek
"ekmeğine yağ sürmek" ne demektir?|istemeden birinin işine yaramak|konuşamaz olmak|karmakarışık|pek az kalmak
"el altından" ne demektir?|gizlice|küfürlü konuşan|olduğundan zor sanmak|çok meşgul olmak
"el üstünde tutmak" ne demektir?|çok değer vermek|sert karşılık verip susturmak|öfkeden ne yaptığını bilmemek|umulmadık iyi şans
"el etek çekmek" ne demektir?|her şeyden uzaklaşmak|acısını gizlemek|gücünü aşan işe girişmek|sersemlemek
"ele avuca sığmamak" ne demektir?|çok yaramaz olmak|geri dönülmez biçimde ilişkiyi kesmek|her şeyin yolunda olması|öfkeden ne yaptığını bilmemek
"eli ağır" ne demektir?|yavaş iş yapan|yapamayacağı şeylerle övünmek|büyük gürültü ve kavga çıkmak|belli etmeden alay etmek
"eli yüzü düzgün" ne demektir?|görünüşü yerinde|güvenip umut etmek|iri yarı insan|yol gösteren kişi
"eli maşalı" ne demektir?|kavgacı kadın|yavaş iş yapan|birdenbire ve yersizce|geri dönülmez biçimde ilişkiyi kesmek
"eli kolu bağlı kalmak" ne demektir?|bir şey yapamamak|sert karşılık verip susturmak|geçimi yerinde olan|sürekli söylenip bıktırmak
"elinin hamuruyla erkek işine karışmak" ne demektir?|bilmediği işe girişmek|sık sık konu değiştirmek|çok deneyimli kişi|ortama uyum sağlamak
"eski kurt" ne demektir?|çok deneyimli kişi|çok pişman olmak|önem vermemek|herkesçe konuşulmak
"eski toprak" ne demektir?|yaşlı ama dinç|önem vermemek|konuşamaz olmak|yapamayacağı şeylerle övünmek
"eşref saati" ne demektir?|birinin uygun ve iyi zamanı|sorunun kaynağı|işini engellemek|önem vermemek
"feleğin çemberinden geçmek" ne demektir?|çok şey görüp yaşamak|yol gösteren kişi|beğenmemek|işini engellemek
"gözü dönmek" ne demektir?|öfkeden ne yaptığını bilmemek|yinelene yinelene bıktırmak|sabrı taşmak|birini aceleye getirmek
"gözü kalmak" ne demektir?|elde edemediğini istemeyi sürdürmek|ne yapacağını bilememek|rastgele sözle doğruyu öğrenmek|gerçekçi olmak
"gözü yükseklerde olmak" ne demektir?|büyük şeyler istemek|yinelene yinelene bıktırmak|elde edemediğini istemeyi sürdürmek|en önemli noktası
"gözünde büyütmek" ne demektir?|olduğundan zor sanmak|insanı iyi tanıyan|tek işle iki sonuç almak|en önemli noktası
"gözünü dört açmak" ne demektir?|çok dikkat etmek|yumuşak davranmak|birinin uygun ve iyi zamanı|isteğinde ısrar etmek
"güllük gülistanlık" ne demektir?|her şeyin yolunda olması|gizlice|belli etmeden üzülmek|hileli iş yapmak
"gün görmüş" ne demektir?|yaşamı bilen kişi|çok değer vermek|birine hemen ısınmak|yüzü kıpkırmızı
"günah keçisi" ne demektir?|suçun yüklendiği kişi|en büyük bölüm|yalnız rahatlıkta yanında olan|buna inanmam
"halt etmek" ne demektir?|yakışıksız iş yapmak|olduğundan zor sanmak|sırılsıklam olmak|acısını gizlemek
"hık demiş burnundan düşmüş" ne demektir?|birine çok benzeyen|ciddi ve olgun|çok yaramaz olmak|çok kolay iş
"içi içini yemek" ne demektir?|belli etmeden üzülmek|ne yapacağını bilememek|ortama uyum sağlamak|karmakarışık
"iki ayağını bir pabuca sokmak" ne demektir?|birini aceleye getirmek|aşırı zayıf|hiç parası olmayan|derin derin dalıp gitmek
"iki arada bir derede kalmak" ne demektir?|ne yapacağına karar verememek|bir iş sahibi olmak|çok şey görüp yaşamak|en önemli noktası
"iki yakası bir araya gelmemek" ne demektir?|geçim sıkıntısından kurtulamamak|en önemli noktası|sert karşılık verip susturmak|yaşlı ama dinç
"iliklerine kadar ıslanmak" ne demektir?|sırılsıklam olmak|yetersizliğini acı biçimde anlamak|birine hemen ısınmak|acısını gizlemek
"ince eleyip sık dokumak" ne demektir?|titizlikle incelemek|acısını gizlemek|gizlice|pek az kalmak
"iyi gün dostu" ne demektir?|yalnız rahatlıkta yanında olan|çok emek vermek|çok deneyimli kişi|dayanamaz olmak
"kabak tadı vermek" ne demektir?|yinelene yinelene bıktırmak|küfürlü konuşan|şaşıp kalmak|yalnız rahatlıkta yanında olan
"kan kusup kızılcık şerbeti içtim demek" ne demektir?|acısını gizlemek|iyiliğini yüzüne vurmak|elde edemediğini istemeyi sürdürmek|sır saklayan
"kanı kaynamak" ne demektir?|birine hemen ısınmak|çok deneyimli kişi|titizlikle incelemek|çok pişman olmak
"kapı gibi" ne demektir?|iri yapılı|sert karşılık verip susturmak|yaşamı bilen kişi|para sıkıntısına girmek
"kara çalmak" ne demektir?|leke sürmek|umulmadık iyi şans|bilmediği işe girişmek|sırılsıklam olmak
"karnı tok sırtı pek" ne demektir?|geçimi yerinde olan|sürekli söylenip bıktırmak|acıya sessizce katlanmak|yaşlı ama dinç
"kedi köpek gibi" ne demektir?|sürekli kavga ederek|yaşamı bilen kişi|yavaş iş yapan|güvenip umut etmek
"kelle koltukta" ne demektir?|ölümü göze alarak|bilmediği işe girişmek|çok kolay iş|çok mutlu olmak
"kılıçları çekmek" ne demektir?|kavgaya hazırlanmak|her şeyin yolunda olması|gücünü aşan işe girişmek|çok imrenmek
"kırk yılda bir" ne demektir?|çok seyrek|delice işler yapmak|acıya sessizce katlanmak|küfürlü konuşan
"kızılca kıyamet kopmak" ne demektir?|büyük gürültü ve kavga çıkmak|birine çok benzeyen|çok emek vermek|konuşamaz olmak
"köprüleri atmak" ne demektir?|geri dönülmez biçimde ilişkiyi kesmek|olduğundan zor sanmak|önem vermemek|para sıkıntısına girmek
"kör kütük" ne demektir?|aşırı sarhoş|küsleri barıştırmak|rastgele sözle doğruyu öğrenmek|pek az kalmak
"kulak asmamak" ne demektir?|önem vermemek|çok imrenmek|kavgacı kadın|her şeyden uzaklaşmak
"külahıma anlat" ne demektir?|buna inanmam|çok pişman olmak|görünüşü yerinde|çok dikkat etmek
"laf ebesi" ne demektir?|her söze yanıt bulan|yaşlı ama dinç|bilmediği işe girişmek|çok kurnaz
"mangalda kül bırakmamak" ne demektir?|yapamayacağı şeylerle övünmek|gerçekçi olmak|karmakarışık|gizlice tuzak hazırlamak
"mürekkep yalamış" ne demektir?|okumuş kişi|iri yarı insan|birini aceleye getirmek|ortama uyum sağlamak
"nane yemek" ne demektir?|uygunsuz iş yapmak|okumuş kişi|güvenip umut etmek|sabrı taşmak
"Abdala malum ..." atasözünün devamı nedir?|olur|gideni aratır|oğlunun dişi kamaşır|yetmişinde de odur
"Aç at yol almaz ..." atasözünün devamı nedir?|aç it av almaz|kurt kapar|kılıç kuşananın|yardım olmaz
"Adamın iyisi ..." atasözünün devamı nedir?|alışverişte belli olur|hakkını yeme|çekme kaygısını|yardım olmaz
"Ağır ol ..." atasözünün devamı nedir?|batman gelsin|zemheride karnın ovar|yardım olmaz|uydurur
"Ağustosta gölge kovan ..." atasözünün devamı nedir?|zemheride karnın ovar|bağını sorma|ya huyundan ya suyundan|olur
"Akacak kan ..." atasözünün devamı nedir?|damarda durmaz|sana kim olduğunu söyleyeyim|yeri yakar|düşman olmaz
"Akılsız başın cezasını ..." atasözünün devamı nedir?|ayaklar çeker|ne olacağım demeli|maraz doğar|çöp girer
"Al malın iyisini ..." atasözünün devamı nedir?|çekme kaygısını|derman bulamaz|uydurur|deveye hendek atlatmaktan zordur
"Alma mazlumun ahını ..." atasözünün devamı nedir?|çıkar aheste aheste|damarda durmaz|köküne bak|olmaz
"Alışmış ..." atasözünün devamı nedir?|kudurmuştan beterdir|olmaz|ayaklar çeker|sana kim olduğunu söyleyeyim
"Altın yere düşmekle ..." atasözünün devamı nedir?|pul olmaz|sıcaktır|çok ziyan getirir|çöp girer
"Anasına bak ..." atasözünün devamı nedir?|kızını al|bulduğunu yer|sözünün üstüne gelir|zemheride karnın ovar
"Arı bal alacak ..." atasözünün devamı nedir?|çiçeği bilir|yaz gelmez|haberi|yongasıdır
"Arkadaşını söyle ..." atasözünün devamı nedir?|sana kim olduğunu söyleyeyim|kum kalır|güzel odur|uydurur
"Aslan yattığı ..." atasözünün devamı nedir?|yerden belli olur|ayak da oraya gider|onu biçersin|bin nasihatten yeğdir
"At binenin ..." atasözünün devamı nedir?|kılıç kuşananın|güzel odur|kum kalır|damarda durmaz
"At ölür meydan kalır ..." atasözünün devamı nedir?|yiğit ölür şan kalır|uydurur|uzaktan hoş gelir|yaz çıkarsa bahtına
"Ateş düştüğü ..." atasözünün devamı nedir?|yeri yakar|çıkar aheste aheste|kurt kapar|kılıç kuşananın
"Ayının kırk hikâyesi var ..." atasözünün devamı nedir?|kırkı da ahlat üstüne|yaz gelmez|uyuz olup kaşınmak yeğdir|gelir başına
"Az tamah ..." atasözünün devamı nedir?|çok ziyan getirir|kürkçü dükkânıdır|yaz çıkarsa bahtına|maraz doğar
"Baba koruk yer ..." atasözünün devamı nedir?|oğlunun dişi kamaşır|uydurur|düşman olmaz|yaz gelmez
"Baş nereye giderse ..." atasözünün devamı nedir?|ayak da oraya gider|uzaktan hoş gelir|tavuk esirgenmez|onu biçersin
"Başa gelen ..." atasözünün devamı nedir?|çekilir|kılıç kuşananın|dövülür|kurt kapar
"Bir musibet ..." atasözünün devamı nedir?|bin nasihatten yeğdir|çekilir|gerek|kendi çöplüğünde öter
"Bir çiçekle ..." atasözünün devamı nedir?|yaz gelmez|sıcaktır|dövülür|olur
"Borç yiğidin ..." atasözünün devamı nedir?|kamçısıdır|dövülür|güzel odur|bulduğunu yer
"Can boğazdan ..." atasözünün devamı nedir?|gelir|düşman olmaz|düşersin içine|dövülür
"Cahile söz anlatmak ..." atasözünün devamı nedir?|deveye hendek atlatmaktan zordur|bulur|hakkını yeme|çekilir
"Çobansız koyunu ..." atasözünün devamı nedir?|kurt kapar|düşersin darlığa|kendi çöplüğünde öter|çok ziyan getirir
"Çocuktan al ..." atasözünün devamı nedir?|haberi|başı sağlık|yeri yakar|ayak da oraya gider
"Dağ dağa kavuşmaz ..." atasözünün devamı nedir?|insan insana kavuşur|gelir|çöp girer|bulunur
"Davulun sesi ..." atasözünün devamı nedir?|uzaktan hoş gelir|ayaklar çeker|çöp girer|güzel odur
"Deli deliyi görünce ..." atasözünün devamı nedir?|değneğini saklar|yeri yakar|yaz gelmez|aç it av almaz
"Demir tavında ..." atasözünün devamı nedir?|dövülür|ayaklar çeker|yardım olmaz|pul olmaz
"Derdini söylemeyen ..." atasözünün devamı nedir?|derman bulamaz|deme|uzaktan hoş gelir|bin nasihatten yeğdir
"Düşenin dostu ..." atasözünün devamı nedir?|olmaz|uzaktan hoş gelir|alışverişte belli olur|peynir gemisi yürümez
"Düşmez kalkmaz ..." atasözünün devamı nedir?|bir Allah|derman bulamaz|dağlar dayanmaz|haberi
"Eceli gelen köpek ..." atasözünün devamı nedir?|cami duvarına işer|bulduğunu yer|gerek|kızını al
"Eden ..." atasözünün devamı nedir?|bulur|dövülür|bulunur|yaz çıkarsa bahtına
"El eli yıkar ..." atasözünün devamı nedir?|iki el de yüzü yıkar|kırkı da ahlat üstüne|güzel odur|kendi çöplüğünde öter
"Erken kalkan ..." atasözünün devamı nedir?|yol alır|bir Allah|sözünün üstüne gelir|gönül katlanır
"Eski dost ..." atasözünün devamı nedir?|düşman olmaz|yardım olmaz|bulunur|gideni aratır
"Fakirlik ..." atasözünün devamı nedir?|ayıp değil|çiçeği bilir|yaz gelmez|ayaklar çeker
"Gelen ..." atasözünün devamı nedir?|gideni aratır|aç it av almaz|kızını al|hakkını yeme
"Gönül kimi severse ..." atasözünün devamı nedir?|güzel odur|gelir başına|haberi|cami duvarına işer
"Göz görmeyince ..." atasözünün devamı nedir?|gönül katlanır|çekilir|düşman olmaz|düşersin darlığa
"Gülme komşuna ..." atasözünün devamı nedir?|gelir başına|yiğit ölür şan kalır|uzaktan hoş gelir|kürkçü dükkânıdır
"Güvenme varlığa ..." atasözünün devamı nedir?|düşersin darlığa|kum kalır|hakkını yeme|ayak da oraya gider
"Hatasız kul ..." atasözünün devamı nedir?|olmaz|deveye hendek atlatmaktan zordur|ayıp değil|köküne bak
"Hazıra ..." atasözünün devamı nedir?|dağlar dayanmaz|yardım olmaz|başı sağlık|ya huyundan ya suyundan
"Her horoz ..." atasözünün devamı nedir?|kendi çöplüğünde öter|dağlar dayanmaz|kurt kapar|yiğit ölür şan kalır
"Her işin ..." atasözünün devamı nedir?|başı sağlık|yongasıdır|damarda durmaz|hakkını yeme
"İki çıplak ..." atasözünün devamı nedir?|bir hamama yakışır|yol alır|kurt kapar|kendi çöplüğünde öter
"İki cambaz ..." atasözünün devamı nedir?|bir ipte oynamaz|kendi çöplüğünde öter|gerek|düşersin darlığa
"İnsan yedisinde neyse ..." atasözünün devamı nedir?|yetmişinde de odur|kudurmuştan beterdir|başı sağlık|bin nasihatten yeğdir
"İşini kış tut ..." atasözünün devamı nedir?|yaz çıkarsa bahtına|çıkar aheste aheste|hakkını yeme|bin nasihatten yeğdir
"İyi insan ..." atasözünün devamı nedir?|sözünün üstüne gelir|gerek|bulunur|olmaz
"Kaz gelecek yerden ..." atasözünün devamı nedir?|tavuk esirgenmez|deveye hendek atlatmaktan zordur|yiğit ölür şan kalır|olur
"Kazma kuyuyu ..." atasözünün devamı nedir?|düşersin içine|düşersin darlığa|olur|sözünün üstüne gelir
"Kele köseden ..." atasözünün devamı nedir?|yardım olmaz|başı sağlık|bir hamama yakışır|gelir
"Kır atın yanında duran ..." atasözünün devamı nedir?|ya huyundan ya suyundan|kurt kapar|yerden belli olur|gelir başına
"Kılavuzu karga olanın ..." atasözünün devamı nedir?|burnu pislikten kurtulmaz|kızını al|yerden belli olur|çok ziyan getirir
"Lafla ..." atasözünün devamı nedir?|peynir gemisi yürümez|kurt kapar|tavuk esirgenmez|batman gelsin
"Mal canın ..." atasözünün devamı nedir?|yongasıdır|zemheride karnın ovar|olmaz|damarda durmaz
"Merhametten ..." atasözünün devamı nedir?|maraz doğar|köküne bak|bulur|bir hamama yakışır
"Misafir umduğunu değil ..." atasözünün devamı nedir?|bulduğunu yer|pul olmaz|oğlunun dişi kamaşır|derman bulamaz
"Ne ekersen ..." atasözünün devamı nedir?|onu biçersin|olur|batman gelsin|tavuk esirgenmez
"Ne oldum dememeli ..." atasözünün devamı nedir?|ne olacağım demeli|derman bulamaz|pul olmaz|damarda durmaz
"Olmaz olmaz ..." atasözünün devamı nedir?|deme|yerden belli olur|batman gelsin|çöp girer
"Otu çek ..." atasözünün devamı nedir?|köküne bak|haberi|düşersin içine|peynir gemisi yürümez
"Paranın yüzü ..." atasözünün devamı nedir?|sıcaktır|çıkar aheste aheste|yiğit ölür şan kalır|kendi çöplüğünde öter
"Sakınılan göze ..." atasözünün devamı nedir?|çöp girer|yardım olmaz|düşman olmaz|ya huyundan ya suyundan
"Sağır duymaz ..." atasözünün devamı nedir?|uydurur|tavuk esirgenmez|çok ziyan getirir|çekilir
"Sel gider ..." atasözünün devamı nedir?|kum kalır|yongasıdır|yiğit ölür şan kalır|olmaz
"Sürüden ayrılanı ..." atasözünün devamı nedir?|kurt kapar|bir hamama yakışır|insan insana kavuşur|deveye hendek atlatmaktan zordur
"Şeytan azapta ..." atasözünün devamı nedir?|gerek|uzaktan hoş gelir|düşersin içine|bir Allah
"Tilkinin dönüp dolaşacağı yer ..." atasözünün devamı nedir?|kürkçü dükkânıdır|kurt kapar|derman bulamaz|olmaz
"Üzümü ye ..." atasözünün devamı nedir?|bağını sorma|olur|kürkçü dükkânıdır|deme
"Yiğidi öldür ..." atasözünün devamı nedir?|hakkını yeme|burnu pislikten kurtulmaz|düşersin içine|gelir başına
"Yol sormakla ..." atasözünün devamı nedir?|bulunur|yardım olmaz|yiğit ölür şan kalır|uydurur
"Züğürt olup düşünmektense ..." atasözünün devamı nedir?|uyuz olup kaşınmak yeğdir|köküne bak|bulunur|çok ziyan getirir
Halk dilinde "sıfırı tüketmek" ne anlatır?|parası ya da gücü bitmek|büyük bir fırsatı yakalamak|sevincini taşkınca göstermek|kötü durumu daha da artırmak
Halk dilinde "saçı bitmedik yetim" ne anlatır?|çok küçük ve korunmasız çocuk|tümüyle suçsuz görünen|korkudan ya da soğuktan ürpermek|sevincini taşkınca göstermek
Halk dilinde "sütten çıkmış ak kaşık" ne anlatır?|tümüyle suçsuz görünen|korkudan ya da soğuktan ürpermek|dikkatsizlikle zarara uğramak|birden çok korkmak
Halk dilinde "şeytanın avukatı" ne anlatır?|karşı görüşü bilerek savunan|küçük dertten kurtulup büyüğüne düşmek|sevincini taşkınca göstermek|dikkatsizlikle zarara uğramak
Halk dilinde "tası tarağı toplamak" ne anlatır?|eşyasını alıp gitmek|çok küçük ve korunmasız çocuk|dikkatsizlikle zarara uğramak|korkudan ya da soğuktan ürpermek
Halk dilinde "tepeden tırnağa" ne anlatır?|baştan aşağı bütünüyle|korkudan ya da soğuktan ürpermek|birden çok korkmak|kötü durumu daha da artırmak
Halk dilinde "turnayı gözünden vurmak" ne anlatır?|büyük bir fırsatı yakalamak|birden çok korkmak|karşı görüşü bilerek savunan|korkudan ya da soğuktan ürpermek
Halk dilinde "tüyleri diken diken olmak" ne anlatır?|korkudan ya da soğuktan ürpermek|baştan aşağı bütünüyle|çok küçük ve korunmasız çocuk|dikkatsizlikle zarara uğramak
Halk dilinde "üstüne tuz biber ekmek" ne anlatır?|kötü durumu daha da artırmak|dikkatsizlikle zarara uğramak|tümüyle suçsuz görünen|sevincini taşkınca göstermek
Halk dilinde "yağmurdan kaçarken doluya tutulmak" ne anlatır?|küçük dertten kurtulup büyüğüne düşmek|çok küçük ve korunmasız çocuk|korkudan ya da soğuktan ürpermek|sevincini taşkınca göstermek
Halk dilinde "yaş tahtaya basmak" ne anlatır?|dikkatsizlikle zarara uğramak|kötü durumu daha da artırmak|küçük dertten kurtulup büyüğüne düşmek|korkudan ya da soğuktan ürpermek
Halk dilinde "yüreği ağzına gelmek" ne anlatır?|birden çok korkmak|küçük dertten kurtulup büyüğüne düşmek|korkudan ya da soğuktan ürpermek|çok küçük ve korunmasız çocuk
Halk dilinde "yüz göz olmak" ne anlatır?|saygısızca içli dışlı olmak|dikkatsizlikle zarara uğramak|korkudan ya da soğuktan ürpermek|büyük bir fırsatı yakalamak
Halk dilinde "zil takıp oynamak" ne anlatır?|sevincini taşkınca göstermek|parası ya da gücü bitmek|çok küçük ve korunmasız çocuk|dikkatsizlikle zarara uğramak
"Kılı kırk yarmak" sözü ne anlatır?|en ince ayrıntıya kadar incelemek|sessiz ve uysal|evlendirmek|işi isteksizce geciktirmek
"Kulağına küpe olmak" sözü ne anlatır?|bir olaydan ders almak|tehlikeyi zararsız atlatmak|sessiz ve uysal|heyecandan şaşırmak
"Dört ayak üstüne düşmek" sözü ne anlatır?|tehlikeyi zararsız atlatmak|aklı bıraktığı işte olmak|sessiz ve uysal|evlendirmek
"Ağzı var dili yok" sözü ne anlatır?|sessiz ve uysal|heyecandan şaşırmak|en ince ayrıntıya kadar incelemek|aklı bıraktığı işte olmak
"Eli ayağına dolaşmak" sözü ne anlatır?|heyecandan şaşırmak|aklı bıraktığı işte olmak|bir işi ertelemek|sessiz ve uysal
"Gözü arkada kalmak" sözü ne anlatır?|aklı bıraktığı işte olmak|heyecandan şaşırmak|sessiz ve uysal|bir işi ertelemek
"Ayak sürümek" sözü ne anlatır?|işi isteksizce geciktirmek|bir olaydan ders almak|evlendirmek|aklı bıraktığı işte olmak
"Baş göz etmek" sözü ne anlatır?|evlendirmek|yaptığı iyiliği başa kakmak|aklı bıraktığı işte olmak|heyecandan şaşırmak
"Buzdolabına kaldırmak" sözü ne anlatır?|bir işi ertelemek|tehlikeyi zararsız atlatmak|işi isteksizce geciktirmek|evlendirmek
"Kaşıkla verip sapıyla göz çıkarmak" sözü ne anlatır?|yaptığı iyiliği başa kakmak|heyecandan şaşırmak|tehlikeyi zararsız atlatmak|bir işi ertelemek`,
"Kültür sanat": `
"Son Akşam Yemeği" adlı resmi kim yaptı?|Leonardo da Vinci|Vincent van Gogh|Pablo Picasso|Jean-François Millet
"Kakımlı Kadın" adlı resmi kim yaptı?|Leonardo da Vinci|Henri de Toulouse-Lautrec|Gustav Klimt|El Greco
"Ayçiçekleri" adlı resmi kim yaptı?|Vincent van Gogh|Osman Hamdi Bey|Giorgione|El Greco
"Patates Yiyenler" adlı resmi kim yaptı?|Vincent van Gogh|Rembrandt|Édouard Manet|El Greco
"Avignonlu Kızlar" adlı resmi kim yaptı?|Pablo Picasso|Henri Matisse|Jacques-Louis David|Edgar Degas
"Ağlayan Kadın" adlı resmi kim yaptı?|Pablo Picasso|Paul Cézanne|Osman Hamdi Bey|Frida Kahlo
"Süt Döken Kadın" adlı resmi kim yaptı?|Johannes Vermeer|Pieter Bruegel|Edgar Degas|Salvador Dalí
"Filler (uzun bacaklı)" adlı resmi kim yaptı?|Salvador Dalí|Jacques-Louis David|Pieter Bruegel|Roy Lichtenstein
"Adele Bloch-Bauer Portresi" adlı resmi kim yaptı?|Gustav Klimt|Pieter Bruegel|Kazimir Maleviç|Tiziano
"Silah Taciri" adlı resmi kim yaptı?|Osman Hamdi Bey|Henri de Toulouse-Lautrec|Leonardo da Vinci|Henri Rousseau
"Dr. Tulp'un Anatomi Dersi" adlı resmi kim yaptı?|Rembrandt|Johannes Vermeer|Henri de Toulouse-Lautrec|Pablo Picasso
"İlkbahar (Primavera)" adlı resmi kim yaptı?|Sandro Botticelli|Jackson Pollock|Piet Mondrian|Henri Rousseau
"Sistina Madonnası" adlı resmi kim yaptı?|Raffaello|René Magritte|Kazimir Maleviç|Roy Lichtenstein
"Satürn Oğlunu Yerken" adlı resmi kim yaptı?|Francisco Goya|Tiziano|Pablo Picasso|Johannes Vermeer
"Çıplak Maya" adlı resmi kim yaptı?|Francisco Goya|Jacques-Louis David|Kazimir Maleviç|Tiziano
"Cezayirli Kadınlar (1834)" adlı resmi kim yaptı?|Eugène Delacroix|Leonardo da Vinci|Frida Kahlo|Jean-Honoré Fragonard
"Nilüferler" adlı resmi kim yaptı?|Claude Monet|David Hockney|Jean-Honoré Fragonard|René Magritte
"Tekne Partisinde Öğle Yemeği" adlı resmi kim yaptı?|Auguste Renoir|Paul Gauguin|Claude Monet|Pieter Bruegel
"Olympia" adlı resmi kim yaptı?|Édouard Manet|Francisco Goya|Jean-François Millet|Tiziano
"Asnières'de Yıkananlar" adlı resmi kim yaptı?|Georges Seurat|Francisco Goya|Jean-François Millet|El Greco
"İmgelerin İhaneti (Bu Bir Pipo Değildir)" adlı resmi kim yaptı?|René Magritte|Pablo Picasso|Andy Warhol|Piet Mondrian
"Golconda (yağan adamlar)" adlı resmi kim yaptı?|René Magritte|Pablo Picasso|Leonardo da Vinci|İlya Repin
"Marilyn Diptiği" adlı resmi kim yaptı?|Andy Warhol|Jacques-Louis David|Vasili Kandinski|Frida Kahlo
"Kırık Sütun" adlı resmi kim yaptı?|Frida Kahlo|Roy Lichtenstein|Pieter Bruegel|Johannes Vermeer
"Köylü Düğünü" adlı resmi kim yaptı?|Pieter Bruegel|Francisco Goya|Vincent van Gogh|Henri Rousseau
"Karda Avcılar" adlı resmi kim yaptı?|Pieter Bruegel|Vincent van Gogh|Pablo Picasso|Roy Lichtenstein
"Beyaz Üzerine Beyaz" adlı resmi kim yaptı?|Kazimir Maleviç|Sandro Botticelli|Édouard Manet|Claude Monet
"Broadway Boogie Woogie" adlı resmi kim yaptı?|Piet Mondrian|Frida Kahlo|Kazimir Maleviç|Hans Holbein
"Kırmızı Oda" adlı resmi kim yaptı?|Henri Matisse|El Greco|Paul Cézanne|Tiziano
"Sainte-Victoire Dağı dizisi" adlı resmi kim yaptı?|Paul Cézanne|Vincent van Gogh|Osman Hamdi Bey|Édouard Manet
"Sarı İsa" adlı resmi kim yaptı?|Paul Gauguin|Vasili Kandinski|Jean-Auguste-Dominique İngres|Jacques-Louis David
"Absent İçenler" adlı resmi kim yaptı?|Edgar Degas|Osman Hamdi Bey|Eugène Delacroix|Rembrandt
"Horatius Kardeşlerin Yemini" adlı resmi kim yaptı?|Jacques-Louis David|Raffaello|Edgar Degas|René Magritte
"Napolyon Alpleri Geçerken" adlı resmi kim yaptı?|Jacques-Louis David|İlya Repin|Vincent van Gogh|Osman Hamdi Bey
"Korkunç İvan ve Oğlu" adlı resmi kim yaptı?|İlya Repin|Pablo Picasso|Francisco Goya|Osman Hamdi Bey
"Aziz Matta'nın Çağrılışı" adlı resmi kim yaptı?|Caravaggio|Vasili Kandinski|Vincent van Gogh|Gustav Klimt
"Boğulan Kız" adlı resmi kim yaptı?|Roy Lichtenstein|Frida Kahlo|Henri Matisse|Vasili Kandinski
"Whaam!" adlı resmi kim yaptı?|Roy Lichtenstein|Pieter Bruegel|Johannes Vermeer|Sandro Botticelli
"Büyük Sıçrayış (A Bigger Splash)" adlı resmi kim yaptı?|David Hockney|Vasili Kandinski|Auguste Renoir|René Magritte
"1 Numara, 1950 (damlatma)" adlı resmi kim yaptı?|Jackson Pollock|Caravaggio|Jean-François Millet|Francisco Goya
"Kompozisyon VIII" adlı resmi kim yaptı?|Vasili Kandinski|Caravaggio|Piet Mondrian|Rembrandt
"Büyük Odalık" adlı resmi kim yaptı?|Jean-Auguste-Dominique İngres|Piet Mondrian|Pieter Bruegel|Claude Monet
"Taş Kırıcılar" adlı resmi kim yaptı?|Gustave Courbet|Kazimir Maleviç|Andy Warhol|David Hockney
"Başak Toplayan Kadınlar" adlı resmi kim yaptı?|Jean-François Millet|Paul Cézanne|Vincent van Gogh|Johannes Vermeer
"Salıncak (1767)" adlı resmi kim yaptı?|Jean-Honoré Fragonard|Tiziano|Francisco Goya|Roy Lichtenstein
"Elçiler (gizli kafatasıyla)" adlı resmi kim yaptı?|Hans Holbein|Tiziano|Auguste Renoir|Leonardo da Vinci
"Fırtına (La Tempesta)" adlı resmi kim yaptı?|Giorgione|Leonardo da Vinci|Vincent van Gogh|İlya Repin
"Urbino Venüsü" adlı resmi kim yaptı?|Tiziano|Georges Seurat|Claude Monet|Pieter Bruegel
"Toledo Manzarası" adlı resmi kim yaptı?|El Greco|Osman Hamdi Bey|Pieter Bruegel|Francisco Goya
"Uyuyan Çingene" adlı resmi kim yaptı?|Henri Rousseau|Edgar Degas|David Hockney|Sandro Botticelli
"Moulin Rouge'da" adlı resmi kim yaptı?|Henri de Toulouse-Lautrec|Gustav Klimt|Rembrandt|El Greco
"Kahverengi Tavşan (1502)" adlı resmi kim yaptı?|Albrecht Dürer|Andy Warhol|Claude Monet|Vincent van Gogh
"Halı Satıcısı" adlı resmi kim yaptı?|Osman Hamdi Bey|Paul Gauguin|Roy Lichtenstein|Gustav Klimt
"Kuran Okuyan Kız" adlı resmi kim yaptı?|Osman Hamdi Bey|Claude Monet|Jean-Auguste-Dominique İngres|Tiziano
Tate Modern nerede görülür?|Londra|Barselona|Floransa|İstanbul
Van Gogh Müzesi nerede görülür?|Amsterdam|Pekin|Ankara|Kazablanka
Orsay Müzesi nerede görülür?|Paris|Kazablanka|Dublin|Şam
Reina Sofía Müzesi nerede görülür?|Madrid|Kyoto|Singapur|Amsterdam
Vasa Gemi Müzesi nerede görülür?|Stockholm|Paris|Londra|Berlin
Topkapı Sarayı Müzesi nerede görülür?|İstanbul|Paris|Sivas|Berlin
Çingene Kızı mozaiği nerede görülür?|Gaziantep|Şam|İstanbul|Kyoto
Tretyakov Galerisi nerede görülür?|Moskova|Paris|Floransa|Sivas
Mısır Müzesi (Tahrir) nerede görülür?|Kahire|Konya|Gaziantep|Londra
Kunsthistorisches Müzesi nerede görülür?|Viyana|Vatikan|New York|Moskova
Nefertiti büstü nerede görülür?|Berlin|Paris|Moskova|Kazablanka
Rosetta Taşı nerede görülür?|Londra|Konya|Amsterdam|Madrid
Semadirek Kanatlı Zaferi nerede görülür?|Paris|Sivas|Şam|Kyoto
Laokoon heykeli nerede görülür?|Vatikan|Abu Dabi|Madrid|Prag
İskender Lahdi nerede görülür?|İstanbul|Kazablanka|Londra|Sivas
Özgürlük Heykeli nerede görülür?|New York|Ankara|Abu Dabi|Singapur
Merlion heykeli nerede görülür?|Singapur|Pekin|Konya|Berlin
Molly Malone heykeli nerede görülür?|Dublin|Bursa|Londra|İstanbul
Peter Pan heykeli (Kensington) nerede görülür?|Londra|Kyoto|Berlin|Singapur
Franz Kafka'nın dönen başı nerede görülür?|Prag|Ankara|Stockholm|Singapur
Hundertwasser Evi nerede görülür?|Viyana|Budapeşte|Şam|Londra
Casa Batlló nerede görülür?|Barselona|Madrid|Toronto|Stockholm
Eyfel Kulesi nerede görülür?|Paris|Moskova|Barselona|Sivas
Big Ben nerede görülür?|Londra|Vatikan|Bursa|Paris
Trevi Çeşmesi nerede görülür?|Roma|Kyoto|Dublin|Viyana
Rialto Köprüsü nerede görülür?|Venedik|İstanbul|Singapur|Barselona
Ponte Vecchio nerede görülür?|Floransa|Abu Dabi|San Francisco|Pekin
Zincirli Köprü nerede görülür?|Budapeşte|Mumbai|New York|Londra
Brandenburg Kapısı nerede görülür?|Berlin|İstanbul|Viyana|Paris
Golden Gate Köprüsü nerede görülür?|San Francisco|Viyana|Pekin|Singapur
Hollywood yazısı nerede görülür?|Los Angeles|Berlin|Amsterdam|Londra
CN Kulesi nerede görülür?|Toronto|Londra|Bursa|Stockholm
Altın Tapınak (Kinkaku-ji) nerede görülür?|Kyoto|Viyana|Konya|Londra
Yasak Şehir nerede görülür?|Pekin|Ankara|İstanbul|Singapur
Marina Bay Sands nerede görülür?|Singapur|Berlin|Londra|Kudüs
Gateway of India nerede görülür?|Mumbai|Floransa|New York|Kyoto
Hassan II Camii nerede görülür?|Kazablanka|Singapur|Viyana|Madrid
Şeyh Zayid Camii nerede görülür?|Abu Dabi|Şam|Los Angeles|Singapur
Mescid-i Aksa nerede görülür?|Kudüs|Dublin|Ankara|Stockholm
Emeviye Camii nerede görülür?|Şam|Viyana|Amsterdam|Ankara
Alaeddin Tepesi ve İnce Minareli Medrese nerede görülür?|Konya|San Francisco|Viyana|Gaziantep
Ulu Cami (yirmi kubbeli) nerede görülür?|Bursa|Londra|Floransa|İstanbul
Divriği Ulu Camii nerede görülür?|Sivas|İstanbul|Vatikan|Prag
Yeşil Türbe nerede görülür?|Bursa|Gaziantep|Amsterdam|Kazablanka
Kocatepe Camii nerede görülür?|Ankara|Roma|Amsterdam|Floransa
Kız Kulesi nerede görülür?|İstanbul|Kahire|Berlin|Vatikan
CerModern nerede görülür?|Ankara|Paris|Abu Dabi|Bursa
Arter nerede görülür?|İstanbul|Kyoto|Vatikan|Roma
Madame Tussauds'un ana müzesi nerede görülür?|Londra|Sivas|Madrid|Ankara
Guggenheim'ın Frank Lloyd Wright imzalı yapısı nerede görülür?|New York|Moskova|Londra|Singapur
Sanat ve sahne dilinde "Vernissage" nedir?|serginin açılış daveti|toz boyadan yapılan çubuk|tek parça dikili taş|sütunlu üstü kapalı geçit
Sanat ve sahne dilinde "Küratör" nedir?|sergiyi tasarlayan kişi|petek biçimli taş süsleme|tek ayak üstünde arkaya uzanan duruş|gölge oyununun okumuş bilmişi
Sanat ve sahne dilinde "Retrospektif" nedir?|sanatçının tüm dönemlerini kapsayan sergi|Meryem'in kucağında ölü İsa|seyirciyi düşünmeye zorlayan tiyatro|oyuncunun söylediği söz
Sanat ve sahne dilinde "Enstalasyon" nedir?|mekâna kurulan yerleştirme sanatı|ön taslak çizim|imamın durduğu girinti|gündüz gösterimi
Sanat ve sahne dilinde "Performans sanatı" nedir?|bedenle canlı yapılan eser|kadın heykeli biçiminde sütun|taş baskı|sanatçının tüm dönemlerini kapsayan sergi
Sanat ve sahne dilinde "Land art" nedir?|doğada yapılan sanat|kolsuz başsız gövde heykeli|boyayı kazıyıp sürmeye yarayan alet|petek biçimli taş süsleme
Sanat ve sahne dilinde "Eskiz" nedir?|ön taslak çizim|meydanda oynanan halk tiyatrosu|soyut düşüncenin simgesel anlatımı|tek ayak üstünde arkaya uzanan duruş
Sanat ve sahne dilinde "Akuarel" nedir?|sulu boya|resim sehpası|sivri kemerli yüksek mimari üslup|tek parça dikili taş
Sanat ve sahne dilinde "Guaş" nedir?|kapatıcı sulu boya|gölge oyununun okumuş bilmişi|oyuncu ile seyirci arasındaki görünmez sınır|akşam gösterimi
Sanat ve sahne dilinde "Karakalem" nedir?|kömür ya da kurşun kalem çizimi|gözü aldatan gerçekçi resim|maskeli İtalyan halk tiyatrosu|kolsuz başsız gövde heykeli
Sanat ve sahne dilinde "Pastel" nedir?|toz boyadan yapılan çubuk|sulu boya|gölge oyununun okumuş bilmişi|ince, süslü ve oynak üslup
Sanat ve sahne dilinde "Şövale" nedir?|resim sehpası|sütunlu üstü kapalı geçit|seyirciyi düşünmeye zorlayan tiyatro|Meryem'in kucağında ölü İsa
Sanat ve sahne dilinde "Spatula" nedir?|boyayı kazıyıp sürmeye yarayan alet|meydanda oynanan halk tiyatrosu|gündüz gösterimi|sanatçının tüm dönemlerini kapsayan sergi
Sanat ve sahne dilinde "Vernik" nedir?|resmi koruyan parlak sıvı|kolsuz başsız gövde heykeli|gündüz gösterimi|yarım küre biçimli örtü
Sanat ve sahne dilinde "Litografi" nedir?|taş baskı|sergiyi tasarlayan kişi|konuşmayan küçük rol oyuncusu|soyut düşüncenin simgesel anlatımı
Sanat ve sahne dilinde "Serigrafi" nedir?|ipek baskı|anlamsızlığı işleyen tiyatro|resim sehpası|sivri kemerli yüksek mimari üslup
Sanat ve sahne dilinde "Linol" nedir?|muşamba oyma baskısı|oyunu sahneye koyma|ince, süslü ve oynak üslup|sütunlu üstü kapalı geçit
Sanat ve sahne dilinde "Diorama" nedir?|derinlikli küçük sahne maketi|ışık giren açıklık|doğada yapılan sanat|kömür ya da kurşun kalem çizimi
Sanat ve sahne dilinde "Panorama" nedir?|geniş açılı dairesel görünüm|anlamsızlığı işleyen tiyatro|hazır nesneden yapılan sanat|mekâna kurulan yerleştirme sanatı
Sanat ve sahne dilinde "Karyatid" nedir?|kadın heykeli biçiminde sütun|soyut düşüncenin simgesel anlatımı|tek parça dikili taş|resim sehpası
Sanat ve sahne dilinde "Obelisk" nedir?|tek parça dikili taş|hutbe okunan merdivenli kürsü|hazır nesneden yapılan sanat|ortaoyununun komik baş kişisi
Sanat ve sahne dilinde "Kubbe" nedir?|yarım küre biçimli örtü|resmi koruyan parlak sıvı|sivri kemerli yüksek mimari üslup|maskeli İtalyan halk tiyatrosu
Sanat ve sahne dilinde "Mihrap" nedir?|imamın durduğu girinti|resim sehpası|toz boyadan yapılan çubuk|iki kişilik bale bölümü
Sanat ve sahne dilinde "Minber" nedir?|hutbe okunan merdivenli kürsü|ipek baskı|meydanda oynanan halk tiyatrosu|seyirciyi düşünmeye zorlayan tiyatro
Sanat ve sahne dilinde "Şadırvan" nedir?|cami avlusundaki abdest çeşmesi|soyut düşüncenin simgesel anlatımı|mekâna kurulan yerleştirme sanatı|gözü aldatan gerçekçi resim
Sanat ve sahne dilinde "Külliye" nedir?|cami çevresindeki yapılar topluluğu|sivri kemerli yüksek mimari üslup|muşamba oyma baskısı|kadın heykeli biçiminde sütun
Sanat ve sahne dilinde "Mukarnas" nedir?|petek biçimli taş süsleme|meydanda oynanan halk tiyatrosu|ışık giren açıklık|sütunlu üstü kapalı geçit
Sanat ve sahne dilinde "Revak" nedir?|sütunlu üstü kapalı geçit|balerin eteği|ipek baskı|yarım küre biçimli örtü
Sanat ve sahne dilinde "Gotik" nedir?|sivri kemerli yüksek mimari üslup|balerin eteği|tek ayak üstünde arkaya uzanan duruş|resmi koruyan parlak sıvı
Sanat ve sahne dilinde "Rokoko" nedir?|ince, süslü ve oynak üslup|sahne arkası|ışık giren açıklık|gözü aldatan gerçekçi resim
Sanat ve sahne dilinde "Torso" nedir?|kolsuz başsız gövde heykeli|ölümü anımsatan simge|imamın durduğu girinti|ön taslak çizim
Sanat ve sahne dilinde "Pietà" nedir?|Meryem'in kucağında ölü İsa|kömür ya da kurşun kalem çizimi|seyirciyi düşünmeye zorlayan tiyatro|gölge oyununun okumuş bilmişi
Sanat ve sahne dilinde "Alegori" nedir?|soyut düşüncenin simgesel anlatımı|kömür ya da kurşun kalem çizimi|imamın durduğu girinti|sulu boya
Sanat ve sahne dilinde "Ready-made" nedir?|hazır nesneden yapılan sanat|gündüz gösterimi|kadın heykeli biçiminde sütun|ince, süslü ve oynak üslup
Sanat ve sahne dilinde "Trompe-l'œil" nedir?|gözü aldatan gerçekçi resim|ön taslak çizim|sahne arkası|sanatçının tüm dönemlerini kapsayan sergi
Sanat ve sahne dilinde "Memento mori" nedir?|ölümü anımsatan simge|toz boyadan yapılan çubuk|gündüz gösterimi|anlamsızlığı işleyen tiyatro
Sanat ve sahne dilinde "Meddah" nedir?|tek başına hikâye anlatan taklitçi|maskeli İtalyan halk tiyatrosu|bedenle canlı yapılan eser|petek biçimli taş süsleme
Sanat ve sahne dilinde "Karagöz" nedir?|deri tasvirli gölge oyunu|imamın durduğu girinti|ölümü anımsatan simge|toz boyadan yapılan çubuk
Sanat ve sahne dilinde "Ortaoyunu" nedir?|meydanda oynanan halk tiyatrosu|iki kişilik bale bölümü|akşam gösterimi|gündüz gösterimi
Sanat ve sahne dilinde "Kavuklu" nedir?|ortaoyununun komik baş kişisi|cami avlusundaki abdest çeşmesi|serginin açılış daveti|konuşmayan küçük rol oyuncusu
Sanat ve sahne dilinde "Pişekâr" nedir?|ortaoyununu açan ve yöneten kişi|imamın durduğu girinti|maskeli İtalyan halk tiyatrosu|cami çevresindeki yapılar topluluğu
Sanat ve sahne dilinde "Hacivat" nedir?|gölge oyununun okumuş bilmişi|kadın heykeli biçiminde sütun|resim sehpası|petek biçimli taş süsleme
Sanat ve sahne dilinde "Komedya dell'arte" nedir?|maskeli İtalyan halk tiyatrosu|konuşmayan küçük rol oyuncusu|yarım küre biçimli örtü|iki kişilik bale bölümü
Sanat ve sahne dilinde "Absürt tiyatro" nedir?|anlamsızlığı işleyen tiyatro|gölge oyununun okumuş bilmişi|gündüz gösterimi|sütunlu üstü kapalı geçit
Sanat ve sahne dilinde "Epik tiyatro" nedir?|seyirciyi düşünmeye zorlayan tiyatro|akşam gösterimi|kömür ya da kurşun kalem çizimi|gündüz gösterimi
Sanat ve sahne dilinde "Dördüncü duvar" nedir?|oyuncu ile seyirci arasındaki görünmez sınır|kömür ya da kurşun kalem çizimi|ışık giren açıklık|gündüz gösterimi
Sanat ve sahne dilinde "Kulis" nedir?|sahne arkası|ışık giren açıklık|cami avlusundaki abdest çeşmesi|doğada yapılan sanat
Sanat ve sahne dilinde "Replik" nedir?|oyuncunun söylediği söz|tek parça dikili taş|Meryem'in kucağında ölü İsa|maskeli İtalyan halk tiyatrosu
Sanat ve sahne dilinde "Reji" nedir?|oyunu sahneye koyma|cami çevresindeki yapılar topluluğu|kömür ya da kurşun kalem çizimi|hazır nesneden yapılan sanat
Sanat ve sahne dilinde "Figüran" nedir?|konuşmayan küçük rol oyuncusu|geniş açılı dairesel görünüm|balerin eteği|maskeli İtalyan halk tiyatrosu
Sanat ve sahne dilinde "Dublör" nedir?|oyuncunun yerine geçen kişi|mekâna kurulan yerleştirme sanatı|gündüz gösterimi|imamın durduğu girinti
Sanat ve sahne dilinde "Matine" nedir?|gündüz gösterimi|ipek baskı|tek başına hikâye anlatan taklitçi|iki kişilik bale bölümü
Sanat ve sahne dilinde "Suare" nedir?|akşam gösterimi|kömür ya da kurşun kalem çizimi|oyuncu ile seyirci arasındaki görünmez sınır|tek parça dikili taş
Sanat ve sahne dilinde "Bale pointi" nedir?|parmak ucunda dans ayakkabısı|resim sehpası|sergiyi tasarlayan kişi|soyut düşüncenin simgesel anlatımı
Sanat ve sahne dilinde "Pas de deux" nedir?|iki kişilik bale bölümü|anlamsızlığı işleyen tiyatro|resmi koruyan parlak sıvı|oyuncunun söylediği söz
Sanat ve sahne dilinde "Tutu" nedir?|balerin eteği|kolsuz başsız gövde heykeli|bedenle canlı yapılan eser|serginin açılış daveti
Sanat ve sahne dilinde "Arabesk (balede)" nedir?|tek ayak üstünde arkaya uzanan duruş|doğada yapılan sanat|akşam gösterimi|geniş açılı dairesel görünüm
Sanat ve sahne dilinde "Diyafram (fotoğrafta)" nedir?|ışık giren açıklık|hazır nesneden yapılan sanat|oyuncunun yerine geçen kişi|derinlikli küçük sahne maketi
Ara Güler hangi alanda ünlüdür?|fotoğraf|çizgi roman|mimarlık|heykel
İdil Biret hangi alanda ünlüdür?|piyano|enstalasyon|minyatür|heykel
Zeki Alasya hangi alanda ünlüdür?|tiyatro ve sinema|puantiyeli enstalasyon|performans sanatı|heykel
Abidin Dino hangi alanda ünlüdür?|resim|fotoğraf|tiyatro ve sinema|tiyatro
Fikret Mualla hangi alanda ünlüdür?|resim|tiyatro|heykel|dans tiyatrosu
Bedri Rahmi Eyüboğlu hangi alanda ünlüdür?|resim ve şiir|puantiyeli enstalasyon|bale|heykel
Füreya Koral hangi alanda ünlüdür?|seramik|moda|performans sanatı|resim
Şeyh Hamdullah hangi alanda ünlüdür?|hat|bale|karikatür|tiyatro
Levnî hangi alanda ünlüdür?|minyatür|heykel|mimarlık|enstalasyon
Kara Memi hangi alanda ünlüdür?|tezhip|pandomim|dans tiyatrosu|çizgi roman
Mustafa Düzgünman hangi alanda ünlüdür?|ebru|mimarlık|hat|karikatür dergiciliği
Sarkis hangi alanda ünlüdür?|enstalasyon|bale|fotoğraf|resim
Muhsin Ertuğrul hangi alanda ünlüdür?|tiyatro|fotoğraf|ebru|tezhip
Meriç Sümen hangi alanda ünlüdür?|bale|tiyatro|tiyatro ve sinema|moda
Turhan Selçuk hangi alanda ünlüdür?|karikatür|heykel|tezhip|resim
Oğuz Aral hangi alanda ünlüdür?|karikatür dergiciliği|fotoğraf|tiyatro|seramik
Zühtü Müridoğlu hangi alanda ünlüdür?|heykel|resim|fotoğraf|çizgi roman
Vedat Tek hangi alanda ünlüdür?|mimarlık|heykel|modern dans|tiyatro
Leyla Gencer hangi alanda ünlüdür?|opera|çizgi roman|fotoğraf|tiyatro
Martha Graham hangi alanda ünlüdür?|modern dans|fotoğraf|resim|performans sanatı
Rudolf Nureyev hangi alanda ünlüdür?|bale|karikatür dergiciliği|ebru|dans tiyatrosu
Annie Leibovitz hangi alanda ünlüdür?|fotoğraf|heykel|opera|bale
Marina Abramović hangi alanda ünlüdür?|performans sanatı|karikatür dergiciliği|karikatür|fotoğraf
Coco Chanel hangi alanda ünlüdür?|moda|dans tiyatrosu|karikatür|resim ve şiir
Alberto Giacometti hangi alanda ünlüdür?|heykel|hat|fotoğraf|resim
Henri Cartier-Bresson hangi alanda ünlüdür?|fotoğraf|tiyatro|çizgi roman|karikatür
Marcel Marceau hangi alanda ünlüdür?|pandomim|tezhip|piyano|minyatür
Pina Bausch hangi alanda ünlüdür?|dans tiyatrosu|tezhip|piyano|ebru
Yayoi Kusama hangi alanda ünlüdür?|puantiyeli enstalasyon|heykel|tiyatro ve sinema|fotoğraf
Hergé hangi alanda ünlüdür?|çizgi roman|dans tiyatrosu|enstalasyon|resim
"Tenten" çizgi roman ya da karakterinin çizeri kimdir?|Hergé|Oğuz Aral|Art Spiegelman|Peyo
"Red Kit" çizgi roman ya da karakterinin çizeri kimdir?|Morris|Peyo|Bülent Üstün|Eiichiro Oda
"Asteriks" çizgi roman ya da karakterinin çizeri kimdir?|Albert Uderzo|Akira Toriyama|Oğuz Aral|Eiichiro Oda
"Avanak Avni" çizgi roman ya da karakterinin çizeri kimdir?|Oğuz Aral|Akira Toriyama|Hergé|Peyo
"Abdülcanbaz" çizgi roman ya da karakterinin çizeri kimdir?|Turhan Selçuk|Akira Toriyama|Charles Schulz|Hergé
"Snoopy (Peanuts)" çizgi roman ya da karakterinin çizeri kimdir?|Charles Schulz|Turhan Selçuk|Jim Davis|Albert Uderzo
"Garfield" çizgi roman ya da karakterinin çizeri kimdir?|Jim Davis|Sezgin Burak|Albert Uderzo|Frank Miller
"Şirinler" çizgi roman ya da karakterinin çizeri kimdir?|Peyo|Hergé|Quino|Suat Yalaz
"Mafalda" çizgi roman ya da karakterinin çizeri kimdir?|Quino|Bill Watterson|Suat Yalaz|Turhan Selçuk
"Calvin ve Hobbes" çizgi roman ya da karakterinin çizeri kimdir?|Bill Watterson|Charles Schulz|Turhan Selçuk|Eiichiro Oda
"Kötü Kedi Şerafettin" çizgi roman ya da karakterinin çizeri kimdir?|Bülent Üstün|Turhan Selçuk|Art Spiegelman|Eiichiro Oda
"Tarkan (çizgi roman)" çizgi roman ya da karakterinin çizeri kimdir?|Sezgin Burak|Quino|Art Spiegelman|Hergé
"Karaoğlan" çizgi roman ya da karakterinin çizeri kimdir?|Suat Yalaz|Akira Toriyama|Turhan Selçuk|Charles Schulz
"Maus" çizgi roman ya da karakterinin çizeri kimdir?|Art Spiegelman|Bülent Üstün|Charles Schulz|Oğuz Aral
"Persepolis" çizgi roman ya da karakterinin çizeri kimdir?|Marjane Satrapi|Sezgin Burak|Hergé|Bill Watterson
"Dragon Ball" çizgi roman ya da karakterinin çizeri kimdir?|Akira Toriyama|Charles Schulz|Sezgin Burak|Jim Davis
"One Piece" çizgi roman ya da karakterinin çizeri kimdir?|Eiichiro Oda|Quino|Albert Uderzo|Turhan Selçuk
"Sin City" çizgi roman ya da karakterinin çizeri kimdir?|Frank Miller|Jim Davis|Suat Yalaz|Eiichiro Oda
"Mona Lisa" tablosunun ressamı kimdir?|Leonardo da Vinci|İvan Ayvazovski|Paul Gauguin|Andy Warhol
"Yıldızlı Gece" tablosunun ressamı kimdir?|Vincent van Gogh|Jan van Eyck|Jacques-Louis David|Gustav Klimt
"Çığlık" tablosunun ressamı kimdir?|Edvard Munch|Marc Chagall|J. M. W. Turner|Piet Mondrian
"Guernica" tablosunun ressamı kimdir?|Pablo Picasso|Leonardo da Vinci|Georges Seurat|Claude Monet
"İnci Küpeli Kız" tablosunun ressamı kimdir?|Johannes Vermeer|Sandro Botticelli|Andy Warhol|Hieronymus Bosch
"Belleğin Azmi (eriyen saatler)" tablosunun ressamı kimdir?|Salvador Dalí|Edward Hopper|İlya Repin|Hokusai
"Öpücük (altın yaldızlı)" tablosunun ressamı kimdir?|Gustav Klimt|Marc Chagall|Leonardo da Vinci|Kazimir Maleviç
"Kaplumbağa Terbiyecisi" tablosunun ressamı kimdir?|Osman Hamdi Bey|Marc Chagall|Raffaello|Grant Wood
"Gece Devriyesi" tablosunun ressamı kimdir?|Rembrandt|Sandro Botticelli|Jan van Eyck|Andrew Wyeth
"Venüs'ün Doğuşu" tablosunun ressamı kimdir?|Sandro Botticelli|Andy Warhol|Edward Hopper|İlya Repin
"Atina Okulu" tablosunun ressamı kimdir?|Raffaello|J. M. W. Turner|Andrew Wyeth|Grant Wood
"Las Meninas" tablosunun ressamı kimdir?|Diego Velázquez|Hieronymus Bosch|Grant Wood|Georges Seurat
"3 Mayıs 1808" tablosunun ressamı kimdir?|Francisco Goya|Paul Gauguin|Edvard Munch|Piet Mondrian
"Halka Yol Gösteren Özgürlük" tablosunun ressamı kimdir?|Eugène Delacroix|Grant Wood|John Constable|Rembrandt
"İzlenim: Gün Doğumu" tablosunun ressamı kimdir?|Claude Monet|Raffaello|Jan van Eyck|Edgar Degas
"Moulin de la Galette'te Dans" tablosunun ressamı kimdir?|Auguste Renoir|Pablo Picasso|James McNeill Whistler|Vincent van Gogh
"Kırda Öğle Yemeği" tablosunun ressamı kimdir?|Édouard Manet|Andy Warhol|James McNeill Whistler|Caspar David Friedrich
"Grande Jatte Adası'nda Pazar" tablosunun ressamı kimdir?|Georges Seurat|Frida Kahlo|Henri Matisse|Jacques-Louis David
"İnsanoğlu (yüzü elmayla örtülü adam)" tablosunun ressamı kimdir?|René Magritte|Osman Hamdi Bey|Claude Monet|Georges Seurat
"Kanagawa'nın Büyük Dalgası" tablosunun ressamı kimdir?|Hokusai|Georges Seurat|Pieter Bruegel|Paul Cézanne
"Gece Kuşları" tablosunun ressamı kimdir?|Edward Hopper|Paul Gauguin|Edgar Degas|Henri Matisse
"Amerikan Gotiği" tablosunun ressamı kimdir?|Grant Wood|Édouard Manet|Pablo Picasso|İvan Ayvazovski
"Campbell Çorba Konserveleri" tablosunun ressamı kimdir?|Andy Warhol|Sandro Botticelli|Paul Gauguin|Pieter Bruegel
"İki Frida" tablosunun ressamı kimdir?|Frida Kahlo|Edvard Munch|Eugène Delacroix|Paul Gauguin
"Dünyevi Zevkler Bahçesi" tablosunun ressamı kimdir?|Hieronymus Bosch|Edward Hopper|Gentile Bellini|İlya Repin
"Babil Kulesi (1563)" tablosunun ressamı kimdir?|Pieter Bruegel|Claude Monet|Grant Wood|Henri Matisse
"Arnolfini'nin Düğünü" tablosunun ressamı kimdir?|Jan van Eyck|Marc Chagall|Osman Hamdi Bey|Claude Monet
"Siyah Kare" tablosunun ressamı kimdir?|Kazimir Maleviç|Hieronymus Bosch|Raffaello|Rembrandt
"Kırmızı, Sarı ve Mavi Kompozisyon" tablosunun ressamı kimdir?|Piet Mondrian|Frida Kahlo|Caspar David Friedrich|Edgar Degas
"Dans (el ele dönen kırmızı figürler)" tablosunun ressamı kimdir?|Henri Matisse|Francisco Goya|Pieter Bruegel|James McNeill Whistler
"Medusa'nın Salı" tablosunun ressamı kimdir?|Théodore Géricault|Edward Hopper|Jan van Eyck|Pieter Bruegel
"Bulutların Üzerinde Yolculuk" tablosunun ressamı kimdir?|Caspar David Friedrich|J. M. W. Turner|İlya Repin|Eugène Delacroix
"Kart Oynayanlar" tablosunun ressamı kimdir?|Paul Cézanne|Georges Seurat|Andy Warhol|Eugène Delacroix
"Nereden Geliyoruz? Neyiz? Nereye Gidiyoruz?" tablosunun ressamı kimdir?|Paul Gauguin|Théodore Géricault|Paul Cézanne|Caravaggio
"Dans Sınıfı" tablosunun ressamı kimdir?|Edgar Degas|John Constable|Frida Kahlo|Grant Wood
"Marat'nın Ölümü" tablosunun ressamı kimdir?|Jacques-Louis David|Hokusai|Edgar Degas|Henri Matisse
"Volga Mavnacıları" tablosunun ressamı kimdir?|İlya Repin|Pablo Picasso|Francisco Goya|Gustav Klimt
"Dokuzuncu Dalga" tablosunun ressamı kimdir?|İvan Ayvazovski|Auguste Renoir|Andy Warhol|Georges Seurat
"Fatih Sultan Mehmed Portresi (1480)" tablosunun ressamı kimdir?|Gentile Bellini|İlya Repin|İvan Ayvazovski|James McNeill Whistler
"Ben ve Köyüm" tablosunun ressamı kimdir?|Marc Chagall|Grant Wood|Edward Hopper|René Magritte
"Kızıl Balon" tablosunun ressamı kimdir?|Paul Klee|Eugène Delacroix|Rembrandt|Andy Warhol
"Yağmur, Buhar ve Hız" tablosunun ressamı kimdir?|J. M. W. Turner|Hieronymus Bosch|Jan van Eyck|Edward Hopper
"Saman Arabası" tablosunun ressamı kimdir?|John Constable|Kazimir Maleviç|René Magritte|Pablo Picasso
"Judith'in Holofernes'i Öldürmesi (1599)" tablosunun ressamı kimdir?|Caravaggio|J. M. W. Turner|Rembrandt|Eugène Delacroix
"Whistler'ın Annesi" tablosunun ressamı kimdir?|James McNeill Whistler|Hieronymus Bosch|Edgar Degas|Raffaello
"Christina'nın Dünyası" tablosunun ressamı kimdir?|Andrew Wyeth|Auguste Renoir|Marc Chagall|Edward Hopper
Louvre Müzesi hangi şehirdedir?|Paris|Barselona|Floransa|Amsterdam
Prado Müzesi hangi şehirdedir?|Madrid|Milano|Moskova|Prag
Uffizi Galerisi hangi şehirdedir?|Floransa|Gaziantep|Amsterdam|Brüksel
Hermitage Müzesi hangi şehirdedir?|Saint Petersburg|Viyana|Moskova|Bilbao
Rijksmuseum hangi şehirdedir?|Amsterdam|Milano|Brüksel|Bilbao
Pergamon Müzesi hangi şehirdedir?|Berlin|Konya|Moskova|Saint Petersburg
British Museum hangi şehirdedir?|Londra|Atina|İstanbul|Kopenhag
Guggenheim'ın titanyum kaplı ünlü binası hangi şehirdedir?|Bilbao|İstanbul|Milano|Eskişehir
Metropolitan Sanat Müzesi hangi şehirdedir?|New York|Vatikan|Konya|Bilbao
Zeugma Mozaik Müzesi hangi şehirdedir?|Gaziantep|Brüksel|Dubai|Madrid
Anadolu Medeniyetleri Müzesi hangi şehirdedir?|Ankara|İstanbul|Paris|Milano
Pera Müzesi hangi şehirdedir?|İstanbul|Eskişehir|Madrid|Milano
Mevlâna Müzesi hangi şehirdedir?|Konya|Milano|İstanbul|Çanakkale
Akropolis Müzesi hangi şehirdedir?|Atina|Bayburt|Floransa|Konya
Munch Müzesi hangi şehirdedir?|Oslo|Bilbao|Kuala Lumpur|Çanakkale
Belvedere Sarayı hangi şehirdedir?|Viyana|Rio de Janeiro|Seattle|Ankara
Accademia'daki Davut heykeli hangi şehirdedir?|Floransa|Kopenhag|Moskova|Milano
Sagrada Família hangi şehirdedir?|Barselona|New York|Eskişehir|Madrid
Aziz Vasil Katedrali hangi şehirdedir?|Moskova|Bayburt|Brüksel|Seattle
La Scala Opera Binası hangi şehirdedir?|Milano|Prag|Rio de Janeiro|Londra
Bolşoy Tiyatrosu hangi şehirdedir?|Moskova|Londra|Viyana|Vatikan
Küçük Deniz Kızı heykeli hangi şehirdedir?|Kopenhag|Moskova|İstanbul|New York
Kurtarıcı İsa heykeli hangi şehirdedir?|Rio de Janeiro|Londra|Barselona|Gaziantep
Manneken Pis heykeli hangi şehirdedir?|Brüksel|Prag|Ankara|Bayburt
Charles Köprüsü hangi şehirdedir?|Prag|İstanbul|Madrid|New York
Son Akşam Yemeği freski hangi şehirdedir?|Milano|Amsterdam|Londra|Ankara
Sistina Şapeli hangi şehirdedir?|Vatikan|New York|Milano|Londra
Odunpazarı Modern Müze hangi şehirdedir?|Eskişehir|Gaziantep|Kuala Lumpur|Ankara
Troya Müzesi hangi şehirdedir?|Çanakkale|Moskova|Barselona|Milano
Baksı Müzesi hangi şehirdedir?|Bayburt|Brüksel|Bilbao|İstanbul
Uzay İğnesi hangi şehirdedir?|Seattle|Brüksel|Gaziantep|Bilbao
Atomium hangi şehirdedir?|Brüksel|Dubai|Milano|Barselona
Dans Eden Ev hangi şehirdedir?|Prag|Milano|Moskova|Brüksel
Burç Halife hangi şehirdedir?|Dubai|Milano|Moskova|Kopenhag
Petronas Kuleleri hangi şehirdedir?|Kuala Lumpur|Vatikan|Madrid|Rio de Janeiro
Selimiye Camii hangi mimarın ya da sanatçının eseridir?|Mimar Sinan|Oscar Niemeyer|Norman Foster|Auguste Rodin
Sultanahmet Camii hangi mimarın ya da sanatçının eseridir?|Sedefkâr Mehmed Ağa|Anish Kapoor|Frédéric Auguste Bartholdi|Gürdal Duyar
Sagrada Família tasarımı hangi mimarın ya da sanatçının eseridir?|Antoni Gaudí|Jeff Koons|Frank Gehry|Le Corbusier
Guggenheim Bilbao hangi mimarın ya da sanatçının eseridir?|Frank Gehry|Louise Bourgeois|Marcel Duchamp|Tralleisli Anthemios ve Miletli İsidoros
Louvre'un cam piramidi hangi mimarın ya da sanatçının eseridir?|İ. M. Pei|Mimar Sinan|Sedefkâr Mehmed Ağa|İlhan Koman
Sidney Opera Binası hangi mimarın ya da sanatçının eseridir?|Jørn Utzon|Frédéric Auguste Bartholdi|Frank Gehry|Mehmet Aksoy
Şelale Evi hangi mimarın ya da sanatçının eseridir?|Frank Lloyd Wright|Marcel Duchamp|Emin Onat ve Orhan Arda|Filippo Brunelleschi
Haydar Aliyev Merkezi hangi mimarın ya da sanatçının eseridir?|Zaha Hadid|Oscar Niemeyer|Frank Lloyd Wright|Gian Lorenzo Bernini
Villa Savoye hangi mimarın ya da sanatçının eseridir?|Le Corbusier|Filippo Brunelleschi|Sedefkâr Mehmed Ağa|Tralleisli Anthemios ve Miletli İsidoros
Pompidou Merkezi (Richard Rogers ile) hangi mimarın ya da sanatçının eseridir?|Renzo Piano|Maurizio Cattelan|İ. M. Pei|Anish Kapoor
Reichstag'ın cam kubbesi hangi mimarın ya da sanatçının eseridir?|Norman Foster|Frank Lloyd Wright|Jeff Koons|Auguste Rodin
Brasilia'daki Ulusal Kongre hangi mimarın ya da sanatçının eseridir?|Oscar Niemeyer|Auguste Rodin|Filippo Brunelleschi|Frédéric Auguste Bartholdi
Anıtkabir hangi mimarın ya da sanatçının eseridir?|Emin Onat ve Orhan Arda|Maurizio Cattelan|İ. M. Pei|Tralleisli Anthemios ve Miletli İsidoros
Ayasofya hangi mimarın ya da sanatçının eseridir?|Tralleisli Anthemios ve Miletli İsidoros|Jørn Utzon|Frank Gehry|Mehmet Aksoy
Floransa Katedrali'nin kubbesi hangi mimarın ya da sanatçının eseridir?|Filippo Brunelleschi|Norman Foster|Frank Lloyd Wright|Jørn Utzon
Aziz Petrus Meydanı hangi mimarın ya da sanatçının eseridir?|Gian Lorenzo Bernini|Oscar Niemeyer|Emin Onat ve Orhan Arda|Jeff Koons
Davut heykeli hangi mimarın ya da sanatçının eseridir?|Michelangelo|Mimar Sinan|Gian Lorenzo Bernini|Banksy
Düşünen Adam heykeli hangi mimarın ya da sanatçının eseridir?|Auguste Rodin|Marcel Duchamp|Tralleisli Anthemios ve Miletli İsidoros|Sedefkâr Mehmed Ağa
Örümcek heykeli Maman hangi mimarın ya da sanatçının eseridir?|Louise Bourgeois|Frank Gehry|Auguste Rodin|Frank Lloyd Wright
Balonlu Köpek hangi mimarın ya da sanatçının eseridir?|Jeff Koons|İlhan Koman|Mehmet Aksoy|Tralleisli Anthemios ve Miletli İsidoros
Çeşme adlı pisuvar hangi mimarın ya da sanatçının eseridir?|Marcel Duchamp|Maurizio Cattelan|Mehmet Aksoy|Zaha Hadid
Balonlu Kız duvar resmi hangi mimarın ya da sanatçının eseridir?|Banksy|Anish Kapoor|Norman Foster|Gian Lorenzo Bernini
Chicago'daki Bulut Kapısı (Fasulye) hangi mimarın ya da sanatçının eseridir?|Anish Kapoor|Antoni Gaudí|Auguste Rodin|İlhan Koman
İnsanlık Anıtı hangi mimarın ya da sanatçının eseridir?|Mehmet Aksoy|Gian Lorenzo Bernini|Frank Lloyd Wright|İlhan Koman
Duvara bantlanan muz hangi mimarın ya da sanatçının eseridir?|Maurizio Cattelan|Frank Lloyd Wright|Tralleisli Anthemios ve Miletli İsidoros|Mehmet Aksoy
Özgürlük Heykeli hangi mimarın ya da sanatçının eseridir?|Frédéric Auguste Bartholdi|Oscar Niemeyer|Renzo Piano|Marcel Duchamp
Güzel İstanbul heykeli hangi mimarın ya da sanatçının eseridir?|Gürdal Duyar|Auguste Rodin|Anish Kapoor|Emin Onat ve Orhan Arda
Akdeniz heykeli (kollarını açmış kadın) hangi mimarın ya da sanatçının eseridir?|İlhan Koman|Auguste Rodin|Frank Gehry|Michelangelo
Sanatta "Fresk" ne demektir?|yaş sıva üzerine yapılan duvar resmi|renkli cam resmi|yumuşak geçişli gölgeleme|ilk gösterim
Sanatta "Tezhip" ne demektir?|altınla yapılan kitap süslemesi|boyalı ve süslü ahşap işçiliği|ince gümüş tel işçiliği|Japon çiçek düzenleme sanatı
Sanatta "Ebru" ne demektir?|su üzerinde yapılan kâğıt boyama|hazırlıksız oynama|derinlik etkisi veren çizim yöntemi|yüzeyden kabartma olarak yapılan heykel
Sanatta "Minyatür" ne demektir?|kitap için yapılan küçük ve ayrıntılı resim|oyuncunun uzun soluklu konuşması|altınla yapılan kitap süslemesi|kırık seramiği altınla onarma
Sanatta "Hat" ne demektir?|güzel yazı sanatı|kırık seramiği altınla onarma|boyaların karıştırıldığı levha|yüzeyden kabartma olarak yapılan heykel
Sanatta "Çini" ne demektir?|sırlı pişmiş toprak süsleme|kitap için yapılan küçük ve ayrıntılı resim|cansız nesnelerin resmi|kırık seramiği altınla onarma
Sanatta "Natürmort" ne demektir?|cansız nesnelerin resmi|üç parçalı resim|derinlik etkisi veren çizim yöntemi|yaş sıva üzerine yapılan duvar resmi
Sanatta "Portre" ne demektir?|bir kişinin yüzünün betimi|kazınmış kalıptan baskı|duyuru amaçlı basılı resim|derinlik etkisi veren çizim yöntemi
Sanatta "Mozaik" ne demektir?|küçük parçaların yan yana dizilmesi|sahnenin görünümünü oluşturan düzen|kâğıt katlama sanatı|ilk gösterim
Sanatta "Vitray" ne demektir?|renkli cam resmi|seyircinin perde arasında beklediği salon|ince gümüş tel işçiliği|sözsüz oyun
Sanatta "Kolaj" ne demektir?|farklı parçaların yapıştırılmasıyla yapılan eser|boyalı ve süslü ahşap işçiliği|cansız nesnelerin resmi|kitap için yapılan küçük ve ayrıntılı resim
Sanatta "Otoportre" ne demektir?|sanatçının kendi portresi|hazırlıksız oynama|kâğıt oyma sanatı|derinlik etkisi veren çizim yöntemi
Sanatta "Tuval" ne demektir?|üzerine resim yapılan gerilmiş bez|dans adımlarının tasarımı|sanatçının kendi portresi|kâğıt oyma sanatı
Sanatta "Palet" ne demektir?|boyaların karıştırıldığı levha|Japon çiçek düzenleme sanatı|oyulan yüzeye başka malzeme yerleştirme|dans adımlarının tasarımı
Sanatta "Büst" ne demektir?|baş ve omuzları gösteren heykel|boyalı ve süslü ahşap işçiliği|küçük parçaların yan yana dizilmesi|oyuncuya unuttuğu sözü fısıldayan kişi
Sanatta "Rölyef" ne demektir?|yüzeyden kabartma olarak yapılan heykel|boyalı ve süslü ahşap işçiliği|sahnenin görünümünü oluşturan düzen|üç parçalı resim
Sanatta "Gravür" ne demektir?|kazınmış kalıptan baskı|baş ve omuzları gösteren heykel|iğneyle yapılan ince dantel|sahnenin görünümünü oluşturan düzen
Sanatta "Perspektif" ne demektir?|derinlik etkisi veren çizim yöntemi|iğneyle yapılan ince dantel|sahnenin görünümünü oluşturan düzen|sözsüz oyun
Sanatta "Sfumato" ne demektir?|yumuşak geçişli gölgeleme|güzel yazı yazma sanatı|güzel yazı sanatı|derinlik etkisi veren çizim yöntemi
Sanatta "Triptik" ne demektir?|üç parçalı resim|Japon çiçek düzenleme sanatı|oyulan yüzeye başka malzeme yerleştirme|kitap için yapılan küçük ve ayrıntılı resim
Sanatta "Pandomim" ne demektir?|sözsüz oyun|boyalı ve süslü ahşap işçiliği|boyaların karıştırıldığı levha|küçük parçaların yan yana dizilmesi
Sanatta "Tirat" ne demektir?|oyuncunun uzun soluklu konuşması|yüzeyden kabartma olarak yapılan heykel|ince gümüş tel işçiliği|kâğıt oyma sanatı
Sanatta "Dekor" ne demektir?|sahnenin görünümünü oluşturan düzen|seyircinin perde arasında beklediği salon|kâğıt oyma sanatı|oyulan yüzeye başka malzeme yerleştirme
Sanatta "Suflör" ne demektir?|oyuncuya unuttuğu sözü fısıldayan kişi|duyuru amaçlı basılı resim|Japon çiçek düzenleme sanatı|üç parçalı resim
Sanatta "Fuaye" ne demektir?|seyircinin perde arasında beklediği salon|sırlı pişmiş toprak süsleme|ince gümüş tel işçiliği|iğneyle yapılan ince dantel
Sanatta "Prömiyer" ne demektir?|ilk gösterim|bir kişinin yüzünün betimi|duyuru amaçlı basılı resim|ince gümüş tel işçiliği
Sanatta "Koreografi" ne demektir?|dans adımlarının tasarımı|yüzeyden kabartma olarak yapılan heykel|iğneyle yapılan ince dantel|kitap için yapılan küçük ve ayrıntılı resim
Sanatta "Doğaçlama" ne demektir?|hazırlıksız oynama|farklı parçaların yapıştırılmasıyla yapılan eser|üç parçalı resim|kırık seramiği altınla onarma
Sanatta "Telkâri" ne demektir?|ince gümüş tel işçiliği|kırık seramiği altınla onarma|su üzerinde yapılan kâğıt boyama|üç parçalı resim
Sanatta "Katı" ne demektir?|kâğıt oyma sanatı|abartılı ve güldürücü çizim|kırık seramiği altınla onarma|su üzerinde yapılan kâğıt boyama
Sanatta "Kündekâri" ne demektir?|çivisiz geçme ahşap işçiliği|oyuncuya unuttuğu sözü fısıldayan kişi|su üzerinde yapılan kâğıt boyama|boyaların karıştırıldığı levha
Sanatta "Edirnekâri" ne demektir?|boyalı ve süslü ahşap işçiliği|küçük parçaların yan yana dizilmesi|yumuşak geçişli gölgeleme|yaş sıva üzerine yapılan duvar resmi
Sanatta "Oya" ne demektir?|iğneyle yapılan ince dantel|dans adımlarının tasarımı|güzel yazı yazma sanatı|oyuncunun uzun soluklu konuşması
Sanatta "Kakma" ne demektir?|oyulan yüzeye başka malzeme yerleştirme|kitap için yapılan küçük ve ayrıntılı resim|kazınmış kalıptan baskı|baş ve omuzları gösteren heykel
Sanatta "Origami" ne demektir?|kâğıt katlama sanatı|oyuncunun uzun soluklu konuşması|kâğıt oyma sanatı|ilk gösterim
Sanatta "İkebana" ne demektir?|Japon çiçek düzenleme sanatı|oyuncuya unuttuğu sözü fısıldayan kişi|kazınmış kalıptan baskı|güzel yazı sanatı
Sanatta "Kintsugi" ne demektir?|kırık seramiği altınla onarma|cansız nesnelerin resmi|çivisiz geçme ahşap işçiliği|oyuncuya unuttuğu sözü fısıldayan kişi
Sanatta "Kaligrafi" ne demektir?|güzel yazı yazma sanatı|duyuru amaçlı basılı resim|kâğıt katlama sanatı|kazınmış kalıptan baskı
Sanatta "Karikatür" ne demektir?|abartılı ve güldürücü çizim|ince gümüş tel işçiliği|cansız nesnelerin resmi|üzerine resim yapılan gerilmiş bez
Sanatta "Afiş" ne demektir?|duyuru amaçlı basılı resim|yaş sıva üzerine yapılan duvar resmi|üç parçalı resim|kâğıt oyma sanatı
Tango dansı hangi ülkeyle özdeşleşmiştir?|Arjantin|Fransa|İtalya|İspanya
Flamenko dansı hangi ülkeyle özdeşleşmiştir?|İspanya|Avusturya|ABD (Hawaii)|Çekya
Samba dansı hangi ülkeyle özdeşleşmiştir?|Brezilya|Yunanistan|Portekiz|ABD (Hawaii)
Vals dansı hangi ülkeyle özdeşleşmiştir?|Avusturya|Küba|Çekya|Yeni Zelanda
Sirtaki dansı hangi ülkeyle özdeşleşmiştir?|Yunanistan|Avusturya|Hindistan|Çekya
Hula dansı hangi ülkeyle özdeşleşmiştir?|ABD (Hawaii)/ABD/Hawaii|Polonya|Çekya|Macaristan
Haka dansı hangi ülkeyle özdeşleşmiştir?|Yeni Zelanda|Fransa|Macaristan|Arjantin
Polka dansı hangi ülkeyle özdeşleşmiştir?|Çekya|Dominik Cumhuriyeti|Ukrayna|Yeni Zelanda
Kathakali dansı hangi ülkeyle özdeşleşmiştir?|Hindistan|Türkiye|Avusturya|İrlanda
Riverdance ile ünlenen step dansı dansı hangi ülkeyle özdeşleşmiştir?|İrlanda|Çekya|Kolombiya|Hindistan
Salsa dansı hangi ülkeyle özdeşleşmiştir?|Küba|İtalya|İspanya|Brezilya
Kankan dansı hangi ülkeyle özdeşleşmiştir?|Fransa|İspanya|Hindistan|Kolombiya
Kazaçok dansı hangi ülkeyle özdeşleşmiştir?|Ukrayna|Yeni Zelanda|Hindistan|İspanya
Merengue dansı hangi ülkeyle özdeşleşmiştir?|Dominik Cumhuriyeti|Yunanistan|İrlanda|Fransa
Zeybek dansı hangi ülkeyle özdeşleşmiştir?|Türkiye|Yunanistan|Yeni Zelanda|Arjantin
Cumbia dansı hangi ülkeyle özdeşleşmiştir?|Kolombiya|Çekya|Türkiye|Ukrayna
Çardaş dansı hangi ülkeyle özdeşleşmiştir?|Macaristan|Yunanistan|Fransa|Yeni Zelanda
Tarantella dansı hangi ülkeyle özdeşleşmiştir?|İtalya|ABD (Hawaii)|Türkiye|Fransa
Mazurka dansı hangi ülkeyle özdeşleşmiştir?|Polonya|Yunanistan|ABD (Hawaii)|Ukrayna
Vira dansı hangi ülkeyle özdeşleşmiştir?|Portekiz|İspanya|Avusturya|Dağıstan (Rusya)
Lezginka dansı hangi ülkeyle özdeşleşmiştir?|Dağıstan (Rusya)/Rusya/Dağıstan|Brezilya|Yeni Zelanda|Avusturya
Claude Monet hangi sanat akımının öncüsü ya da temsilcisidir?|izlenimcilik/empresyonizm|dışavurumculuk|kübizm|minimalizm
Pablo Picasso hangi sanat akımının öncüsü ya da temsilcisidir?|kübizm|Bauhaus|pop art|gerçekçilik
Salvador Dalí hangi sanat akımının öncüsü ya da temsilcisidir?|gerçeküstücülük/sürrealizm|gerçekçilik|minimalizm|dışavurumculuk
Andy Warhol hangi sanat akımının öncüsü ya da temsilcisidir?|pop art|fovizm|izlenimcilik|dadaizm
Edvard Munch hangi sanat akımının öncüsü ya da temsilcisidir?|dışavurumculuk/ekspresyonizm|art nouveau|noktacılık|yeni klasikçilik
Georges Seurat hangi sanat akımının öncüsü ya da temsilcisidir?|noktacılık/puantilizm|fütürizm|dadaizm|fovizm
Tristan Tzara hangi sanat akımının öncüsü ya da temsilcisidir?|dadaizm|Bauhaus|soyut dışavurumculuk|art nouveau
Henri Matisse hangi sanat akımının öncüsü ya da temsilcisidir?|fovizm|dışavurumculuk|romantizm|pop art
Caravaggio hangi sanat akımının öncüsü ya da temsilcisidir?|barok|fütürizm|dışavurumculuk|fovizm
Filippo Marinetti hangi sanat akımının öncüsü ya da temsilcisidir?|fütürizm/gelecekçilik|Bauhaus|pop art|fovizm
Jackson Pollock hangi sanat akımının öncüsü ya da temsilcisidir?|soyut dışavurumculuk|dadaizm|minimalizm|gerçeküstücülük
Alphonse Mucha hangi sanat akımının öncüsü ya da temsilcisidir?|art nouveau|romantizm|op art|fovizm
Walter Gropius hangi sanat akımının öncüsü ya da temsilcisidir?|Bauhaus|romantizm|yeni klasikçilik|soyut dışavurumculuk
Eugène Delacroix hangi sanat akımının öncüsü ya da temsilcisidir?|romantizm|minimalizm|fovizm|Bauhaus
Gustave Courbet hangi sanat akımının öncüsü ya da temsilcisidir?|gerçekçilik/realizm|soyut dışavurumculuk|op art|izlenimcilik
Jacques-Louis David hangi sanat akımının öncüsü ya da temsilcisidir?|yeni klasikçilik|dışavurumculuk|gerçeküstücülük|kübizm
Victor Vasarely hangi sanat akımının öncüsü ya da temsilcisidir?|op art|noktacılık|soyut dışavurumculuk|yeni klasikçilik
Donald Judd hangi sanat akımının öncüsü ya da temsilcisidir?|minimalizm|yeni klasikçilik|fütürizm|gerçeküstücülük
"Hamlet" oyununun yazarı kimdir?|William Shakespeare|Sofokles|Şinasi|Sermet Çağan
"Vişne Bahçesi" oyununun yazarı kimdir?|Anton Çehov|Nikolay Gogol|Aristofanes|Sofokles
"Godot'yu Beklerken" oyununun yazarı kimdir?|Samuel Beckett|Goethe|Ekrem Reşit Rey|Henrik İbsen
"Bir Bebek Evi" oyununun yazarı kimdir?|Henrik İbsen|Aristofanes|Anton Çehov|Eugène İonesco
"Cimri" oyununun yazarı kimdir?|Molière|August Strindberg|Nikolay Gogol|Samuel Beckett
"Kral Oidipus" oyununun yazarı kimdir?|Sofokles|Molière|Namık Kemal|Sermet Çağan
"Satıcının Ölümü" oyununun yazarı kimdir?|Arthur Miller|Namık Kemal|Molière|William Shakespeare
"Arzu Tramvayı" oyununun yazarı kimdir?|Tennessee Williams|Sofokles|Haldun Taner|Namık Kemal
"Keşanlı Ali Destanı" oyununun yazarı kimdir?|Haldun Taner|Tennessee Williams|Henrik İbsen|Molière
"Lüküs Hayat'ın sözleri" oyununun yazarı kimdir?|Ekrem Reşit Rey|William Shakespeare|Luigi Pirandello|Haldun Taner
"Cesaret Ana ve Çocukları" oyununun yazarı kimdir?|Bertolt Brecht|Goethe|Sofokles|Tennessee Williams
"Kel Şarkıcı" oyununun yazarı kimdir?|Eugène İonesco|Samuel Beckett|Sermet Çağan|George Bernard Shaw
"Pygmalion" oyununun yazarı kimdir?|George Bernard Shaw|Sofokles|Oscar Wilde|Namık Kemal
"Müfettiş" oyununun yazarı kimdir?|Nikolay Gogol|Goethe|Bertolt Brecht|Tennessee Williams
"Kanlı Düğün" oyununun yazarı kimdir?|Federico García Lorca|Aristofanes|Goethe|Eugène İonesco
"Şair Evlenmesi" oyununun yazarı kimdir?|Şinasi|Eugène İonesco|Güngör Dilmen|George Bernard Shaw
"Faust" oyununun yazarı kimdir?|Goethe|Bertolt Brecht|Henrik İbsen|Ekrem Reşit Rey
"Ciddi Olmanın Önemi" oyununun yazarı kimdir?|Oscar Wilde|Federico García Lorca|Henrik İbsen|Namık Kemal
"Altı Şahıs Yazarını Arıyor" oyununun yazarı kimdir?|Luigi Pirandello|August Strindberg|Eugène İonesco|Haldun Taner
"Kurbağalar (Antik Yunan komedyası)" oyununun yazarı kimdir?|Aristofanes|Luigi Pirandello|Ekrem Reşit Rey|Tennessee Williams
"Julie Hanım (Matmazel Julie)" oyununun yazarı kimdir?|August Strindberg|Bertolt Brecht|Eugène İonesco|Namık Kemal
"Ayak Bacak Fabrikası" oyununun yazarı kimdir?|Sermet Çağan|August Strindberg|Arthur Miller|Oscar Wilde
"Vatan yahut Silistre" oyununun yazarı kimdir?|Namık Kemal|Tennessee Williams|Samuel Beckett|Aristofanes
"Midas'ın Kulakları" oyununun yazarı kimdir?|Güngör Dilmen|Federico García Lorca|Samuel Beckett|Arthur Miller`,
"Müzik": `
"Thriller" şarkısını hangi sanatçı ya da grup seslendirdi?|Michael Jackson|Eminem|Wham!|Jimi Hendrix
"Beat It" şarkısını hangi sanatçı ya da grup seslendirdi?|Michael Jackson|Nirvana|Beyoncé|The Doors
"We Will Rock You" şarkısını hangi sanatçı ya da grup seslendirdi?|Queen|Cyndi Lauper|Black Sabbath|Linkin Park
"Let It Be" şarkısını hangi sanatçı ya da grup seslendirdi?|The Beatles|Sting|Oasis|Depeche Mode
"Yellow Submarine" şarkısını hangi sanatçı ya da grup seslendirdi?|The Beatles|Mark Ronson ve Bruno Mars|Red Hot Chili Peppers|Amy Winehouse
"Come as You Are" şarkısını hangi sanatçı ya da grup seslendirdi?|Nirvana|Bob Marley|Red Hot Chili Peppers|Luis Fonsi
"Mamma Mia" şarkısını hangi sanatçı ya da grup seslendirdi?|ABBA|Spice Girls|U2|Dua Lipa
"Still Loving You" şarkısını hangi sanatçı ya da grup seslendirdi?|Scorpions|Queen|Céline Dion|Shakira
"Material Girl" şarkısını hangi sanatçı ya da grup seslendirdi?|Madonna|Justin Bieber|Adele|Miley Cyrus
"Is This Love (1978)" şarkısını hangi sanatçı ya da grup seslendirdi?|Bob Marley|Daft Punk|Los del Río|Bee Gees
"Wish You Were Here" şarkısını hangi sanatçı ya da grup seslendirdi?|Pink Floyd|Frank Sinatra|Europe|Metallica
"Paint It Black" şarkısını hangi sanatçı ya da grup seslendirdi?|The Rolling Stones|AC|Mark Ronson ve Bruno Mars|The Beatles
"Nothing Else Matters" şarkısını hangi sanatçı ya da grup seslendirdi?|Metallica|Bob Marley|The Cure|Sting
"Linger" şarkısını hangi sanatçı ya da grup seslendirdi?|The Cranberries|Pharrell Williams|Frank Sinatra|Michael Jackson
"Highway to Hell" şarkısını hangi sanatçı ya da grup seslendirdi?|AC/DC|The Beatles|Daft Punk|Gotye
"November Rain" şarkısını hangi sanatçı ya da grup seslendirdi?|Guns N' Roses|The Beatles|Madonna|Elton John
"Someone Like You" şarkısını hangi sanatçı ya da grup seslendirdi?|Adele|Bob Marley|Scorpions|Whitney Houston
"Whenever, Wherever" şarkısını hangi sanatçı ya da grup seslendirdi?|Shakira|Guns N' Roses|Daft Punk|Michael Jackson
"Don't Look Back in Anger" şarkısını hangi sanatçı ya da grup seslendirdi?|Oasis|The Cure|Whitney Houston|Taylor Swift
"Karma Police" şarkısını hangi sanatçı ya da grup seslendirdi?|Radiohead|Bob Dylan|Édith Piaf|Mark Ronson ve Bruno Mars
"Viva la Vida" şarkısını hangi sanatçı ya da grup seslendirdi?|Coldplay|Spice Girls|Depeche Mode|Black Sabbath
"Poker Face" şarkısını hangi sanatçı ya da grup seslendirdi?|Lady Gaga|Eminem|Bon Jovi|Justin Bieber
"Diamonds" şarkısını hangi sanatçı ya da grup seslendirdi?|Rihanna|The Rolling Stones|Sting|Los del Río
"Perfect" şarkısını hangi sanatçı ya da grup seslendirdi?|Ed Sheeran|Rammstein|Leonard Cohen|The Cure
"Fly Me to the Moon (ünlü yorumu)" şarkısını hangi sanatçı ya da grup seslendirdi?|Frank Sinatra|Miley Cyrus|Bob Dylan|David Bowie
"Non, je ne regrette rien" şarkısını hangi sanatçı ya da grup seslendirdi?|Édith Piaf|Europe|Shakira|Johnny Cash
"One (1991)" şarkısını hangi sanatçı ya da grup seslendirdi?|U2|Guns N' Roses|Coldplay|Eurythmics
"Shape of My Heart" şarkısını hangi sanatçı ya da grup seslendirdi?|Sting|Boney M.|Justin Bieber|Hozier
"Oops!... I Did It Again" şarkısını hangi sanatçı ya da grup seslendirdi?|Britney Spears|Depeche Mode|Dua Lipa|Hozier
"Starboy" şarkısını hangi sanatçı ya da grup seslendirdi?|The Weeknd|Pharrell Williams|Luis Fonsi|ABBA
"In the End" şarkısını hangi sanatçı ya da grup seslendirdi?|Linkin Park|Johnny Cash|Adele|Leonard Cohen
"I Will Always Love You (Bodyguard)" şarkısını hangi sanatçı ya da grup seslendirdi?|Whitney Houston|Europe|Katy Perry|Deep Purple
"My Heart Will Go On" şarkısını hangi sanatçı ya da grup seslendirdi?|Céline Dion|Lionel Richie|Shakira|Survivor
"Girls Just Want to Have Fun" şarkısını hangi sanatçı ya da grup seslendirdi?|Cyndi Lauper|The Clash|Bon Jovi|AC
"Sweet Dreams (1983)" şarkısını hangi sanatçı ya da grup seslendirdi?|Eurythmics|Bon Jovi|Bee Gees|Johnny Cash
"The Final Countdown" şarkısını hangi sanatçı ya da grup seslendirdi?|Europe|Evanescence|Ed Sheeran|Jimi Hendrix
"Livin' on a Prayer" şarkısını hangi sanatçı ya da grup seslendirdi?|Bon Jovi|Beyoncé|The Rolling Stones|Katy Perry
"Eye of the Tiger" şarkısını hangi sanatçı ya da grup seslendirdi?|Survivor|Boney M.|Leonard Cohen|Aretha Franklin
"Africa" şarkısını hangi sanatçı ya da grup seslendirdi?|Toto|Depeche Mode|O-Zone|Nirvana
"Hello (1983)" şarkısını hangi sanatçı ya da grup seslendirdi?|Lionel Richie|BTS|O-Zone|Wham!
"I Will Survive" şarkısını hangi sanatçı ya da grup seslendirdi?|Gloria Gaynor|Daft Punk|Madonna|Depeche Mode
"Stayin' Alive" şarkısını hangi sanatçı ya da grup seslendirdi?|Bee Gees|Black Sabbath|Lionel Richie|O-Zone
"Rasputin" şarkısını hangi sanatçı ya da grup seslendirdi?|Boney M.|The White Stripes|U2|Los del Río
"Careless Whisper" şarkısını hangi sanatçı ya da grup seslendirdi?|George Michael|Michael Jackson|Adele|Johnny Cash
"Last Christmas" şarkısını hangi sanatçı ya da grup seslendirdi?|Wham!|The Doors|Michael Jackson|Jimi Hendrix
"Rocket Man" şarkısını hangi sanatçı ya da grup seslendirdi?|Elton John|BTS|Katy Perry|Pink Floyd
"Space Oddity" şarkısını hangi sanatçı ya da grup seslendirdi?|David Bowie|Hozier|Pharrell Williams|Scorpions
"Like a Rolling Stone" şarkısını hangi sanatçı ya da grup seslendirdi?|Bob Dylan|Rihanna|Black Sabbath|Michael Jackson
"Hurt (2002 yorumu)" şarkısını hangi sanatçı ya da grup seslendirdi?|Johnny Cash|Metallica|Beyoncé|Survivor
"Jolene" şarkısını hangi sanatçı ya da grup seslendirdi?|Dolly Parton|The Clash|Linkin Park|Depeche Mode
"What a Wonderful World" şarkısını hangi sanatçı ya da grup seslendirdi?|Louis Armstrong|Nirvana|Frank Sinatra|Whitney Houston
"Respect" şarkısını hangi sanatçı ya da grup seslendirdi?|Aretha Franklin|The Killers|U2|Gotye
"Hallelujah (özgün)" şarkısını hangi sanatçı ya da grup seslendirdi?|Leonard Cohen|Aretha Franklin|Madonna|Daft Punk
"Light My Fire" şarkısını hangi sanatçı ya da grup seslendirdi?|The Doors|Luis Fonsi|Spice Girls|Leonard Cohen
"Purple Haze" şarkısını hangi sanatçı ya da grup seslendirdi?|Jimi Hendrix|Gotye|Deep Purple|The Cranberries
"Smoke on the Water" şarkısını hangi sanatçı ya da grup seslendirdi?|Deep Purple|Survivor|Queen|Black Sabbath
"Paranoid" şarkısını hangi sanatçı ya da grup seslendirdi?|Black Sabbath|Édith Piaf|Bon Jovi|The Cranberries
"Enjoy the Silence" şarkısını hangi sanatçı ya da grup seslendirdi?|Depeche Mode|Wham!|Ed Sheeran|Green Day
"Personal Jesus" şarkısını hangi sanatçı ya da grup seslendirdi?|Depeche Mode|Frank Sinatra|Mark Ronson ve Bruno Mars|Sting
"Boys Don't Cry" şarkısını hangi sanatçı ya da grup seslendirdi?|The Cure|Guns N' Roses|Whitney Houston|Black Sabbath
"London Calling" şarkısını hangi sanatçı ya da grup seslendirdi?|The Clash|Michael Jackson|The Weeknd|The Doors
"Basket Case" şarkısını hangi sanatçı ya da grup seslendirdi?|Green Day|Dua Lipa|Madonna|The Weeknd
"Californication" şarkısını hangi sanatçı ya da grup seslendirdi?|Red Hot Chili Peppers|Los del Río|The Cure|ABBA
"Seven Nation Army" şarkısını hangi sanatçı ya da grup seslendirdi?|The White Stripes|The Doors|Miley Cyrus|Bob Marley
"Mr. Brightside" şarkısını hangi sanatçı ya da grup seslendirdi?|The Killers|The Weeknd|Johnny Cash|Michael Jackson
"Chop Suey!" şarkısını hangi sanatçı ya da grup seslendirdi?|System of a Down|The Cure|The Beatles|Metallica
"Bring Me to Life" şarkısını hangi sanatçı ya da grup seslendirdi?|Evanescence|Deep Purple|The Doors|Eurythmics
"Du Hast" şarkısını hangi sanatçı ya da grup seslendirdi?|Rammstein|Bob Marley|Coldplay|The Cranberries
"Lose Yourself" şarkısını hangi sanatçı ya da grup seslendirdi?|Eminem|Wham!|Boney M.|Mark Ronson ve Bruno Mars
"Single Ladies" şarkısını hangi sanatçı ya da grup seslendirdi?|Beyoncé|Ed Sheeran|Shakira|O-Zone
"Baby" şarkısını hangi sanatçı ya da grup seslendirdi?|Justin Bieber|Spice Girls|System of a Down|Cyndi Lauper
"Shake It Off" şarkısını hangi sanatçı ya da grup seslendirdi?|Taylor Swift|The Cure|Lionel Richie|The Cranberries
"Firework" şarkısını hangi sanatçı ya da grup seslendirdi?|Katy Perry|Toto|Coldplay|Eminem
"Wrecking Ball" şarkısını hangi sanatçı ya da grup seslendirdi?|Miley Cyrus|Evanescence|Édith Piaf|George Michael
"Rehab" şarkısını hangi sanatçı ya da grup seslendirdi?|Amy Winehouse|The Killers|Hozier|Bon Jovi
"Get Lucky" şarkısını hangi sanatçı ya da grup seslendirdi?|Daft Punk|Eminem|The White Stripes|Green Day
"Barbie Girl" şarkısını hangi sanatçı ya da grup seslendirdi?|Aqua|Justin Bieber|Cyndi Lauper|O-Zone
"Macarena" şarkısını hangi sanatçı ya da grup seslendirdi?|Los del Río|Johnny Cash|Gotye|AC
"Wannabe" şarkısını hangi sanatçı ya da grup seslendirdi?|Spice Girls|ABBA|Amy Winehouse|Taylor Swift
"Dynamite (2020)" şarkısını hangi sanatçı ya da grup seslendirdi?|BTS|Elton John|Bob Marley|Dua Lipa
"Despacito" şarkısını hangi sanatçı ya da grup seslendirdi?|Luis Fonsi|Ed Sheeran|Gloria Gaynor|Los del Río
"Waka Waka" şarkısını hangi sanatçı ya da grup seslendirdi?|Shakira|Katy Perry|Elton John|The Beatles
"Happy" şarkısını hangi sanatçı ya da grup seslendirdi?|Pharrell Williams|Bee Gees|Lady Gaga|Shakira
"Uptown Funk" şarkısını hangi sanatçı ya da grup seslendirdi?|Mark Ronson ve Bruno Mars|Hozier|The Killers|AC
"Somebody That I Used to Know" şarkısını hangi sanatçı ya da grup seslendirdi?|Gotye|Coldplay|Dolly Parton|The Rolling Stones
"Take Me to Church" şarkısını hangi sanatçı ya da grup seslendirdi?|Hozier|Eminem|Pharrell Williams|BTS
"Dragostea Din Tei" şarkısını hangi sanatçı ya da grup seslendirdi?|O-Zone|The Cranberries|Édith Piaf|Elton John
"Levitating" şarkısını hangi sanatçı ya da grup seslendirdi?|Dua Lipa|Pink Floyd|The Beatles|Miley Cyrus
Türkçe "Gülpembe" şarkısı en çok kimin sesiyle bilinir?|Barış Manço|Melike Demirağ|Zülfü Livaneli|Erkin Koray
Türkçe "Dağlar Dağlar" şarkısı en çok kimin sesiyle bilinir?|Barış Manço|Sibel Can|Neşet Ertaş|Yonca Evcimik
Türkçe "Arkadaşım Eşek" şarkısı en çok kimin sesiyle bilinir?|Barış Manço|Emre Aydın|Âşık Mahzuni Şerif|Ankaralı Coşkun
Türkçe "Resimdeki Gözyaşları" şarkısı en çok kimin sesiyle bilinir?|Cem Karaca|Göksel|Mustafa Sandal|Sezen Aksu
Türkçe "Namus Belası" şarkısı en çok kimin sesiyle bilinir?|Cem Karaca|Yonca Evcimik|Zülfü Livaneli|İbrahim Tatlıses
Türkçe "Şaşkın" şarkısı en çok kimin sesiyle bilinir?|Erkin Koray|Sibel Can|Barış Manço|Teoman
Türkçe "Kuzu Kuzu" şarkısı en çok kimin sesiyle bilinir?|Tarkan|Âşık Mahzuni Şerif|Teoman|Duman
Türkçe "Dudu" şarkısı en çok kimin sesiyle bilinir?|Tarkan|Sezen Aksu|Barış Manço|Neşet Ertaş
Türkçe "Gülümse" şarkısı en çok kimin sesiyle bilinir?|Sezen Aksu|Melike Demirağ|Âşık Mahzuni Şerif|Âşık Veysel
Türkçe "Hadi Bakalım" şarkısı en çok kimin sesiyle bilinir?|Sezen Aksu|Ankaralı Coşkun|Barış Manço|Mustafa Sandal
Türkçe "Her Şeyi Yak" şarkısı en çok kimin sesiyle bilinir?|Duman|Cem Karaca|Sibel Can|Şebnem Ferah
Türkçe "Seni Kendime Sakladım" şarkısı en çok kimin sesiyle bilinir?|Duman|Barış Manço|Melike Demirağ|Mustafa Sandal
Türkçe "Deli" şarkısı en çok kimin sesiyle bilinir?|mor ve ötesi|Âşık Veysel|Volkan Konak|Sezen Aksu
Türkçe "Haydi Söyle" şarkısı en çok kimin sesiyle bilinir?|İbrahim Tatlıses|Şebnem Ferah|Barış Manço|Cem Karaca
Türkçe "Mavi Mavi" şarkısı en çok kimin sesiyle bilinir?|İbrahim Tatlıses|Haluk Levent|Teoman|Zülfü Livaneli
Türkçe "Batsın Bu Dünya" şarkısı en çok kimin sesiyle bilinir?|Orhan Gencebay|Kenan Doğulu|Zeki Müren|Âşık Mahzuni Şerif
Türkçe "Hatasız Kul Olmaz" şarkısı en çok kimin sesiyle bilinir?|Orhan Gencebay|Ferdi Tayfur|Âşık Mahzuni Şerif|mor ve ötesi
Türkçe "Affet" şarkısı en çok kimin sesiyle bilinir?|Müslüm Gürses|Duman|Mustafa Sandal|Sezen Aksu
Türkçe "Gitme Sana Muhtacım" şarkısı en çok kimin sesiyle bilinir?|Zeki Müren|Volkan Konak|Orhan Gencebay|mor ve ötesi
Türkçe "Petrol" şarkısı en çok kimin sesiyle bilinir?|Ajda Pekkan|Mustafa Sandal|Zülfü Livaneli|Erkin Koray
Türkçe "Bir Teselli Ver" şarkısı en çok kimin sesiyle bilinir?|Orhan Gencebay|Ümit Besen|Melike Demirağ|Mustafa Sandal
Türkçe "Nikâh Masası" şarkısı en çok kimin sesiyle bilinir?|Ümit Besen|Ferdi Tayfur|mor ve ötesi|MFÖ
Türkçe "Sil Baştan" şarkısı en çok kimin sesiyle bilinir?|Şebnem Ferah|Sezen Aksu|Sibel Can|Zülfü Livaneli
Türkçe "Can Kırıkları" şarkısı en çok kimin sesiyle bilinir?|Şebnem Ferah|Sezen Aksu|Orhan Gencebay|Âşık Veysel
Türkçe "Emmoğlu" şarkısı en çok kimin sesiyle bilinir?|Ferdi Tayfur|Şebnem Ferah|Barış Manço|Cem Karaca
Türkçe "Araba" şarkısı en çok kimin sesiyle bilinir?|Mustafa Sandal|Şebnem Ferah|Âşık Mahzuni Şerif|Haluk Levent
Türkçe "Aya Benzer" şarkısı en çok kimin sesiyle bilinir?|Mustafa Sandal|Tarkan|Yonca Evcimik|Neşet Ertaş
Türkçe "Padişah" şarkısı en çok kimin sesiyle bilinir?|Sibel Can|Duman|Şebnem Ferah|Göksel
Türkçe "Depresyondayım" şarkısı en çok kimin sesiyle bilinir?|Göksel|Neşet Ertaş|Tarkan|Yonca Evcimik
Türkçe "Paramparça" şarkısı en çok kimin sesiyle bilinir?|Teoman|Ankaralı Coşkun|Müslüm Gürses|Orhan Gencebay
Türkçe "İstanbul'da Sonbahar" şarkısı en çok kimin sesiyle bilinir?|Teoman|Orhan Gencebay|Tarkan|Yonca Evcimik
Türkçe "Bir Kadın Çizeceksin" şarkısı en çok kimin sesiyle bilinir?|MFÖ|Neşet Ertaş|Ferdi Tayfur|Emre Aydın
Türkçe "Güllerin İçinden" şarkısı en çok kimin sesiyle bilinir?|MFÖ|Ümit Besen|Neşet Ertaş|Barış Manço
Türkçe "Akdeniz Akşamları" şarkısı en çok kimin sesiyle bilinir?|Haluk Levent|Cem Karaca|MFÖ|Barış Manço
Türkçe "Elfida" şarkısı en çok kimin sesiyle bilinir?|Haluk Levent|Ankaralı Coşkun|Mustafa Sandal|Cem Karaca
Türkçe "Afili Yalnızlık" şarkısı en çok kimin sesiyle bilinir?|Emre Aydın|Teoman|Cem Karaca|Kenan Doğulu
Türkçe "Abone" şarkısı en çok kimin sesiyle bilinir?|Yonca Evcimik|Barış Manço|Sibel Can|Duman
Türkçe "Bandıra Bandıra" şarkısı en çok kimin sesiyle bilinir?|Yonca Evcimik|Âşık Mahzuni Şerif|Cem Karaca|Mustafa Sandal
Türkçe "Cerrahpaşa" şarkısı en çok kimin sesiyle bilinir?|Volkan Konak|MFÖ|Âşık Veysel|Teoman
Türkçe "İşte Gidiyorum Çeşmi Siyahım" şarkısı en çok kimin sesiyle bilinir?|Âşık Mahzuni Şerif|Cem Karaca|Teoman|Şebnem Ferah
Türkçe "Kara Toprak" şarkısı en çok kimin sesiyle bilinir?|Âşık Veysel|Barış Manço|Zülfü Livaneli|Yonca Evcimik
Türkçe "Gönül Dağı" şarkısı en çok kimin sesiyle bilinir?|Neşet Ertaş|Ajda Pekkan|Yonca Evcimik|Emre Aydın
Türkçe "Zahidem" şarkısı en çok kimin sesiyle bilinir?|Neşet Ertaş|Sibel Can|Teoman|MFÖ
Türkçe "Ankara'nın Bağları" şarkısı en çok kimin sesiyle bilinir?|Ankaralı Coşkun|Cem Karaca|Barış Manço|Yonca Evcimik
Türkçe "Çakkıdı" şarkısı en çok kimin sesiyle bilinir?|Kenan Doğulu|Ümit Besen|Orhan Gencebay|Sezen Aksu
Türkçe "Arkadaş" şarkısı en çok kimin sesiyle bilinir?|Melike Demirağ|Şebnem Ferah|mor ve ötesi|Neşet Ertaş
Türkçe "Leylim Ley" şarkısı en çok kimin sesiyle bilinir?|Zülfü Livaneli|mor ve ötesi|MFÖ|Volkan Konak
Türkçe "Karlı Kayın Ormanı" şarkısı en çok kimin sesiyle bilinir?|Zülfü Livaneli|Şebnem Ferah|Tarkan|Orhan Gencebay
ABBA hangi ülkeden çıkmıştır?|İsveç|Jamaika|Kazakistan|Almanya
U2 hangi ülkeden çıkmıştır?|İrlanda|Almanya|İtalya|Lübnan
Scorpions hangi ülkeden çıkmıştır?|Almanya|Kazakistan|Bosna-Hersek|Hollanda
AC/DC hangi ülkeden çıkmıştır?|Avustralya|Finlandiya|Danimarka|Güney Afrika
a-ha hangi ülkeden çıkmıştır?|Norveç|Finlandiya|Brezilya|Fransa
Daft Punk hangi ülkeden çıkmıştır?|Fransa|Güney Afrika|Avustralya|İtalya
Måneskin hangi ülkeden çıkmıştır?|İtalya|Romanya|Güney Afrika|Mısır
BTS hangi ülkeden çıkmıştır?|Güney Kore|İspanya|Mısır|Jamaika
Shakira hangi ülkeden çıkmıştır?|Kolombiya|Romanya|Güney Kore|Kanada
Björk hangi ülkeden çıkmıştır?|İzlanda|İtalya|Fransa|Kanada
Rihanna hangi ülkeden çıkmıştır?|Barbados|Mısır|Romanya|Hollanda
Céline Dion hangi ülkeden çıkmıştır?|Kanada|Brezilya|Yunanistan|Mısır
Julio Iglesias hangi ülkeden çıkmıştır?|İspanya|Güney Afrika|Almanya|Yunanistan
Andrea Bocelli hangi ülkeden çıkmıştır?|İtalya|Avustralya|Brezilya|Mısır
Nightwish hangi ülkeden çıkmıştır?|Finlandiya|Danimarka|Fransa|Mısır
Sepultura hangi ülkeden çıkmıştır?|Brezilya|İtalya|Norveç|Hollanda
Bob Marley hangi ülkeden çıkmıştır?|Jamaika|Porto Riko|Barbados|Yunanistan
Cesária Évora hangi ülkeden çıkmıştır?|Yeşil Burun Adaları|Almanya|Norveç|Lübnan
Ümmü Gülsüm hangi ülkeden çıkmıştır?|Mısır|Arjantin|Romanya|Fransa
Fairuz hangi ülkeden çıkmıştır?|Lübnan|İtalya|Güney Kore|Jamaika
Goran Bregović hangi ülkeden çıkmıştır?|Bosna-Hersek|Cezayir|İtalya|İspanya
Inna hangi ülkeden çıkmıştır?|Romanya|İtalya|Finlandiya|Norveç
Aqua hangi ülkeden çıkmıştır?|Danimarka|Almanya|İtalya|Cezayir
Lordi hangi ülkeden çıkmıştır?|Finlandiya|Barbados|Belçika|İzlanda
Astor Piazzolla hangi ülkeden çıkmıştır?|Arjantin|İrlanda|İtalya|Kazakistan
Nana Mouskouri hangi ülkeden çıkmıştır?|Yunanistan|Güney Afrika|Danimarka|Arjantin
Miriam Makeba hangi ülkeden çıkmıştır?|Güney Afrika|Jamaika|Güney Kore|İtalya
Stromae hangi ülkeden çıkmıştır?|Belçika|Yunanistan|Mısır|Kazakistan
Tiësto hangi ülkeden çıkmıştır?|Hollanda|Avustralya|Barbados|Arjantin
Ricky Martin hangi ülkeden çıkmıştır?|Porto Riko|Güney Afrika|Danimarka|Yunanistan
Dimash hangi ülkeden çıkmıştır?|Kazakistan|Yunanistan|Güney Kore|Fransa
Khaled hangi ülkeden çıkmıştır?|Cezayir|Fransa|İzlanda|Kanada
Tokio Hotel hangi ülkeden çıkmıştır?|Almanya|Danimarka|Hollanda|Cezayir
Chopin hangi ülkenin bestecisidir?|Polonya|Ermenistan|Çekya|ABD
Grieg hangi ülkenin bestecisidir?|Norveç|İngiltere|Macaristan|Türkiye
Sibelius hangi ülkenin bestecisidir?|Finlandiya|Türkiye|Romanya|Ermenistan
Dvořák hangi ülkenin bestecisidir?|Çekya|Norveç|Brezilya|Polonya
Bartók hangi ülkenin bestecisidir?|Macaristan|Fransa|Türkiye|Finlandiya
Verdi hangi ülkenin bestecisidir?|İtalya|Avusturya|İspanya|Ermenistan
Debussy hangi ülkenin bestecisidir?|Fransa|Finlandiya|İspanya|Avusturya
Çaykovski hangi ülkenin bestecisidir?|Rusya|Finlandiya|Çekya|Fransa
Mozart hangi ülkenin bestecisidir?|Avusturya|ABD|Romanya|Norveç
Bach hangi ülkenin bestecisidir?|Almanya|Danimarka|ABD|Ermenistan
Elgar hangi ülkenin bestecisidir?|İngiltere|İtalya|Türkiye|ABD
Manuel de Falla hangi ülkenin bestecisidir?|İspanya|Almanya|İngiltere|Avusturya
Villa-Lobos hangi ülkenin bestecisidir?|Brezilya|Çekya|Romanya|Macaristan
Gershwin hangi ülkenin bestecisidir?|ABD|Finlandiya|Brezilya|Danimarka
Haçaturyan hangi ülkenin bestecisidir?|Ermenistan|ABD|Romanya|Brezilya
Enescu hangi ülkenin bestecisidir?|Romanya|Macaristan|İtalya|Finlandiya
Fazıl Say hangi ülkenin bestecisidir?|Türkiye|Polonya|Almanya|İngiltere
Carl Nielsen hangi ülkenin bestecisidir?|Danimarka|Türkiye|Romanya|Almanya
Queen topluluğunun ünlü solisti kimdir?|Freddie Mercury|Dolores O'Riordan|Kaan Tangöze|Till Lindemann
Nirvana topluluğunun ünlü solisti kimdir?|Kurt Cobain|Ozzy Osbourne|Ferman Akgül|Adam Levine
U2 topluluğunun ünlü solisti kimdir?|Bono|Freddie Mercury|Mick Jagger|Robert Plant
The Doors topluluğunun ünlü solisti kimdir?|Jim Morrison|Steven Tyler|Eddie Vedder|James Hetfield
Coldplay topluluğunun ünlü solisti kimdir?|Chris Martin|Mick Jagger|Chester Bennington|Till Lindemann
Led Zeppelin topluluğunun ünlü solisti kimdir?|Robert Plant|Adam Levine|Steven Tyler|Till Lindemann
Aerosmith topluluğunun ünlü solisti kimdir?|Steven Tyler|Kaan Tangöze|Chester Bennington|Barış Manço
Radiohead topluluğunun ünlü solisti kimdir?|Thom Yorke|Eddie Vedder|Chester Bennington|Kaan Tangöze
Guns N' Roses topluluğunun ünlü solisti kimdir?|Axl Rose|Kaan Tangöze|Bono|Ferman Akgül
The Rolling Stones topluluğunun ünlü solisti kimdir?|Mick Jagger|Robert Plant|Freddie Mercury|Chris Martin
Metallica topluluğunun ünlü solisti kimdir?|James Hetfield|Chester Bennington|Billie Joe Armstrong|Jim Morrison
Black Sabbath topluluğunun ünlü solisti kimdir?|Ozzy Osbourne|Kurt Cobain|Barış Manço|Mick Jagger
Rammstein topluluğunun ünlü solisti kimdir?|Till Lindemann|Billie Joe Armstrong|Gökhan Özoğuz|Harun Tekin
Linkin Park (2000'ler) topluluğunun ünlü solisti kimdir?|Chester Bennington|Dolores O'Riordan|Thom Yorke|Adam Levine
Maroon 5 topluluğunun ünlü solisti kimdir?|Adam Levine|Billie Joe Armstrong|Jim Morrison|Chester Bennington
Pearl Jam topluluğunun ünlü solisti kimdir?|Eddie Vedder|Freddie Mercury|Bono|Gökhan Özoğuz
Green Day topluluğunun ünlü solisti kimdir?|Billie Joe Armstrong|Chester Bennington|Harun Tekin|Adam Levine
R.E.M. topluluğunun ünlü solisti kimdir?|Michael Stipe|James Hetfield|Jim Morrison|Steven Tyler
The Cranberries topluluğunun ünlü solisti kimdir?|Dolores O'Riordan|Ozzy Osbourne|Steven Tyler|Gökhan Özoğuz
Duman topluluğunun ünlü solisti kimdir?|Kaan Tangöze|Thom Yorke|Adam Levine|Jim Morrison
mor ve ötesi topluluğunun ünlü solisti kimdir?|Harun Tekin|Steven Tyler|Dolores O'Riordan|Michael Stipe
maNga topluluğunun ünlü solisti kimdir?|Ferman Akgül|Gökhan Özoğuz|Steven Tyler|Barış Manço
Athena topluluğunun ünlü solisti kimdir?|Gökhan Özoğuz|Kurt Cobain|Till Lindemann|Harun Tekin
Kurtalan Ekspres topluluğunun ünlü solisti kimdir?|Barış Manço|Billie Joe Armstrong|Freddie Mercury|Eddie Vedder
Jimi Hendrix en çok hangi çalgıyla tanınır?|gitar|kanun|tambur|davul
Louis Armstrong en çok hangi çalgıyla tanınır?|trompet|kanun|sitar|vurmalı çalgılar
Niccolò Paganini en çok hangi çalgıyla tanınır?|keman|flüt|saksofon|gitar
Glenn Gould en çok hangi çalgıyla tanınır?|piyano|bas gitar|tambur|kanun
Ringo Starr en çok hangi çalgıyla tanınır?|davul|kanun|vurmalı çalgılar|flüt
Yo-Yo Ma en çok hangi çalgıyla tanınır?|viyolonsel|tambur|davul|saksofon
John Coltrane en çok hangi çalgıyla tanınır?|saksofon|viyolonsel|ut|sitar
Ravi Shankar en çok hangi çalgıyla tanınır?|sitar|vurmalı çalgılar|klarnet|mızıka
Neşet Ertaş en çok hangi çalgıyla tanınır?|bağlama|flüt|bas gitar|davul
Tanburi Cemil Bey en çok hangi çalgıyla tanınır?|tambur|keman|bağlama|ut
Neyzen Tevfik en çok hangi çalgıyla tanınır?|ney|bas gitar|piyano|saksofon
Flea en çok hangi çalgıyla tanınır?|bas gitar|mızıka|davul|ney
Benny Goodman en çok hangi çalgıyla tanınır?|klarnet|keman|saksofon|trompet
Göksel Baktagir en çok hangi çalgıyla tanınır?|kanun|ut|ney|gitar
Udi Hrant en çok hangi çalgıyla tanınır?|ut|bağlama|sitar|ney
Ian Anderson en çok hangi çalgıyla tanınır?|flüt|vurmalı çalgılar|bağlama|mızıka
Toots Thielemans en çok hangi çalgıyla tanınır?|mızıka|piyano|viyolonsel|saksofon
Burhan Öçal en çok hangi çalgıyla tanınır?|vurmalı çalgılar|ut|tambur|trompet
"Koro" müzikte nedir?|birlikte söyleyen topluluk|tüm çalgıların notalarının olduğu defter|tekrarlanan kısa gitar cümlesi|solo çalgı ve orkestra eseri
"Orkestra şefi" müzikte nedir?|topluluğu yöneten kişi|iğneyle çalınan disk|tek parça olarak yayımlanan şarkı|baştan tekrarla
"Partisyon" müzikte nedir?|tüm çalgıların notalarının olduğu defter|Türk müziğinde ezgi düzeni|ağızla ritim yapma|topluluğu yöneten kişi
"Arya" müzikte nedir?|operada tek kişilik şarkı|sahne arkasında çalan ezgi|vurgunun zayıf vuruşa kayması|tüm çalgıların notalarının olduğu defter
"Resitatif" müzikte nedir?|operada konuşur gibi söylenen bölüm|dizek başındaki nota işareti|tekrarlanan kısa gitar cümlesi|topluluğu yöneten kişi
"Senfoni" müzikte nedir?|orkestra için çok bölümlü eser|tüm çalgıların notalarının olduğu defter|sahne arkasında çalan ezgi|tempoda özgürce esneme
"Konçerto" müzikte nedir?|solo çalgı ve orkestra eseri|kısa reklam müziği|dizek başındaki nota işareti|topluluğu yöneten kişi
"Fon müziği" müzikte nedir?|sahne arkasında çalan ezgi|solo çalgı ve orkestra eseri|iğneyle çalınan disk|fasıl sonunda çalınan sözsüz eser
"Jingle" müzikte nedir?|kısa reklam müziği|baştan tekrarla|orkestra için çok bölümlü eser|Türk müziğinde ezgi düzeni
"Cover" müzikte nedir?|başkasının parçasını yeniden yorumlama|birlikte söyleyen topluluk|vurgunun zayıf vuruşa kayması|sahne arkasında çalan ezgi
"Single" müzikte nedir?|tek parça olarak yayımlanan şarkı|ağızla ritim yapma|tüm çalgıların notalarının olduğu defter|Karadeniz'in hızlı oyun ezgisi
"Plak" müzikte nedir?|iğneyle çalınan disk|birlikte söyleyen topluluk|Karadeniz'in hızlı oyun ezgisi|operada konuşur gibi söylenen bölüm
"Beatbox" müzikte nedir?|ağızla ritim yapma|tek parça olarak yayımlanan şarkı|kısa reklam müziği|solo çalgı ve orkestra eseri
"Riff" müzikte nedir?|tekrarlanan kısa gitar cümlesi|sekiz seslik aralık|dizek başındaki nota işareti|iğneyle çalınan disk
"Akor" müzikte nedir?|aynı anda duyulan sesler|operada tek kişilik şarkı|serbest ritimli türkü|kısa reklam müziği
"Oktav" müzikte nedir?|sekiz seslik aralık|vurgunun zayıf vuruşa kayması|orkestra için çok bölümlü eser|operada tek kişilik şarkı
"Senkop" müzikte nedir?|vurgunun zayıf vuruşa kayması|serbest ritimli türkü|baştan tekrarla|operada konuşur gibi söylenen bölüm
"Rubato" müzikte nedir?|tempoda özgürce esneme|vurgunun zayıf vuruşa kayması|kısa reklam müziği|iğneyle çalınan disk
"Da capo" müzikte nedir?|baştan tekrarla|birlikte söyleyen topluluk|vurgunun zayıf vuruşa kayması|orkestra için çok bölümlü eser
"Sol anahtarı" müzikte nedir?|dizek başındaki nota işareti|operada konuşur gibi söylenen bölüm|baştan tekrarla|kısa reklam müziği
"Uzun hava" müzikte nedir?|serbest ritimli türkü|solo çalgı ve orkestra eseri|başkasının parçasını yeniden yorumlama|orkestra için çok bölümlü eser
"Horon havası" müzikte nedir?|Karadeniz'in hızlı oyun ezgisi|başkasının parçasını yeniden yorumlama|baştan tekrarla|tekrarlanan kısa gitar cümlesi
"Saz semaisi" müzikte nedir?|fasıl sonunda çalınan sözsüz eser|tüm çalgıların notalarının olduğu defter|sekiz seslik aralık|topluluğu yöneten kişi
"Makam" müzikte nedir?|Türk müziğinde ezgi düzeni|iğneyle çalınan disk|tek parça olarak yayımlanan şarkı|vurgunun zayıf vuruşa kayması
"Ney" nasıl bir çalgıdır?|kamıştan yapılan üflemeli çalgı|tiz sesli üflemeli çalgı|Afrika'nın elle çalınan davulu|tahta çubuklara vurularak çalınan çalgı
"Kanun" nasıl bir çalgıdır?|dizde çalınan 70'i aşkın telli çalgı|yayla çalınan küçük telli çalgı|iki telli Çin yaylısı|sürgülü bakır üflemeli çalgı
"Kudüm" nasıl bir çalgıdır?|çubukla çalınan küçük çift davul|dokunmadan çalınan elektronik çalgı|Aborjinlerin uzun ağaç borusu|dizde çalınan 70'i aşkın telli çalgı
"Zurna" nasıl bir çalgıdır?|tiz sesli üflemeli çalgı|oturarak dizler arasında çalınan yaylı çalgı|dokunmadan çalınan elektronik çalgı|çelik levhalı küçük piyano benzeri çalgı
"Gayda" nasıl bir çalgıdır?|tulumlu İskoç çalgısı|çubukla çalınan küçük çift davul|tiz sesli üflemeli çalgı|deriden yapılan Karadeniz çalgısı
"Sitar" nasıl bir çalgıdır?|uzun saplı Hint telli çalgısı|tahta çubuklara vurularak çalınan çalgı|sürgülü bakır üflemeli çalgı|Aborjinlerin uzun ağaç borusu
"Balalayka" nasıl bir çalgıdır?|üçgen gövdeli Rus telli çalgısı|tiz sesli üflemeli çalgı|Ege'nin küçük kamış düdüğü|parmaklarla çarpılan iki parça ahşap
"Didgeridoo" nasıl bir çalgıdır?|Aborjinlerin uzun ağaç borusu|oturarak dizler arasında çalınan yaylı çalgı|parmaklarla çarpılan iki parça ahşap|üzerine oturularak çalınan kutu
"Ksilofon" nasıl bir çalgıdır?|tahta çubuklara vurularak çalınan çalgı|oturarak dizler arasında çalınan yaylı çalgı|iki telli Çin yaylısı|dört telli küçük Hawaii çalgısı
"Theremin" nasıl bir çalgıdır?|dokunmadan çalınan elektronik çalgı|metal, uçan daire biçimli vurmalı çalgı|körüklü ve tuşlu çalgı|ağızda gezdirilerek çalınan küçük çalgı
"Celesta" nasıl bir çalgıdır?|çelik levhalı küçük piyano benzeri çalgı|çubukla çalınan küçük çift davul|kalın sesli tahta üflemeli çalgı|iki telli Çin yaylısı
"Kemençe" nasıl bir çalgıdır?|yayla çalınan küçük telli çalgı|zilsiz büyük tef|kamıştan yapılan üflemeli çalgı|parmaklarla çarpılan iki parça ahşap
"Tulum" nasıl bir çalgıdır?|deriden yapılan Karadeniz çalgısı|davul gövdeli telli çalgı|dokunmadan çalınan elektronik çalgı|tulumlu İskoç çalgısı
"Ukulele" nasıl bir çalgıdır?|dört telli küçük Hawaii çalgısı|üçgen gövdeli Rus telli çalgısı|Aborjinlerin uzun ağaç borusu|deriden yapılan Karadeniz çalgısı
"Banjo" nasıl bir çalgıdır?|davul gövdeli telli çalgı|tulumlu İskoç çalgısı|parmaklarla çarpılan iki parça ahşap|uzun saplı Hint telli çalgısı
"Kastanyet" nasıl bir çalgıdır?|parmaklarla çarpılan iki parça ahşap|üçgen gövdeli Rus telli çalgısı|telleri çekilerek çalınan klavyeli çalgı|iki telli Çin yaylısı
"Fagot" nasıl bir çalgıdır?|kalın sesli tahta üflemeli çalgı|sürgülü bakır üflemeli çalgı|üzerine oturularak çalınan kutu|çobanların uzun üflemeli çalgısı
"Trombon" nasıl bir çalgıdır?|sürgülü bakır üflemeli çalgı|uzun saplı Hint telli çalgısı|Aborjinlerin uzun ağaç borusu|üçgen gövdeli Rus telli çalgısı
"Klavsen" nasıl bir çalgıdır?|telleri çekilerek çalınan klavyeli çalgı|iki telli Çin yaylısı|Ege'nin küçük kamış düdüğü|uzun saplı Hint telli çalgısı
"Akordeon" nasıl bir çalgıdır?|körüklü ve tuşlu çalgı|dizde çalınan 70'i aşkın telli çalgı|çelik levhalı küçük piyano benzeri çalgı|dokunmadan çalınan elektronik çalgı
"Erhu" nasıl bir çalgıdır?|iki telli Çin yaylısı|telleri çekilerek çalınan klavyeli çalgı|ağızda gezdirilerek çalınan küçük çalgı|Japonların uzun kanun benzeri çalgısı
"Koto" nasıl bir çalgıdır?|Japonların uzun kanun benzeri çalgısı|zilsiz büyük tef|üzerine oturularak çalınan kutu|tahta çubuklara vurularak çalınan çalgı
"Djembe" nasıl bir çalgıdır?|Afrika'nın elle çalınan davulu|ağızda gezdirilerek çalınan küçük çalgı|tiz sesli üflemeli çalgı|kamıştan yapılan üflemeli çalgı
"Sipsi" nasıl bir çalgıdır?|Ege'nin küçük kamış düdüğü|metal, uçan daire biçimli vurmalı çalgı|iki telli Çin yaylısı|yayla çalınan küçük telli çalgı
"Kaval" nasıl bir çalgıdır?|çobanların uzun üflemeli çalgısı|tulumlu İskoç çalgısı|ağızda gezdirilerek çalınan küçük çalgı|dört telli küçük Hawaii çalgısı
"Bendir" nasıl bir çalgıdır?|zilsiz büyük tef|Afrika'nın elle çalınan davulu|deriden yapılan Karadeniz çalgısı|oturarak dizler arasında çalınan yaylı çalgı
"Hang" nasıl bir çalgıdır?|metal, uçan daire biçimli vurmalı çalgı|parmaklarla çarpılan iki parça ahşap|dokunmadan çalınan elektronik çalgı|çubukla çalınan küçük çift davul
"Viyolonsel" nasıl bir çalgıdır?|oturarak dizler arasında çalınan yaylı çalgı|kamıştan yapılan üflemeli çalgı|parmaklarla çarpılan iki parça ahşap|çelik levhalı küçük piyano benzeri çalgı
"Mızıka" nasıl bir çalgıdır?|ağızda gezdirilerek çalınan küçük çalgı|üzerine oturularak çalınan kutu|telleri çekilerek çalınan klavyeli çalgı|körüklü ve tuşlu çalgı
"Cajón" nasıl bir çalgıdır?|üzerine oturularak çalınan kutu|ağızda gezdirilerek çalınan küçük çalgı|davul gövdeli telli çalgı|çubukla çalınan küçük çift davul
"Sihirli Flüt" adlı sahne eserini kim besteledi?|Mozart|Claudio Monteverdi|Johann Strauss İİ|Giuseppe Verdi
"Carmen" adlı sahne eserini kim besteledi?|Georges Bizet|Vincenzo Bellini|Mozart|Giuseppe Verdi
"Aida" adlı sahne eserini kim besteledi?|Giuseppe Verdi|İgor Stravinski|Gioachino Rossini|Çaykovski
"Madama Butterfly" adlı sahne eserini kim besteledi?|Giacomo Puccini|İgor Stravinski|Gioachino Rossini|Çaykovski
"Sevil Berberi" adlı sahne eserini kim besteledi?|Gioachino Rossini|Vincenzo Bellini|Georges Bizet|Mozart
"Kuğu Gölü" adlı sahne eserini kim besteledi?|Çaykovski|Giacomo Puccini|Richard Strauss|Giuseppe Verdi
"Fidelio" adlı sahne eserini kim besteledi?|Beethoven|Vincenzo Bellini|Ruggero Leoncavallo|Johann Strauss İİ
"Nibelung Yüzüğü" adlı sahne eserini kim besteledi?|Richard Wagner|Sergey Prokofyev|Giacomo Puccini|Çaykovski
"Bahar Ayini" adlı sahne eserini kim besteledi?|İgor Stravinski|Beethoven|Vincenzo Bellini|Mozart
"Romeo ve Juliet (bale)" adlı sahne eserini kim besteledi?|Sergey Prokofyev|Mozart|Üzeyir Hacıbeyli|Adolphe Adam
"Faust (opera)" adlı sahne eserini kim besteledi?|Charles Gounod|Georges Bizet|Giuseppe Verdi|Aram Haçaturyan
"Boris Godunov" adlı sahne eserini kim besteledi?|Modest Musorgski|Giuseppe Verdi|Claudio Monteverdi|Beethoven
"Porgy ve Bess" adlı sahne eserini kim besteledi?|George Gershwin|Johann Strauss İİ|Gioachino Rossini|Beethoven
"Salome" adlı sahne eserini kim besteledi?|Richard Strauss|Richard Wagner|Aram Haçaturyan|Giuseppe Verdi
"Orfeo (1607)" adlı sahne eserini kim besteledi?|Claudio Monteverdi|Sergey Prokofyev|Richard Strauss|İgor Stravinski
"Giselle" adlı sahne eserini kim besteledi?|Adolphe Adam|Georges Bizet|Johann Strauss İİ|George Gershwin
"Spartaküs (bale)" adlı sahne eserini kim besteledi?|Aram Haçaturyan|Üzeyir Hacıbeyli|Johann Strauss İİ|Modest Musorgski
"Palyaço (Pagliacci)" adlı sahne eserini kim besteledi?|Ruggero Leoncavallo|Gaetano Donizetti|Mozart|Aram Haçaturyan
"Özsoy (opera)" adlı sahne eserini kim besteledi?|Ahmed Adnan Saygun|Modest Musorgski|Richard Strauss|Mozart
"Leyla ile Mecnun (opera)" adlı sahne eserini kim besteledi?|Üzeyir Hacıbeyli|Ahmed Adnan Saygun|Georges Bizet|Modest Musorgski
"Aşk İksiri" adlı sahne eserini kim besteledi?|Gaetano Donizetti|Ruggero Leoncavallo|Johann Strauss İİ|Richard Wagner
"Norma" adlı sahne eserini kim besteledi?|Vincenzo Bellini|Beethoven|Charles Gounod|Giuseppe Verdi
"Coppélia" adlı sahne eserini kim besteledi?|Léo Delibes|Giacomo Puccini|Üzeyir Hacıbeyli|Gioachino Rossini
"Yarasa (operet)" adlı sahne eserini kim besteledi?|Johann Strauss İİ|Gioachino Rossini|George Gershwin|Ruggero Leoncavallo
"Saraydan Kız Kaçırma" adlı sahne eserini kim besteledi?|Mozart|Aram Haçaturyan|Giacomo Puccini|Giuseppe Verdi
"Dört Mevsim" adlı eserin bestecisi kimdir?|Antonio Vivaldi|Mozart|Franz Schubert|Gustav Holst
"Ay Işığı Sonatı" adlı eserin bestecisi kimdir?|Beethoven|Aram Haçaturyan|Georg Friedrich Händel|Johannes Brahms
"Türk Marşı (Rondo alla Turca)" adlı eserin bestecisi kimdir?|Mozart|Johann Pachelbel|Joseph Haydn|Beethoven
"Brandenburg Konçertoları" adlı eserin bestecisi kimdir?|Johann Sebastian Bach|Cemal Reşit Rey|Bedřich Smetana|Osman Zeki Üngör
"Mesih (Hallelujah bölümüyle ünlü)" adlı eserin bestecisi kimdir?|Georg Friedrich Händel|Beethoven|Mozart|Johann Sebastian Bach
"Boléro" adlı eserin bestecisi kimdir?|Maurice Ravel|Antonio Vivaldi|Edvard Grieg|Frédéric Chopin
"Clair de Lune" adlı eserin bestecisi kimdir?|Claude Debussy|Mozart|Maurice Ravel|Antonio Vivaldi
"Peter ve Kurt" adlı eserin bestecisi kimdir?|Sergey Prokofyev|Johann Pachelbel|Aram Haçaturyan|Antonio Vivaldi
"Gezegenler süiti" adlı eserin bestecisi kimdir?|Gustav Holst|Johann Sebastian Bach|Jean Sibelius|Johann Strauss İ
"Macar Dansları" adlı eserin bestecisi kimdir?|Johannes Brahms|Felix Mendelssohn|Camille Saint-Saëns|Aram Haçaturyan
"Macar Rapsodileri" adlı eserin bestecisi kimdir?|Franz Liszt|Antonio Vivaldi|George Gershwin|Johann Pachelbel
"Devrim Etüdü" adlı eserin bestecisi kimdir?|Frédéric Chopin|Johann Pachelbel|Johann Sebastian Bach|Franz Liszt
"Yeni Dünya Senfonisi" adlı eserin bestecisi kimdir?|Antonín Dvořák|Maurice Ravel|Franz Schubert|Frédéric Chopin
"Hayvanlar Karnavalı" adlı eserin bestecisi kimdir?|Camille Saint-Saëns|Aram Haçaturyan|Beethoven|Joseph Haydn
"Peer Gynt süiti" adlı eserin bestecisi kimdir?|Edvard Grieg|Franz Liszt|Franz Schubert|Antonio Vivaldi
"Finlandiya" adlı eserin bestecisi kimdir?|Jean Sibelius|Mozart|Felix Mendelssohn|Antonín Dvořák
"Mavi Tuna" adlı eserin bestecisi kimdir?|Johann Strauss İİ|Franz Schubert|Bedřich Smetana|Felix Mendelssohn
"Rapsodi in Blue" adlı eserin bestecisi kimdir?|George Gershwin|Georg Friedrich Händel|Nikolay Rimski-Korsakov|Camille Saint-Saëns
"Kanon (re majör)" adlı eserin bestecisi kimdir?|Johann Pachelbel|Antonín Dvořák|Erik Satie|Edvard Grieg
"Gymnopédies" adlı eserin bestecisi kimdir?|Erik Satie|Beethoven|Camille Saint-Saëns|Bedřich Smetana
"Şehrazat" adlı eserin bestecisi kimdir?|Nikolay Rimski-Korsakov|Johann Strauss İ|Felix Mendelssohn|Joseph Haydn
"Kılıç Dansı" adlı eserin bestecisi kimdir?|Aram Haçaturyan|Johann Sebastian Bach|Cemal Reşit Rey|Frédéric Chopin
"Düğün Marşı (Bir Yaz Gecesi Rüyası)" adlı eserin bestecisi kimdir?|Felix Mendelssohn|Johann Strauss İİ|Nikolay Rimski-Korsakov|Mozart
"Alabalık Beşlisi" adlı eserin bestecisi kimdir?|Franz Schubert|Joseph Haydn|Cemal Reşit Rey|Claude Debussy
"Sürpriz Senfoni" adlı eserin bestecisi kimdir?|Joseph Haydn|Maurice Ravel|Nikolay Rimski-Korsakov|Gustav Holst
"Bir Sergiden Tablolar" adlı eserin bestecisi kimdir?|Modest Musorgski|Bedřich Smetana|Johann Sebastian Bach|George Gershwin
"İstiklal Marşı'nın bugünkü bestesi" adlı eserin bestecisi kimdir?|Osman Zeki Üngör|Franz Liszt|Camille Saint-Saëns|Antonio Vivaldi
"Onuncu Yıl Marşı" adlı eserin bestecisi kimdir?|Cemal Reşit Rey|Franz Schubert|Johann Pachelbel|Sergey Prokofyev
"Köçekçe" adlı eserin bestecisi kimdir?|Ulvi Cemal Erkin|Claude Debussy|Joseph Haydn|Maurice Ravel
"Yunus Emre Oratoryosu" adlı eserin bestecisi kimdir?|Ahmed Adnan Saygun|Claude Debussy|Franz Liszt|Gustav Holst
"Vltava (Moldau)" adlı eserin bestecisi kimdir?|Bedřich Smetana|George Gershwin|Antonio Vivaldi|Claude Debussy
"Radetzky Marşı" adlı eserin bestecisi kimdir?|Johann Strauss İ|Antonio Vivaldi|Franz Liszt|Maurice Ravel
"Bohemian Rhapsody" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Queen|U2|Ajda Pekkan|Frank Sinatra
"Billie Jean" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Michael Jackson|Ed Sheeran|Metallica|Sertab Erener
"Imagine" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|John Lennon|Musa Eroğlu|maNga|Nirvana
"Hey Jude" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|The Beatles|Bob Marley|Şenay|Erkin Koray
"Smells Like Teen Spirit" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Nirvana|The Beatles|The Police|Frank Sinatra
"Hotel California" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Eagles|Shakira|Pink Floyd|Nirvana
"Stairway to Heaven" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Led Zeppelin|The Police|Linkin Park|The Cranberries
"Dancing Queen" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|ABBA|Linkin Park|Cem Karaca|Tarkan
"Wind of Change" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Scorpions|U2|Madonna|Queen
"Like a Virgin" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Madonna|Neşet Ertaş|Oasis|maNga
"Purple Rain" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Prince|Barış Manço|Sezen Aksu|Musa Eroğlu
"No Woman, No Cry" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Bob Marley|Lady Gaga|Âşık Veysel|R.E.M.
"Another Brick in the Wall" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Pink Floyd|Lady Gaga|Duman|Gülşen
"Satisfaction" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|The Rolling Stones|Billie Eilish|Metallica|Cem Karaca
"One (1989)" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Metallica|Ajda Pekkan|Şenay|The Beatles
"Losing My Religion" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|R.E.M.|The Police|Sezen Aksu|Michael Jackson
"Zombie (1994)" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|The Cranberries|Eagles|Sezen Aksu|Adele
"Thunderstruck" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|AC/DC|The Rolling Stones|mor ve ötesi|Édith Piaf
"Sweet Child O' Mine" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Guns N' Roses|Madonna|Shakira|Scorpions
"Rolling in the Deep" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Adele|Berkant|Eagles|Led Zeppelin
"Hips Don't Lie" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Shakira|Nirvana|Şenay|Duman
"Wonderwall" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Oasis|U2|Sezen Aksu|Led Zeppelin
"Creep" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Radiohead|Édith Piaf|Ed Sheeran|Madonna
"Yellow" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Coldplay|Shakira|Ed Sheeran|Radiohead
"Bad Romance" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Lady Gaga|ABBA|Frank Sinatra|Édith Piaf
"Umbrella" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Rihanna|Sertab Erener|AC|Édith Piaf
"Gangnam Style" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|PSY|Nirvana|Yüksek Sadakat|Eagles
"Shape of You" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Ed Sheeran|PSY|Berkant|Neşet Ertaş
"My Way" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Frank Sinatra|Sezen Aksu|mor ve ötesi|Metallica
"La Vie en rose" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Édith Piaf|Guns N' Roses|AC|Eagles
"Every Breath You Take" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|The Police|MFÖ|Madonna|Coldplay
"With or Without You" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|U2|Adele|Lady Gaga|Oasis
"Take On Me" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|a-ha|Erkin Koray|Lady Gaga|Şenay
"Toxic" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Britney Spears|Yüksek Sadakat|The Rolling Stones|Led Zeppelin
"Blinding Lights" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|The Weeknd|Şenay|Led Zeppelin|Eagles
"Bad Guy" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Billie Eilish|Âşık Veysel|Queen|Coldplay
"Numb" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Linkin Park|Britney Spears|Berkant|Nirvana
"Dönence" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Barış Manço|Ed Sheeran|Édith Piaf|Guns N' Roses
"Tamirci Çırağı" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Cem Karaca|Michael Jackson|Yüksek Sadakat|Şenay
"Fesuphanallah" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Erkin Koray|The Cranberries|U2|Michael Jackson
"Şımarık" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Tarkan|ABBA|The Police|Coldplay
"Everyway That I Can" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Sertab Erener|Gülşen|Duman|Barış Manço
"Firuze" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Sezen Aksu|Britney Spears|Erkin Koray|Nirvana
"Bir Derdim Var" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|mor ve ötesi|Queen|Oasis|Sertab Erener
"Cambaz" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|mor ve ötesi|The Rolling Stones|Musa Eroğlu|Sezen Aksu
"Senden Daha Güzel" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Duman|The Rolling Stones|Adele|Prince
"Belki Üstümüzden Bir Kuş Geçer" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Yüksek Sadakat|a-ha|Rihanna|Âşık Veysel
"Ele Güne Karşı" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|MFÖ|Frank Sinatra|Neşet Ertaş|mor ve ötesi
"Bambaşka Biri" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Ajda Pekkan|Shakira|mor ve ötesi|Rihanna
"Yalnızlık Senfonisi" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Sezen Aksu|Lady Gaga|Adele|Pink Floyd
"Mihriban türküsü" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Musa Eroğlu|Linkin Park|Şenay|Berkant
"Uzun İnce Bir Yoldayım" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Âşık Veysel|Lady Gaga|Eagles|Linkin Park
"Neredesin Sen" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Neşet Ertaş|Billie Eilish|Britney Spears|Metallica
"Hayat Bayram Olsa" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Şenay|The Cranberries|The Weeknd|Scorpions
"Samanyolu" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Berkant|Bob Marley|Nirvana|Billie Eilish
"Cevapsız Sorular" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|maNga|Musa Eroğlu|Britney Spears|Guns N' Roses
"Bangır Bangır" şarkısıyla ünlenen grup ya da şarkıcı kimdir?|Gülşen|Billie Eilish|Eagles|Linkin Park
Müzikte "Piano" ne anlama gelir?|hafif çalınacak|sesi yarım ton düşüren işaret|giderek azalan ses|iki kişinin birlikte seslendirmesi
Müzikte "Forte" ne anlama gelir?|güçlü çalınacak|giderek yükselen ses|çalgısız söylemek|fasılda çalınan sözsüz giriş eseri
Müzikte "Allegro" ne anlama gelir?|hızlı ve neşeli|giderek azalan ses|yaylı çalgıyı parmakla çekerek çalmak|çalgısını üstün ustalıkla çalan kişi
Müzikte "Adagio" ne anlama gelir?|ağır ve yavaş|tempoyu belirleyen alet|sesi yarım ton düşüren işaret|şarkının tekrarlanan bölümü
Müzikte "Crescendo" ne anlama gelir?|giderek yükselen ses|ağır ve yavaş|çalgının ses ayarı|şarkının tekrarlanan bölümü
Müzikte "Diminuendo" ne anlama gelir?|giderek azalan ses|güçlü çalınacak|tek kişinin seslendirmesi|önceden kaydedilmiş sesle söyler gibi yapmak
Müzikte "Staccato" ne anlama gelir?|kesik kesik|Türk müziğinde tek çalgıyla doğaçlama|çalgının ses ayarı|müziğin hızı
Müzikte "Legato" ne anlama gelir?|bağlı ve kesintisiz|önceden kaydedilmiş sesle söyler gibi yapmak|yaylı çalgıyı parmakla çekerek çalmak|güçlü çalınacak
Müzikte "A cappella" ne anlama gelir?|çalgısız söylemek|çok hızlı|operanın metni|iki kişinin birlikte seslendirmesi
Müzikte "Solo" ne anlama gelir?|tek kişinin seslendirmesi|müziğin hızı|dört kişilik topluluk|şarkının tekrarlanan bölümü
Müzikte "Düet" ne anlama gelir?|iki kişinin birlikte seslendirmesi|dört kişilik topluluk|çalgısız söylemek|çalgısını üstün ustalıkla çalan kişi
Müzikte "Kuartet" ne anlama gelir?|dört kişilik topluluk|operanın metni|fasılda çalınan sözsüz giriş eseri|müziğin hızı
Müzikte "Pizzicato" ne anlama gelir?|yaylı çalgıyı parmakla çekerek çalmak|susma işareti|iki kişinin birlikte seslendirmesi|sesin hafifçe titretilmesi
Müzikte "Presto" ne anlama gelir?|çok hızlı|önceden kaydedilmiş sesle söyler gibi yapmak|tempoyu belirleyen alet|Türk müziğinde tek çalgıyla doğaçlama
Müzikte "Virtüöz" ne anlama gelir?|çalgısını üstün ustalıkla çalan kişi|bağlı ve kesintisiz|sesin hafifçe titretilmesi|çalgısız söylemek
Müzikte "Libretto" ne anlama gelir?|operanın metni|ağır ve yavaş|çalgısız söylemek|iki kişinin birlikte seslendirmesi
Müzikte "Uvertür" ne anlama gelir?|eserin açılış parçası|operanın metni|doğal sesin üstündeki ince ses|yaylı çalgıyı parmakla çekerek çalmak
Müzikte "Nakarat" ne anlama gelir?|şarkının tekrarlanan bölümü|giderek azalan ses|bağlı ve kesintisiz|çok hızlı
Müzikte "Tempo" ne anlama gelir?|müziğin hızı|tempoyu belirleyen alet|tek kişinin seslendirmesi|Türk müziğinde tek çalgıyla doğaçlama
Müzikte "Akort" ne anlama gelir?|çalgının ses ayarı|sesi yarım ton düşüren işaret|tempoyu belirleyen alet|çok hızlı
Müzikte "Metronom" ne anlama gelir?|tempoyu belirleyen alet|bağlı ve kesintisiz|sesi yarım ton yükselten işaret|kesik kesik
Müzikte "Diyez" ne anlama gelir?|sesi yarım ton yükselten işaret|kesik kesik|müziğin hızı|parçanın yeniden düzenlenmiş hâli
Müzikte "Bemol" ne anlama gelir?|sesi yarım ton düşüren işaret|önceden kaydedilmiş sesle söyler gibi yapmak|çalgının ses ayarı|doğal sesin üstündeki ince ses
Müzikte "Es" ne anlama gelir?|susma işareti|ağır ve yavaş|hızlı ve neşeli|müziğin hızı
Müzikte "Falsetto" ne anlama gelir?|doğal sesin üstündeki ince ses|sesin hafifçe titretilmesi|şarkının tekrarlanan bölümü|operanın metni
Müzikte "Vibrato" ne anlama gelir?|sesin hafifçe titretilmesi|önceden kaydedilmiş sesle söyler gibi yapmak|giderek yükselen ses|hafif çalınacak
Müzikte "Remiks" ne anlama gelir?|parçanın yeniden düzenlenmiş hâli|bağlı ve kesintisiz|çalgısız söylemek|şarkının tekrarlanan bölümü
Müzikte "Playback" ne anlama gelir?|önceden kaydedilmiş sesle söyler gibi yapmak|güçlü çalınacak|kesik kesik|sesi yarım ton düşüren işaret
Müzikte "Peşrev" ne anlama gelir?|fasılda çalınan sözsüz giriş eseri|şarkının tekrarlanan bölümü|çalgısız söylemek|kesik kesik
Müzikte "Taksim" ne anlama gelir?|Türk müziğinde tek çalgıyla doğaçlama|giderek yükselen ses|güçlü çalınacak|kesik kesik
Koroda "Soprano" nasıl bir sestir?|en ince kadın sesi|en kalın erkek sesi|orta kalınlıkta kadın sesi|orta kalınlıkta erkek sesi
Koroda "Alto" nasıl bir sestir?|en kalın kadın sesi|ince erkek sesi|orta kalınlıkta kadın sesi|orta kalınlıkta erkek sesi
Koroda "Tenor" nasıl bir sestir?|ince erkek sesi|en ince kadın sesi|orta kalınlıkta kadın sesi|en kalın erkek sesi
Koroda "Bas" nasıl bir sestir?|en kalın erkek sesi|orta kalınlıkta kadın sesi|en ince kadın sesi|orta kalınlıkta erkek sesi
Koroda "Bariton" nasıl bir sestir?|orta kalınlıkta erkek sesi|en kalın kadın sesi|en ince kadın sesi|ince erkek sesi
Koroda "Mezzosoprano" nasıl bir sestir?|orta kalınlıkta kadın sesi|orta kalınlıkta erkek sesi|ince erkek sesi|en ince kadın sesi
Freddie Mercury sahne adıyla tanınan sanatçının gerçek adı nedir?|Farrokh Bulsara|Marshall Mathers|Robert Zimmerman|David Jones
Lady Gaga sahne adıyla tanınan sanatçının gerçek adı nedir?|Stefani Germanotta|Eilleen Edwards|Robert Zimmerman|Müslüm Akbaş
Elton John sahne adıyla tanınan sanatçının gerçek adı nedir?|Reginald Dwight|Richard Starkey|Farrokh Bulsara|Eilleen Edwards
David Bowie sahne adıyla tanınan sanatçının gerçek adı nedir?|David Jones|Marshall Mathers|Stefani Germanotta|Farrokh Bulsara
Sting sahne adıyla tanınan sanatçının gerçek adı nedir?|Gordon Sumner|David Jones|Robert Zimmerman|Peter Hernandez
Eminem sahne adıyla tanınan sanatçının gerçek adı nedir?|Marshall Mathers|Gordon Sumner|David Jones|Farrokh Bulsara
Bono sahne adıyla tanınan sanatçının gerçek adı nedir?|Paul Hewson|Richard Starkey|Orhan Kencebay|Marshall Mathers
Ringo Starr sahne adıyla tanınan sanatçının gerçek adı nedir?|Richard Starkey|Peter Hernandez|Farrokh Bulsara|Gordon Sumner
Shania Twain sahne adıyla tanınan sanatçının gerçek adı nedir?|Eilleen Edwards|Stefani Germanotta|Müslüm Akbaş|David Jones
Bob Dylan sahne adıyla tanınan sanatçının gerçek adı nedir?|Robert Zimmerman|David Jones|Richard Starkey|Stefani Germanotta
Bruno Mars sahne adıyla tanınan sanatçının gerçek adı nedir?|Peter Hernandez|Gordon Sumner|Farrokh Bulsara|Richard Starkey
Müslüm Gürses sahne adıyla tanınan sanatçının gerçek adı nedir?|Müslüm Akbaş|Stefani Germanotta|Robert Zimmerman|Orhan Kencebay
Orhan Gencebay sahne adıyla tanınan sanatçının gerçek adı nedir?|Orhan Kencebay|Peter Hernandez|Paul Hewson|Gordon Sumner
"Reggae" müzik türü nerede doğdu?|Jamaika|Cezayir|Güney Kore|ABD'nin güneyi
"Fado" müzik türü nerede doğdu?|Portekiz|Detroit|Cezayir|New Orleans
"Caz" müzik türü nerede doğdu?|New Orleans|Detroit|Jamaika|ABD'nin güneyi
"Hip hop" müzik türü nerede doğdu?|New York|Chicago|Meksika|Japonya
"Bossa nova" müzik türü nerede doğdu?|Brezilya|Japonya|Yunanistan|Seattle
"K-pop" müzik türü nerede doğdu?|Güney Kore|Jamaika|New York|Japonya
"Country" müzik türü nerede doğdu?|ABD'nin güneyi|Portekiz|Seattle|Jamaika
"Techno" müzik türü nerede doğdu?|Detroit|Seattle|Portekiz|New Orleans
"Grunge" müzik türü nerede doğdu?|Seattle|Cezayir|Detroit|Chicago
"Mariachi" müzik türü nerede doğdu?|Meksika|Portekiz|Chicago|ABD'nin güneyi
"Raï" müzik türü nerede doğdu?|Cezayir|Japonya|Detroit|Seattle
"Rebetiko" müzik türü nerede doğdu?|Yunanistan|Brezilya|New Orleans|ABD'nin güneyi
"House" müzik türü nerede doğdu?|Chicago|Detroit|Güney Kore|Portekiz
"Enka" müzik türü nerede doğdu?|Japonya|Detroit|Seattle|Chicago
Beethoven ünlü 9. Senfoni'sini bestelerken hangi durumdaydı?|sağırdı/sağır|kördü|hapisteydi|on yaşındaydı
Standart bir piyanoda kaç tuş vardır?|88|76|92|64
Standart gitarın kaç teli vardır?|6|4|8|5
Kemanın kaç teli vardır?|4|6|5|3
Mozart ilk bestelerini yaklaşık kaç yaşında yaptı?|5|12|15|9
Titanik batarken orkestranın ne yaptığı anlatılır?|çalmaya devam ettiği/çalmaya devam etti|ilk filikaya bindiği|çalgılarını denize attığı|sustuğu
Eurovision'u 1974'te kazanan grup hangisidir?|ABBA|Boney M.|The Beatles|Bee Gees
The Beatles hangi şehirde kuruldu?|Liverpool|Londra|Manchester|Dublin`,
"Edebiyat": `
"Kuyucaklı Yusuf" kitabını kim yazdı?|Sabahattin Ali|Yaşar Kemal|Markus Zusak|Ahmet Hamdi Tanpınar
"İçimizdeki Şeytan" kitabını kim yazdı?|Sabahattin Ali|Orhan Pamuk|Orhan Veli Kanık|Honoré de Balzac
"Yer Demir Gök Bakır" kitabını kim yazdı?|Yaşar Kemal|Yakup Kadri Karaosmanoğlu|Friedrich Nietzsche|Michael Ende
"Ağrı Dağı Efsanesi" kitabını kim yazdı?|Yaşar Kemal|Nikos Kazancakis|Franz Kafka|Bernhard Schlink
"Tehlikeli Oyunlar" kitabını kim yazdı?|Oğuz Atay|Tarık Buğra|Sabahattin Ali|Lev Tolstoy
"Korkuyu Beklerken" kitabını kim yazdı?|Oğuz Atay|Mehmed Niyazi|İhsan Oktay Anar|Victor Hugo
"Kar" kitabını kim yazdı?|Orhan Pamuk|Yakup Kadri Karaosmanoğlu|Refik Halit Karay|Lev Tolstoy
"Benim Adım Kırmızı" kitabını kim yazdı?|Orhan Pamuk|Yakup Kadri Karaosmanoğlu|Zülfü Livaneli|Ahmet Ümit
"Cevdet Bey ve Oğulları" kitabını kim yazdı?|Orhan Pamuk|Haruki Murakami|Anton Çehov|Rudyard Kipling
"Huzur" kitabını kim yazdı?|Ahmet Hamdi Tanpınar|Hüseyin Rahmi Gürpınar|Michael Ende|Mark Twain
"Yaprak Dökümü" kitabını kim yazdı?|Reşat Nuri Güntekin|Nathaniel Hawthorne|Sait Faik Abasıyanık|Charles Dickens
"Yeşil Gece" kitabını kim yazdı?|Reşat Nuri Güntekin|Joseph Conrad|Nikos Kazancakis|Yaşar Kemal
"Ateşten Gömlek" kitabını kim yazdı?|Halide Edib Adıvar|Stephen King|Turgut Özakman|Agatha Christie
"Mai ve Siyah" kitabını kim yazdı?|Halid Ziya Uşaklıgil|Edgar Allan Poe|Reşat Nuri Güntekin|Charles Dickens
"Kiralık Konak" kitabını kim yazdı?|Yakup Kadri Karaosmanoğlu|Rudyard Kipling|H. G. Wells|Lev Tolstoy
"Nur Baba" kitabını kim yazdı?|Yakup Kadri Karaosmanoğlu|Patrick Süskind|Mîna Urgan|Platon
"Eskici ve Oğulları" kitabını kim yazdı?|Orhan Kemal|Dan Brown|Niccolò Machiavelli|Nathaniel Hawthorne
"Murtaza" kitabını kim yazdı?|Orhan Kemal|Virginia Woolf|Agatha Christie|Namık Kemal
"Fatih-Harbiye" kitabını kim yazdı?|Peyami Safa|John Steinbeck|Mihail Bulgakov|Halid Ziya Uşaklıgil
"Yalnızız" kitabını kim yazdı?|Peyami Safa|Suzanne Collins|Margaret Atwood|Cengiz Aytmatov
"Yorgun Savaşçı" kitabını kim yazdı?|Kemal Tahir|Jack London|Orhan Kemal|Yaşar Kemal
"Lüzumsuz Adam" kitabını kim yazdı?|Sait Faik Abasıyanık|Cengiz Aytmatov|Umberto Eco|Nihal Atsız
"Yaşar Ne Yaşar Ne Yaşamaz" kitabını kim yazdı?|Aziz Nesin|Ahmet Ümit|J. K. Rowling|Mark Twain
"Bir Düğün Gecesi" kitabını kim yazdı?|Adalet Ağaoğlu|Gabriel García Márquez|Oğuz Atay|José Mauro de Vasconcelos
"Şıpsevdi" kitabını kim yazdı?|Hüseyin Rahmi Gürpınar|Charles Dickens|Oğuz Atay|Bernhard Schlink
"Mürebbiye" kitabını kim yazdı?|Hüseyin Rahmi Gürpınar|J. K. Rowling|Joseph Conrad|Refik Halit Karay
"Cezmi" kitabını kim yazdı?|Namık Kemal|Niccolò Machiavelli|Anton Çehov|Elif Şafak
"Osmancık" kitabını kim yazdı?|Tarık Buğra|Aziz Nesin|Platon|Thomas More
"Amat" kitabını kim yazdı?|İhsan Oktay Anar|Stefan Zweig|Goethe|Franz Kafka
"Serenad" kitabını kim yazdı?|Zülfü Livaneli|Mark Twain|H. G. Wells|Bernhard Schlink
"Baba ve Piç" kitabını kim yazdı?|Elif Şafak|Yaşar Kemal|Orhan Pamuk|Albert Camus
"İstanbul Hatırası" kitabını kim yazdı?|Ahmet Ümit|Adalet Ağaoğlu|Aziz Nesin|Turgut Özakman
"Bab-ı Esrar" kitabını kim yazdı?|Ahmet Ümit|Michael Ende|Yakup Kadri Karaosmanoğlu|Sait Faik Abasıyanık
"Deli Kurt" kitabını kim yazdı?|Nihal Atsız|Orhan Kemal|Turgut Özakman|Memduh Şevket Esendal
"Kuvâyi Milliye destanı" kitabını kim yazdı?|Nâzım Hikmet|James Joyce|Dan Brown|Reşat Nuri Güntekin
"Garip (Oktay Rifat ve Melih Cevdet'le)" kitabını kim yazdı?|Orhan Veli Kanık|Lev Tolstoy|Adalet Ağaoğlu|Paulo Coelho
"Göçebe (şiir)" kitabını kim yazdı?|Cemal Süreya|İvan Gonçarov|John Steinbeck|Mehmed Niyazi
"Sevda Sözleri" kitabını kim yazdı?|Cemal Süreya|Cengiz Aytmatov|Patrick Süskind|Ömer Seyfettin
"Bir Ses Böler Geceyi" kitabını kim yazdı?|Ahmet Ümit|Niccolò Machiavelli|Lev Tolstoy|Thomas Mann
"Rubailer (İranlı şair)" kitabını kim yazdı?|Ömer Hayyam|Voltaire|Aziz Nesin|Ernest Hemingway
"Şu Çılgın Türkler" kitabını kim yazdı?|Turgut Özakman|Yakup Kadri Karaosmanoğlu|Tarık Buğra|Hermann Hesse
"Çanakkale Mahşeri" kitabını kim yazdı?|Mehmed Niyazi|Stephen King|Cemal Süreya|Orhan Pamuk
"Efruz Bey" kitabını kim yazdı?|Ömer Seyfettin|Cengiz Aytmatov|Yaşar Kemal|Cemal Süreya
"Kaşağı" kitabını kim yazdı?|Ömer Seyfettin|Kemal Tahir|Stephen King|Jules Verne
"Falaka" kitabını kim yazdı?|Ömer Seyfettin|Hüseyin Rahmi Gürpınar|Ahmet Hamdi Tanpınar|Roald Dahl
"Memleket Hikâyeleri" kitabını kim yazdı?|Refik Halit Karay|J. R. R. Tolkien|James Bowen|Samed Behrengi
"Gurbet Hikâyeleri" kitabını kim yazdı?|Refik Halit Karay|Yakup Kadri Karaosmanoğlu|Reşat Nuri Güntekin|Jane Austen
"Ayaşlı ile Kiracıları" kitabını kim yazdı?|Memduh Şevket Esendal|Dan Brown|Nikolay Gogol|Halid Ziya Uşaklıgil
"Bir Dinozorun Anıları" kitabını kim yazdı?|Mîna Urgan|Peyami Safa|Sait Faik Abasıyanık|Orhan Kemal
"Parasız Yatılı" kitabını kim yazdı?|Füruzan|James Bowen|Stefan Zweig|Orhan Veli Kanık
"Sokak Kedisi Bob" kitabını kim yazdı?|James Bowen|Platon|Paulo Coelho|Agatha Christie
"Karamazov Kardeşler" kitabını kim yazdı?|Fyodor Dostoyevski|Yaşar Kemal|Stefan Zweig|Niccolò Machiavelli
"Budala" kitabını kim yazdı?|Fyodor Dostoyevski|Bernhard Schlink|Roald Dahl|Voltaire
"Yeraltından Notlar" kitabını kim yazdı?|Fyodor Dostoyevski|H. G. Wells|Ahmet Ümit|Anton Çehov
"Anna Karenina" kitabını kim yazdı?|Lev Tolstoy|İvan Gonçarov|Gabriel García Márquez|Memduh Şevket Esendal
"İvan İlyiç'in Ölümü" kitabını kim yazdı?|Lev Tolstoy|Jane Austen|Michael Ende|Sabahattin Ali
"Notre Dame'ın Kamburu" kitabını kim yazdı?|Victor Hugo|Charles Dickens|Nihal Atsız|Jules Verne
"Hayvan Çiftliği" kitabını kim yazdı?|George Orwell|Gabriel García Márquez|Yakup Kadri Karaosmanoğlu|Jack London
"Dava" kitabını kim yazdı?|Franz Kafka|Jules Verne|Douglas Adams|James Joyce
"Şato" kitabını kim yazdı?|Franz Kafka|Yaşar Kemal|Amin Maalouf|Sait Faik Abasıyanık
"Veba" kitabını kim yazdı?|Albert Camus|Platon|Yakup Kadri Karaosmanoğlu|Zülfü Livaneli
"Kolera Günlerinde Aşk" kitabını kim yazdı?|Gabriel García Márquez|Franz Kafka|Jules Verne|Mark Twain
"Kırmızı Pazartesi" kitabını kim yazdı?|Gabriel García Márquez|Ernest Hemingway|Virginia Woolf|Orhan Veli Kanık
"Veronika Ölmek İstiyor" kitabını kim yazdı?|Paulo Coelho|Honoré de Balzac|Yakup Kadri Karaosmanoğlu|Ömer Seyfettin
"Bilinmeyen Bir Kadının Mektubu" kitabını kim yazdı?|Stefan Zweig|Jules Verne|Ernest Hemingway|Charles Dickens
"Amok Koşucusu" kitabını kim yazdı?|Stefan Zweig|Margaret Atwood|Halid Ziya Uşaklıgil|Honoré de Balzac
"Beyaz Diş" kitabını kim yazdı?|Jack London|Victor Hugo|Orhan Pamuk|Yaşar Kemal
"Vahşetin Çağrısı" kitabını kim yazdı?|Jack London|Samed Behrengi|H. G. Wells|Sabahattin Ali
"Çanlar Kimin İçin Çalıyor" kitabını kim yazdı?|Ernest Hemingway|Patrick Süskind|Jules Verne|Namık Kemal
"Silahlara Veda" kitabını kim yazdı?|Ernest Hemingway|Robert Louis Stevenson|Peyami Safa|Orhan Pamuk
"Gazap Üzümleri" kitabını kim yazdı?|John Steinbeck|Yaşar Kemal|Sabahattin Ali|Yakup Kadri Karaosmanoğlu
"Emma" kitabını kim yazdı?|Jane Austen|Roald Dahl|Mihail Bulgakov|Dan Brown
"Akıl ve Tutku" kitabını kim yazdı?|Jane Austen|Umberto Eco|Reşat Nuri Güntekin|İsaac Asimov
"Oliver Twist" kitabını kim yazdı?|Charles Dickens|Ömer Seyfettin|Peyami Safa|Dan Brown
"Büyük Umutlar" kitabını kim yazdı?|Charles Dickens|Haruki Murakami|Mark Twain|Agatha Christie
"Bir Noel Şarkısı" kitabını kim yazdı?|Charles Dickens|Cemal Süreya|Hermann Hesse|Nihal Atsız
"Huckleberry Finn'in Maceraları" kitabını kim yazdı?|Mark Twain|Haruki Murakami|Elif Şafak|Oğuz Atay
"Dr. Jekyll ile Bay Hyde" kitabını kim yazdı?|Robert Louis Stevenson|Alexandre Dumas|Cemal Süreya|Yakup Kadri Karaosmanoğlu
"Seksen Günde Devriâlem" kitabını kim yazdı?|Jules Verne|Samed Behrengi|Edgar Allan Poe|Stephen King
"Ay'a Yolculuk" kitabını kim yazdı?|Jules Verne|Umberto Eco|Knut Hamsun|Thomas Mann
"Monte Kristo Kontu" kitabını kim yazdı?|Alexandre Dumas|Haruki Murakami|Ernest Hemingway|Tarık Buğra
"Vadideki Zambak" kitabını kim yazdı?|Honoré de Balzac|J. R. R. Tolkien|Orhan Pamuk|Orhan Kemal
"Eugénie Grandet" kitabını kim yazdı?|Honoré de Balzac|Samed Behrengi|Niccolò Machiavelli|José Mauro de Vasconcelos
"Palto" kitabını kim yazdı?|Nikolay Gogol|James Joyce|James Bowen|Honoré de Balzac
"Köpek Kalbi" kitabını kim yazdı?|Mihail Bulgakov|Oğuz Atay|Ömer Seyfettin|Agatha Christie
"Yüzbaşının Kızı" kitabını kim yazdı?|Aleksandr Puşkin|Memduh Şevket Esendal|Nikolay Gogol|Homeros
"Oblomov" kitabını kim yazdı?|İvan Gonçarov|Virginia Woolf|Honoré de Balzac|Ahmet Hamdi Tanpınar
"Zamanımızın Bir Kahramanı" kitabını kim yazdı?|Mihail Lermontov|Turgut Özakman|José Mauro de Vasconcelos|Yakup Kadri Karaosmanoğlu
"Altıncı Koğuş" kitabını kim yazdı?|Anton Çehov|Jane Austen|Peyami Safa|Michael Ende
"Foucault Sarkacı" kitabını kim yazdı?|Umberto Eco|Peyami Safa|Ahmet Ümit|H. G. Wells
"Siddhartha" kitabını kim yazdı?|Hermann Hesse|İsaac Asimov|Reşat Nuri Güntekin|Ahmet Hamdi Tanpınar
"Venedik'te Ölüm" kitabını kim yazdı?|Thomas Mann|Ömer Hayyam|Namık Kemal|Ömer Seyfettin
"Dublinliler" kitabını kim yazdı?|James Joyce|Virginia Woolf|Elif Şafak|Jane Austen
"Deniz Feneri" kitabını kim yazdı?|Virginia Woolf|Yakup Kadri Karaosmanoğlu|Anton Çehov|Charles Dickens
"Kendine Ait Bir Oda" kitabını kim yazdı?|Virginia Woolf|Edgar Allan Poe|Agatha Christie|Stephen King
"Hobbit" kitabını kim yazdı?|J. R. R. Tolkien|Jack London|Cemal Süreya|Turgut Özakman
"Harry Potter serisi" kitabını kim yazdı?|J. K. Rowling|Ahmet Ümit|Memduh Şevket Esendal|Jane Austen
"Matilda" kitabını kim yazdı?|Roald Dahl|Nathaniel Hawthorne|Peyami Safa|Cemal Süreya
"Bitmeyecek Öykü" kitabını kim yazdı?|Michael Ende|Mihail Bulgakov|Nikos Kazancakis|José Mauro de Vasconcelos
"Nil'de Ölüm" kitabını kim yazdı?|Agatha Christie|Stephenie Meyer|Patrick Süskind|John Steinbeck
"On Kişiydiler" kitabını kim yazdı?|Agatha Christie|Orhan Kemal|Stephen King|H. G. Wells
"O (It)" kitabını kim yazdı?|Stephen King|Halil Cibran|Joseph Conrad|Thomas More
"Yeşil Yol romanı" kitabını kim yazdı?|Stephen King|Orhan Veli Kanık|Khaled Hosseini|Virginia Woolf
"Ben, Robot" kitabını kim yazdı?|İsaac Asimov|Füruzan|Stephen King|Ömer Seyfettin
"Otostopçunun Galaksi Rehberi" kitabını kim yazdı?|Douglas Adams|Virginia Woolf|Paulo Coelho|Platon
"Da Vinci Şifresi" kitabını kim yazdı?|Dan Brown|Refik Halit Karay|George Orwell|Jack London
"Sahilde Kafka" kitabını kim yazdı?|Haruki Murakami|Fyodor Dostoyevski|Anton Çehov|Aleksandr Puşkin
"Bin Muhteşem Güneş" kitabını kim yazdı?|Khaled Hosseini|Virginia Woolf|Paulo Coelho|Orhan Pamuk
"Doğu'nun Limanları" kitabını kim yazdı?|Amin Maalouf|Nâzım Hikmet|H. G. Wells|Nikolay Gogol
"Beyaz Gemi" kitabını kim yazdı?|Cengiz Aytmatov|Lev Tolstoy|Thomas More|James Bowen
"Cemile" kitabını kim yazdı?|Cengiz Aytmatov|Bernhard Schlink|Agatha Christie|Jack London
"Toprak Ana" kitabını kim yazdı?|Cengiz Aytmatov|Oğuz Atay|Jack London|Orhan Pamuk
"Morgue Sokağı Cinayeti" kitabını kim yazdı?|Edgar Allan Poe|Memduh Şevket Esendal|Albert Camus|Orhan Pamuk
"Odysseia" kitabını kim yazdı?|Homeros|Robert Louis Stevenson|Virginia Woolf|Franz Kafka
"Zorba" kitabını kim yazdı?|Nikos Kazancakis|Virginia Woolf|Victor Hugo|Patrick Süskind
"Varolmanın Dayanılmaz Hafifliği" kitabını kim yazdı?|Milan Kundera|Nikos Kazancakis|Hermann Hesse|Yakup Kadri Karaosmanoğlu
"Açlık" kitabını kim yazdı?|Knut Hamsun|Amin Maalouf|Ömer Seyfettin|George Orwell
"Ermiş" kitabını kim yazdı?|Halil Cibran|Ömer Seyfettin|Goethe|Voltaire
"Güneşi Uyandıralım" kitabını kim yazdı?|José Mauro de Vasconcelos|Jules Verne|Platon|Turgut Özakman
"Küçük Kara Balık" kitabını kim yazdı?|Samed Behrengi|Nihal Atsız|Yakup Kadri Karaosmanoğlu|Markus Zusak
"Kızıl Damga" kitabını kim yazdı?|Nathaniel Hawthorne|Aziz Nesin|Sabahattin Ali|Victor Hugo
"Damızlık Kızın Öyküsü" kitabını kim yazdı?|Margaret Atwood|Honoré de Balzac|Cengiz Aytmatov|Dan Brown
"Koku" kitabını kim yazdı?|Patrick Süskind|Cengiz Aytmatov|Reşat Nuri Güntekin|Roald Dahl
"Okuyucu" kitabını kim yazdı?|Bernhard Schlink|Ömer Seyfettin|Füruzan|Honoré de Balzac
"Kitap Hırsızı" kitabını kim yazdı?|Markus Zusak|Ahmet Hamdi Tanpınar|Sabahattin Ali|H. G. Wells
"Açlık Oyunları" kitabını kim yazdı?|Suzanne Collins|Haruki Murakami|Adalet Ağaoğlu|Mehmed Niyazi
"Alacakaranlık" kitabını kim yazdı?|Stephenie Meyer|Knut Hamsun|Sait Faik Abasıyanık|Lev Tolstoy
"Görünmez Adam" kitabını kim yazdı?|H. G. Wells|Halide Edib Adıvar|Fyodor Dostoyevski|Franz Kafka
"Dünyalar Savaşı" kitabını kim yazdı?|H. G. Wells|Jack London|Fyodor Dostoyevski|Nikos Kazancakis
"Orman Kitabı" kitabını kim yazdı?|Rudyard Kipling|Gabriel García Márquez|Mîna Urgan|Ernest Hemingway
"Karanlığın Yüreği" kitabını kim yazdı?|Joseph Conrad|Cengiz Aytmatov|Suzanne Collins|Jack London
"Candide" kitabını kim yazdı?|Voltaire|Stephen King|Namık Kemal|Cengiz Aytmatov
"Hükümdar" kitabını kim yazdı?|Niccolò Machiavelli|Tarık Buğra|Roald Dahl|İvan Gonçarov
"Devlet" kitabını kim yazdı?|Platon|Cengiz Aytmatov|H. G. Wells|James Joyce
"Ütopya" kitabını kim yazdı?|Thomas More|Ömer Seyfettin|Mark Twain|Charles Dickens
"Sokrates'in Savunması" kitabını kim yazdı?|Platon|Niccolò Machiavelli|Mehmed Niyazi|Nikolay Gogol
"Böyle Buyurdu Zerdüşt" kitabını kim yazdı?|Friedrich Nietzsche|J. K. Rowling|Halide Edib Adıvar|Fyodor Dostoyevski
"Genç Werther'in Acıları" kitabını kim yazdı?|Goethe|Peyami Safa|Ömer Hayyam|Orhan Kemal
Atticus Finch hangi kitabın kişisidir?|Bülbülü Öldürmek|Madame Bovary|Usta ile Margarita|Kiralık Konak
Emma Rouault hangi kitabın kişisidir?|Madame Bovary|Drakula|Budala|Bülbülü Öldürmek
Kont Vronski hangi kitabın kişisidir?|Anna Karenina|Budala|Charlie'nin Çikolata Fabrikası|Usta ile Margarita
Pierre Bezuhov hangi kitabın kişisidir?|Savaş ve Barış|Alice Harikalar Diyarında|Küçük Prens|İnce Memed
Prens Mışkin hangi kitabın kişisidir?|Budala|Damızlık Kızın Öyküsü|Yaşlı Adam ve Deniz|Muhteşem Gatsby
İvan ve Alyoşa hangi kitabın kişisidir?|Karamazov Kardeşler|Savaş ve Barış|Yaprak Dökümü|Veba
Josef K. hangi kitabın kişisidir?|Dava|Yaşlı Adam ve Deniz|Peter Pan|Pinokyo
Dr. Rieux hangi kitabın kişisidir?|Veba|Bozkırkurdu|İçimizdeki Şeytan|Momo
Santiago adlı yaşlı balıkçı hangi kitabın kişisidir?|Yaşlı Adam ve Deniz|Drakula|Budala|Fatih-Harbiye
Jay Gatsby hangi kitabın kişisidir?|Muhteşem Gatsby|Kırmızı ve Siyah|Budala|Damızlık Kızın Öyküsü
Edmond Dantès hangi kitabın kişisidir?|Monte Kristo Kontu|Babalar ve Oğullar|İçimizdeki Şeytan|Drakula
Woland ve kedi Behemot hangi kitabın kişisidir?|Usta ile Margarita|Aşk-ı Memnu|Tutunamayanlar|Kırmızı ve Siyah
Çiçikov hangi kitabın kişisidir?|Ölü Canlar|Kiralık Konak|Dava|Yaprak Dökümü
Bazarov hangi kitabın kişisidir?|Babalar ve Oğullar|Drakula|Damızlık Kızın Öyküsü|Madame Bovary
Julien Sorel hangi kitabın kişisidir?|Kırmızı ve Siyah|Koku|Damızlık Kızın Öyküsü|Monte Kristo Kontu
Ralph ve Domuzcuk hangi kitabın kişisidir?|Sineklerin Tanrısı|Otomatik Portakal|Peter Pan|Alice Harikalar Diyarında
Alex ve Droog'ları hangi kitabın kişisidir?|Otomatik Portakal|Pinokyo|Jane Eyre|Bozkırkurdu
Van Helsing hangi kitabın kişisidir?|Drakula|Sineklerin Tanrısı|Veba|Jane Eyre
Mr. Rochester hangi kitabın kişisidir?|Jane Eyre|Karamazov Kardeşler|Savaş ve Barış|Koku
Tilki, gül ve yılan hangi kitabın kişisidir?|Küçük Prens|Aşk-ı Memnu|Monte Kristo Kontu|Momo
Çılgın Şapkacı hangi kitabın kişisidir?|Alice Harikalar Diyarında|İnce Memed|Damızlık Kızın Öyküsü|Ölü Canlar
Kaptan Kanca hangi kitabın kişisidir?|Peter Pan|Muhteşem Gatsby|Kürk Mantolu Madonna|İnce Memed
Gepetto hangi kitabın kişisidir?|Pinokyo|Otomatik Portakal|Usta ile Margarita|Muhteşem Gatsby
Duman adamlar hangi kitabın kişisidir?|Momo|Drakula|Muhteşem Gatsby|Sineklerin Tanrısı
Willy Wonka hangi kitabın kişisidir?|Charlie'nin Çikolata Fabrikası|Monte Kristo Kontu|Mai ve Siyah|Masumiyet Müzesi
Jean-Baptiste Grenouille hangi kitabın kişisidir?|Koku|Kar|Kürk Mantolu Madonna|Mai ve Siyah
Offred hangi kitabın kişisidir?|Damızlık Kızın Öyküsü|Usta ile Margarita|Anna Karenina|Yüzyıllık Yalnızlık
Aureliano Buendía hangi kitabın kişisidir?|Yüzyıllık Yalnızlık|Savaş ve Barış|Fatih-Harbiye|Drakula
Harry Haller hangi kitabın kişisidir?|Bozkırkurdu|Ölü Canlar|Otomatik Portakal|Kar
Maria Puder hangi kitabın kişisidir?|Kürk Mantolu Madonna|Kar|Savaş ve Barış|Muhteşem Gatsby
Turgut Özben hangi kitabın kişisidir?|Tutunamayanlar|Küçük Prens|Alice Harikalar Diyarında|Budala
Ali Rıza Bey hangi kitabın kişisidir?|Yaprak Dökümü|Alice Harikalar Diyarında|Pinokyo|Anna Karenina
Ahmed Cemil hangi kitabın kişisidir?|Mai ve Siyah|Sineklerin Tanrısı|Fatih-Harbiye|Momo
Macide ve Ömer hangi kitabın kişisidir?|İçimizdeki Şeytan|Pinokyo|Fatih-Harbiye|Veba
Hatçe ve Abdi Ağa hangi kitabın kişisidir?|İnce Memed|Veba|Aşk-ı Memnu|Küçük Prens
Kemal ile Füsun hangi kitabın kişisidir?|Masumiyet Müzesi|İçimizdeki Şeytan|Dava|Anna Karenina
Firdevs Hanım hangi kitabın kişisidir?|Aşk-ı Memnu|Küçük Prens|Babalar ve Oğullar|Muhteşem Gatsby
Şair Ka hangi kitabın kişisidir?|Kar|Sineklerin Tanrısı|Otomatik Portakal|Dava
Neriman, Macit ve Şinasi hangi kitabın kişisidir?|Fatih-Harbiye|Sineklerin Tanrısı|Yüzyıllık Yalnızlık|Kürk Mantolu Madonna
Seniha ve Naim Efendi hangi kitabın kişisidir?|Kiralık Konak|Küçük Prens|Jane Eyre|Sineklerin Tanrısı
Franz Kafka hangi ülkenin edebiyatındandır?|Çekya|Kırgızistan|Macaristan|İran
Albert Camus hangi ülkenin edebiyatındandır?|Fransa|ABD|İrlanda|Kırgızistan
Umberto Eco hangi ülkenin edebiyatındandır?|İtalya|Güney Kore|İrlanda|Arjantin
Lev Tolstoy hangi ülkenin edebiyatındandır?|Rusya|İngiltere|Kırgızistan|Azerbaycan
Miguel de Cervantes hangi ülkenin edebiyatındandır?|İspanya|Ukrayna|İran|İsveç
Goethe hangi ülkenin edebiyatındandır?|Almanya|Belçika|Guatemala|İsviçre
James Joyce hangi ülkenin edebiyatındandır?|İrlanda|İsveç|Almanya|ABD
Ernest Hemingway hangi ülkenin edebiyatındandır?|ABD|İtalya|İskoçya|Arjantin
George Orwell hangi ülkenin edebiyatındandır?|İngiltere|İspanya|Avusturya|İrlanda
Stefan Zweig hangi ülkenin edebiyatındandır?|Avusturya|Kırgızistan|Suriye|Nijerya
Sadık Hidayet hangi ülkenin edebiyatındandır?|İran|Filistin|ABD|İtalya
Cengiz Aytmatov hangi ülkenin edebiyatındandır?|Kırgızistan|Güney Kore|İsviçre|İrlanda
Astrid Lindgren hangi ülkenin edebiyatındandır?|İsveç|Fransa|İngiltere|Yunanistan
Isabel Allende hangi ülkenin edebiyatındandır?|Şili|İtalya|Almanya|Belçika
Julio Cortázar hangi ülkenin edebiyatındandır?|Arjantin|Yunanistan|Kırgızistan|Şili
Wole Soyinka hangi ülkenin edebiyatındandır?|Nijerya|İskoçya|Yunanistan|Avusturya
Taras Şevçenko hangi ülkenin edebiyatındandır?|Ukrayna|Güney Kore|Almanya|İskoçya
Fernando Pessoa hangi ülkenin edebiyatındandır?|Portekiz|Rusya|Macaristan|İskoçya
Johanna Spyri hangi ülkenin edebiyatındandır?|İsviçre|Güney Kore|Rusya|Nijerya
Imre Kertész hangi ülkenin edebiyatındandır?|Macaristan|Suriye|Avusturya|Fransa
Han Kang hangi ülkenin edebiyatındandır?|Güney Kore|Ukrayna|İsviçre|Guatemala
Mo Yan hangi ülkenin edebiyatındandır?|Çin|Çekya|İngiltere|Yunanistan
Maurice Maeterlinck hangi ülkenin edebiyatındandır?|Belçika|Kırgızistan|Filistin|Azerbaycan
Halldór Laxness hangi ülkenin edebiyatındandır?|İzlanda|İsviçre|Arjantin|Avusturya
Robert Burns hangi ülkenin edebiyatındandır?|İskoçya|Fransa|İzlanda|Rusya
Miguel Ángel Asturias hangi ülkenin edebiyatındandır?|Guatemala|Macaristan|Suriye|Belçika
Nizar Kabbani hangi ülkenin edebiyatındandır?|Suriye|Arjantin|Belçika|İrlanda
Mahmud Derviş hangi ülkenin edebiyatındandır?|Filistin|Kırgızistan|İsviçre|İspanya
Konstantinos Kavafis hangi ülkenin edebiyatındandır?|Yunanistan|Avusturya|İran|Portekiz
Mirza Fethali Ahundzade hangi ülkenin edebiyatındandır?|Azerbaycan|İtalya|Avusturya|İskoçya
Edebiyatta "Hece ölçüsü" nedir?|dizelerin hece sayısının eşitliği|bestelenmek için yazılan nazım biçimi|görülen yerlerin anlatımı|bilinen olay ya da kişiye gönderme
Edebiyatta "Serbest şiir" nedir?|ölçü ve uyağa bağlı olmayan şiir|halk şiirinde yergi|dize başlarındaki harflerden sözcük çıkarma|uzun öykü ile roman arası tür
Edebiyatta "Redif" nedir?|dize sonlarında yinelenen aynı ek ya da sözcük|dize başlarındaki harflerden sözcük çıkarma|ölçü ve uyağa bağlı olmayan şiir|söylenenin tersini kastetme
Edebiyatta "Divan" nedir?|şairin şiirlerinin toplandığı kitap|söylenenin tersini kastetme|Tanrı'ya yakarış şiiri|dört dizelik felsefi şiir
Edebiyatta "Şarkı (divan şiirinde)" nedir?|bestelenmek için yazılan nazım biçimi|halk ozanlarının en yaygın şiir biçimi|yazılışı aynı anlamı farklı sözler|düşüncelerin olduğu gibi aktarılması
Edebiyatta "Rubai" nedir?|dört dizelik felsefi şiir|yazarın kendiyle konuşur gibi yazdığı tür|dize sonlarında yinelenen aynı ek ya da sözcük|şairin şiirlerinin toplandığı kitap
Edebiyatta "Münacat" nedir?|Tanrı'ya yakarış şiiri|uyaklı ve eğlenceli söz dizisi|halk şiirinde yergi|dize başlarındaki harflerden sözcük çıkarma
Edebiyatta "Naat" nedir?|peygamberi öven şiir|halk şiirinde yergi|aynı ünsüzün yinelenmesi|dört dizelik felsefi şiir
Edebiyatta "Koşma" nedir?|halk ozanlarının en yaygın şiir biçimi|dize sonlarında yinelenen aynı ek ya da sözcük|yazarın kendiyle konuşur gibi yazdığı tür|dört dizelik felsefi şiir
Edebiyatta "Taşlama" nedir?|halk şiirinde yergi|peygamberi öven şiir|halk ozanlarının en yaygın şiir biçimi|aynı ünsüzün yinelenmesi
Edebiyatta "İlahi" nedir?|dinî ezgili halk şiiri|yazılışı aynı anlamı farklı sözler|suç ve dedektif romanı|bestelenmek için yazılan nazım biçimi
Edebiyatta "Tekerleme" nedir?|uyaklı ve eğlenceli söz dizisi|bestelenmek için yazılan nazım biçimi|dört dizelik felsefi şiir|ölçü ve uyağa bağlı olmayan şiir
Edebiyatta "Masal" nedir?|olağanüstü olaylar anlatan sözlü tür|düşüncelerin olduğu gibi aktarılması|bilinen olay ya da kişiye gönderme|dizelerin hece sayısının eşitliği
Edebiyatta "Fıkra" nedir?|kısa ve güldürücü öykü|ölçü ve uyağa bağlı olmayan şiir|dize sonlarında yinelenen aynı ek ya da sözcük|tersten okunuşu aynı olan söz
Edebiyatta "Deneme" nedir?|yazarın kendiyle konuşur gibi yazdığı tür|düşüncelerin olduğu gibi aktarılması|tersten okunuşu aynı olan söz|uyaklı ve eğlenceli söz dizisi
Edebiyatta "Anı" nedir?|yaşananların sonradan yazılması|dizelerin hece sayısının eşitliği|şairin şiirlerinin toplandığı kitap|uzun öykü ile roman arası tür
Edebiyatta "Günlük" nedir?|günü gününe tutulan yazı|şairin şiirlerinin toplandığı kitap|Tanrı'ya yakarış şiiri|peygamberi öven şiir
Edebiyatta "Gezi yazısı" nedir?|görülen yerlerin anlatımı|dizelerin hece sayısının eşitliği|Tanrı'ya yakarış şiiri|yazılışı aynı anlamı farklı sözler
Edebiyatta "Bilinç akışı" nedir?|düşüncelerin olduğu gibi aktarılması|dize başlarındaki harflerden sözcük çıkarma|halk şiirinde yergi|dört dizelik felsefi şiir
Edebiyatta "İroni" nedir?|söylenenin tersini kastetme|yazarın kendiyle konuşur gibi yazdığı tür|dinî ezgili halk şiiri|halk ozanlarının en yaygın şiir biçimi
Edebiyatta "Tevriye" nedir?|iki anlamlı sözün uzak anlamını kastetme|yaşananların sonradan yazılması|tersten okunuşu aynı olan söz|halk ozanlarının en yaygın şiir biçimi
Edebiyatta "İntak" nedir?|insan dışı varlığı konuşturma|şairin şiirlerinin toplandığı kitap|ölçü ve uyağa bağlı olmayan şiir|Tanrı'ya yakarış şiiri
Edebiyatta "Telmih" nedir?|bilinen olay ya da kişiye gönderme|peygamberi öven şiir|insan dışı varlığı konuşturma|yazılışı aynı anlamı farklı sözler
Edebiyatta "Hüsnütalil" nedir?|olaya güzel bir neden uydurma|uzun öykü ile roman arası tür|Tanrı'ya yakarış şiiri|iki anlamlı sözün uzak anlamını kastetme
Edebiyatta "Aliterasyon" nedir?|aynı ünsüzün yinelenmesi|günü gününe tutulan yazı|olağanüstü olaylar anlatan sözlü tür|bilinen olay ya da kişiye gönderme
Edebiyatta "Cinas" nedir?|yazılışı aynı anlamı farklı sözler|yazarın kendiyle konuşur gibi yazdığı tür|halk ozanlarının en yaygın şiir biçimi|ölçü ve uyağa bağlı olmayan şiir
Edebiyatta "Akrostiş" nedir?|dize başlarındaki harflerden sözcük çıkarma|bestelenmek için yazılan nazım biçimi|dört dizelik felsefi şiir|yazılışı aynı anlamı farklı sözler
Edebiyatta "Palindrom" nedir?|tersten okunuşu aynı olan söz|olağanüstü olaylar anlatan sözlü tür|yazılışı aynı anlamı farklı sözler|şairin şiirlerinin toplandığı kitap
Edebiyatta "Novella" nedir?|uzun öykü ile roman arası tür|düşüncelerin olduğu gibi aktarılması|söylenenin tersini kastetme|halk ozanlarının en yaygın şiir biçimi
Edebiyatta "Polisiye" nedir?|suç ve dedektif romanı|yazılışı aynı anlamı farklı sözler|şairin şiirlerinin toplandığı kitap|düşüncelerin olduğu gibi aktarılması
"Yaş otuz beş, yolun yarısı eder" sözü hangi yazar ya da şairindir?|Cahit Sıtkı Tarancı|Nâzım Hikmet|Ahmet Haşim|Yunus Emre
"Yaşamak bir ağaç gibi tek ve hür" sözü hangi yazar ya da şairindir?|Nâzım Hikmet|Necip Fazıl Kısakürek|Ümit Yaşar Oğuzcan|Mehmet Âkif Ersoy
"Korkma, sönmez bu şafaklarda yüzen al sancak" sözü hangi yazar ya da şairindir?|Mehmet Âkif Ersoy|Ahmet Hamdi Tanpınar|Ahmet Haşim|Ümit Yaşar Oğuzcan
"Sana dün bir tepeden baktım aziz İstanbul" sözü hangi yazar ya da şairindir?|Yahya Kemal Beyatlı|Ahmet Haşim|Yunus Emre|Ahmet Hamdi Tanpınar
"Gel, gör beni aşk neyledi" sözü hangi yazar ya da şairindir?|Yunus Emre|Nâzım Hikmet|Cahit Sıtkı Tarancı|Ahmet Haşim
"Ne içindeyim zamanın" sözü hangi yazar ya da şairindir?|Ahmet Hamdi Tanpınar|William Shakespeare|Yunus Emre|Nâzım Hikmet
"Ne hasta bekler sabahı" sözü hangi yazar ya da şairindir?|Necip Fazıl Kısakürek|William Shakespeare|Ahmet Hamdi Tanpınar|Ahmet Haşim
"Ağır ağır çıkacaksın bu merdivenlerden" sözü hangi yazar ya da şairindir?|Ahmet Haşim|Ahmet Hamdi Tanpınar|Nâzım Hikmet|Yunus Emre
"Olmak ya da olmamak" sözü hangi yazar ya da şairindir?|William Shakespeare|Mehmet Âkif Ersoy|Ümit Yaşar Oğuzcan|Cahit Sıtkı Tarancı
"Beni kör kuyularda merdivensiz bıraktın" sözü hangi yazar ya da şairindir?|Ümit Yaşar Oğuzcan|Cahit Sıtkı Tarancı|Mehmet Âkif Ersoy|William Shakespeare
"Kürk Mantolu Madonna" adlı eserin yazarı kimdir?|Sabahattin Ali|Agatha Christie|Johanna Spyri|Adalet Ağaoğlu
"İnce Memed" adlı eserin yazarı kimdir?|Yaşar Kemal|Haruki Murakami|Alexandre Dumas|Yusuf Atılgan
"Tutunamayanlar" adlı eserin yazarı kimdir?|Oğuz Atay|Yusuf Has Hacib|C. S. Lewis|Harper Lee
"Masumiyet Müzesi" adlı eserin yazarı kimdir?|Orhan Pamuk|Cemal Süreya|Dante|Halid Ziya Uşaklıgil
"Saatleri Ayarlama Enstitüsü" adlı eserin yazarı kimdir?|Ahmet Hamdi Tanpınar|Oğuz Atay|Faruk Nafiz Çamlıbel|Maksim Gorki
"Çalıkuşu" adlı eserin yazarı kimdir?|Reşat Nuri Güntekin|Kemal Tahir|Johanna Spyri|J. D. Salinger
"Sinekli Bakkal" adlı eserin yazarı kimdir?|Halide Edib Adıvar|Honoré de Balzac|Fakir Baykurt|Necip Fazıl Kısakürek
"Aşk-ı Memnu" adlı eserin yazarı kimdir?|Halid Ziya Uşaklıgil|Charles Baudelaire|Yahya Kemal Beyatlı|Anthony Burgess
"Yaban" adlı eserin yazarı kimdir?|Yakup Kadri Karaosmanoğlu|Khaled Hosseini|İsaac Asimov|Homeros
"Araba Sevdası" adlı eserin yazarı kimdir?|Recaizade Mahmut Ekrem|Émile Zola|Edgar Allan Poe|Şemsettin Sami
"Eylül" adlı eserin yazarı kimdir?|Mehmet Rauf|Orhan Pamuk|Sadık Hidayet|Ahmed Arif
"Bereketli Topraklar Üzerinde" adlı eserin yazarı kimdir?|Orhan Kemal|Nikolay Gogol|Sait Faik Abasıyanık|José Saramago
"Devlet Ana" adlı eserin yazarı kimdir?|Kemal Tahir|Necip Fazıl Kısakürek|Oğuz Atay|Hermann Hesse
"Dokuzuncu Hariciye Koğuşu" adlı eserin yazarı kimdir?|Peyami Safa|Stefan Zweig|Jonathan Swift|Recaizade Mahmut Ekrem
"Aylak Adam" adlı eserin yazarı kimdir?|Yusuf Atılgan|Khaled Hosseini|Mary Shelley|Recaizade Mahmut Ekrem
"Esir Şehrin İnsanları" adlı eserin yazarı kimdir?|Kemal Tahir|Faruk Nafiz Çamlıbel|Gustave Flaubert|İsaac Asimov
"Semaver" adlı eserin yazarı kimdir?|Sait Faik Abasıyanık|Namık Kemal|Sabahattin Ali|Honoré de Balzac
"Zübük" adlı eserin yazarı kimdir?|Aziz Nesin|J. M. Barrie|Zülfü Livaneli|Mehmet Rauf
"Ölmeye Yatmak" adlı eserin yazarı kimdir?|Adalet Ağaoğlu|J. R. R. Tolkien|Honoré de Balzac|Elif Şafak
"Sevgili Arsız Ölüm" adlı eserin yazarı kimdir?|Latife Tekin|Nihal Atsız|Faruk Nafiz Çamlıbel|Mustafa Kutlu
"Kuyruklu Yıldız Altında Bir İzdivaç" adlı eserin yazarı kimdir?|Hüseyin Rahmi Gürpınar|Mustafa Kutlu|Oscar Wilde|James Joyce
"Taaşşuk-ı Talat ve Fitnat" adlı eserin yazarı kimdir?|Şemsettin Sami|Yusuf Atılgan|Aldous Huxley|J. M. Barrie
"İntibah" adlı eserin yazarı kimdir?|Namık Kemal|Jules Verne|Gustave Flaubert|Nâzım Hikmet
"Felatun Bey ile Rakım Efendi" adlı eserin yazarı kimdir?|Ahmet Mithat Efendi|Orhan Pamuk|Amin Maalouf|Maksim Gorki
"Küçük Ağa" adlı eserin yazarı kimdir?|Tarık Buğra|Jules Verne|Dante|Sabahattin Ali
"Yılanların Öcü" adlı eserin yazarı kimdir?|Fakir Baykurt|Robert Louis Stevenson|Ernest Hemingway|Carlo Collodi
"Bir Bilim Adamının Romanı" adlı eserin yazarı kimdir?|Oğuz Atay|José Saramago|Hermann Hesse|Ahmed Arif
"Puslu Kıtalar Atlası" adlı eserin yazarı kimdir?|İhsan Oktay Anar|Ahmed Arif|J. R. R. Tolkien|Attilâ İlhan
"Uzun Hikâye" adlı eserin yazarı kimdir?|Mustafa Kutlu|Yakup Kadri Karaosmanoğlu|Johanna Spyri|Ahmed Arif
"Huzursuzluk" adlı eserin yazarı kimdir?|Zülfü Livaneli|Charles Dickens|Sabahattin Ali|Miguel de Cervantes
"Aşk (2009)" adlı eserin yazarı kimdir?|Elif Şafak|Roald Dahl|Bram Stoker|Orhan Kemal
"Kinyas ve Kayra" adlı eserin yazarı kimdir?|Hakan Günday|Honoré de Balzac|Elif Şafak|J. M. Barrie
"Beyoğlu Rapsodisi" adlı eserin yazarı kimdir?|Ahmet Ümit|Attilâ İlhan|José Saramago|Carlo Collodi
"Bozkurtların Ölümü" adlı eserin yazarı kimdir?|Nihal Atsız|Ahmed Arif|Recaizade Mahmut Ekrem|Roald Dahl
"Memleketimden İnsan Manzaraları" adlı eserin yazarı kimdir?|Nâzım Hikmet|Aziz Nesin|Lev Tolstoy|Roald Dahl
"Safahat" adlı eserin yazarı kimdir?|Mehmet Âkif Ersoy|Bram Stoker|Ahmet Mithat Efendi|J. M. Barrie
"Otuz Beş Yaş" adlı eserin yazarı kimdir?|Cahit Sıtkı Tarancı|Agatha Christie|Nihal Atsız|Cemal Süreya
"Kaldırımlar" adlı eserin yazarı kimdir?|Necip Fazıl Kısakürek|Orhan Kemal|Albert Camus|Evliya Çelebi
"Han Duvarları" adlı eserin yazarı kimdir?|Faruk Nafiz Çamlıbel|Jonathan Swift|Carlo Collodi|William Golding
"Sessiz Gemi" adlı eserin yazarı kimdir?|Yahya Kemal Beyatlı|İhsan Oktay Anar|Mark Twain|Frank Herbert
"Çile" adlı eserin yazarı kimdir?|Necip Fazıl Kısakürek|Tarık Buğra|Edgar Allan Poe|Alexandre Dumas
"Hasretinden Prangalar Eskittim" adlı eserin yazarı kimdir?|Ahmed Arif|Boris Pasternak|İsaac Asimov|Orhan Veli Kanık
"Ben Sana Mecburum" adlı eserin yazarı kimdir?|Attilâ İlhan|Cahit Sıtkı Tarancı|Carlo Collodi|Emily Brontë
"Üvercinka" adlı eserin yazarı kimdir?|Cemal Süreya|Yaşar Kemal|Amin Maalouf|Recaizade Mahmut Ekrem
"İstanbul'u Dinliyorum" adlı eserin yazarı kimdir?|Orhan Veli Kanık|Necip Fazıl Kısakürek|Harper Lee|Victor Hugo
"Anayurt Oteli" adlı eserin yazarı kimdir?|Yusuf Atılgan|Giovanni Boccaccio|Necip Fazıl Kısakürek|Mark Twain
"Seyahatname" adlı eserin yazarı kimdir?|Evliya Çelebi|Michael Ende|Lewis Carroll|Honoré de Balzac
"Kutadgu Bilig" adlı eserin yazarı kimdir?|Yusuf Has Hacib|Yahya Kemal Beyatlı|John Steinbeck|Oscar Wilde
"Divanü Lügati't-Türk" adlı eserin yazarı kimdir?|Kaşgarlı Mahmud|Kemal Tahir|Boris Pasternak|Roald Dahl
"Mesnevi" adlı eserin yazarı kimdir?|Mevlâna|Nikolay Gogol|Şemsettin Sami|Franz Kafka
"Şeker Portakalı" adlı eserin yazarı kimdir?|José Mauro de Vasconcelos|J. M. Barrie|Frank Herbert|Nihal Atsız
"Suç ve Ceza" adlı eserin yazarı kimdir?|Fyodor Dostoyevski|Orhan Pamuk|Jules Verne|Aldous Huxley
"Savaş ve Barış" adlı eserin yazarı kimdir?|Lev Tolstoy|Aldous Huxley|Virginia Woolf|Cengiz Aytmatov
"Sefiller" adlı eserin yazarı kimdir?|Victor Hugo|Mary Shelley|Necip Fazıl Kısakürek|J. M. Barrie
"Don Kişot" adlı eserin yazarı kimdir?|Miguel de Cervantes|Jack London|Cahit Sıtkı Tarancı|Mustafa Kutlu
"1984" adlı eserin yazarı kimdir?|George Orwell|Maksim Gorki|Homeros|Ray Bradbury
"Cesur Yeni Dünya" adlı eserin yazarı kimdir?|Aldous Huxley|J. D. Salinger|Émile Zola|Aziz Nesin
"Fahrenheit 451" adlı eserin yazarı kimdir?|Ray Bradbury|Nâzım Hikmet|Michael Ende|James Joyce
"Dönüşüm" adlı eserin yazarı kimdir?|Franz Kafka|James Joyce|Gabriel García Márquez|Mihail Bulgakov
"Yabancı" adlı eserin yazarı kimdir?|Albert Camus|Sabahattin Ali|Edgar Allan Poe|Homeros
"Yüzyıllık Yalnızlık" adlı eserin yazarı kimdir?|Gabriel García Márquez|Jack London|Sabahattin Ali|Mustafa Kutlu
"Simyacı" adlı eserin yazarı kimdir?|Paulo Coelho|Charles Dickens|Gustave Flaubert|Victor Hugo
"Küçük Prens" adlı eserin yazarı kimdir?|Antoine de Saint-Exupéry|Émile Zola|Yaşar Kemal|C. S. Lewis
"Satranç" adlı eserin yazarı kimdir?|Stefan Zweig|William Golding|Honoré de Balzac|Günter Grass
"Martin Eden" adlı eserin yazarı kimdir?|Jack London|Jonathan Swift|Alexandre Dumas|Cahit Sıtkı Tarancı
"Yaşlı Adam ve Deniz" adlı eserin yazarı kimdir?|Ernest Hemingway|Haruki Murakami|Antoine de Saint-Exupéry|Fakir Baykurt
"Fareler ve İnsanlar" adlı eserin yazarı kimdir?|John Steinbeck|Virginia Woolf|Stefan Zweig|Sait Faik Abasıyanık
"Muhteşem Gatsby" adlı eserin yazarı kimdir?|F. Scott Fitzgerald|Orhan Veli Kanık|Franz Kafka|Halide Edib Adıvar
"Bülbülü Öldürmek" adlı eserin yazarı kimdir?|Harper Lee|Orhan Veli Kanık|Necip Fazıl Kısakürek|Hermann Hesse
"Çavdar Tarlasında Çocuklar" adlı eserin yazarı kimdir?|J. D. Salinger|Daniel Defoe|Paulo Coelho|Alexandre Dumas
"Gurur ve Önyargı" adlı eserin yazarı kimdir?|Jane Austen|Oscar Wilde|Homeros|Aldous Huxley
"Jane Eyre" adlı eserin yazarı kimdir?|Charlotte Brontë|Kaşgarlı Mahmud|Evliya Çelebi|Mary Shelley
"Uğultulu Tepeler" adlı eserin yazarı kimdir?|Emily Brontë|Cengiz Aytmatov|Franz Kafka|Mehmet Âkif Ersoy
"Frankenstein" adlı eserin yazarı kimdir?|Mary Shelley|Fyodor Dostoyevski|Cengiz Aytmatov|Jules Verne
"Drakula" adlı eserin yazarı kimdir?|Bram Stoker|Stendhal|Evliya Çelebi|Peyami Safa
"Dorian Gray'in Portresi" adlı eserin yazarı kimdir?|Oscar Wilde|Necip Fazıl Kısakürek|Edgar Allan Poe|Emily Brontë
"İki Şehrin Hikâyesi" adlı eserin yazarı kimdir?|Charles Dickens|Ahmed Arif|Jules Verne|Nihal Atsız
"Moby Dick" adlı eserin yazarı kimdir?|Herman Melville|Jack London|Edgar Allan Poe|Robert Louis Stevenson
"Tom Sawyer'ın Maceraları" adlı eserin yazarı kimdir?|Mark Twain|Evliya Çelebi|Halid Ziya Uşaklıgil|Honoré de Balzac
"Define Adası" adlı eserin yazarı kimdir?|Robert Louis Stevenson|Frank Herbert|Stephen King|Boris Pasternak
"Denizler Altında Yirmi Bin Fersah" adlı eserin yazarı kimdir?|Jules Verne|Charles Baudelaire|Halide Edib Adıvar|Latife Tekin
"Üç Silahşörler" adlı eserin yazarı kimdir?|Alexandre Dumas|Zülfü Livaneli|Miguel de Cervantes|Hermann Hesse
"Madame Bovary" adlı eserin yazarı kimdir?|Gustave Flaubert|Miguel de Cervantes|Emily Brontë|Jonathan Swift
"Germinal" adlı eserin yazarı kimdir?|Émile Zola|Necip Fazıl Kısakürek|Zülfü Livaneli|Recaizade Mahmut Ekrem
"Goriot Baba" adlı eserin yazarı kimdir?|Honoré de Balzac|Necip Fazıl Kısakürek|Peyami Safa|Oğuz Atay
"Kırmızı ve Siyah" adlı eserin yazarı kimdir?|Stendhal|Gabriel García Márquez|Honoré de Balzac|İsaac Asimov
"Babalar ve Oğullar" adlı eserin yazarı kimdir?|İvan Turgenyev|Michael Ende|Daniel Defoe|Adalet Ağaoğlu
"Ölü Canlar" adlı eserin yazarı kimdir?|Nikolay Gogol|Halid Ziya Uşaklıgil|Michael Ende|Gabriel García Márquez
"Usta ile Margarita" adlı eserin yazarı kimdir?|Mihail Bulgakov|Daniel Defoe|Carlo Collodi|Latife Tekin
"Ana" adlı eserin yazarı kimdir?|Maksim Gorki|Sait Faik Abasıyanık|Ahmet Hamdi Tanpınar|Carlo Collodi
"Doktor Jivago" adlı eserin yazarı kimdir?|Boris Pasternak|Giovanni Boccaccio|Paulo Coelho|Adalet Ağaoğlu
"İlahi Komedya" adlı eserin yazarı kimdir?|Dante|Virginia Woolf|Mark Twain|Evliya Çelebi
"Decameron" adlı eserin yazarı kimdir?|Giovanni Boccaccio|Victor Hugo|Yaşar Kemal|Sabahattin Ali
"Gülün Adı" adlı eserin yazarı kimdir?|Umberto Eco|Tarık Buğra|Thomas Mann|Miguel de Cervantes
"Körlük" adlı eserin yazarı kimdir?|José Saramago|Harper Lee|Johanna Spyri|Lewis Carroll
"Teneke Trampet" adlı eserin yazarı kimdir?|Günter Grass|Dante|José Mauro de Vasconcelos|Namık Kemal
"Bozkırkurdu" adlı eserin yazarı kimdir?|Hermann Hesse|Charles Dickens|Orhan Pamuk|Hüseyin Rahmi Gürpınar
"Büyülü Dağ" adlı eserin yazarı kimdir?|Thomas Mann|Paulo Coelho|Astrid Lindgren|Charles Dickens
"Ulysses" adlı eserin yazarı kimdir?|James Joyce|Ahmet Mithat Efendi|Bram Stoker|Attilâ İlhan
"Mrs. Dalloway" adlı eserin yazarı kimdir?|Virginia Woolf|Ahmet Hamdi Tanpınar|William Golding|Nikolay Gogol
"Sineklerin Tanrısı" adlı eserin yazarı kimdir?|William Golding|J. D. Salinger|Giovanni Boccaccio|José Saramago
"Otomatik Portakal" adlı eserin yazarı kimdir?|Anthony Burgess|Haruki Murakami|Hakan Günday|Johanna Spyri
"Yüzüklerin Efendisi romanı" adlı eserin yazarı kimdir?|J. R. R. Tolkien|Victor Hugo|Jane Austen|Michael Ende
"Narnia Günlükleri" adlı eserin yazarı kimdir?|C. S. Lewis|John Steinbeck|Tarık Buğra|Cahit Sıtkı Tarancı
"Alice Harikalar Diyarında" adlı eserin yazarı kimdir?|Lewis Carroll|Ahmet Hamdi Tanpınar|Gustave Flaubert|İsaac Asimov
"Peter Pan" adlı eserin yazarı kimdir?|J. M. Barrie|Hüseyin Rahmi Gürpınar|Anthony Burgess|İvan Turgenyev
"Pinokyo" adlı eserin yazarı kimdir?|Carlo Collodi|F. Scott Fitzgerald|Khaled Hosseini|Elif Şafak
"Heidi" adlı eserin yazarı kimdir?|Johanna Spyri|Ray Bradbury|Zülfü Livaneli|Emily Brontë
"Pippi Uzunçorap" adlı eserin yazarı kimdir?|Astrid Lindgren|Jules Verne|Halide Edib Adıvar|Zülfü Livaneli
"Charlie'nin Çikolata Fabrikası" adlı eserin yazarı kimdir?|Roald Dahl|Mehmet Âkif Ersoy|Maksim Gorki|Khaled Hosseini
"Momo" adlı eserin yazarı kimdir?|Michael Ende|Franz Kafka|Edgar Allan Poe|Lewis Carroll
"Doğu Ekspresinde Cinayet" adlı eserin yazarı kimdir?|Agatha Christie|Nihal Atsız|Lewis Carroll|Latife Tekin
"Medyum (The Shining)" adlı eserin yazarı kimdir?|Stephen King|James Joyce|Harper Lee|Johanna Spyri
"Dune romanı" adlı eserin yazarı kimdir?|Frank Herbert|Harper Lee|Orhan Pamuk|Peyami Safa
"Vakıf" adlı eserin yazarı kimdir?|İsaac Asimov|Yahya Kemal Beyatlı|Edgar Allan Poe|Maksim Gorki
"İmkânsızın Şarkısı" adlı eserin yazarı kimdir?|Haruki Murakami|Daniel Defoe|Giovanni Boccaccio|Robert Louis Stevenson
"Uçurtma Avcısı" adlı eserin yazarı kimdir?|Khaled Hosseini|Mevlâna|Lewis Carroll|Umberto Eco
"Semerkant" adlı eserin yazarı kimdir?|Amin Maalouf|Zülfü Livaneli|Victor Hugo|Hermann Hesse
"Kör Baykuş" adlı eserin yazarı kimdir?|Sadık Hidayet|José Mauro de Vasconcelos|Umberto Eco|Paulo Coelho
"Gün Olur Asra Bedel" adlı eserin yazarı kimdir?|Cengiz Aytmatov|Stephen King|Jane Austen|Victor Hugo
"Kuzgun şiiri" adlı eserin yazarı kimdir?|Edgar Allan Poe|Ahmed Arif|Reşat Nuri Güntekin|Miguel de Cervantes
"Kötülük Çiçekleri" adlı eserin yazarı kimdir?|Charles Baudelaire|Mehmet Âkif Ersoy|Ray Bradbury|Gabriel García Márquez
"İlyada" adlı eserin yazarı kimdir?|Homeros|Nihal Atsız|Mihail Bulgakov|C. S. Lewis
"Gulliver'in Gezileri" adlı eserin yazarı kimdir?|Jonathan Swift|F. Scott Fitzgerald|Robert Louis Stevenson|Yusuf Has Hacib
"Robinson Crusoe" adlı eserin yazarı kimdir?|Daniel Defoe|Peyami Safa|Yahya Kemal Beyatlı|Fakir Baykurt
Raskolnikov hangi eserin kahramanıdır?|Suç ve Ceza|Aylak Adam|Anayurt Oteli|Define Adası
Jean Valjean hangi eserin kahramanıdır?|Sefiller|Dönüşüm|1984|Çavdar Tarlasında Çocuklar
Sancho Panza hangi eserin kahramanıdır?|Don Kişot|Suç ve Ceza|Hayvan Çiftliği|Tutunamayanlar
Gregor Samsa hangi eserin kahramanıdır?|Dönüşüm|Saatleri Ayarlama Enstitüsü|Notre Dame'ın Kamburu|Anayurt Oteli
Meursault hangi eserin kahramanıdır?|Yabancı|Çalıkuşu|Don Kişot|Huzur
Raif Efendi hangi eserin kahramanıdır?|Kürk Mantolu Madonna|Tutunamayanlar|Anayurt Oteli|Suç ve Ceza
Hayri İrdal hangi eserin kahramanıdır?|Saatleri Ayarlama Enstitüsü|1984|Simyacı|Moby Dick
Selim Işık hangi eserin kahramanıdır?|Tutunamayanlar|Ağaca Tüneyen Baron|Saatleri Ayarlama Enstitüsü|Simyacı
Bihter hangi eserin kahramanıdır?|Aşk-ı Memnu|Fareler ve İnsanlar|Robinson Crusoe|Hayvan Çiftliği
Feride hangi eserin kahramanıdır?|Çalıkuşu|Eylül|Saatleri Ayarlama Enstitüsü|Ağaca Tüneyen Baron
Zebercet hangi eserin kahramanıdır?|Anayurt Oteli|Define Adası|Çavdar Tarlasında Çocuklar|Tutunamayanlar
Bihruz Bey hangi eserin kahramanıdır?|Araba Sevdası|Anayurt Oteli|Şeker Portakalı|Don Kişot
Winston Smith hangi eserin kahramanıdır?|1984|Saatleri Ayarlama Enstitüsü|Seksen Günde Devriâlem|Gurur ve Önyargı
Kaptan Ahab hangi eserin kahramanıdır?|Moby Dick|Hayvan Çiftliği|Seksen Günde Devriâlem|Vurun Kahpeye
Heathcliff hangi eserin kahramanıdır?|Uğultulu Tepeler|Çalıkuşu|Seksen Günde Devriâlem|Araba Sevdası
Mr. Darcy hangi eserin kahramanıdır?|Gurur ve Önyargı|Simyacı|Hayvan Çiftliği|Eylül
Scout Finch hangi eserin kahramanıdır?|Bülbülü Öldürmek|Saatleri Ayarlama Enstitüsü|Notre Dame'ın Kamburu|Don Kişot
Lennie ve George hangi eserin kahramanıdır?|Fareler ve İnsanlar|Çalıkuşu|Simyacı|1984
Holden Caulfield hangi eserin kahramanıdır?|Çavdar Tarlasında Çocuklar|Suç ve Ceza|Yabancı|Sinekli Bakkal
Kaptan Nemo hangi eserin kahramanıdır?|Denizler Altında Yirmi Bin Fersah|Sefiller|Huzur|Anayurt Oteli
D'Artagnan hangi eserin kahramanıdır?|Üç Silahşörler|Saatleri Ayarlama Enstitüsü|Sefiller|Hayvan Çiftliği
Quasimodo hangi eserin kahramanıdır?|Notre Dame'ın Kamburu|Define Adası|Seksen Günde Devriâlem|Kürk Mantolu Madonna
Zezé hangi eserin kahramanıdır?|Şeker Portakalı|Moby Dick|Ağaca Tüneyen Baron|Üç Silahşörler
Çoban Santiago hangi eserin kahramanıdır?|Simyacı|Seksen Günde Devriâlem|Gurur ve Önyargı|Çavdar Tarlasında Çocuklar
Aliye hangi eserin kahramanıdır?|Vurun Kahpeye|Sinekli Bakkal|Kürk Mantolu Madonna|Denizler Altında Yirmi Bin Fersah
Rabia hangi eserin kahramanıdır?|Sinekli Bakkal|Vurun Kahpeye|Anayurt Oteli|Fareler ve İnsanlar
Suad ile Necib hangi eserin kahramanıdır?|Eylül|Yabancı|Sinekli Bakkal|Dönüşüm
C. adlı işsiz güçsüz adam hangi eserin kahramanıdır?|Aylak Adam|Notre Dame'ın Kamburu|Define Adası|Yabancı
Cuma hangi eserin kahramanıdır?|Robinson Crusoe|Eylül|Define Adası|Moby Dick
Uzun John Silver hangi eserin kahramanıdır?|Define Adası|Notre Dame'ın Kamburu|Eylül|Bülbülü Öldürmek
Mümtaz ile Nuran hangi eserin kahramanıdır?|Huzur|Notre Dame'ın Kamburu|Aylak Adam|Moby Dick
Napoleon adlı domuz hangi eserin kahramanıdır?|Hayvan Çiftliği|Notre Dame'ın Kamburu|1984|Vurun Kahpeye
Phileas Fogg hangi eserin kahramanıdır?|Seksen Günde Devriâlem|Üç Silahşörler|Huzur|Dönüşüm
Baron Cosimo hangi eserin kahramanıdır?|Ağaca Tüneyen Baron|Aylak Adam|Saatleri Ayarlama Enstitüsü|Seksen Günde Devriâlem
Edebiyatta "Trajedi" ne demektir?|acıklı sonla biten oyun|bebek uyutmak için söylenen ezgili söz|ölenin ardından söylenen halk şiiri|karşıt kavramları bir arada kullanma
Edebiyatta "Haiku" ne demektir?|üç dizelik Japon şiiri|kusursuz toplum tasarımı|şairin takma adı|karanlık gelecek kurgusu
Edebiyatta "Mahlas" ne demektir?|şairin takma adı|hecelerin uzunluğuna dayanan ölçü|her beyti kendi içinde uyaklı uzun şiir|acıklı sonla biten oyun
Edebiyatta "Fabl" ne demektir?|kahramanı hayvan olan öğretici öykü|kahramanlık anlatan uzun şiir|kusursuz toplum tasarımı|şairin takma adı
Edebiyatta "Kafiye" ne demektir?|dize sonu ses benzerliği|her beyti kendi içinde uyaklı uzun şiir|sözü hem gerçek hem mecaz anlamda kullanma|dört dizelik halk şiiri
Edebiyatta "Aruz" ne demektir?|hecelerin uzunluğuna dayanan ölçü|on dört dizelik Batı şiiri|yergi şiiri|kusursuz toplum tasarımı
Edebiyatta "Gazel" ne demektir?|aşkı konu alan divan şiiri|üç dizelik Japon şiiri|bir kişinin yaşam öyküsü|ölenin ardından söylenen halk şiiri
Edebiyatta "Kaside" ne demektir?|birini övmek için yazılan divan şiiri|dize sonu ses benzerliği|benzetme sanatı|şairin takma adı
Edebiyatta "Mersiye" ne demektir?|ölenin ardından yazılan divan şiiri|üç dizelik Japon şiiri|yergi şiiri|benzetme sanatı
Edebiyatta "Hiciv" ne demektir?|yergi şiiri|birini övmek için yazılan divan şiiri|on dört dizelik Batı şiiri|ölenin ardından söylenen halk şiiri
Edebiyatta "Mesnevi (biçim olarak)" ne demektir?|her beyti kendi içinde uyaklı uzun şiir|üç dizelik Japon şiiri|hecelerin uzunluğuna dayanan ölçü|acıklı sonla biten oyun
Edebiyatta "Mani" ne demektir?|dört dizelik halk şiiri|kahramanı hayvan olan öğretici öykü|seçme eserler kitabı|sözü hem gerçek hem mecaz anlamda kullanma
Edebiyatta "Ninni" ne demektir?|bebek uyutmak için söylenen ezgili söz|tek kişinin konuşması|birini övmek için yazılan divan şiiri|eserin son bölümü
Edebiyatta "Ağıt" ne demektir?|ölenin ardından söylenen halk şiiri|hecelerin uzunluğuna dayanan ölçü|kişinin kendi yaşamını yazması|sözü hem gerçek hem mecaz anlamda kullanma
Edebiyatta "Destan" ne demektir?|kahramanlık anlatan uzun şiir|ölenin ardından yazılan divan şiiri|şairin takma adı|benzetme sanatı
Edebiyatta "Biyografi" ne demektir?|bir kişinin yaşam öyküsü|seçme eserler kitabı|eserin son bölümü|bebek uyutmak için söylenen ezgili söz
Edebiyatta "Otobiyografi" ne demektir?|kişinin kendi yaşamını yazması|bir kişinin yaşam öyküsü|karşıt kavramları bir arada kullanma|ölenin ardından yazılan divan şiiri
Edebiyatta "Mübalağa" ne demektir?|abartma sanatı|sözü hem gerçek hem mecaz anlamda kullanma|her beyti kendi içinde uyaklı uzun şiir|kişinin kendi yaşamını yazması
Edebiyatta "Teşbih" ne demektir?|benzetme sanatı|bebek uyutmak için söylenen ezgili söz|kahramanlık anlatan uzun şiir|eserin son bölümü
Edebiyatta "Teşhis" ne demektir?|insan dışı varlığa insan özelliği verme|birini övmek için yazılan divan şiiri|kusursuz toplum tasarımı|bebek uyutmak için söylenen ezgili söz
Edebiyatta "Tezat" ne demektir?|karşıt kavramları bir arada kullanma|tek kişinin konuşması|üç dizelik Japon şiiri|gazetede bölüm bölüm yayımlama
Edebiyatta "Kinaye" ne demektir?|sözü hem gerçek hem mecaz anlamda kullanma|yergi şiiri|hecelerin uzunluğuna dayanan ölçü|gazetede bölüm bölüm yayımlama
Edebiyatta "Distopya" ne demektir?|karanlık gelecek kurgusu|gazetede bölüm bölüm yayımlama|şairin takma adı|bir kişinin yaşam öyküsü
Edebiyatta "Ütopya" ne demektir?|kusursuz toplum tasarımı|tek kişinin konuşması|sözü hem gerçek hem mecaz anlamda kullanma|üç dizelik Japon şiiri
Edebiyatta "Monolog" ne demektir?|tek kişinin konuşması|seçme eserler kitabı|her beyti kendi içinde uyaklı uzun şiir|ölenin ardından yazılan divan şiiri
Edebiyatta "Epilog" ne demektir?|eserin son bölümü|aşkı konu alan divan şiiri|üç dizelik Japon şiiri|on dört dizelik Batı şiiri
Edebiyatta "Prolog" ne demektir?|eserin ön bölümü|kusursuz toplum tasarımı|yergi şiiri|seçme eserler kitabı
Edebiyatta "Tefrika" ne demektir?|gazetede bölüm bölüm yayımlama|karanlık gelecek kurgusu|iki dizelik birim|benzetme sanatı
Edebiyatta "Antoloji" ne demektir?|seçme eserler kitabı|kahramanlık anlatan uzun şiir|kusursuz toplum tasarımı|karşıt kavramları bir arada kullanma
Edebiyatta "Beyit" ne demektir?|iki dizelik birim|şairin takma adı|bebek uyutmak için söylenen ezgili söz|gazetede bölüm bölüm yayımlama
Edebiyatta "Sone" ne demektir?|on dört dizelik Batı şiiri|benzetme sanatı|üç dizelik Japon şiiri|iki dizelik birim
Gabriel García Márquez hangi ülkenin yazarıdır?|Kolombiya|Meksika|Mısır|Peru
Haruki Murakami hangi ülkenin yazarıdır?|Japonya|Mısır|Portekiz|Peru
Jorge Luis Borges hangi ülkenin yazarıdır?|Arjantin|İran|Çekya|Hindistan
Pablo Neruda hangi ülkenin yazarıdır?|Şili|Danimarka|Güney Afrika|İsveç
Milan Kundera hangi ülkenin yazarıdır?|Çekya|Mısır|Hindistan|Yunanistan
Orhan Pamuk hangi ülkenin yazarıdır?|Türkiye|Norveç|Polonya|Danimarka
José Saramago hangi ülkenin yazarıdır?|Portekiz|Kanada|Lübnan|Şili
Necip Mahfuz hangi ülkenin yazarıdır?|Mısır|Güney Afrika|Yunanistan|Norveç
Chinua Achebe hangi ülkenin yazarıdır?|Nijerya|Türkiye|Japonya|Meksika
Margaret Atwood hangi ülkenin yazarıdır?|Kanada|Polonya|Türkiye|Şili
Mario Vargas Llosa hangi ülkenin yazarıdır?|Peru|İsveç|Çekya|Polonya
Octavio Paz hangi ülkenin yazarıdır?|Meksika|Lübnan|Uruguay|İsveç
Rabindranath Tagore hangi ülkenin yazarıdır?|Hindistan|Kanada|Kolombiya|Norveç
Halil Cibran hangi ülkenin yazarıdır?|Lübnan|İran|Portekiz|Meksika
Nikos Kazancakis hangi ülkenin yazarıdır?|Yunanistan|Çekya|Japonya|Yugoslavya
İvo Andriç hangi ülkenin yazarıdır?|Yugoslavya|Yunanistan|Portekiz|Polonya
İsmail Kadare hangi ülkenin yazarıdır?|Arnavutluk|Yugoslavya|Norveç|Şili
Knut Hamsun hangi ülkenin yazarıdır?|Norveç|Meksika|Kanada|Lübnan
Hans Christian Andersen hangi ülkenin yazarıdır?|Danimarka|Şili|Peru|Arnavutluk
Paulo Coelho hangi ülkenin yazarıdır?|Brezilya|Şili|Hindistan|Yugoslavya
Selma Lagerlöf hangi ülkenin yazarıdır?|İsveç|Kanada|İran|Çekya
J. M. Coetzee hangi ülkenin yazarıdır?|Güney Afrika|Polonya|Hindistan|Danimarka
Wisława Szymborska hangi ülkenin yazarıdır?|Polonya|Türkiye|Norveç|Lübnan
Forugh Ferruhzad hangi ülkenin yazarıdır?|İran|Mısır|Portekiz|Danimarka
Eduardo Galeano hangi ülkenin yazarıdır?|Uruguay|Peru|Yugoslavya|Brezilya`,
"Mitoloji": `
Yunan mitolojisinde Gaia kimdir ya da nedir?|toprak ana|içinden sürekli yiyecek çıkan boynuz|altı başlı deniz canavarı|büyü ve yol ayrımı tanrıçası
Yunan mitolojisinde Uranos kimdir ya da nedir?|ilk gök tanrısı|Odysseus'un kör ettiği tek gözlü dev|ünlü kehanet merkezi|labirentte ip yumağı veren prenses
Yunan mitolojisinde Kronos kimdir ya da nedir?|çocuklarını yutan titan|Zeus'un annesi|iyilerin gittiği öte dünya|kemeri çalınan Amazon kraliçesi
Yunan mitolojisinde Rhea kimdir ya da nedir?|Zeus'un annesi|Apollon'la müzik yarışına girip yüzülen satir|gecenin tanrıçası|iyilerin gittiği öte dünya
Yunan mitolojisinde Leto kimdir ya da nedir?|Apollon ile Artemis'in annesi|altın elmalarla yarışı yitiren hızlı koşucu|sağlık tanrıçası|karanlığın tanrısı
Yunan mitolojisinde Themis kimdir ya da nedir?|adalet tanrıçası|sonsuz uykuya dalan çoban|biçim değiştiren deniz tanrısı|büyü ve yol ayrımı tanrıçası
Yunan mitolojisinde Hekate kimdir ya da nedir?|büyü ve yol ayrımı tanrıçası|sağlık tanrıçası|dünyanın göbeği sayılan taş|biçim değiştiren deniz tanrısı
Yunan mitolojisinde Eileithyia kimdir ya da nedir?|doğum tanrıçası|altın postu arayanların gemisi|çocuklarını yitirip taşa dönüşen ana|Truva'nın en büyük savaşçısı
Yunan mitolojisinde Triton kimdir ya da nedir?|Poseidon'un balık kuyruklu oğlu|Truva'ya giden Yunan ordusunun başı|Odysseus'u adasında yıllarca tutan peri|Odysseus'un kör ettiği tek gözlü dev
Yunan mitolojisinde Amphitrite kimdir ya da nedir?|Poseidon'un eşi|yüz kollu devler|altı başlı deniz canavarı|gecenin tanrıçası
Yunan mitolojisinde Hygieia kimdir ya da nedir?|sağlık tanrıçası|Apollon'la müzik yarışına girip yüzülen satir|babasınca kurban edilmek istenen kız|Zeus'la savaşan yüz başlı canavar
Yunan mitolojisinde Priapos kimdir ya da nedir?|bahçelerin bereket tanrısı|Odysseus'un kör ettiği tek gözlü dev|Truva kralı|Poseidon'un balık kuyruklu oğlu
Yunan mitolojisinde Phobos kimdir ya da nedir?|korkunun tanrısı|Odysseus'un kör ettiği tek gözlü dev|altın postu arayanların gemisi|Poseidon'un balık kuyruklu oğlu
Yunan mitolojisinde Nyx kimdir ya da nedir?|gecenin tanrıçası|Delphoi'nin kâhin kadını|altın elmaları bekleyen ejderha|Olimposlulardan önceki dev tanrılar
Yunan mitolojisinde Erebos kimdir ya da nedir?|karanlığın tanrısı|yılan saçlı üç kız kardeş|altı başlı deniz canavarı|Odysseus'u adasında yıllarca tutan peri
Yunan mitolojisinde Proteus kimdir ya da nedir?|biçim değiştiren deniz tanrısı|doğum tanrıçası|gemileri yutan girdap|Odysseus'un kör ettiği tek gözlü dev
Yunan mitolojisinde Metis kimdir ya da nedir?|Zeus'un yuttuğu ilk eşi|dünyanın göbeği sayılan taş|büyü ve yol ayrımı tanrıçası|kahramanları eğiten bilge kentaur
Yunan mitolojisinde Ganymedes kimdir ya da nedir?|tanrılara içki sunan delikanlı|kemeri çalınan Amazon kraliçesi|karanlığın tanrısı|ilk gök tanrısı
Yunan mitolojisinde Adonis kimdir ya da nedir?|Afrodit'in sevdiği yakışıklı genç|Odysseus'u adasında yıllarca tutan peri|sonsuz uykuya dalan çoban|kahramanları eğiten bilge kentaur
Yunan mitolojisinde Psykhe kimdir ya da nedir?|Eros'un sevgilisi olan ölümlü kız|Truva'nın en büyük savaşçısı|biçim değiştiren deniz tanrısı|çocuklarını yutan titan
Yunan mitolojisinde Ariadne kimdir ya da nedir?|labirentte ip yumağı veren prenses|Zeus'un annesi|Zeus'la savaşan yüz başlı canavar|yeraltının yemin edilen ırmağı
Yunan mitolojisinde Medeia kimdir ya da nedir?|çocuklarını öldüren büyücü|çocuklarını yutan titan|Olimposlulardan önceki dev tanrılar|biçim değiştiren deniz tanrısı
Yunan mitolojisinde Kirke kimdir ya da nedir?|insanları domuza çeviren büyücü|doğum tanrıçası|bahçelerin bereket tanrısı|Zeus'un annesi
Yunan mitolojisinde Kalypso kimdir ya da nedir?|Odysseus'u adasında yıllarca tutan peri|kör bilici|Delphoi'nin kâhin kadını|ünlü kehanet merkezi
Yunan mitolojisinde Agamemnon kimdir ya da nedir?|Truva'ya giden Yunan ordusunun başı|büyü ve yol ayrımı tanrıçası|Olimposlulardan önceki dev tanrılar|Zeus'un yuttuğu ilk eşi
Yunan mitolojisinde Menelaos kimdir ya da nedir?|Helen'in kocası olan Sparta kralı|Apollon'la müzik yarışına girip yüzülen satir|doğada yaşayan periler|yeraltının yemin edilen ırmağı
Yunan mitolojisinde Hektor kimdir ya da nedir?|Truva'nın en büyük savaşçısı|ilk gök tanrısı|Olimposlulardan önceki dev tanrılar|toprak ana
Yunan mitolojisinde Priamos kimdir ya da nedir?|Truva kralı|Poseidon'un balık kuyruklu oğlu|bahçelerin bereket tanrısı|ünlü kehanet merkezi
Yunan mitolojisinde Patroklos kimdir ya da nedir?|Akhilleus'un en yakın arkadaşı|doğada yaşayan periler|çocuklarını yitirip taşa dönüşen ana|adalet tanrıçası
Yunan mitolojisinde Aias kimdir ya da nedir?|Truva'da çıldıran iri savaşçı|toprak ana|Eros'un sevgilisi olan ölümlü kız|Helen'in kocası olan Sparta kralı
Yunan mitolojisinde Aeneas kimdir ya da nedir?|Truva'dan kaçıp Roma'nın atası olan kahraman|güneş arabasını deviren delikanlı|toprak ana|Akhilleus'un en yakın arkadaşı
Yunan mitolojisinde İphigeneia kimdir ya da nedir?|babasınca kurban edilmek istenen kız|altı başlı deniz canavarı|tanrıların içkisi|doğum tanrıçası
Yunan mitolojisinde Antigone kimdir ya da nedir?|ağabeyini yasağa karşı gömen kız|iyilerin gittiği öte dünya|babasınca kurban edilmek istenen kız|yılan saçlı üç kız kardeş
Yunan mitolojisinde Niobe kimdir ya da nedir?|çocuklarını yitirip taşa dönüşen ana|Truva kralı|ünlü kehanet merkezi|adalet tanrıçası
Yunan mitolojisinde Marsyas kimdir ya da nedir?|Apollon'la müzik yarışına girip yüzülen satir|gemileri yutan girdap|Truva'ya giden Yunan ordusunun başı|yeraltının yemin edilen ırmağı
Yunan mitolojisinde Endymion kimdir ya da nedir?|sonsuz uykuya dalan çoban|Delphoi'nin kâhin kadını|ilk gök tanrısı|Truva'nın en büyük savaşçısı
Yunan mitolojisinde Orion kimdir ya da nedir?|takımyıldız olan dev avcı|iyilerin gittiği öte dünya|gemileri yutan girdap|Akhilleus'un en yakın arkadaşı
Yunan mitolojisinde Atalanta kimdir ya da nedir?|altın elmalarla yarışı yitiren hızlı koşucu|dünyanın göbeği sayılan taş|Olimposlulardan önceki dev tanrılar|güneş arabasını deviren delikanlı
Yunan mitolojisinde Hippolyte kimdir ya da nedir?|kemeri çalınan Amazon kraliçesi|Poseidon'un balık kuyruklu oğlu|bahçelerin bereket tanrısı|Apollon'la müzik yarışına girip yüzülen satir
Yunan mitolojisinde Phaethon kimdir ya da nedir?|güneş arabasını deviren delikanlı|sağlık tanrıçası|Afrodit'in sevdiği yakışıklı genç|büyü ve yol ayrımı tanrıçası
Yunan mitolojisinde Tiresias kimdir ya da nedir?|kör bilici|iyilerin gittiği öte dünya|Odysseus'u adasında yıllarca tutan peri|insanları domuza çeviren büyücü
Yunan mitolojisinde Kheiron kimdir ya da nedir?|kahramanları eğiten bilge kentaur|yılan saçlı üç kız kardeş|ağabeyini yasağa karşı gömen kız|Truva kralı
Yunan mitolojisinde Polyphemos kimdir ya da nedir?|Odysseus'un kör ettiği tek gözlü dev|çocuklarını öldüren büyücü|yılan saçlı üç kız kardeş|Eros'un sevgilisi olan ölümlü kız
Yunan mitolojisinde Skylla kimdir ya da nedir?|altı başlı deniz canavarı|Truva'nın en büyük savaşçısı|içinden sürekli yiyecek çıkan boynuz|altın postu arayanların gemisi
Yunan mitolojisinde Kharybdis kimdir ya da nedir?|gemileri yutan girdap|Truva kralı|Truva'dan kaçıp Roma'nın atası olan kahraman|yeraltının en derin zindanı
Yunan mitolojisinde Typhon kimdir ya da nedir?|Zeus'la savaşan yüz başlı canavar|yüz kollu devler|adalet tanrıçası|Truva'da çıldıran iri savaşçı
Yunan mitolojisinde Ladon kimdir ya da nedir?|altın elmaları bekleyen ejderha|yılan saçlı üç kız kardeş|Truva'dan kaçıp Roma'nın atası olan kahraman|gecenin tanrıçası
Yunan mitolojisinde Nemea aslanı kimdir ya da nedir?|derisi delinmeyen canavar|Poseidon'un balık kuyruklu oğlu|kahramanları eğiten bilge kentaur|Olimposlulardan önceki dev tanrılar
Yunan mitolojisinde Gorgonlar kimdir ya da nedir?|yılan saçlı üç kız kardeş|altı başlı deniz canavarı|Zeus'un annesi|Odysseus'un kör ettiği tek gözlü dev
Yunan mitolojisinde Erinyeler kimdir ya da nedir?|suçluları kovalayan öç tanrıçaları|biçim değiştiren deniz tanrısı|Delphoi'nin kâhin kadını|Truva'nın en büyük savaşçısı
Yunan mitolojisinde Nymphalar kimdir ya da nedir?|doğada yaşayan periler|ünlü kehanet merkezi|kemeri çalınan Amazon kraliçesi|çocuklarını yitirip taşa dönüşen ana
Yunan mitolojisinde Titanlar kimdir ya da nedir?|Olimposlulardan önceki dev tanrılar|Zeus'un annesi|Truva'ya giden Yunan ordusunun başı|Delphoi'nin kâhin kadını
Yunan mitolojisinde Hekatonkheires kimdir ya da nedir?|yüz kollu devler|Poseidon'un balık kuyruklu oğlu|Olimposlulardan önceki dev tanrılar|babasınca kurban edilmek istenen kız
Yunan mitolojisinde Elysion kimdir ya da nedir?|iyilerin gittiği öte dünya|ünlü kehanet merkezi|altın elmalarla yarışı yitiren hızlı koşucu|ilk gök tanrısı
Yunan mitolojisinde Tartaros kimdir ya da nedir?|yeraltının en derin zindanı|Truva'da çıldıran iri savaşçı|çocuklarını yitirip taşa dönüşen ana|ünlü kehanet merkezi
Yunan mitolojisinde Styks kimdir ya da nedir?|yeraltının yemin edilen ırmağı|altın elmalarla yarışı yitiren hızlı koşucu|Olimposlulardan önceki dev tanrılar|yüz kollu devler
Yunan mitolojisinde Nektar kimdir ya da nedir?|tanrıların içkisi|tanrılara içki sunan delikanlı|adalet tanrıçası|Truva'da çıldıran iri savaşçı
Yunan mitolojisinde Delphoi kimdir ya da nedir?|ünlü kehanet merkezi|kemeri çalınan Amazon kraliçesi|çocuklarını yitirip taşa dönüşen ana|tanrıların içkisi
Yunan mitolojisinde Omphalos kimdir ya da nedir?|dünyanın göbeği sayılan taş|tanrılara içki sunan delikanlı|insanları domuza çeviren büyücü|Truva'ya giden Yunan ordusunun başı
Yunan mitolojisinde Pythia kimdir ya da nedir?|Delphoi'nin kâhin kadını|Poseidon'un balık kuyruklu oğlu|altı başlı deniz canavarı|Odysseus'un kör ettiği tek gözlü dev
Yunan mitolojisinde Bereket boynuzu kimdir ya da nedir?|içinden sürekli yiyecek çıkan boynuz|korkunun tanrısı|Eros'un sevgilisi olan ölümlü kız|yılan saçlı üç kız kardeş
Yunan mitolojisinde Argo kimdir ya da nedir?|altın postu arayanların gemisi|Afrodit'in sevdiği yakışıklı genç|Helen'in kocası olan Sparta kralı|yılan saçlı üç kız kardeş
Üç dişli yaba hangi tanrı ya da kahramanın simgesidir?|Poseidon|Helios|Hephaistos|Zeus
Şimşek hangi tanrı ya da kahramanın simgesidir?|Zeus|Apollon|Poseidon|Hermes
Baykuş hangi tanrı ya da kahramanın simgesidir?|Athena|Zeus|Artemis|Apollon
Tavus kuşu hangi tanrı ya da kahramanın simgesidir?|Hera|Ares|Afrodit|Demeter
Kanatlı sandalet hangi tanrı ya da kahramanın simgesidir?|Hermes|Demeter|Afrodit|Zeus
Lir ve defne hangi tanrı ya da kahramanın simgesidir?|Apollon|Zeus|Hera|Hephaistos
Asma ve üzüm hangi tanrı ya da kahramanın simgesidir?|Dionysos|Apollon|Afrodit|Hades
Örs ve çekiç hangi tanrı ya da kahramanın simgesidir?|Hephaistos|Hermes|Helios|Themis
Gümüş yay hangi tanrı ya da kahramanın simgesidir?|Artemis|Afrodit|Zeus|Ares
Görünmezlik başlığı hangi tanrı ya da kahramanın simgesidir?|Hades|Afrodit|Apollon|Dionysos
Buğday başağı hangi tanrı ya da kahramanın simgesidir?|Demeter|Artemis|Asklepios|Apollon
Ok ve yay taşıyan kanatlı çocuk hangi tanrı ya da kahramanın simgesidir?|Eros|Asklepios|Ares|Artemis
Nemea aslanı postu hangi tanrı ya da kahramanın simgesidir?|Herakles|Hephaistos|Ares|Apollon
Yılan dolanmış asa hangi tanrı ya da kahramanın simgesidir?|Asklepios|Themis|Afrodit|Zeus
Güvercin ve deniz kabuğu hangi tanrı ya da kahramanın simgesidir?|Afrodit|Demeter|Eros|Hades
Kanlı mızrak ve akbaba hangi tanrı ya da kahramanın simgesidir?|Ares|Asklepios|Artemis|Hermes
Terazi ve göz bağı hangi tanrı ya da kahramanın simgesidir?|Themis|Apollon|Ares|Athena
Altın tüylü güneş arabası hangi tanrı ya da kahramanın simgesidir?|Helios|Ares|Afrodit|Dionysos
Enkidu hangi efsane ya da destanla ilgilidir?|Gılgamış Destanı|Beowulf|Mahabharata|Manas Destanı
Bozkurtla yol bulma hangi efsane ya da destanla ilgilidir?|Ergenekon Destanı|Saka Destanı|Mahabharata|Kerem ile Aslı
Boğaç Han hangi efsane ya da destanla ilgilidir?|Dede Korkut Hikâyeleri|Robin Hood efsanesi|Kerem ile Aslı|Nibelungen Destanı
Rüstem ile Sührab hangi efsane ya da destanla ilgilidir?|Şehname|Ramayana|Robin Hood efsanesi|Kral Arthur efsanesi
Rama ile Sita hangi efsane ya da destanla ilgilidir?|Ramayana|Aziz George efsanesi|Gılgamış Destanı|Kral Arthur efsanesi
Arjuna ve savaş arabası hangi efsane ya da destanla ilgilidir?|Mahabharata|Ergenekon Destanı|Ferhat ile Şirin|Köroğlu Destanı
Grendel hangi efsane ya da destanla ilgilidir?|Beowulf|Manas Destanı|Kerem ile Aslı|Kral Arthur efsanesi
Siegfried hangi efsane ya da destanla ilgilidir?|Nibelungen Destanı|Kerem ile Aslı|Leyla ile Mecnun|Wilhelm Tell efsanesi
Sampo adlı değirmen hangi efsane ya da destanla ilgilidir?|Kalevala|Ergenekon Destanı|Gılgamış Destanı|Ramayana
Manas ve atı Akkula hangi efsane ya da destanla ilgilidir?|Manas Destanı|Köroğlu Destanı|Beowulf|Kerem ile Aslı
Lancelot ve Yuvarlak Masa hangi efsane ya da destanla ilgilidir?|Kral Arthur efsanesi|Gılgamış Destanı|Nibelungen Destanı|Kerem ile Aslı
Friar Tuck ve Sherwood Ormanı hangi efsane ya da destanla ilgilidir?|Robin Hood efsanesi|Nibelungen Destanı|Beowulf|Kerem ile Aslı
Kör edilen seyis babanın oğlu hangi efsane ya da destanla ilgilidir?|Köroğlu Destanı|Ramayana|Robin Hood efsanesi|Ergenekon Destanı
Alp Er Tunga hangi efsane ya da destanla ilgilidir?|Saka Destanı|Kerem ile Aslı|Ramayana|Dede Korkut Hikâyeleri
Ejderhayla dövüşen Aziz hangi efsane ya da destanla ilgilidir?|Aziz George efsanesi|Kral Arthur efsanesi|Gılgamış Destanı|Köroğlu Destanı
Kutsal Kâse hangi efsane ya da destanla ilgilidir?|Kral Arthur efsanesi|Ferhat ile Şirin|Nibelungen Destanı|Ergenekon Destanı
Dağı delen âşık hangi efsane ya da destanla ilgilidir?|Ferhat ile Şirin|Aziz George efsanesi|Manas Destanı|Köroğlu Destanı
Çöle düşen âşık hangi efsane ya da destanla ilgilidir?|Leyla ile Mecnun|Kral Arthur efsanesi|Şehname|Manas Destanı
Kerem'in yanıp kül olması hangi efsane ya da destanla ilgilidir?|Kerem ile Aslı|Wilhelm Tell efsanesi|Kalevala|Leyla ile Mecnun
Tahta at ve on yıllık kuşatma hangi efsane ya da destanla ilgilidir?|Truva Savaşı|Kalevala|Gılgamış Destanı|Robin Hood efsanesi
Elmayı okla vuran baba hangi efsane ya da destanla ilgilidir?|Wilhelm Tell efsanesi|Nibelungen Destanı|Leyla ile Mecnun|Köroğlu Destanı
Fareleri kavalla götüren adam hangi efsane ya da destanla ilgilidir?|Fareli Köyün Kavalcısı|Robin Hood efsanesi|Kral Arthur efsanesi|Dede Korkut Hikâyeleri
Çıplak ata binen soylu kadın hangi efsane ya da destanla ilgilidir?|Lady Godiva efsanesi|Şehname|Mahabharata|Ergenekon Destanı
Leprikon hangi kültürün inanışındandır?|İrlanda|Meksika|Rus|Kuzey Amerika yerlileri
Baba Yaga hangi kültürün inanışındandır?|Rus|Hint|Filipin|Kuzey Amerika yerlileri
Yuki-onna hangi kültürün inanışındandır?|Japon|Yahudi|Avusturya|Aborjin
Wendigo hangi kültürün inanışındandır?|Kuzey Amerika yerlileri|İrlanda|Fransız|İskoç
La Llorona hangi kültürün inanışındandır?|Meksika|Japon|İrlanda|Slav
Nisse hangi kültürün inanışındandır?|İskandinav|İrlanda|Çin|Japon
Cin (Alaaddin'in lambasındaki) hangi kültürün inanışındandır?|Arap|Fransız|Aborjin|İzlanda
Jiangshi hangi kültürün inanışındandır?|Çin|Aborjin|Avusturya|İrlanda
Nessie hangi kültürün inanışındandır?|İskoç|Maori|Çin|Fransız
Dibbuk hangi kültürün inanışındandır?|Yahudi|Güney Afrika|Maori|İskoç
Rusalka hangi kültürün inanışındandır?|Slav|İskoç|Filipin|Arap
Loup-garou hangi kültürün inanışındandır?|Fransız|Rus|Maori|Japon
Taniwha hangi kültürün inanışındandır?|Maori|Filipin|Japon|Kuzey Amerika yerlileri
Tokoloşe hangi kültürün inanışındandır?|Güney Afrika|İrlanda|Filipin|İskoç
Nāga yılanı hangi kültürün inanışındandır?|Hint|Yunan|Rus|Yahudi
Tengu hangi kültürün inanışındandır?|Japon|İran|Çin|İskandinav
Kelpie hangi kültürün inanışındandır?|İskoç|Arap|Rumen|Yunan
Krampus hangi kültürün inanışındandır?|Avusturya|Yahudi|Maori|İskandinav
Bunyip hangi kültürün inanışındandır?|Aborjin|Rus|Maori|Japon
Strigoi hangi kültürün inanışındandır?|Rumen|İskandinav|Meksika|Çin
Kallikantzaros hangi kültürün inanışındandır?|Yunan|Maori|İskandinav|Güney Afrika
Div (Zaloğlu Rüstem'in savaştığı) hangi kültürün inanışındandır?|İran|İzlanda|Rus|Maori
Dullahan (başsız atlı) hangi kültürün inanışındandır?|İrlanda|Yunan|Japon|İskoç
Tikbalang hangi kültürün inanışındandır?|Filipin|Slav|İskoç|İrlanda
Jólakötturinn (Noel kedisi) hangi kültürün inanışındandır?|İzlanda|Japon|Rus|Kuzey Amerika yerlileri
Tanrı Ptah mitolojide kimdir?|Mısır'ın zanaatkâr yaratıcısı|Aztek savaş ve güneş tanrısı|Japon adalarını yaratan erkek tanrı|eski Türklerde doğa ruhları
Nephthys mitolojide kimdir?|İsis'in yas tutan kız kardeşi|Roma ev koruyucu ruhları|Mısır'ın zanaatkâr yaratıcısı|doğruluk tüyünü taşıyan Mısır tanrıçası
Maat mitolojide kimdir?|doğruluk tüyünü taşıyan Mısır tanrıçası|iki yüzlü Roma kapı tanrısı|Mezopotamya'nın rüzgâr cini|Türk akıl ve bilgelik tanrısı
Hapi mitolojide kimdir?|Nil taşkınının tanrısı|Çin'in ay tanrıçası|Kaf Dağı'nda yaşayan kuş|Mezopotamya'nın rüzgâr cini
Bes mitolojide kimdir?|evleri koruyan cüce Mısır tanrısı|Çin'de göğün hükümdarı|Türk güzellik ve bereket tanrıçası|Aztek savaş ve güneş tanrısı
Aton mitolojide kimdir?|Akhenaton'un tek tanrı saydığı güneş diski|Hawaii yanardağ tanrıçası|kaplana binen savaşçı Hint tanrıçası|Türk savaş tanrısı
Taweret mitolojide kimdir?|su aygırı biçimli Mısır tanrıçası|doğruluk tüyünü taşıyan Mısır tanrıçası|evleri koruyan cüce Mısır tanrısı|And halklarının toprak anası
Amon mitolojide kimdir?|Teb kentinin gizli baş tanrısı|Mezopotamya'nın tufandan kurtulan kişisi|yumurtadan çıkıp dünyayı oluşturan Çinli dev|iki yüzlü Roma kapı tanrısı
İnanna mitolojide kimdir?|Sümer aşk ve savaş tanrıçası|Hint aşk tanrısı|Japon ay tanrısı|Japon fırtına tanrısı
Enlil mitolojide kimdir?|Sümer hava tanrısı|And halklarının toprak anası|kopuz çalan bilge ozan|Türk ateş tanrıçası
Şamaş mitolojide kimdir?|Babil güneş ve adalet tanrısı|kopuz çalan bilge ozan|Akhenaton'un tek tanrı saydığı güneş diski|Babil'in tuzlu su ejderi
Tiamat mitolojide kimdir?|Babil'in tuzlu su ejderi|Slavların yeraltı ve sürü tanrısı|yumurtadan çıkıp dünyayı oluşturan Çinli dev|Aztek yağmur tanrısı
Ereşkigal mitolojide kimdir?|Sümer yeraltı kraliçesi|Babil'in tuzlu su ejderi|su aygırı biçimli Mısır tanrıçası|İrlanda'nın savaş ve kuzgun tanrıçası
Humbaba mitolojide kimdir?|Sedir Ormanı'nın bekçisi|yumurtadan çıkıp dünyayı oluşturan Çinli dev|Türk ateş tanrıçası|Slavların kara tanrısı
Utnapiştim mitolojide kimdir?|Mezopotamya'nın tufandan kurtulan kişisi|Slavların yeraltı ve sürü tanrısı|kaplana binen savaşçı Hint tanrıçası|Mezopotamya'nın rüzgâr cini
Pazuzu mitolojide kimdir?|Mezopotamya'nın rüzgâr cini|Nil taşkınının tanrısı|kaplana binen savaşçı Hint tanrıçası|İrlanda'nın savaş ve kuzgun tanrıçası
Lilith mitolojide kimdir?|Âdem'in ilk eşi sayılan kadın|evleri koruyan cüce Mısır tanrısı|kaplana binen savaşçı Hint tanrıçası|Roma kır tanrısı
Susanoo mitolojide kimdir?|Japon fırtına tanrısı|Kaf Dağı'nda yaşayan kuş|on başlı Lanka kralı|İrlanda'nın savaş ve kuzgun tanrıçası
Tsukuyomi mitolojide kimdir?|Japon ay tanrısı|Japon pirinç ve tilki tanrısı|Mezopotamya'nın rüzgâr cini|Çin'de göğün hükümdarı
İzanagi mitolojide kimdir?|Japon adalarını yaratan erkek tanrı|Roma şans tanrıçası|İnka yaratıcı tanrısı|Aztek yağmur tanrısı
Raijin mitolojide kimdir?|Japon gök gürültüsü tanrısı|Türk rüzgâr ruhu|eski Türklerde doğa ruhları|Mısır'ın zanaatkâr yaratıcısı
İnari mitolojide kimdir?|Japon pirinç ve tilki tanrısı|Sedir Ormanı'nın bekçisi|Türk rüzgâr ruhu|Sümer yeraltı kraliçesi
Momotaro mitolojide kimdir?|şeftaliden çıkan Japon kahramanı|Japon pirinç ve tilki tanrısı|evleri koruyan cüce Mısır tanrısı|Hıdırellez'de buluşan iki ermiş
Yama mitolojide kimdir?|Hint ölüm tanrısı|Japon fırtına tanrısı|Sümer aşk ve savaş tanrıçası|Babil güneş ve adalet tanrısı
Durga mitolojide kimdir?|kaplana binen savaşçı Hint tanrıçası|Sümer hava tanrısı|Hint ölüm tanrısı|Roma kır tanrısı
Ravana mitolojide kimdir?|on başlı Lanka kralı|Tatar ormanlarında gıdıklayarak öldüren yaratık|Roma şans tanrıçası|Hint ölüm tanrısı
Kamadeva mitolojide kimdir?|Hint aşk tanrısı|Japon fırtına tanrısı|Arthur efsanesindeki büyücü|Sümer yeraltı kraliçesi
Kartikeya mitolojide kimdir?|Hint savaş tanrısı|Arthur efsanesindeki büyücü|Sedir Ormanı'nın bekçisi|Hint ölüm tanrısı
Nüwa mitolojide kimdir?|insanı çamurdan yaratan Çin tanrıçası|şeftaliden çıkan Japon kahramanı|yumurtadan çıkıp dünyayı oluşturan Çinli dev|Nil taşkınının tanrısı
Pangu mitolojide kimdir?|yumurtadan çıkıp dünyayı oluşturan Çinli dev|Aztek savaş ve güneş tanrısı|Türk akıl ve bilgelik tanrısı|on başlı Lanka kralı
Yeşim İmparator mitolojide kimdir?|Çin'de göğün hükümdarı|on başlı Lanka kralı|su aygırı biçimli Mısır tanrıçası|Türk akıl ve bilgelik tanrısı
Chang'e mitolojide kimdir?|Çin'in ay tanrıçası|Roma şans tanrıçası|Roma kır tanrısı|Hint ölüm tanrısı
Huitzilopochtli mitolojide kimdir?|Aztek savaş ve güneş tanrısı|Mezopotamya'nın tufandan kurtulan kişisi|Sümer hava tanrısı|Japon gök gürültüsü tanrısı
Tlaloc mitolojide kimdir?|Aztek yağmur tanrısı|Roma ev koruyucu ruhları|yumurtadan çıkıp dünyayı oluşturan Çinli dev|Slavların kara tanrısı
Viracocha mitolojide kimdir?|İnka yaratıcı tanrısı|yarım bedenli Arap cini|Sümer hava tanrısı|Roma şans tanrıçası
Pachamama mitolojide kimdir?|And halklarının toprak anası|Türk savaş tanrısı|Sümer yeraltı kraliçesi|geyik boynuzlu Kelt tanrısı
Pele mitolojide kimdir?|Hawaii yanardağ tanrıçası|Japon ay tanrısı|Teb kentinin gizli baş tanrısı|Slavların yeraltı ve sürü tanrısı
Dagda mitolojide kimdir?|İrlanda'nın iyi baba tanrısı|Mısır'ın zanaatkâr yaratıcısı|Hint aşk tanrısı|Roma ev koruyucu ruhları
Morrigan mitolojide kimdir?|İrlanda'nın savaş ve kuzgun tanrıçası|Hint savaş tanrısı|şeftaliden çıkan Japon kahramanı|yumurtadan çıkıp dünyayı oluşturan Çinli dev
Cernunnos mitolojide kimdir?|geyik boynuzlu Kelt tanrısı|yumurtadan çıkıp dünyayı oluşturan Çinli dev|Çin'in ay tanrıçası|Hint ölüm tanrısı
Morgan le Fay mitolojide kimdir?|Arthur efsanesindeki büyücü|İnka yaratıcı tanrısı|doğruluk tüyünü taşıyan Mısır tanrıçası|yarım bedenli Arap cini
Janus mitolojide kimdir?|iki yüzlü Roma kapı tanrısı|Akhenaton'un tek tanrı saydığı güneş diski|Hıdırellez'de buluşan iki ermiş|Çin'de göğün hükümdarı
Fortuna mitolojide kimdir?|Roma şans tanrıçası|yarım bedenli Arap cini|Slavların kara tanrısı|iki yüzlü Roma kapı tanrısı
Faunus mitolojide kimdir?|Roma kır tanrısı|Roma şans tanrıçası|eski Türklerde doğa ruhları|Hint ölüm tanrısı
Lares mitolojide kimdir?|Roma ev koruyucu ruhları|su aygırı biçimli Mısır tanrıçası|Hint savaş tanrısı|Akhenaton'un tek tanrı saydığı güneş diski
Çernobog mitolojide kimdir?|Slavların kara tanrısı|Hint ölüm tanrısı|Türk akıl ve bilgelik tanrısı|İsis'in yas tutan kız kardeşi
Veles mitolojide kimdir?|Slavların yeraltı ve sürü tanrısı|Çin'in ay tanrıçası|Roma ev koruyucu ruhları|Aztek yağmur tanrısı
Zümrüdüanka mitolojide kimdir?|Kaf Dağı'nda yaşayan kuş|Çin'de göğün hükümdarı|Çin'in ay tanrıçası|insanı çamurdan yaratan Çin tanrıçası
Dede Korkut mitolojide kimdir?|kopuz çalan bilge ozan|Sedir Ormanı'nın bekçisi|doğruluk tüyünü taşıyan Mısır tanrıçası|Japon gök gürültüsü tanrısı
Ayzıt mitolojide kimdir?|Türk güzellik ve bereket tanrıçası|Japon ay tanrısı|Aztek savaş ve güneş tanrısı|Roma kır tanrısı
Kızagan mitolojide kimdir?|Türk savaş tanrısı|doğruluk tüyünü taşıyan Mısır tanrıçası|Sümer hava tanrısı|Japon ay tanrısı
Mergen mitolojide kimdir?|Türk akıl ve bilgelik tanrısı|Mezopotamya'nın rüzgâr cini|Japon pirinç ve tilki tanrısı|İsis'in yas tutan kız kardeşi
Od Ana mitolojide kimdir?|Türk ateş tanrıçası|Hint aşk tanrısı|insanı çamurdan yaratan Çin tanrıçası|Çin'de göğün hükümdarı
Yer-su mitolojide kimdir?|eski Türklerde doğa ruhları|Aztek yağmur tanrısı|Roma şans tanrıçası|İrlanda'nın savaş ve kuzgun tanrıçası
Şürelê mitolojide kimdir?|Tatar ormanlarında gıdıklayarak öldüren yaratık|İrlanda'nın iyi baba tanrısı|kopuz çalan bilge ozan|Hint aşk tanrısı
Nasnas mitolojide kimdir?|yarım bedenli Arap cini|Japon fırtına tanrısı|Hint ölüm tanrısı|Türk akıl ve bilgelik tanrısı
Hızır ile İlyas mitolojide kimdir?|Hıdırellez'de buluşan iki ermiş|lohusaya zarar veren kötü ruh|Mezopotamya'nın tufandan kurtulan kişisi|Japon fırtına tanrısı
Yel Ana mitolojide kimdir?|Türk rüzgâr ruhu|Hıdırellez'de buluşan iki ermiş|insanı çamurdan yaratan Çin tanrıçası|Hint aşk tanrısı
Albastı mitolojide kimdir?|lohusaya zarar veren kötü ruh|iki yüzlü Roma kapı tanrısı|Sedir Ormanı'nın bekçisi|Japon fırtına tanrısı
İskandinav efsanelerinde Frigg nedir ya da kimdir?|Odin'in eşi|bilgelik kuyusunun başındaki bilge|altın yüzünden ejderhaya dönüşen cüce|altın saçlı, Thor'un eşi
İskandinav efsanelerinde Freyr nedir ya da kimdir?|bereket ve güneş ışığı tanrısı|alev kılıçlı ateş devi|şiir tanrısı|dünya ağacında laf taşıyan sincap
İskandinav efsanelerinde İdun nedir ya da kimdir?|gençlik elmalarını bekleyen tanrıça|cebe katlanabilen gemi|kıyameti haber veren boru|şiir tanrısı
İskandinav efsanelerinde Sif nedir ya da kimdir?|altın saçlı, Thor'un eşi|kaderi belirleyen üç kadın|buz ve dağ devleri|kardeşini bilmeden öldüren kör tanrı
İskandinav efsanelerinde Bragi nedir ya da kimdir?|şiir tanrısı|alev kılıçlı ateş devi|cebe katlanabilen gemi|kıyameti haber veren boru
İskandinav efsanelerinde Njord nedir ya da kimdir?|deniz ve rüzgâr tanrısı|bilgelik kuyusunun başındaki bilge|öfkeyle kendinden geçen savaşçı|dünya ağacında laf taşıyan sincap
İskandinav efsanelerinde Skadi nedir ya da kimdir?|kış ve kayak tanrıçası|cebe katlanabilen gemi|kardeşini bilmeden öldüren kör tanrı|kendini çoğaltan altın yüzük
İskandinav efsanelerinde Hodr nedir ya da kimdir?|kardeşini bilmeden öldüren kör tanrı|buz ve sis diyarı|ateş diyarı|dünya ağacının kökünü kemiren ejder
İskandinav efsanelerinde Surtr nedir ya da kimdir?|alev kılıçlı ateş devi|buz ve sis diyarı|bilgelik kuyusunun başındaki bilge|Odin'in eşi
İskandinav efsanelerinde Mimir nedir ya da kimdir?|bilgelik kuyusunun başındaki bilge|cebe katlanabilen gemi|buz ve dağ devleri|kendini çoğaltan altın yüzük
İskandinav efsanelerinde Nornlar nedir ya da kimdir?|kaderi belirleyen üç kadın|buz ve dağ devleri|altın saçlı, Thor'un eşi|bilgelik kuyusunun başındaki bilge
İskandinav efsanelerinde Jotunlar nedir ya da kimdir?|buz ve dağ devleri|deniz ve rüzgâr tanrısı|kaderi belirleyen üç kadın|dünya ağacının kökünü kemiren ejder
İskandinav efsanelerinde Nidhogg nedir ya da kimdir?|dünya ağacının kökünü kemiren ejder|kış ve kayak tanrıçası|kıyameti haber veren boru|buz ve dağ devleri
İskandinav efsanelerinde Ratatoskr nedir ya da kimdir?|dünya ağacında laf taşıyan sincap|buz ve dağ devleri|bilgelik kuyusunun başındaki bilge|altın yüzünden ejderhaya dönüşen cüce
İskandinav efsanelerinde Draupnir nedir ya da kimdir?|kendini çoğaltan altın yüzük|altın yüzünden ejderhaya dönüşen cüce|cebe katlanabilen gemi|altın saçlı, Thor'un eşi
İskandinav efsanelerinde Skidbladnir nedir ya da kimdir?|cebe katlanabilen gemi|alev kılıçlı ateş devi|altın saçlı, Thor'un eşi|bilgelik kuyusunun başındaki bilge
İskandinav efsanelerinde Gjallarhorn nedir ya da kimdir?|kıyameti haber veren boru|ateş diyarı|bereket ve güneş ışığı tanrısı|gençlik elmalarını bekleyen tanrıça
İskandinav efsanelerinde Niflheim nedir ya da kimdir?|buz ve sis diyarı|buz ve dağ devleri|altın yüzünden ejderhaya dönüşen cüce|kardeşini bilmeden öldüren kör tanrı
İskandinav efsanelerinde Muspelheim nedir ya da kimdir?|ateş diyarı|kardeşini bilmeden öldüren kör tanrı|şiir tanrısı|altın saçlı, Thor'un eşi
İskandinav efsanelerinde Fafnir nedir ya da kimdir?|altın yüzünden ejderhaya dönüşen cüce|bilgelik kuyusunun başındaki bilge|cebe katlanabilen gemi|öfkeyle kendinden geçen savaşçı
İskandinav efsanelerinde Berserker nedir ya da kimdir?|öfkeyle kendinden geçen savaşçı|dünya ağacının kökünü kemiren ejder|deniz ve rüzgâr tanrısı|Odin'in eşi
Yunan mitolojisinde Zeus neyin tanrısı ya da tanrıçasıdır?|gökyüzünün|şansın|avın|ayın
Yunan mitolojisinde Poseidon neyin tanrısı ya da tanrıçasıdır?|denizlerin|gökkuşağının|tarımın|şarabın
Yunan mitolojisinde Hades neyin tanrısı ya da tanrıçasıdır?|yeraltının|güneşin|şansın|rüyaların
Yunan mitolojisinde Ares neyin tanrısı ya da tanrıçasıdır?|savaşın|ticaretin ve habercilerin|şansın|gökyüzünün
Yunan mitolojisinde Afrodit neyin tanrısı ya da tanrıçasıdır?|aşkın ve güzelliğin|şafağın|ölümün|şarabın
Yunan mitolojisinde Athena neyin tanrısı ya da tanrıçasıdır?|bilgeliğin|rüzgârların|tarımın|rüyaların
Yunan mitolojisinde Artemis neyin tanrısı ya da tanrıçasıdır?|avın|bilgeliğin|intikamın|gençliğin
Yunan mitolojisinde Hephaistos neyin tanrısı ya da tanrıçasıdır?|ateşin ve demirciliğin|evliliğin|savaşın|tarımın
Yunan mitolojisinde Hermes neyin tanrısı ya da tanrıçasıdır?|ticaretin ve habercilerin/habercilerin|nifakın|evliliğin|gökyüzünün
Yunan mitolojisinde Dionysos neyin tanrısı ya da tanrıçasıdır?|şarabın|hekimliğin|ölümün|güneşin
Yunan mitolojisinde Demeter neyin tanrısı ya da tanrıçasıdır?|tarımın|aşkın ve güzelliğin|avın|gençliğin
Yunan mitolojisinde Hera neyin tanrısı ya da tanrıçasıdır?|evliliğin|şarabın|nifakın|zaferin
Yunan mitolojisinde Hypnos neyin tanrısı ya da tanrıçasıdır?|uykunun|güneşin|nifakın|rüyaların
Yunan mitolojisinde Thanatos neyin tanrısı ya da tanrıçasıdır?|ölümün|yeraltının|gökyüzünün|ticaretin ve habercilerin
Yunan mitolojisinde Nike neyin tanrısı ya da tanrıçasıdır?|zaferin|ölümün|evliliğin|denizlerin
Yunan mitolojisinde Nemesis neyin tanrısı ya da tanrıçasıdır?|intikamın|yeraltının|gökyüzünün|ocağın
Yunan mitolojisinde Morpheus neyin tanrısı ya da tanrıçasıdır?|rüyaların|uykunun|ticaretin ve habercilerin|gençliğin
Yunan mitolojisinde Tyche neyin tanrısı ya da tanrıçasıdır?|şansın|evliliğin|savaşın|rüyaların
Yunan mitolojisinde Eris neyin tanrısı ya da tanrıçasıdır?|nifakın/kavganın|zaferin|evliliğin|avın
Yunan mitolojisinde İris neyin tanrısı ya da tanrıçasıdır?|gökkuşağının|rüyaların|ayın|avın
Yunan mitolojisinde Asklepios neyin tanrısı ya da tanrıçasıdır?|hekimliğin|evliliğin|yeraltının|ocağın
Yunan mitolojisinde Selene neyin tanrısı ya da tanrıçasıdır?|ayın|hekimliğin|şarabın|çobanların
Yunan mitolojisinde Helios neyin tanrısı ya da tanrıçasıdır?|güneşin|şafağın|zaferin|ticaretin ve habercilerin
Yunan mitolojisinde Eos neyin tanrısı ya da tanrıçasıdır?|şafağın|savaşın|şansın|uykunun
Yunan mitolojisinde Pan neyin tanrısı ya da tanrıçasıdır?|çobanların|savaşın|şarabın|ayın
Yunan mitolojisinde Hestia neyin tanrısı ya da tanrıçasıdır?|ocağın|ateşin ve demirciliğin|savaşın|denizlerin
Yunan mitolojisinde Aiolos neyin tanrısı ya da tanrıçasıdır?|rüzgârların|ölümün|ocağın|şafağın
Yunan mitolojisinde Hebe neyin tanrısı ya da tanrıçasıdır?|gençliğin|rüzgârların|gökkuşağının|denizlerin
Yunan tanrısı Zeus Roma mitolojisinde hangi adla anılır?|Jüpiter|Venüs|Juno|Neptün
Yunan tanrısı Poseidon Roma mitolojisinde hangi adla anılır?|Neptün|Juno|Ceres|Plüton
Yunan tanrısı Ares Roma mitolojisinde hangi adla anılır?|Mars|Cupido|Neptün|Plüton
Yunan tanrısı Afrodit Roma mitolojisinde hangi adla anılır?|Venüs|Ceres|Vesta|Diana
Yunan tanrısı Hermes Roma mitolojisinde hangi adla anılır?|Merkür|Ceres|Juno|Bacchus
Yunan tanrısı Hades Roma mitolojisinde hangi adla anılır?|Plüton|Juno|Neptün|Venüs
Yunan tanrısı Kronos Roma mitolojisinde hangi adla anılır?|Satürn|Vulcanus|Bacchus|Minerva
Yunan tanrısı Athena Roma mitolojisinde hangi adla anılır?|Minerva|Jüpiter|Merkür|Venüs
Yunan tanrısı Artemis Roma mitolojisinde hangi adla anılır?|Diana|Vesta|Satürn|Bacchus
Yunan tanrısı Hera Roma mitolojisinde hangi adla anılır?|Juno|Ceres|Diana|Vesta
Yunan tanrısı Hephaistos Roma mitolojisinde hangi adla anılır?|Vulcanus|Merkür|Victoria|Mars
Yunan tanrısı Dionysos Roma mitolojisinde hangi adla anılır?|Bacchus|Diana|Neptün|Ceres
Yunan tanrısı Eros Roma mitolojisinde hangi adla anılır?|Cupido|Diana|Minerva|Venüs
Yunan tanrısı Demeter Roma mitolojisinde hangi adla anılır?|Ceres|Juno|Jüpiter|Venüs
Yunan tanrısı Hestia Roma mitolojisinde hangi adla anılır?|Vesta|Venüs|Victoria|Merkür
Yunan tanrısı Nike Roma mitolojisinde hangi adla anılır?|Victoria|Vulcanus|Juno|Mars
Mitolojide Medusa kimdir ya da nedir?|saçları yılan olan kadın|dokuz ilham perisi|boğa başlı insan|uykuda göğse çöken varlık
Mitolojide Minotor kimdir ya da nedir?|boğa başlı insan|Dede Korkut'taki tek gözlü dev|aslan gövdeli kartal başlı yaratık|kesilen başının yerine yenisi çıkan yılan
Mitolojide Pegasus kimdir ya da nedir?|kanatlı at|tek gözlü dev|yarı at yarı insan|ölüleri nehirden geçiren kayıkçı
Mitolojide Kerberos kimdir ya da nedir?|yeraltının üç başlı köpeği|ölen savaşçıları seçen kadınlar|ölümü haber veren çığlık atan kadın ruh|kanatlı at
Mitolojide Kentaur kimdir ya da nedir?|yarı at yarı insan|yüz gözlü dev|yarı yılan yarı kadın bilge|keçi ayaklı orman yaratığı
Mitolojide Kiklop kimdir ya da nedir?|tek gözlü dev|kesilen başının yerine yenisi çıkan yılan|aslan, keçi ve yılan karışımı canavar|ölen savaşçıları seçen kadınlar
Mitolojide Sirenler kimdir ya da nedir?|şarkılarıyla denizcileri çeken yaratıklar|ıssız yerlerde dolaşan dev cin|aslan, keçi ve yılan karışımı canavar|ölen savaşçıları seçen kadınlar
Mitolojide Hydra kimdir ya da nedir?|kesilen başının yerine yenisi çıkan yılan|kadın yüzlü yırtıcı kuş|tek gözlü dev|keçilerin kanını emdiği söylenen yaratık
Mitolojide Grifon kimdir ya da nedir?|aslan gövdeli kartal başlı yaratık|ölen savaşçıları seçen kadınlar|aslan, keçi ve yılan karışımı canavar|ölüleri nehirden geçiren kayıkçı
Mitolojide Sfenks kimdir ya da nedir?|bilmece soran aslan gövdeli yaratık|ölümü haber veren çığlık atan kadın ruh|keçilerin kanını emdiği söylenen yaratık|yarı yılan yarı kadın bilge
Mitolojide Anka kuşu kimdir ya da nedir?|küllerinden doğan kuş|şarkılarıyla denizcileri çeken yaratıklar|keçi ayaklı orman yaratığı|yarı at yarı insan
Mitolojide Satir kimdir ya da nedir?|keçi ayaklı orman yaratığı|ölen savaşçıları seçen kadınlar|dokuz ilham perisi|boğa başlı insan
Mitolojide Kimera kimdir ya da nedir?|aslan, keçi ve yılan karışımı canavar|yarı at yarı insan|boğa başlı insan|kader ipliğini eğiren üç kadın
Mitolojide Harpya kimdir ya da nedir?|kadın yüzlü yırtıcı kuş|savaşçı kadınlar topluluğu|bilmece soran aslan gövdeli yaratık|boğa başlı insan
Mitolojide Basilisk kimdir ya da nedir?|bakışıyla öldüren yılan|dokuz ilham perisi|bilmece soran aslan gövdeli yaratık|yarı yılan yarı kadın bilge
Mitolojide Kraken kimdir ya da nedir?|gemileri batıran dev deniz canavarı|boğa başlı insan|aslan, keçi ve yılan karışımı canavar|yarı at yarı insan
Mitolojide Şahmeran kimdir ya da nedir?|yarı yılan yarı kadın bilge|ölümü haber veren çığlık atan kadın ruh|bilgeliğiyle ünlü İran efsane kuşu|aslan gövdeli kartal başlı yaratık
Mitolojide Tepegöz kimdir ya da nedir?|Dede Korkut'taki tek gözlü dev|yeraltının üç başlı köpeği|küllerinden doğan kuş|ıssız yerlerde dolaşan dev cin
Mitolojide Banshee kimdir ya da nedir?|ölümü haber veren çığlık atan kadın ruh|ölen savaşçıları seçen kadınlar|saçları yılan olan kadın|dolunayda dönüşen insan
Mitolojide Kurt adam kimdir ya da nedir?|dolunayda dönüşen insan|boğa başlı insan|yarı yılan yarı kadın bilge|kanatlı at
Mitolojide Golem kimdir ya da nedir?|çamurdan yapılıp canlandırılan varlık|keçilerin kanını emdiği söylenen yaratık|yeraltının üç başlı köpeği|tek gözlü dev
Mitolojide Leprikon kimdir ya da nedir?|altın saklayan küçük İrlanda cini|Dede Korkut'taki tek gözlü dev|çamurdan yapılıp canlandırılan varlık|dolunayda dönüşen insan
Mitolojide Yeti kimdir ya da nedir?|Himalayalar'ın karlı canavarı|bakışıyla öldüren yılan|ıssız yerlerde dolaşan dev cin|küllerinden doğan kuş
Mitolojide Chupacabra kimdir ya da nedir?|keçilerin kanını emdiği söylenen yaratık|kesilen başının yerine yenisi çıkan yılan|yarı at yarı insan|aslan, keçi ve yılan karışımı canavar
Mitolojide Kappa kimdir ya da nedir?|Japon nehirlerinin kaplumbağa benzeri cini|gemileri batıran dev deniz canavarı|kadın yüzlü yırtıcı kuş|dolunayda dönüşen insan
Mitolojide Kitsune kimdir ya da nedir?|çok kuyruklu Japon tilkisi|küllerinden doğan kuş|altın saklayan küçük İrlanda cini|Japon nehirlerinin kaplumbağa benzeri cini
Mitolojide Valkürler kimdir ya da nedir?|ölen savaşçıları seçen kadınlar|ıssız yerlerde dolaşan dev cin|yarı at yarı insan|aslan, keçi ve yılan karışımı canavar
Mitolojide Charon kimdir ya da nedir?|ölüleri nehirden geçiren kayıkçı|gemileri batıran dev deniz canavarı|çok kuyruklu Japon tilkisi|saçları yılan olan kadın
Mitolojide Moiralar kimdir ya da nedir?|kader ipliğini eğiren üç kadın|keçilerin kanını emdiği söylenen yaratık|çok kuyruklu Japon tilkisi|aslan, keçi ve yılan karışımı canavar
Mitolojide Musalar kimdir ya da nedir?|dokuz ilham perisi|kader ipliğini eğiren üç kadın|aslan, keçi ve yılan karışımı canavar|Dede Korkut'taki tek gözlü dev
Mitolojide Amazonlar kimdir ya da nedir?|savaşçı kadınlar topluluğu|dokuz ilham perisi|çok kuyruklu Japon tilkisi|Himalayalar'ın karlı canavarı
Mitolojide Argos kimdir ya da nedir?|yüz gözlü dev|çok kuyruklu Japon tilkisi|ölümü haber veren çığlık atan kadın ruh|saçları yılan olan kadın
Mitolojide Karabasan kimdir ya da nedir?|uykuda göğse çöken varlık|yarı yılan yarı kadın bilge|küllerinden doğan kuş|kadın yüzlü yırtıcı kuş
Mitolojide Gulyabani kimdir ya da nedir?|ıssız yerlerde dolaşan dev cin|yüz gözlü dev|ölen savaşçıları seçen kadınlar|gemileri batıran dev deniz canavarı
Mitolojide Simurg kimdir ya da nedir?|bilgeliğiyle ünlü İran efsane kuşu|Japon nehirlerinin kaplumbağa benzeri cini|keçilerin kanını emdiği söylenen yaratık|dolunayda dönüşen insan
Mitolojide Atlas neyiyle bilinir?|gökyüzünü sırtında taşımasıyla|altın elmayı Afrodit'e vermesiyle|bilmeden babasını öldürmesiyle|büyücülüğüyle
Mitolojide Sisifos neyiyle bilinir?|kayayı sonsuza dek tepeye itmesiyle|ateşi insanlara vermesiyle|örümceğe dönüştürülmesiyle|doğru kehanetlerine kimsenin inanmamasıyla
Mitolojide Prometheus neyiyle bilinir?|ateşi insanlara vermesiyle|kılıcı taştan çıkarmasıyla|altın elmayı Afrodit'e vermesiyle|ölümsüzlük otunu aramasıyla
Mitolojide Narkissos neyiyle bilinir?|kendi yansımasına âşık olmasıyla|dokunduğunu altına çevirmesiyle|kılıcı taştan çıkarmasıyla|büyücülüğüyle
Mitolojide Midas neyiyle bilinir?|dokunduğunu altına çevirmesiyle|kötülüklerin saklı olduğu kutuyu açmasıyla|Medusa'nın başını kesmesiyle|kayayı sonsuza dek tepeye itmesiyle
Mitolojide İkaros neyiyle bilinir?|balmumu kanatlarla güneşe yaklaşmasıyla|yoksulken tanrıları ağırlamalarıyla|dokuduğunu her gece sökmesiyle|kurda dönüştürülmesiyle
Mitolojide Pandora neyiyle bilinir?|kötülüklerin saklı olduğu kutuyu açmasıyla|kendi yansımasına âşık olmasıyla|labirenti inşa etmesiyle|kurda dönüştürülmesiyle
Mitolojide Akhilleus neyiyle bilinir?|tek zayıf yeri olan topuğuyla|dişi kurt tarafından emzirilmeleriyle|altın postu aramasıyla|boğa kılığındaki Zeus'un kaçırmasıyla
Mitolojide Herakles neyiyle bilinir?|on iki göreviyle|Minotor'u öldürmesiyle|altın elmayı Afrodit'e vermesiyle|yılın bir bölümünü yeraltında geçirmesiyle
Mitolojide Orpheus neyiyle bilinir?|karısını kurtarmak için yeraltına inmesiyle|on iki göreviyle|ölümsüzlük otunu aramasıyla|tek zayıf yeri olan topuğuyla
Mitolojide Tantalos neyiyle bilinir?|uzanamadığı su ve meyveyle cezalandırılmasıyla|doğru kehanetlerine kimsenin inanmamasıyla|dokuduğunu her gece sökmesiyle|kurda dönüştürülmesiyle
Mitolojide Theseus neyiyle bilinir?|Minotor'u öldürmesiyle|Medusa'nın başını kesmesiyle|altın postu aramasıyla|dişi kurt tarafından emzirilmeleriyle
Mitolojide Perseus neyiyle bilinir?|Medusa'nın başını kesmesiyle|yaptığı heykele âşık olmasıyla|dokuduğunu her gece sökmesiyle|labirenti inşa etmesiyle
Mitolojide Odysseus neyiyle bilinir?|on yıl süren eve dönüş yolculuğuyla|on iki göreviyle|doğru kehanetlerine kimsenin inanmamasıyla|dokuduğunu her gece sökmesiyle
Mitolojide Penelope neyiyle bilinir?|dokuduğunu her gece sökmesiyle|altın postu aramasıyla|Medusa'nın başını kesmesiyle|Minotor'u öldürmesiyle
Mitolojide Kassandra neyiyle bilinir?|doğru kehanetlerine kimsenin inanmamasıyla|balmumu kanatlarla güneşe yaklaşmasıyla|defne ağacına dönüşmesiyle|Minotor'u öldürmesiyle
Mitolojide Ekho neyiyle bilinir?|yalnızca duyduğu son sözü yineleyebilmesiyle|yoksulken tanrıları ağırlamalarıyla|Minotor'u öldürmesiyle|altın elmayı Afrodit'e vermesiyle
Mitolojide Daidalos neyiyle bilinir?|labirenti inşa etmesiyle|kayayı sonsuza dek tepeye itmesiyle|örümceğe dönüştürülmesiyle|gökyüzünü sırtında taşımasıyla
Mitolojide Oidipus neyiyle bilinir?|bilmeden babasını öldürmesiyle|Minotor'u öldürmesiyle|yaptığı heykele âşık olmasıyla|altın elmayı Afrodit'e vermesiyle
Mitolojide Pygmalion neyiyle bilinir?|yaptığı heykele âşık olmasıyla|yoksulken tanrıları ağırlamalarıyla|gökyüzünü sırtında taşımasıyla|tek zayıf yeri olan topuğuyla
Mitolojide Arakhne neyiyle bilinir?|örümceğe dönüştürülmesiyle|defne ağacına dönüşmesiyle|Medusa'nın başını kesmesiyle|on yıl süren eve dönüş yolculuğuyla
Mitolojide Paris neyiyle bilinir?|altın elmayı Afrodit'e vermesiyle|defne ağacına dönüşmesiyle|doğru kehanetlerine kimsenin inanmamasıyla|labirenti inşa etmesiyle
Mitolojide İason neyiyle bilinir?|altın postu aramasıyla|boğa kılığındaki Zeus'un kaçırmasıyla|dokunduğunu altına çevirmesiyle|yılın bir bölümünü yeraltında geçirmesiyle
Mitolojide Persephone neyiyle bilinir?|yılın bir bölümünü yeraltında geçirmesiyle|uzanamadığı su ve meyveyle cezalandırılmasıyla|dokunduğunu altına çevirmesiyle|on yıl süren eve dönüş yolculuğuyla
Mitolojide Romulus ve Remus neyiyle bilinir?|dişi kurt tarafından emzirilmeleriyle|kötülüklerin saklı olduğu kutuyu açmasıyla|büyücülüğüyle|ateşi insanlara vermesiyle
Mitolojide Europa neyiyle bilinir?|boğa kılığındaki Zeus'un kaçırmasıyla|uzanamadığı su ve meyveyle cezalandırılmasıyla|yaptığı heykele âşık olmasıyla|dişi kurt tarafından emzirilmeleriyle
Mitolojide Daphne neyiyle bilinir?|defne ağacına dönüşmesiyle|tek zayıf yeri olan topuğuyla|Medusa'nın başını kesmesiyle|labirenti inşa etmesiyle
Mitolojide Kral Arthur neyiyle bilinir?|kılıcı taştan çıkarmasıyla|yalnızca duyduğu son sözü yineleyebilmesiyle|dokunduğunu altına çevirmesiyle|kurda dönüştürülmesiyle
Mitolojide Merlin neyiyle bilinir?|büyücülüğüyle|kendi yansımasına âşık olmasıyla|Medusa'nın başını kesmesiyle|bilmeden babasını öldürmesiyle
Mitolojide Gılgamış neyiyle bilinir?|ölümsüzlük otunu aramasıyla|ateşi insanlara vermesiyle|on yıl süren eve dönüş yolculuğuyla|yoksulken tanrıları ağırlamalarıyla
Mitolojide Bellerophon neyiyle bilinir?|Pegasus'a binmesiyle|büyücülüğüyle|balmumu kanatlarla güneşe yaklaşmasıyla|kayayı sonsuza dek tepeye itmesiyle
Mitolojide Lykaon neyiyle bilinir?|kurda dönüştürülmesiyle|yılın bir bölümünü yeraltında geçirmesiyle|on iki göreviyle|dokuduğunu her gece sökmesiyle
Mitolojide Baukis ile Philemon neyiyle bilinir?|yoksulken tanrıları ağırlamalarıyla|dişi kurt tarafından emzirilmeleriyle|tek zayıf yeri olan topuğuyla|yaptığı heykele âşık olmasıyla
İskandinav mitolojisinde Odin kimdir ya da nedir?|tek gözlü baş tanrı|dev kurt|çekiçli gök gürültüsü tanrısı|elini kurda kaptıran tanrı
İskandinav mitolojisinde Thor kimdir ya da nedir?|çekiçli gök gürültüsü tanrısı|dünyanın bedeninden yaratıldığı ilk dev|hilekâr tanrı|tanrıların kıyameti
İskandinav mitolojisinde Loki kimdir ya da nedir?|hilekâr tanrı|ölüler ülkesinin kraliçesi|elini kurda kaptıran tanrı|insanların dünyası
İskandinav mitolojisinde Freya kimdir ya da nedir?|aşk ve bereket tanrıçası|tanrıların yurdu|dünyanın bedeninden yaratıldığı ilk dev|dünyayı saran yılan
İskandinav mitolojisinde Mjölnir kimdir ya da nedir?|Thor'un çekici|gökkuşağı köprüsü|Odin'in mızrağı|dev kurt
İskandinav mitolojisinde Valhalla kimdir ya da nedir?|ölen savaşçıların salonu|dünyanın bedeninden yaratıldığı ilk dev|Odin'in mızrağı|Thor'un çekici
İskandinav mitolojisinde Yggdrasil kimdir ya da nedir?|dokuz dünyayı bağlayan ağaç|gökkuşağı köprüsü|hilekâr tanrı|Odin'in kuzgunları
İskandinav mitolojisinde Ragnarök kimdir ya da nedir?|tanrıların kıyameti|dünyayı saran yılan|çekiçli gök gürültüsü tanrısı|dünyanın bedeninden yaratıldığı ilk dev
İskandinav mitolojisinde Fenrir kimdir ya da nedir?|dev kurt|dokuz dünyayı bağlayan ağaç|ölüler ülkesinin kraliçesi|insanların dünyası
İskandinav mitolojisinde Jörmungandr kimdir ya da nedir?|dünyayı saran yılan|gökkuşağı köprüsü|dev kurt|sekiz bacaklı at
İskandinav mitolojisinde Sleipnir kimdir ya da nedir?|sekiz bacaklı at|Odin'in kuzgunları|elini kurda kaptıran tanrı|hilekâr tanrı
İskandinav mitolojisinde Hel kimdir ya da nedir?|ölüler ülkesinin kraliçesi|tanrıların kıyameti|çekiçli gök gürültüsü tanrısı|dokuz dünyayı bağlayan ağaç
İskandinav mitolojisinde Heimdall kimdir ya da nedir?|tanrıların bekçisi|ölen savaşçıların salonu|dünyayı saran yılan|elini kurda kaptıran tanrı
İskandinav mitolojisinde Bifröst kimdir ya da nedir?|gökkuşağı köprüsü|ökse otuyla öldürülen tanrı|aşk ve bereket tanrıçası|tek gözlü baş tanrı
İskandinav mitolojisinde Baldur kimdir ya da nedir?|ökse otuyla öldürülen tanrı|sekiz bacaklı at|dünyayı saran yılan|dev kurt
İskandinav mitolojisinde Asgard kimdir ya da nedir?|tanrıların yurdu|Odin'in mızrağı|sekiz bacaklı at|insanların dünyası
İskandinav mitolojisinde Midgard kimdir ya da nedir?|insanların dünyası|ölüler ülkesinin kraliçesi|gökkuşağı köprüsü|elini kurda kaptıran tanrı
İskandinav mitolojisinde Huginn ve Muninn kimdir ya da nedir?|Odin'in kuzgunları|hilekâr tanrı|tek gözlü baş tanrı|tanrıların bekçisi
İskandinav mitolojisinde Tyr kimdir ya da nedir?|elini kurda kaptıran tanrı|dünyanın bedeninden yaratıldığı ilk dev|Thor'un çekici|dokuz dünyayı bağlayan ağaç
İskandinav mitolojisinde Gungnir kimdir ya da nedir?|Odin'in mızrağı|tanrıların bekçisi|tanrıların yurdu|dev kurt
İskandinav mitolojisinde Ymir kimdir ya da nedir?|dünyanın bedeninden yaratıldığı ilk dev|Thor'un çekici|elini kurda kaptıran tanrı|ökse otuyla öldürülen tanrı
Mısır mitolojisinde Ra kimdir?|güneş tanrısı|inek boynuzlu sevinç tanrıçası|çöl ve kaos tanrısı|ibis başlı yazı tanrısı
Mısır mitolojisinde Anubis kimdir?|çakal başlı mumyalama tanrısı|karanlığın dev yılanı|günahkârların kalbini yiyen canavar|dişi aslan başlı savaş tanrıçası
Mısır mitolojisinde Osiris kimdir?|ölülerin yargıcı|bok böceği biçimli sabah güneşi|ibis başlı yazı tanrısı|güneş tanrısı
Mısır mitolojisinde İsis kimdir?|büyü ve annelik tanrıçası|çakal başlı mumyalama tanrısı|şahin başlı gök tanrısı|ibis başlı yazı tanrısı
Mısır mitolojisinde Horus kimdir?|şahin başlı gök tanrısı|ölülerin yargıcı|büyü ve annelik tanrıçası|inek boynuzlu sevinç tanrıçası
Mısır mitolojisinde Seth kimdir?|çöl ve kaos tanrısı|dişi aslan başlı savaş tanrıçası|timsah başlı tanrı|çakal başlı mumyalama tanrısı
Mısır mitolojisinde Thoth kimdir?|ibis başlı yazı tanrısı|karanlığın dev yılanı|güneş tanrısı|bok böceği biçimli sabah güneşi
Mısır mitolojisinde Bastet kimdir?|kedi başlı tanrıça|karanlığın dev yılanı|dişi aslan başlı savaş tanrıçası|gövdesiyle göğü oluşturan tanrıça
Mısır mitolojisinde Sobek kimdir?|timsah başlı tanrı|gövdesiyle göğü oluşturan tanrıça|ibis başlı yazı tanrısı|bok böceği biçimli sabah güneşi
Mısır mitolojisinde Apophis kimdir?|karanlığın dev yılanı|kedi başlı tanrıça|günahkârların kalbini yiyen canavar|ölülerin yargıcı
Mısır mitolojisinde Hathor kimdir?|inek boynuzlu sevinç tanrıçası|büyü ve annelik tanrıçası|dişi aslan başlı savaş tanrıçası|bok böceği biçimli sabah güneşi
Mısır mitolojisinde Sekhmet kimdir?|dişi aslan başlı savaş tanrıçası|ölülerin yargıcı|karanlığın dev yılanı|güneş tanrısı
Mısır mitolojisinde Ammit kimdir?|günahkârların kalbini yiyen canavar|çöl ve kaos tanrısı|karanlığın dev yılanı|kedi başlı tanrıça
Mısır mitolojisinde Khepri kimdir?|bok böceği biçimli sabah güneşi|büyü ve annelik tanrıçası|inek boynuzlu sevinç tanrıçası|çöl ve kaos tanrısı
Mısır mitolojisinde Nut kimdir?|gövdesiyle göğü oluşturan tanrıça|ölülerin yargıcı|ibis başlı yazı tanrısı|çakal başlı mumyalama tanrısı
Türk mitolojisi ve halk inancında Umay Ana nedir?|çocukları koruyan tanrıça|demir dağ eritilerek çıkılan vadi|en yüce yaratıcı|iyilik ve gökyüzü tanrısı
Türk mitolojisi ve halk inancında Erlik Han nedir?|yeraltının efendisi|en yüce yaratıcı|yer ile göğü birleştiren ağaç|kutsal yurt sayılan orman
Türk mitolojisi ve halk inancında Asena nedir?|soyu türeten dişi kurt|kuru çayda köprüden geçenden para alan kişi|yeraltının efendisi|güneşin geceyi yendiği kış bayramı
Türk mitolojisi ve halk inancında Kayra Han nedir?|en yüce yaratıcı|darda kalana yetişen ölümsüz kişi|iyilik ve gökyüzü tanrısı|çocukları koruyan tanrıça
Türk mitolojisi ve halk inancında Ötüken nedir?|kutsal yurt sayılan orman|soyu türeten dişi kurt|demir dağ eritilerek çıkılan vadi|ayı simgeleyen tanrı
Türk mitolojisi ve halk inancında Alkarısı nedir?|lohusalara musallat olan varlık|baharın gelişini kutlayan gün|efsanevi yırtıcı kuş|darda kalana yetişen ölümsüz kişi
Türk mitolojisi ve halk inancında Bay Ülgen nedir?|iyilik ve gökyüzü tanrısı|efsanevi yırtıcı kuş|işini bitirmeyenlere kızan cadı|darda kalana yetişen ölümsüz kişi
Türk mitolojisi ve halk inancında Ergenekon nedir?|demir dağ eritilerek çıkılan vadi|kanatlı at|efsanevi yırtıcı kuş|iyilik ve gökyüzü tanrısı
Türk mitolojisi ve halk inancında Tulpar nedir?|kanatlı at|efsanevi yırtıcı kuş|güneşin geceyi yendiği kış bayramı|kutsal yurt sayılan orman
Türk mitolojisi ve halk inancında Hızır nedir?|darda kalana yetişen ölümsüz kişi|kutsal yurt sayılan orman|kuru çayda köprüden geçenden para alan kişi|ayı simgeleyen tanrı
Türk mitolojisi ve halk inancında Hıdırellez nedir?|baharın gelişini kutlayan gün|iyilik ve gökyüzü tanrısı|efsanevi yırtıcı kuş|güneşin geceyi yendiği kış bayramı
Türk mitolojisi ve halk inancında Tuğrul kuşu nedir?|efsanevi yırtıcı kuş|çocukları koruyan tanrıça|yeraltının efendisi|kanatlı at
Türk mitolojisi ve halk inancında Ay Ata nedir?|ayı simgeleyen tanrı|en yüce yaratıcı|baharın gelişini kutlayan gün|kışın dışarıda bekleyip soru soran varlık
Türk mitolojisi ve halk inancında Nardugan nedir?|güneşin geceyi yendiği kış bayramı|işini bitirmeyenlere kızan cadı|kanatlı at|ayı simgeleyen tanrı
Türk mitolojisi ve halk inancında Congolos nedir?|kışın dışarıda bekleyip soru soran varlık|kanatlı at|kuru çayda köprüden geçenden para alan kişi|yirmi dört boyun atası
Türk mitolojisi ve halk inancında Hayat Ağacı nedir?|yer ile göğü birleştiren ağaç|çocukları koruyan tanrıça|baharın gelişini kutlayan gün|darda kalana yetişen ölümsüz kişi
Türk mitolojisi ve halk inancında Çarşamba Karısı nedir?|işini bitirmeyenlere kızan cadı|kutsal yurt sayılan orman|yeraltının efendisi|yer ile göğü birleştiren ağaç
Türk mitolojisi ve halk inancında Oğuz Kağan nedir?|yirmi dört boyun atası|ayı simgeleyen tanrı|kanatlı at|en yüce yaratıcı
Türk mitolojisi ve halk inancında Deli Dumrul nedir?|kuru çayda köprüden geçenden para alan kişi|iyilik ve gökyüzü tanrısı|soyu türeten dişi kurt|güneşin geceyi yendiği kış bayramı
Amaterasu hangi halkın mitolojisinde yer alır?|Japonların|Polinezyalıların|Keltlerin|Sümerlerin
Ganeşa hangi halkın mitolojisinde yer alır?|Hinduların|Friglerin|Urartuların|Aborjinlerin
Quetzalcóatl hangi halkın mitolojisinde yer alır?|Azteklerin|Japonların|Finlerin|Sümerlerin
Enki hangi halkın mitolojisinde yer alır?|Sümerlerin|Perslerin|Batı Afrikalıların|Finlerin
Marduk hangi halkın mitolojisinde yer alır?|Babillilerin|Batı Afrikalıların|Aborjinlerin|Slavların
Perun hangi halkın mitolojisinde yer alır?|Slavların|Kenanlıların|Japonların|Azteklerin
İnti hangi halkın mitolojisinde yer alır?|İnkaların|Finlerin|Azteklerin|Slavların
Kukulkan hangi halkın mitolojisinde yer alır?|Mayaların|Aborjinlerin|Hurriler ve Hititlerin|İnkaların
Teşup hangi halkın mitolojisinde yer alır?|Hurriler ve Hititlerin/Hititlerin|Finlerin|Kenanlıların|Polinezyalıların
Kybele hangi halkın mitolojisinde yer alır?|Friglerin|Sümerlerin|Aborjinlerin|Babillilerin
Haldi hangi halkın mitolojisinde yer alır?|Urartuların|Sümerlerin|Keltlerin|Slavların
Baal hangi halkın mitolojisinde yer alır?|Kenanlıların|Japonların|Çinlilerin|Azteklerin
Ahura Mazda hangi halkın mitolojisinde yer alır?|Perslerin|Mayaların|İnkaların|Hurriler ve Hititlerin
Väinämöinen hangi halkın mitolojisinde yer alır?|Finlerin|Çinlilerin|Keltlerin|Slavların
Cú Chulainn hangi halkın mitolojisinde yer alır?|Keltlerin/İrlandalıların|Aborjinlerin|Çinlilerin|Japonların
Maui hangi halkın mitolojisinde yer alır?|Polinezyalıların|İnkaların|Japonların|Batı Afrikalıların
Anansi hangi halkın mitolojisinde yer alır?|Batı Afrikalıların|Urartuların|Mayaların|Slavların
Sun Wukong (Maymun Kral) hangi halkın mitolojisinde yer alır?|Çinlilerin|Polinezyalıların|Batı Afrikalıların|Keltlerin
Gökkuşağı Yılanı hangi halkın mitolojisinde yer alır?|Aborjinlerin|Babillilerin|Urartuların|Keltlerin
Hint mitolojisinde Brahma kimdir?|yaratıcı tanrı|fil başlı tanrı|yıldırım taşıyan tanrıların kralı|yok edici tanrı
Hint mitolojisinde Vişnu kimdir?|koruyucu tanrı|zamanın ve yıkımın korkunç tanrıçası|flüt çalan mavi tenli tanrı|Vişnu'nun bindiği dev kuş
Hint mitolojisinde Şiva kimdir?|yok edici tanrı|bilgi ve sanat tanrıçası|koruyucu tanrı|yıldırım taşıyan tanrıların kralı
Hint mitolojisinde Ganeşa kimdir?|fil başlı tanrı|Vişnu'nun bindiği dev kuş|zenginlik tanrıçası|maymun tanrı
Hint mitolojisinde Kali kimdir?|zamanın ve yıkımın korkunç tanrıçası|bilgi ve sanat tanrıçası|yok edici tanrı|yıldırım taşıyan tanrıların kralı
Hint mitolojisinde Hanuman kimdir?|maymun tanrı|zamanın ve yıkımın korkunç tanrıçası|fil başlı tanrı|Vişnu'nun bindiği dev kuş
Hint mitolojisinde Lakşmi kimdir?|zenginlik tanrıçası|yaratıcı tanrı|yıldırım taşıyan tanrıların kralı|yok edici tanrı
Hint mitolojisinde Saraswati kimdir?|bilgi ve sanat tanrıçası|yok edici tanrı|zamanın ve yıkımın korkunç tanrıçası|flüt çalan mavi tenli tanrı
Hint mitolojisinde İndra kimdir?|yıldırım taşıyan tanrıların kralı|zamanın ve yıkımın korkunç tanrıçası|koruyucu tanrı|yaratıcı tanrı
Hint mitolojisinde Agni kimdir?|ateş tanrısı|maymun tanrı|Vişnu'nun bindiği dev kuş|yaratıcı tanrı
Hint mitolojisinde Garuda kimdir?|Vişnu'nun bindiği dev kuş|flüt çalan mavi tenli tanrı|zamanın ve yıkımın korkunç tanrıçası|maymun tanrı
Hint mitolojisinde Krişna kimdir?|flüt çalan mavi tenli tanrı|fil başlı tanrı|yaratıcı tanrı|yıldırım taşıyan tanrıların kralı
Truva Savaşı'nın çıkmasına neden olan kadın kimdir?|Helen|Kassandra|Penelope|Andromakhe
Yunan tanrılarının oturduğu dağ hangisidir?|Olimpos|İda|Etna|Parnassos
Yunan tanrılarının yiyeceği nedir?|ambrosia|bal|üzüm|manna
Büyük Ayı efsanesinde ayıya dönüştürülen kız kimdir?|Kallisto|İo|Leda|Daphne
Platon'un anlattığı batık ülke hangisidir?|Atlantis|Lemurya|Avalon|Mu
Güney Amerika'daki efsanevi altın şehir hangisidir?|El Dorado|Atlantis|Şangri-La|Timbuktu
Suyunu içene her şeyi unutturan ırmağın adı nedir?|Lethe|Styks|Nil|Akheron
Kral Arthur'un kılıcının adı nedir?|Excalibur|Durandal|Zülfikar|Gram`,
"Teknoloji": `
Instagram hangi şirketindir?|Meta|Volkswagen|Porsche|Sony
WhatsApp hangi şirketindir?|Meta|Microsoft|Fiat|Taito
YouTube hangi şirketindir?|Google|TUSAŞ|Sun Microsystems|Microsoft
LinkedIn hangi şirketindir?|Microsoft|Meta|Panasonic|Google
GitHub hangi şirketindir?|Microsoft|Asus|Nikon|Valve
Twitch hangi şirketindir?|Amazon|Sony|Square Enix|Epic Games
TikTok hangi şirketindir?|ByteDance|Opel|Taito|Supercell
Gemini adlı yapay zekâ hangi şirketindir?|Google|Nikon|Microsoft|Ford
Copilot hangi şirketindir?|Microsoft|EA Sports|Apple|Philips
PlayStation hangi şirketindir?|Sony|Epic Games|HP|Fiat
Steam hangi şirketindir?|Valve|Nikon|Sony|DJİ
League of Legends hangi şirketindir?|Riot Games|Taito|King|Square Enix
GTA hangi şirketindir?|Rockstar Games|Konami|Meta|id Software
FIFA oyun serisi hangi şirketindir?|EA Sports|Apple|Namco|DJİ
Assassin's Creed hangi şirketindir?|Ubisoft|Taito|EA Sports|Sony
World of Warcraft hangi şirketindir?|Blizzard|Meta|Toyota|Nintendo
Candy Crush hangi şirketindir?|King|Panasonic|Epic Games|Electronic Arts
Clash of Clans hangi şirketindir?|Supercell|Microsoft|Acer|Sega
Angry Birds hangi şirketindir?|Rovio|Google|Nissan|Volkswagen
Pokémon Go hangi şirketindir?|Niantic|Blizzard|Meta|Sony
Pac-Man hangi şirketindir?|Namco|Apple|Fiat|Ford
Space Invaders hangi şirketindir?|Taito|DJİ|Fiat|Rovio
Sonic hangi şirketindir?|Sega|GoPro|Lamborghini|Baykar
Zelda hangi şirketindir?|Nintendo|Rockstar Games|TUSAŞ|Niantic
Street Fighter hangi şirketindir?|Capcom|King|Niantic|Sony
Metal Gear Solid hangi şirketindir?|Konami|Electronic Arts|Panasonic|Nissan
Final Fantasy hangi şirketindir?|Square Enix|Sega|TUSAŞ|Microsoft
Witcher oyunları hangi şirketindir?|CD Projekt|Philips|Sega|id Software
Doom hangi şirketindir?|id Software|Asus|Meta|Panasonic
The Sims hangi şirketindir?|Electronic Arts|Microsoft|Sony|HP
HoloLens hangi şirketindir?|Microsoft|Blizzard|Ubisoft|Honda
Kinect hangi şirketindir?|Microsoft|ByteDance|Meta|HP
Chromecast hangi şirketindir?|Google|Sony|Baykar|Ford
Firefox hangi şirketindir?|Mozilla|TUSAŞ|DJİ|Apple
Safari tarayıcısı hangi şirketindir?|Apple|Electronic Arts|Airbus|Rockstar Games
Acrobat hangi şirketindir?|Adobe|Google|DJİ|Amazon
Java dili (ilk geliştiren) hangi şirketindir?|Sun Microsystems|Boeing|Ford|Sony
Unreal Engine hangi şirketindir?|Epic Games|Nikon|Rovio|Konami
Falcon 9 hangi şirketindir?|SpaceX|Microsoft|Lamborghini|Google
New Shepard roketi hangi şirketindir?|Blue Origin|Sony|Taito|Riot Games
KAAN savaş uçağı hangi şirketindir?|TUSAŞ|Opel|Ubisoft|SpaceX
Mavic dronlar hangi şirketindir?|DJİ|Blizzard|Acer|King
Hero kameralar hangi şirketindir?|GoPro|Nissan|Capcom|Electronic Arts
MacBook hangi şirketindir?|Apple|Taito|Riot Games|Microsoft
VAIO bilgisayarlar (ilk) hangi şirketindir?|Sony|Canon|Konami|Blizzard
Aspire bilgisayarlar hangi şirketindir?|Acer|Sony|Valve|Microsoft
ROG bilgisayarlar hangi şirketindir?|Asus|id Software|Google|EA Sports
Alienware hangi şirketindir?|Dell|Amazon|GoPro|Meta
Pavilion bilgisayarlar hangi şirketindir?|HP|Toyota|Capcom|Sony
Deskjet yazıcılar hangi şirketindir?|HP|Ubisoft|Epic Games|Baykar
EOS fotoğraf makineleri hangi şirketindir?|Canon|Capcom|Microsoft|Konami
Coolpix hangi şirketindir?|Nikon|id Software|Microsoft|Apple
Lumix hangi şirketindir?|Panasonic|Ubisoft|Meta|Canon
Bravia televizyonlar hangi şirketindir?|Sony|Panasonic|Mozilla|Nissan
Ambilight televizyonlar hangi şirketindir?|Philips|TUSAŞ|Lamborghini|EA Sports
Rav4 hangi şirketindir?|Toyota|Panasonic|Lamborghini|Ford
Civic hangi şirketindir?|Honda|CD Projekt|Acer|Namco
Golf (otomobil) hangi şirketindir?|Volkswagen|Sony|Microsoft|Blizzard
Corsa hangi şirketindir?|Opel|Panasonic|King|Dell
Focus hangi şirketindir?|Ford|Epic Games|King|Square Enix
Egea hangi şirketindir?|Fiat|Honda|Adobe|TUSAŞ
Qashqai hangi şirketindir?|Nissan|Taito|Capcom|Blizzard
Cayenne hangi şirketindir?|Porsche|Blue Origin|Nintendo|Epic Games
Huracán hangi şirketindir?|Lamborghini|id Software|Apple|Volkswagen
Mustang hangi şirketindir?|Ford|Sun Microsystems|Apple|Microsoft
Leaf hangi şirketindir?|Nissan|Taito|HP|GoPro
747 hangi şirketindir?|Boeing|Supercell|Blizzard|Ford
A380 hangi şirketindir?|Airbus|Mozilla|Supercell|Apple
Hürkuş hangi şirketindir?|TUSAŞ|Taito|Sony|Sega
Akıncı İHA hangi şirketindir?|Baykar|EA Sports|Taito|Konami
Netflix'in DVD şirketi olarak kuruluşu hangi yıldandır?|1997|1996|2012|2015
WhatsApp'ın çıkışı hangi yıldandır?|2009|2016|2011|1982
Snapchat'in çıkışı hangi yıldandır?|2011|2003|2008|2012
Spotify'ın açılışı hangi yıldandır?|2008|2013|2016|1997
Windows XP hangi yıldandır?|2001|1971|2000|1997
Windows 10 hangi yıldandır?|2015|2011|2012|1998
Nintendo Wii hangi yıldandır?|2006|1995|1990|1994
PlayStation 2 hangi yıldandır?|2000|1990|2017|1997
PlayStation 5 hangi yıldandır?|2020|2003|2015|1971
Tamagotchi hangi yıldandır?|1996|2011|2001|2009
Tetris hangi yıldandır?|1984|1971|2003|1997
Compact Disc'in satışa çıkması hangi yıldandır?|1982|1998|2000|2016
İlk e-postanın gönderilmesi hangi yıldandır?|1971|1957|1996|1997
Bluetooth'un tanıtılması hangi yıldandır?|1998|1995|2009|2015
Google Maps hangi yıldandır?|2005|2000|1998|2017
App Store'un açılması hangi yıldandır?|2008|2012|2016|2011
İlk kablosuz AirPods hangi yıldandır?|2016|1998|2017|2009
İlk Apple Watch hangi yıldandır?|2015|1995|1982|2001
Tesla Roadster (ilk) hangi yıldandır?|2008|2005|2015|2013
Hubble teleskobunun fırlatılması hangi yıldandır?|1990|1995|2005|2020
James Webb teleskobunun fırlatılması hangi yıldandır?|2021|1984|1971|1996
Sputnik 1'in fırlatılması hangi yıldandır?|1957|2020|2000|2021
Concorde'un son uçuşu hangi yıldandır?|2003|1997|1998|2013
İlk FaceTime'lı iPhone 4 hangi yıldandır?|2010|2003|2000|2021
Türkiye'de ilk cep telefonu görüşmesi hangi yıldandır?|1994|1996|2012|1984
Pokémon Go'nun çıkışı hangi yıldandır?|2016|2011|1990|1982
eBay'in kuruluşu hangi yıldandır?|1995|2001|2003|2009
Yahoo'nun kuruluşu hangi yıldandır?|1994|1997|2008|2016
Myspace'in kuruluşu hangi yıldandır?|2003|1994|2013|2010
Nokia 1100 hangi yıldandır?|2003|1957|2016|2012
Fortnite'ın çıkışı hangi yıldandır?|2017|1957|2020|2013
GTA V hangi yıldandır?|2013|1998|2021|1982
İlk 3G'nin Türkiye'de açılması hangi yıldandır?|2009|2006|2020|2016
Curiosity'nin Mars'a inmesi hangi yıldandır?|2012|1971|1997|2006
Deep Blue'nun Kasparov'u yenmesi hangi yıldandır?|1997|2003|1990|1998
AlphaGo'nun Lee Sedol'u yenmesi hangi yıldandır?|2016|1995|1998|2003
Klonlanan koyun Dolly'nin doğumu hangi yıldandır?|1996|2016|2021|1998
"Cache" bilişimde neyi anlatır?|hızlı erişim için geçici saklama|gizlenmiş sürpriz|hareketin arkasında iz kalması|parmakla kullanılan ekran
"Pop-up" bilişimde neyi anlatır?|aniden açılan pencere|aracın kendini yönlendirmesi|ekranın fotoğrafını kaydetme|çipteki transistörün düzenli olarak ikiye katlanması
"Widget" bilişimde neyi anlatır?|ekrana konan küçük araç|kodu makine diline çeviren program|işlenmesi zor çok miktarda bilgi|programda değer tutan ad
"Plugin" bilişimde neyi anlatır?|programa eklenen parça|işlenmesi zor çok miktarda bilgi|oyunda toplanan ganimet|ele geçirilmiş bilgisayarlar ağı
"Update" bilişimde neyi anlatır?|yazılım güncellemesi|oyunda yapay karakter|kodu makine diline çeviren program|oyunu en kısa sürede bitirme
"Hacker" bilişimde neyi anlatır?|sistemlere sızabilen kişi|ekranın fotoğrafını kaydetme|takipçilerini etkileyen kişi|zararlıları bulan yazılım
"Brute force" bilişimde neyi anlatır?|tüm parolaları deneyerek kırma|aniden açılan pencere|ekranın fotoğrafını kaydetme|gizlenmiş sürpriz
"Keylogger" bilişimde neyi anlatır?|tuş vuruşlarını kaydeden yazılım|kullanıcıyı temsil eden görsel|ele geçirilmiş bilgisayarlar ağı|aniden açılan pencere
"Antivirüs" bilişimde neyi anlatır?|zararlıları bulan yazılım|tüm parolaları deneyerek kırma|bilgisayar içinde taklit bilgisayar|takipçilerini etkileyen kişi
"İki adımlı doğrulama" bilişimde neyi anlatır?|parolaya ek onay isteme|veriyi okunamaz hâle getirme|üç boyutlu ışık görüntüsü|tüm parolaları deneyerek kırma
"Şifreleme" bilişimde neyi anlatır?|veriyi okunamaz hâle getirme|oyunu en kısa sürede bitirme|makinenin insan gibi görünüp görünmediği|başarım karşılaştırma testi
"Derleyici" bilişimde neyi anlatır?|kodu makine diline çeviren program|kullanıcıyı temsil eden görsel|programa eklenen parça|yazılım güncellemesi
"Değişken" bilişimde neyi anlatır?|programda değer tutan ad|sistemlere sızabilen kişi|makinenin insan gibi görünüp görünmediği|üç boyutlu ışık görüntüsü
"Döngü" bilişimde neyi anlatır?|kodun tekrar tekrar çalışması|çipteki transistörün düzenli olarak ikiye katlanması|veriden kural çıkarma|adıyla çağrılan kod parçası
"Fonksiyon" bilişimde neyi anlatır?|adıyla çağrılan kod parçası|makinenin insan gibi görünüp görünmediği|hızlı erişim için geçici saklama|işlemciyi hızının üstünde çalıştırma
"Veritabanı" bilişimde neyi anlatır?|düzenli saklanan bilgi topluluğu|oyunu en kısa sürede bitirme|takipçilerini etkileyen kişi|öldükten sonra yeniden doğma
"Yapay sinir ağı" bilişimde neyi anlatır?|beyinden esinlenen öğrenme modeli|oyunda toplanan ganimet|düzenli saklanan bilgi topluluğu|işlemciyi hızının üstünde çalıştırma
"Makine öğrenmesi" bilişimde neyi anlatır?|veriden kural çıkarma|işlemciyi hızının üstünde çalıştırma|ele geçirilmiş bilgisayarlar ağı|oyunda toplanan ganimet
"Büyük veri" bilişimde neyi anlatır?|işlenmesi zor çok miktarda bilgi|çipteki transistörün düzenli olarak ikiye katlanması|takipçilerini etkileyen kişi|bilgisayar içinde taklit bilgisayar
"Botnet" bilişimde neyi anlatır?|ele geçirilmiş bilgisayarlar ağı|tuş vuruşlarını kaydeden yazılım|ekranın fotoğrafını kaydetme|aracın kendini yönlendirmesi
"Avatar (profilde)" bilişimde neyi anlatır?|kullanıcıyı temsil eden görsel|işlemciyi hızının üstünde çalıştırma|üç boyutlu ışık görüntüsü|parmakla kullanılan ekran
"Influencer" bilişimde neyi anlatır?|takipçilerini etkileyen kişi|aniden açılan pencere|makinenin insan gibi görünüp görünmediği|tuş vuruşlarını kaydeden yazılım
"Viral" bilişimde neyi anlatır?|hızla yayılan içerik|veriden kural çıkarma|zararlıları bulan yazılım|parmakla kullanılan ekran
"Ekran görüntüsü" bilişimde neyi anlatır?|ekranın fotoğrafını kaydetme|başarım karşılaştırma testi|gizlenmiş sürpriz|takipçilerini etkileyen kişi
"Dokunmatik ekran" bilişimde neyi anlatır?|parmakla kullanılan ekran|tuş vuruşlarını kaydeden yazılım|bilgisayar içinde taklit bilgisayar|beyinden esinlenen öğrenme modeli
"Hologram" bilişimde neyi anlatır?|üç boyutlu ışık görüntüsü|programa eklenen parça|oyunda toplanan ganimet|ekranın fotoğrafını kaydetme
"Yazılım çatalı (fork)" bilişimde neyi anlatır?|projenin kopyalanıp ayrı geliştirilmesi|veriyi okunamaz hâle getirme|hareketin arkasında iz kalması|tuş vuruşlarını kaydeden yazılım
"Autopilot" bilişimde neyi anlatır?|aracın kendini yönlendirmesi|parolaya ek onay isteme|ekranın fotoğrafını kaydetme|öldükten sonra yeniden doğma
"Turing testi" bilişimde neyi anlatır?|makinenin insan gibi görünüp görünmediği|düzenli saklanan bilgi topluluğu|tuş vuruşlarını kaydeden yazılım|veriyi okunamaz hâle getirme
"Moore yasası" bilişimde neyi anlatır?|çipteki transistörün düzenli olarak ikiye katlanması|parmakla kullanılan ekran|aracın kendini yönlendirmesi|zararlıları bulan yazılım
"Sanal makine" bilişimde neyi anlatır?|bilgisayar içinde taklit bilgisayar|hızla yayılan içerik|kodu makine diline çeviren program|zararlıları bulan yazılım
"Overclock" bilişimde neyi anlatır?|işlemciyi hızının üstünde çalıştırma|sürprizi bozan bilgi|yazılım güncellemesi|öldükten sonra yeniden doğma
"Benchmark" bilişimde neyi anlatır?|başarım karşılaştırma testi|oyunda yapay karakter|yazılım güncellemesi|çipteki transistörün düzenli olarak ikiye katlanması
"Speedrun" bilişimde neyi anlatır?|oyunu en kısa sürede bitirme|makinenin insan gibi görünüp görünmediği|işlemciyi hızının üstünde çalıştırma|yazılım güncellemesi
"NPC" bilişimde neyi anlatır?|oyunda yapay karakter|yazılım güncellemesi|parolaya ek onay isteme|aracın kendini yönlendirmesi
"Easter egg" bilişimde neyi anlatır?|gizlenmiş sürpriz|işlemciyi hızının üstünde çalıştırma|veriden kural çıkarma|projenin kopyalanıp ayrı geliştirilmesi
"Spoiler" bilişimde neyi anlatır?|sürprizi bozan bilgi|kullanıcıyı temsil eden görsel|hareketin arkasında iz kalması|öldükten sonra yeniden doğma
"Loot" bilişimde neyi anlatır?|oyunda toplanan ganimet|takipçilerini etkileyen kişi|başarım karşılaştırma testi|düzenli saklanan bilgi topluluğu
"Respawn" bilişimde neyi anlatır?|öldükten sonra yeniden doğma|programa eklenen parça|hızlı erişim için geçici saklama|adıyla çağrılan kod parçası
"Ghosting (ekranda)" bilişimde neyi anlatır?|hareketin arkasında iz kalması|sistemlere sızabilen kişi|sürprizi bozan bilgi|beyinden esinlenen öğrenme modeli
Pusula neyi ölçer ya da ne iş görür?|yönü bulur|dönerek dengeyi algılar|sarsıntıyı azaltır|motorda kıvılcım çıkarır
Mikroskop neyi ölçer ya da ne iş görür?|çok küçük şeyleri büyütür|küçük akımla büyük devreyi açar|hareketin hızlanmasını algılar|havayı sıkıştırır
Teleskop neyi ölçer ya da ne iş görür?|uzak gök cisimlerini gösterir|nesneyi katman katman üretir|ışınla malzeme keser|fazla akımda devreyi keser
Termometre neyi ölçer ya da ne iş görür?|sıcaklığı ölçer|tuşlarla kâğıda yazar|motora fazla hava basar|havayı sıkıştırır
Voltmetre neyi ölçer ya da ne iş görür?|gerilimi ölçer|ışınla malzeme keser|suyu boşaltır|elektrik sinyalini çizer
Ampermetre neyi ölçer ya da ne iş görür?|akımı ölçer|küçük akımla büyük devreyi açar|hareketin hızlanmasını algılar|havayı sıkıştırır
Osiloskop neyi ölçer ya da ne iş görür?|elektrik sinyalini çizer|kodlu ileti yollar|akımı tek yönde geçirir|küçük akımla büyük devreyi açar
Tansiyon aleti (sfigmomanometre) neyi ölçer ya da ne iş görür?|kan basıncını ölçer|sarsıntıyı azaltır|akımı tek yönde geçirir|tuşlarla kâğıda yazar
Oksimetre neyi ölçer ya da ne iş görür?|kandaki oksijeni ölçer|kodlu ileti yollar|mıknatısla vücudu görüntüler|ışığı dalga boylarına ayırıp inceler
Defibrilatör neyi ölçer ya da ne iş görür?|kalbe elektrik şoku verir|suyu boşaltır|motora fazla hava basar|ışığı dalga boylarına ayırıp inceler
Kalp pili neyi ölçer ya da ne iş görür?|kalp atışını düzenler|motoru soğutur|motorda kıvılcım çıkarır|kalbe elektrik şoku verir
Endoskop neyi ölçer ya da ne iş görür?|vücudun içini görüntüler|belgeyi telefon hattıyla gönderir|sesi yükseltir|hareketin hızlanmasını algılar
MR cihazı neyi ölçer ya da ne iş görür?|mıknatısla vücudu görüntüler|yönü bulur|havayı sıkıştırır|suyu boşaltır
Drenaj pompası neyi ölçer ya da ne iş görür?|suyu boşaltır|kalp atışını düzenler|kalbe elektrik şoku verir|belgeyi telefon hattıyla gönderir
Kompresör neyi ölçer ya da ne iş görür?|havayı sıkıştırır|kalbe elektrik şoku verir|nesneyi katman katman üretir|rüzgârdan elektrik üretir
Buji neyi ölçer ya da ne iş görür?|motorda kıvılcım çıkarır|tuşlarla kâğıda yazar|elektrik akımını açıp kapar|görüntüyü perdeye yansıtır
Marş motoru neyi ölçer ya da ne iş görür?|motoru ilk harekete geçirir|ışınla malzeme keser|çok küçük şeyleri büyütür|gerilimi ölçer
Radyatör (araçta) neyi ölçer ya da ne iş görür?|motoru soğutur|kalbe elektrik şoku verir|motoru ilk harekete geçirir|elektrik akımını açıp kapar
Amortisör neyi ölçer ya da ne iş görür?|sarsıntıyı azaltır|havayı sıkıştırır|motoru ilk harekete geçirir|akımı ölçer
Debriyaj neyi ölçer ya da ne iş görür?|motorla vitesi ayırır|havayı sıkıştırır|yıldırımı toprağa iletir|ışığı dalga boylarına ayırıp inceler
Turboşarj neyi ölçer ya da ne iş görür?|motora fazla hava basar|ışınla malzeme keser|kodlu ileti yollar|motorda kıvılcım çıkarır
Hava yastığı neyi ölçer ya da ne iş görür?|çarpışmada yolcuyu korur|elektrik akımını açıp kapar|motorda kıvılcım çıkarır|sıcaklığı ölçer
Rüzgâr türbini neyi ölçer ya da ne iş görür?|rüzgârdan elektrik üretir|akımı sınırlar|ışığı dalga boylarına ayırıp inceler|motoru soğutur
Güneş paneli neyi ölçer ya da ne iş görür?|ışığı elektriğe çevirir|rüzgârdan elektrik üretir|tuşlarla kâğıda yazar|motoru ilk harekete geçirir
Transistör neyi ölçer ya da ne iş görür?|elektrik akımını açıp kapar|sıcaklığı ölçer|motora fazla hava basar|çok küçük şeyleri büyütür
Direnç neyi ölçer ya da ne iş görür?|akımı sınırlar|motoru soğutur|görüntüyü perdeye yansıtır|motorla vitesi ayırır
Kondansatör neyi ölçer ya da ne iş görür?|elektrik yükü depolar|belgeyi telefon hattıyla gönderir|akımı sınırlar|motorda kıvılcım çıkarır
Diyot neyi ölçer ya da ne iş görür?|akımı tek yönde geçirir|motora fazla hava basar|ışığı elektriğe çevirir|motorda kıvılcım çıkarır
Sigorta neyi ölçer ya da ne iş görür?|fazla akımda devreyi keser|dönerek dengeyi algılar|yıldırımı toprağa iletir|elektrik sinyalini çizer
Röle neyi ölçer ya da ne iş görür?|küçük akımla büyük devreyi açar|akımı sınırlar|kan basıncını ölçer|ışınla malzeme keser
Yıldırımsavar neyi ölçer ya da ne iş görür?|yıldırımı toprağa iletir|elektrik sinyalini çizer|kalbe elektrik şoku verir|rüzgârdan elektrik üretir
Jiroskop neyi ölçer ya da ne iş görür?|dönerek dengeyi algılar|motorla vitesi ayırır|ışığı dalga boylarına ayırıp inceler|elektrik sinyalini çizer
İvmeölçer neyi ölçer ya da ne iş görür?|hareketin hızlanmasını algılar|kodlu ileti yollar|vücudun içini görüntüler|akımı sınırlar
3B yazıcı neyi ölçer ya da ne iş görür?|nesneyi katman katman üretir|motoru soğutur|sarsıntıyı azaltır|sıcaklığı ölçer
Lazer kesici neyi ölçer ya da ne iş görür?|ışınla malzeme keser|dönerek dengeyi algılar|kalbe elektrik şoku verir|kodlu ileti yollar
Spektrometre neyi ölçer ya da ne iş görür?|ışığı dalga boylarına ayırıp inceler|sesi yükseltir|kandaki oksijeni ölçer|kalbe elektrik şoku verir
Lidar neyi ölçer ya da ne iş görür?|lazerle uzaklık haritası çıkarır|rüzgârdan elektrik üretir|küçük akımla büyük devreyi açar|elektrik yükü depolar
Telegraf neyi ölçer ya da ne iş görür?|kodlu ileti yollar|yönü bulur|kan basıncını ölçer|tuşlarla kâğıda yazar
Faks neyi ölçer ya da ne iş görür?|belgeyi telefon hattıyla gönderir|sesi yükseltir|ışığı elektriğe çevirir|hareketin hızlanmasını algılar
Daktilo neyi ölçer ya da ne iş görür?|tuşlarla kâğıda yazar|ses kaynaklarını karıştırır|çok küçük şeyleri büyütür|rüzgârdan elektrik üretir
Projektör neyi ölçer ya da ne iş görür?|görüntüyü perdeye yansıtır|sarsıntıyı azaltır|kalbe elektrik şoku verir|kodlu ileti yollar
Megafon neyi ölçer ya da ne iş görür?|sesi yükseltir|elektrik sinyalini çizer|tuşlarla kâğıda yazar|elektrik yükü depolar
Mikser (ses) neyi ölçer ya da ne iş görür?|ses kaynaklarını karıştırır|lazerle uzaklık haritası çıkarır|elektrik akımını açıp kapar|elektrik yükü depolar
HTTP neyin kısaltmasıdır?|hiper metin aktarım protokolü|silahlı insansız hava aracı|doğrudan mesaj|manyetik rezonans
CSS neyin kısaltmasıdır?|basamaklı biçim sayfaları|birleşik fotoğraf uzmanları grubu|insansız hava aracı|elektronik denge programı
SQL neyin kısaltmasıdır?|yapılandırılmış sorgu dili|üst düzey yönetici|Ulusal Havacılık ve Uzay Dairesi|sıvılaştırılmış petrol gazı
ISP neyin kısaltmasıdır?|internet servis sağlayıcısı|yüksek sesle gülmek|gigabayt|insansız hava aracı
PC neyin kısaltmasıdır?|kişisel bilgisayar|basamaklı biçim sayfaları|sık sorulan sorular|internet servis sağlayıcısı
CD neyin kısaltmasıdır?|yoğun disk|yüksek sesle gülmek|sık sorulan sorular|Uluslararası Uzay İstasyonu
İHA neyin kısaltmasıdır?|insansız hava aracı|elektronik denge programı|elektrokardiyografi|organik ışık yayan diyot
SİHA neyin kısaltmasıdır?|silahlı insansız hava aracı|internet servis sağlayıcısı|elektronik denge programı|Uluslararası Uzay İstasyonu
EKG neyin kısaltmasıdır?|elektrokardiyografi|kesintisiz güç kaynağı|yoğun disk|gigabayt
MR neyin kısaltmasıdır?|manyetik rezonans|yoğun disk|sık sorulan sorular|kırmızı, yeşil ve mavi
ROM neyin kısaltmasıdır?|salt okunur bellek|insansız hava aracı|sıvılaştırılmış petrol gazı|yoğun disk
OLED neyin kısaltmasıdır?|organik ışık yayan diyot|ses sıkıştırma biçimi|silahlı insansız hava aracı|doğrudan mesaj
UPS neyin kısaltmasıdır?|kesintisiz güç kaynağı|organik ışık yayan diyot|elektrikli araç|disk jokey
JPEG neyin kısaltmasıdır?|birleşik fotoğraf uzmanları grubu|silahlı insansız hava aracı|yoğun disk|salt okunur bellek
FAQ neyin kısaltmasıdır?|sık sorulan sorular|insansız hava aracı|yüksek sesle gülmek|Uluslararası Uzay İstasyonu
NASA neyin kısaltmasıdır?|Ulusal Havacılık ve Uzay Dairesi|yüksek sesle gülmek|üst düzey yönetici|Uluslararası Uzay İstasyonu
ISS neyin kısaltmasıdır?|Uluslararası Uzay İstasyonu|yüksek sesle gülmek|elektrikli araç|sık sorulan sorular
TÜBİTAK neyin kısaltmasıdır?|Türkiye Bilimsel ve Teknolojik Araştırma Kurumu|elektrokardiyografi|yoğun disk|kişisel bilgisayar
ESP (araçta) neyin kısaltmasıdır?|elektronik denge programı|disk jokey|salt okunur bellek|yapılandırılmış sorgu dili
LPG neyin kısaltmasıdır?|sıvılaştırılmış petrol gazı|ses sıkıştırma biçimi|yüksek sesle gülmek|arama motoru iyileştirmesi
MP3 neyin kısaltmasıdır?|ses sıkıştırma biçimi|birleşik fotoğraf uzmanları grubu|yüksek sesle gülmek|Türkiye Bilimsel ve Teknolojik Araştırma Kurumu
DJ neyin kısaltmasıdır?|disk jokey|kesintisiz güç kaynağı|elektrikli araç|yüksek sesle gülmek
CEO neyin kısaltmasıdır?|üst düzey yönetici|silahlı insansız hava aracı|sıvılaştırılmış petrol gazı|elektrikli araç
SEO neyin kısaltmasıdır?|arama motoru iyileştirmesi|Türkiye Bilimsel ve Teknolojik Araştırma Kurumu|doğrudan mesaj|kesintisiz güç kaynağı
CMYK neyin kısaltmasıdır?|dört baskı rengi|birleşik fotoğraf uzmanları grubu|insansız hava aracı|elektrikli araç
RGB neyin kısaltmasıdır?|kırmızı, yeşil ve mavi|yoğun disk|yapılandırılmış sorgu dili|organik ışık yayan diyot
DM neyin kısaltmasıdır?|doğrudan mesaj|basamaklı biçim sayfaları|silahlı insansız hava aracı|birleşik fotoğraf uzmanları grubu
LOL neyin kısaltmasıdır?|yüksek sesle gülmek|internet servis sağlayıcısı|doğrudan mesaj|sık sorulan sorular
GB neyin kısaltmasıdır?|gigabayt|birleşik fotoğraf uzmanları grubu|internet servis sağlayıcısı|arama motoru iyileştirmesi
EV neyin kısaltmasıdır?|elektrikli araç|basamaklı biçim sayfaları|sıvılaştırılmış petrol gazı|yoğun disk
Bira şişesi kapağı fikriyle ya da buluşuyla anılan kişi kimdir?|William Painter|Harry Coover|Ray Tomlinson|Henry Bessemer
Kot pantolonun perçini fikriyle ya da buluşuyla anılan kişi kimdir?|Levi Strauss ve Jacob Davis|Shuji Nakamura|George Stephenson|Harry Coover
Tabanca silindiri fikriyle ya da buluşuyla anılan kişi kimdir?|Samuel Colt|Elizabeth Magie|Roy Plunkett|Charles Goodyear
Dikiş makinesinin yaygınlaşması fikriyle ya da buluşuyla anılan kişi kimdir?|İsaac Singer|Shuji Nakamura|John Boyd Dunlop|Ferdinand von Zeppelin
Çelik üretimini ucuzlatma fikriyle ya da buluşuyla anılan kişi kimdir?|Henry Bessemer|Jack Kilby|Blaise Pascal|Dennis Ritchie
Havalı araç lastiği fikriyle ya da buluşuyla anılan kişi kimdir?|John Boyd Dunlop|Henry Bessemer|Samuel Colt|Charles Goodyear
Kauçuğun sertleştirilmesi fikriyle ya da buluşuyla anılan kişi kimdir?|Charles Goodyear|Stephanie Kwolek|George Stephenson|Elizabeth Magie
Sıcak hava balonu fikriyle ya da buluşuyla anılan kişi kimdir?|Montgolfier kardeşler|Ole Kirk Christiansen|Wallace Carothers|Stephanie Kwolek
Buharlı lokomotif Rocket fikriyle ya da buluşuyla anılan kişi kimdir?|George Stephenson|Dennis Ritchie|Frank Whittle|William Painter
Zeplin fikriyle ya da buluşuyla anılan kişi kimdir?|Ferdinand von Zeppelin|Henry Bessemer|Blaise Pascal|Harry Coover
Klima fikriyle ya da buluşuyla anılan kişi kimdir?|Willis Carrier|Jack Kilby|Ray Tomlinson|Wallace Carothers
Transistör (Bell Laboratuvarı) fikriyle ya da buluşuyla anılan kişi kimdir?|Bardeen, Brattain ve Shockley|Montgolfier kardeşler|Roy Plunkett|Levi Strauss ve Jacob Davis
Entegre devre fikriyle ya da buluşuyla anılan kişi kimdir?|Jack Kilby|Levi Strauss ve Jacob Davis|Ray Tomlinson|Dennis Ritchie
E-postada @ işareti fikriyle ya da buluşuyla anılan kişi kimdir?|Ray Tomlinson|Ferdinand von Zeppelin|Elizabeth Magie|Roy Plunkett
Elektrik ampulünün ticarileşmesi fikriyle ya da buluşuyla anılan kişi kimdir?|Thomas Edison|Ole Kirk Christiansen|Harry Coover|Montgolfier kardeşler
C programlama dili fikriyle ya da buluşuyla anılan kişi kimdir?|Dennis Ritchie|Frank Whittle|Art Fry|William Painter
Diyaliz makinesi fikriyle ya da buluşuyla anılan kişi kimdir?|Willem Kolff|John Boyd Dunlop|Levi Strauss ve Jacob Davis|Samuel Colt
Süper yapıştırıcı fikriyle ya da buluşuyla anılan kişi kimdir?|Harry Coover|Ferdinand von Zeppelin|Elizabeth Magie|Montgolfier kardeşler
Teflon fikriyle ya da buluşuyla anılan kişi kimdir?|Roy Plunkett|Ray Tomlinson|Thomas Edison|Elizabeth Magie
Kevlar fikriyle ya da buluşuyla anılan kişi kimdir?|Stephanie Kwolek|İsaac Singer|Dennis Ritchie|Roy Plunkett
Naylon fikriyle ya da buluşuyla anılan kişi kimdir?|Wallace Carothers|Shuji Nakamura|Willem Kolff|Ole Kirk Christiansen
Jet motoru fikriyle ya da buluşuyla anılan kişi kimdir?|Frank Whittle|Jack Kilby|Bardeen, Brattain ve Shockley|İsaac Singer
Hesap makinesi Pascalina fikriyle ya da buluşuyla anılan kişi kimdir?|Blaise Pascal|Levi Strauss ve Jacob Davis|Harry Coover|Frank Whittle
Pastörizasyon fikriyle ya da buluşuyla anılan kişi kimdir?|Louis Pasteur|Willis Carrier|Samuel Colt|Ray Tomlinson
Lego tuğlası şirketinin kurucusu fikriyle ya da buluşuyla anılan kişi kimdir?|Ole Kirk Christiansen|Stephanie Kwolek|Samuel Colt|Louis Pasteur
Monopoly'nin atası The Landlord's Game fikriyle ya da buluşuyla anılan kişi kimdir?|Elizabeth Magie|Willem Kolff|Harry Coover|Art Fry
Post-it'i kitap ayracı yapma fikri fikriyle ya da buluşuyla anılan kişi kimdir?|Art Fry|Samuel Colt|Frank Whittle|Montgolfier kardeşler
LED mavi ışığı fikriyle ya da buluşuyla anılan kişi kimdir?|Shuji Nakamura|Jack Kilby|İsaac Singer|Charles Goodyear
"CPU" kısaltması neyin kısaltmasıdır?|merkezî işlem birimi|evrensel seri veri yolu|tekdüzen kaynak bulucu|spor amaçlı kullanım aracı
"GPU" kısaltması neyin kısaltmasıdır?|grafik işlem birimi|hızlı yanıt|tekdüzen kaynak bulucu|merkezî işlem birimi
"RAM" kısaltması neyin kısaltmasıdır?|rastgele erişimli bellek|kapalı devre televizyon|tekdüzen kaynak bulucu|hızlı yanıt
"USB" kısaltması neyin kısaltmasıdır?|evrensel seri veri yolu|yakın alan iletişimi|spor amaçlı kullanım aracı|optik karakter tanıma
"PDF" kısaltması neyin kısaltmasıdır?|taşınabilir belge biçimi|hiper metin işaretleme dili|uygulama programlama arayüzü|temel giriş çıkış sistemi
"HTML" kısaltması neyin kısaltmasıdır?|hiper metin işaretleme dili|sabit disk sürücüsü|sanal gerçeklik|uyarılmış ışınımla ışık güçlendirme
"URL" kısaltması neyin kısaltmasıdır?|tekdüzen kaynak bulucu|sanal gerçeklik|kısa mesaj hizmeti|grafik işlem birimi
"VPN" kısaltması neyin kısaltmasıdır?|sanal özel ağ|radyoyla algılama ve menzil bulma|taşınabilir belge biçimi|yapay zekâ
"GPS" kısaltması neyin kısaltmasıdır?|küresel konumlama sistemi|artırılmış gerçeklik|uyarılmış ışınımla ışık güçlendirme|merkezî işlem birimi
"LED" kısaltması neyin kısaltmasıdır?|ışık yayan diyot|taşınabilir belge biçimi|kilitlenmeyi önleyen fren sistemi|sıvı kristal ekran
"LCD" kısaltması neyin kısaltmasıdır?|sıvı kristal ekran|optik karakter tanıma|rastgele erişimli bellek|kapalı devre televizyon
"SMS" kısaltması neyin kısaltmasıdır?|kısa mesaj hizmeti|hızlı yanıt|bilgisayar destekli tasarım|otomatik para çekme makinesi
"SIM" kısaltması neyin kısaltmasıdır?|abone kimlik modülü|yapay zekâ|saniyedeki kare sayısı|sıvı kristal ekran
"NFC" kısaltması neyin kısaltmasıdır?|yakın alan iletişimi|kablosuz yerel ağ|radyoyla algılama ve menzil bulma|internet protokolü
"DVD" kısaltması neyin kısaltmasıdır?|çok amaçlı sayısal disk|kapalı devre televizyon|uyarılmış ışınımla ışık güçlendirme|kablosuz yerel ağ
"IoT" kısaltması neyin kısaltmasıdır?|nesnelerin interneti|merkezî işlem birimi|saniyedeki kare sayısı|tekdüzen kaynak bulucu
"AI" kısaltması neyin kısaltmasıdır?|yapay zekâ|temel giriş çıkış sistemi|abone kimlik modülü|kapalı devre televizyon
"VR" kısaltması neyin kısaltmasıdır?|sanal gerçeklik|artırılmış gerçeklik|taşınabilir belge biçimi|temel giriş çıkış sistemi
"AR" kısaltması neyin kısaltmasıdır?|artırılmış gerçeklik|otomatik para çekme makinesi|kapalı devre televizyon|kablosuz yerel ağ
"SSD" kısaltması neyin kısaltmasıdır?|katı hâl sürücüsü|bilgisayar destekli tasarım|sanal gerçeklik|tekdüzen kaynak bulucu
"HDD" kısaltması neyin kısaltmasıdır?|sabit disk sürücüsü|kilitlenmeyi önleyen fren sistemi|uyarılmış ışınımla ışık güçlendirme|optik karakter tanıma
"ATM" kısaltması neyin kısaltmasıdır?|otomatik para çekme makinesi|alan adı sistemi|kapalı devre televizyon|spor amaçlı kullanım aracı
"OCR" kısaltması neyin kısaltmasıdır?|optik karakter tanıma|kilitlenmeyi önleyen fren sistemi|hiper metin işaretleme dili|hızlı yanıt
"FPS (ekranda)" kısaltması neyin kısaltmasıdır?|saniyedeki kare sayısı|tekdüzen kaynak bulucu|kablosuz yerel ağ|nesnelerin interneti
"DNS" kısaltması neyin kısaltmasıdır?|alan adı sistemi|optik karakter tanıma|uygulama programlama arayüzü|yakın alan iletişimi
"WLAN" kısaltması neyin kısaltmasıdır?|kablosuz yerel ağ|kapalı devre televizyon|grafik değişim biçimi|sabit disk sürücüsü
"GIF" kısaltması neyin kısaltmasıdır?|grafik değişim biçimi|tekdüzen kaynak bulucu|optik karakter tanıma|saniyedeki kare sayısı
"CCTV" kısaltması neyin kısaltmasıdır?|kapalı devre televizyon|hiper metin işaretleme dili|kişisel kimlik numarası|sabit disk sürücüsü
"BIOS" kısaltması neyin kısaltmasıdır?|temel giriş çıkış sistemi|otomatik para çekme makinesi|artırılmış gerçeklik|katı hâl sürücüsü
"API" kısaltması neyin kısaltmasıdır?|uygulama programlama arayüzü|uyarılmış ışınımla ışık güçlendirme|optik karakter tanıma|kapalı devre televizyon
"CAPTCHA" kısaltması neyin kısaltmasıdır?|insan ile bilgisayarı ayırma|kablosuz yerel ağ|hızlı yanıt|kilitlenmeyi önleyen fren sistemi
"LASER" kısaltması neyin kısaltmasıdır?|uyarılmış ışınımla ışık güçlendirme|katı hâl sürücüsü|abone kimlik modülü|nesnelerin interneti
"RADAR" kısaltması neyin kısaltmasıdır?|radyoyla algılama ve menzil bulma|kişisel kimlik numarası|hiper metin işaretleme dili|sıvı kristal ekran
"CAD" kısaltması neyin kısaltmasıdır?|bilgisayar destekli tasarım|merkezî işlem birimi|kilitlenmeyi önleyen fren sistemi|uyarılmış ışınımla ışık güçlendirme
"IP" kısaltması neyin kısaltmasıdır?|internet protokolü|katı hâl sürücüsü|uygulama programlama arayüzü|kilitlenmeyi önleyen fren sistemi
"PIN" kısaltması neyin kısaltmasıdır?|kişisel kimlik numarası|radyoyla algılama ve menzil bulma|kablosuz yerel ağ|yapay zekâ
"QR" kısaltması neyin kısaltmasıdır?|hızlı yanıt|sanal gerçeklik|bilgisayar destekli tasarım|radyoyla algılama ve menzil bulma
"ABS (araçta)" kısaltması neyin kısaltmasıdır?|kilitlenmeyi önleyen fren sistemi|yapay zekâ|temel giriş çıkış sistemi|kablosuz yerel ağ
"SUV" kısaltması neyin kısaltmasıdır?|spor amaçlı kullanım aracı|grafik değişim biçimi|küresel konumlama sistemi|sıvı kristal ekran
Microsoft kim ya da kimler tarafından kuruldu?|Bill Gates ve Paul Allen|Mark Zuckerberg|Reed Hastings ve Marc Randolph|Jack Ma
Apple kim ya da kimler tarafından kuruldu?|Steve Jobs, Steve Wozniak ve Ronald Wayne/Steve Jobs|Jimmy Wales ve Larry Sanger|Michael Dell|Richard Branson
Facebook kim ya da kimler tarafından kuruldu?|Mark Zuckerberg|James Dyson|Kevin Systrom ve Mike Krieger|Jack Ma
Amazon kim ya da kimler tarafından kuruldu?|Jeff Bezos|Sidar Şahin|Pavel Durov|Reed Hastings ve Marc Randolph
Google kim ya da kimler tarafından kuruldu?|Larry Page ve Sergey Brin|Sidar Şahin|Brian Chesky ve arkadaşları|Jack Ma
SpaceX kim ya da kimler tarafından kuruldu?|Elon Musk|Akio Morita ve Masaru İbuka|Jeff Bezos|James Dyson
Alibaba kim ya da kimler tarafından kuruldu?|Jack Ma|Akio Morita ve Masaru İbuka|Elon Musk|Daniel Ek ve Martin Lorentzon
Telegram kim ya da kimler tarafından kuruldu?|Pavel Durov|Jan Koum ve Brian Acton|Soichiro Honda|Jack Ma
Wikipedia kim ya da kimler tarafından kuruldu?|Jimmy Wales ve Larry Sanger|Pavel Durov|Jensen Huang ve arkadaşları|Reed Hastings ve Marc Randolph
Linux çekirdeği projesi kim ya da kimler tarafından kuruldu?|Linus Torvalds|Elon Musk|Reed Hastings ve Marc Randolph|Brian Chesky ve arkadaşları
Dell kim ya da kimler tarafından kuruldu?|Michael Dell|Brian Chesky ve arkadaşları|Jack Ma|Jeff Bezos
Dyson kim ya da kimler tarafından kuruldu?|James Dyson|Demet Mutlu|Evan Spiegel ve arkadaşları|Michael Dell
Sony kim ya da kimler tarafından kuruldu?|Akio Morita ve Masaru İbuka|Mark Zuckerberg|Pavel Durov|Özdemir Bayraktar
Baykar kim ya da kimler tarafından kuruldu?|Özdemir Bayraktar|Sedat Kapanoğlu|Travis Kalanick ve Garrett Camp|Jensen Huang ve arkadaşları
Ekşi Sözlük kim ya da kimler tarafından kuruldu?|Sedat Kapanoğlu|Jeff Bezos|Soichiro Honda|Daniel Ek ve Martin Lorentzon
Yemeksepeti kim ya da kimler tarafından kuruldu?|Nevzat Aydın|Jan Koum ve Brian Acton|Mark Zuckerberg|Demet Mutlu
Peak Games kim ya da kimler tarafından kuruldu?|Sidar Şahin|Linus Torvalds|Demet Mutlu|Daniel Ek ve Martin Lorentzon
Trendyol kim ya da kimler tarafından kuruldu?|Demet Mutlu|Sidar Şahin|Jack Ma|Mark Zuckerberg
Netflix kim ya da kimler tarafından kuruldu?|Reed Hastings ve Marc Randolph|Sidar Şahin|Larry Ellison|Nevzat Aydın
Airbnb kim ya da kimler tarafından kuruldu?|Brian Chesky ve arkadaşları|Larry Page ve Sergey Brin|Linus Torvalds|Nevzat Aydın
Oracle kim ya da kimler tarafından kuruldu?|Larry Ellison|Linus Torvalds|Jeff Bezos|Larry Page ve Sergey Brin
WhatsApp kim ya da kimler tarafından kuruldu?|Jan Koum ve Brian Acton|Larry Ellison|Michael Dell|Reed Hastings ve Marc Randolph
Instagram kim ya da kimler tarafından kuruldu?|Kevin Systrom ve Mike Krieger|Steve Jobs, Steve Wozniak ve Ronald Wayne|Richard Branson|Akio Morita ve Masaru İbuka
Snapchat kim ya da kimler tarafından kuruldu?|Evan Spiegel ve arkadaşları|Sidar Şahin|Larry Page ve Sergey Brin|Michael Dell
Spotify kim ya da kimler tarafından kuruldu?|Daniel Ek ve Martin Lorentzon|Sidar Şahin|Steve Jobs, Steve Wozniak ve Ronald Wayne|Kevin Systrom ve Mike Krieger
Nvidia kim ya da kimler tarafından kuruldu?|Jensen Huang ve arkadaşları|Elon Musk|Linus Torvalds|Reed Hastings ve Marc Randolph
Virgin kim ya da kimler tarafından kuruldu?|Richard Branson|Sedat Kapanoğlu|Michael Dell|Sidar Şahin
Honda kim ya da kimler tarafından kuruldu?|Soichiro Honda|Pavel Durov|Steve Jobs, Steve Wozniak ve Ronald Wayne|Nevzat Aydın
Uber kim ya da kimler tarafından kuruldu?|Travis Kalanick ve Garrett Camp|Bill Gates ve Paul Allen|Steve Jobs, Steve Wozniak ve Ronald Wayne|Reed Hastings ve Marc Randolph
Telefon kimin icadı ya da geliştirmesi olarak bilinir?|Alexander Graham Bell|Jacques Cousteau ve Émile Gagnan|Walter Hunt|Douglas Engelbart
Dinamit kimin icadı ya da geliştirmesi olarak bilinir?|Alfred Nobel|Lumière kardeşler|Johannes Gutenberg|George de Mestral
Fonograf kimin icadı ya da geliştirmesi olarak bilinir?|Thomas Edison|George de Mestral|Elisha Otis|Louis Braille
World Wide Web kimin icadı ya da geliştirmesi olarak bilinir?|Tim Berners-Lee|James Watt|Louis Braille|Walter Hunt
Buhar makinesinin geliştirilmiş hâli kimin icadı ya da geliştirmesi olarak bilinir?|James Watt|Alessandro Volta|Tim Berners-Lee|Samuel Morse
Motorlu ilk uçak kimin icadı ya da geliştirmesi olarak bilinir?|Wright kardeşler|Samuel Morse|Mihail Kalaşnikov|Benjamin Franklin
Matbaa (Avrupa'da hareketli harfle) kimin icadı ya da geliştirmesi olarak bilinir?|Johannes Gutenberg|Brendan Eich|Douglas Engelbart|Charles Babbage
Telsiz telgraf kimin icadı ya da geliştirmesi olarak bilinir?|Guglielmo Marconi|Percy Spencer|Samuel Morse|Johannes Gutenberg
Elektrik pili kimin icadı ya da geliştirmesi olarak bilinir?|Alessandro Volta|Aleksey Pajitnov|Wright kardeşler|Guido van Rossum
Seri üretim bandıyla Model T kimin icadı ya da geliştirmesi olarak bilinir?|Henry Ford|Guido van Rossum|Alessandro Volta|Louis Braille
Benzinli ilk otomobil kimin icadı ya da geliştirmesi olarak bilinir?|Karl Benz|Alan Turing|Alexander Graham Bell|Benjamin Franklin
Dizel motor kimin icadı ya da geliştirmesi olarak bilinir?|Rudolf Diesel|Wright kardeşler|İgor Sikorski|Walter Hunt
Fotoğrafın ilk yaygın yöntemi kimin icadı ya da geliştirmesi olarak bilinir?|Louis Daguerre|Guglielmo Marconi|Douglas Engelbart|Johannes Gutenberg
Paratoner kimin icadı ya da geliştirmesi olarak bilinir?|Benjamin Franklin|Brendan Eich|İgor Sikorski|Hans Lippershey
Mors alfabesi kimin icadı ya da geliştirmesi olarak bilinir?|Samuel Morse|Alexander Graham Bell|Hans Lippershey|John Logie Baird
Güvenli asansör kimin icadı ya da geliştirmesi olarak bilinir?|Elisha Otis|László Bíró|Henry Ford|Nikola Tesla
Bilgisayar faresi kimin icadı ya da geliştirmesi olarak bilinir?|Douglas Engelbart|Thomas Edison|El-Cezerî|Guglielmo Marconi
Tükenmez kalem kimin icadı ya da geliştirmesi olarak bilinir?|László Bíró|Jacques Cousteau ve Émile Gagnan|James Watt|Alan Turing
Zekâ küpü kimin icadı ya da geliştirmesi olarak bilinir?|Ernő Rubik|Guglielmo Marconi|Thomas Edison|Martin Cooper
Tetris kimin icadı ya da geliştirmesi olarak bilinir?|Aleksey Pajitnov|Martin Cooper|Johannes Gutenberg|Douglas Engelbart
Helikopterin ilk seri üretilen tipi kimin icadı ya da geliştirmesi olarak bilinir?|İgor Sikorski|Charles Babbage|Jacques Cousteau ve Émile Gagnan|Rudolf Diesel
Kalaşnikof tüfeği kimin icadı ya da geliştirmesi olarak bilinir?|Mihail Kalaşnikov|Alessandro Volta|László Bíró|Benjamin Franklin
Emniyet kemeri (üç noktalı) kimin icadı ya da geliştirmesi olarak bilinir?|Nils Bohlin|King C. Gillette|İgor Sikorski|Alan Turing
Mikrodalga fırın kimin icadı ya da geliştirmesi olarak bilinir?|Percy Spencer|Elisha Otis|Johannes Gutenberg|Louis Braille
Televizyonun ilk halka açık gösterimi kimin icadı ya da geliştirmesi olarak bilinir?|John Logie Baird|Aleksey Pajitnov|Brendan Eich|İgor Sikorski
Cırt cırt kimin icadı ya da geliştirmesi olarak bilinir?|George de Mestral|Jacques Cousteau ve Émile Gagnan|İgor Sikorski|Louis Braille
Post-it yapışkanı kimin icadı ya da geliştirmesi olarak bilinir?|Spencer Silver|Alessandro Volta|Jacques Cousteau ve Émile Gagnan|Alexander Graham Bell
Sinematograf kimin icadı ya da geliştirmesi olarak bilinir?|Lumière kardeşler|Benjamin Franklin|László Bíró|Rudolf Diesel
Cep telefonuyla ilk görüşme kimin icadı ya da geliştirmesi olarak bilinir?|Martin Cooper|Walter Hunt|Rudolf Diesel|Charles Babbage
Modern dalış tüpü (Aqua-Lung) kimin icadı ya da geliştirmesi olarak bilinir?|Jacques Cousteau ve Émile Gagnan|Samuel Morse|Ada Lovelace|Alexander Graham Bell
Alternatif akım motoru kimin icadı ya da geliştirmesi olarak bilinir?|Nikola Tesla|Douglas Engelbart|Henry Ford|Alfred Nobel
İlk bilgisayar programı kimin icadı ya da geliştirmesi olarak bilinir?|Ada Lovelace|Jacques Cousteau ve Émile Gagnan|Aleksey Pajitnov|Alessandro Volta
Analitik makine tasarımı kimin icadı ya da geliştirmesi olarak bilinir?|Charles Babbage|Walter Hunt|Thomas Edison|Guglielmo Marconi
Enigma'yı çözen Bombe makinesi kimin icadı ya da geliştirmesi olarak bilinir?|Alan Turing|Nils Bohlin|Walter Hunt|Nikola Tesla
Teleskobun 1608'deki patent başvurusu kimin icadı ya da geliştirmesi olarak bilinir?|Hans Lippershey|László Bíró|Nikola Tesla|Alexander Graham Bell
Çengelli iğne kimin icadı ya da geliştirmesi olarak bilinir?|Walter Hunt|Tim Berners-Lee|Percy Spencer|Douglas Engelbart
Tıraş bıçağının değiştirilebilir jileti kimin icadı ya da geliştirmesi olarak bilinir?|King C. Gillette|Tim Berners-Lee|James Watt|Percy Spencer
Körler için kabartma alfabe kimin icadı ya da geliştirmesi olarak bilinir?|Louis Braille|Ernő Rubik|Martin Cooper|Guglielmo Marconi
Fil su saati kimin icadı ya da geliştirmesi olarak bilinir?|El-Cezerî|Guido van Rossum|Elisha Otis|George de Mestral
Python programlama dili kimin icadı ya da geliştirmesi olarak bilinir?|Guido van Rossum|Johannes Gutenberg|Wright kardeşler|Ernő Rubik
JavaScript kimin icadı ya da geliştirmesi olarak bilinir?|Brendan Eich|Percy Spencer|Martin Cooper|Aleksey Pajitnov
Bilişimde "Bug" ne demektir?|yazılım hatası|kodu herkese açık yazılım|insansız uçan araç|telefonun yazılım kısıtlarını kaldırma
Bilişimde "Phishing" ne demektir?|sahte sayfayla bilgi çalma|yazılım hatası|telefonun yazılım kısıtlarını kaldırma|insansız uçan araç
Bilişimde "Spam" ne demektir?|istenmeyen ileti|oyunda takılma ve gecikme|indirmeden kesintisiz izleme|yapay zekâya verilen yönerge
Bilişimde "Çerez" ne demektir?|sitenin tarayıcıda sakladığı küçük kayıt|koyu zeminli ekran görünümü|küçük resimli simge|oyunda takılma ve gecikme
Bilişimde "Bulut depolama" ne demektir?|dosyaları internette saklama|yazılım hatası|adım adım çözüm yolu|tık tuzağı başlık
Bilişimde "Güvenlik duvarı" ne demektir?|ağ trafiğini denetleyen koruma|diyezle başlayan konu etiketi|insanları kızdırmak için yazan kişi|koyu zeminli ekran görünümü
Bilişimde "Açık kaynak" ne demektir?|kodu herkese açık yazılım|diyezle başlayan konu etiketi|sitenin barındırılması|internette yayılan mizahi içerik
Bilişimde "Algoritma" ne demektir?|adım adım çözüm yolu|giyilebilen robotik iskelet|istenmeyen ileti|denenmekte olan sürüm
Bilişimde "Piksel" ne demektir?|ekrandaki en küçük nokta|ekranı parmakla akıtma|oyunda takılma ve gecikme|dosyaları internette saklama
Bilişimde "Bant genişliği" ne demektir?|veri aktarım kapasitesi|dosyaları kilitleyip para isteyen yazılım|ağ trafiğini denetleyen koruma|donanımın içine gömülü yazılım
Bilişimde "Backup" ne demektir?|yedek kopya|yapay zekâya verilen yönerge|yapay zekâyla üretilen sahte görüntü|insanları kızdırmak için yazan kişi
Bilişimde "Fidye yazılımı" ne demektir?|dosyaları kilitleyip para isteyen yazılım|ekrandaki en küçük nokta|giyilebilen robotik iskelet|tık tuzağı başlık
Bilişimde "Truva atı" ne demektir?|yararlı görünüp zarar veren yazılım|internette yayılan mizahi içerik|dosyaları kilitleyip para isteyen yazılım|veri aktarım kapasitesi
Bilişimde "Hosting" ne demektir?|sitenin barındırılması|denenmekte olan sürüm|adım adım çözüm yolu|insansız uçan araç
Bilişimde "Domain" ne demektir?|sitenin alan adı|telefonun yazılım kısıtlarını kaldırma|dosyaları kilitleyip para isteyen yazılım|indirmeden kesintisiz izleme
Bilişimde "Streaming" ne demektir?|indirmeden kesintisiz izleme|adım adım çözüm yolu|ekranı parmakla akıtma|beden özellikleriyle kimlik doğrulama
Bilişimde "Podcast" ne demektir?|internetten dinlenen ses yayını|indirmeden kesintisiz izleme|oyunda takılma ve gecikme|veri aktarım kapasitesi
Bilişimde "Deepfake" ne demektir?|yapay zekâyla üretilen sahte görüntü|ekranı parmakla akıtma|veri aktarım kapasitesi|denenmekte olan sürüm
Bilişimde "Blokzincir" ne demektir?|kayıtların zincirleme dağıtık tutulması|adım adım çözüm yolu|sahte sayfayla bilgi çalma|denenmekte olan sürüm
Bilişimde "Chatbot" ne demektir?|sohbet eden yazılım|donanımın içine gömülü yazılım|kayıtların zincirleme dağıtık tutulması|kodu herkese açık yazılım
Bilişimde "Prompt" ne demektir?|yapay zekâya verilen yönerge|veri aktarım kapasitesi|ağdaki gecikme süresi|sahte sayfayla bilgi çalma
Bilişimde "Beta" ne demektir?|denenmekte olan sürüm|sohbet eden yazılım|kayıtların zincirleme dağıtık tutulması|yapay zekâyla üretilen sahte görüntü
Bilişimde "Firmware" ne demektir?|donanımın içine gömülü yazılım|sitenin alan adı|insanları kızdırmak için yazan kişi|ağ trafiğini denetleyen koruma
Bilişimde "Kaydırma (scroll)" ne demektir?|ekranı parmakla akıtma|denenmekte olan sürüm|beden özellikleriyle kimlik doğrulama|yapay zekâya verilen yönerge
Bilişimde "Hashtag" ne demektir?|diyezle başlayan konu etiketi|yazılım hatası|tık tuzağı başlık|insanları kızdırmak için yazan kişi
Bilişimde "Emoji" ne demektir?|küçük resimli simge|oyunda takılma ve gecikme|internette yayılan mizahi içerik|internetten dinlenen ses yayını
Bilişimde "Meme" ne demektir?|internette yayılan mizahi içerik|veri aktarım kapasitesi|ekrandaki en küçük nokta|giyilebilen robotik iskelet
Bilişimde "Trol" ne demektir?|insanları kızdırmak için yazan kişi|sohbet eden yazılım|yapay zekâya verilen yönerge|istenmeyen ileti
Bilişimde "Clickbait" ne demektir?|tık tuzağı başlık|yapay zekâya verilen yönerge|denenmekte olan sürüm|veri aktarım kapasitesi
Bilişimde "Karanlık mod" ne demektir?|koyu zeminli ekran görünümü|insansız uçan araç|dosyaları internette saklama|sohbet eden yazılım
Bilişimde "Ping" ne demektir?|ağdaki gecikme süresi|yazılım hatası|internette yayılan mizahi içerik|dosyaları internette saklama
Bilişimde "Lag" ne demektir?|oyunda takılma ve gecikme|internetten dinlenen ses yayını|kodu herkese açık yazılım|veri aktarım kapasitesi
Bilişimde "Jailbreak" ne demektir?|telefonun yazılım kısıtlarını kaldırma|küçük resimli simge|tık tuzağı başlık|veri aktarım kapasitesi
Bilişimde "Drone" ne demektir?|insansız uçan araç|kodu herkese açık yazılım|yedek kopya|diyezle başlayan konu etiketi
Bilişimde "Exoskeleton" ne demektir?|giyilebilen robotik iskelet|oyunda takılma ve gecikme|küçük resimli simge|sitenin alan adı
Bilişimde "Biyometri" ne demektir?|beden özellikleriyle kimlik doğrulama|ekranı parmakla akıtma|internette yayılan mizahi içerik|insanları kızdırmak için yazan kişi
İlk iPhone hangi yıla aittir?|2007|1991|2006|2010
YouTube hangi yıla aittir?|2005|2010|1993|1995
Facebook'un kuruluşu hangi yıla aittir?|2004|1991|2003|2001
Twitter hangi yıla aittir?|2006|2001|2008|2004
Instagram uygulaması hangi yıla aittir?|2010|2003|1980|1998
Windows 95 hangi yıla aittir?|1995|1994|1998|2022
Wikipedia'nın açılışı hangi yıla aittir?|2001|2006|1991|1998
İlk iPod hangi yıla aittir?|2001|2007|2011|1989
İlk iPad hangi yıla aittir?|2010|2001|1991|1972
İlk PlayStation hangi yıla aittir?|1994|1972|2011|2005
Game Boy hangi yıla aittir?|1989|1995|2011|2022
İlk Macintosh hangi yıla aittir?|1984|2022|1991|1998
Sony Walkman hangi yıla aittir?|1979|2009|1995|2004
Google'ın kuruluşu hangi yıla aittir?|1998|1991|1992|1980
Amazon'un kuruluşu hangi yıla aittir?|1994|1995|1989|2006
İlk SMS'in gönderilmesi hangi yıla aittir?|1992|2003|1993|1980
Bitcoin ağı hangi yıla aittir?|2009|2022|1972|1994
ChatGPT hangi yıla aittir?|2022|1995|2011|2008
Nokia 3310 hangi yıla aittir?|2000|1993|1994|1992
İlk Android telefon hangi yıla aittir?|2008|1980|2001|2000
Pac-Man hangi yıla aittir?|1980|1989|1972|2009
Pong hangi yıla aittir?|1972|2007|2022|2001
İlk web sitesi hangi yıla aittir?|1991|1972|2011|2003
Türkiye'nin internete bağlanması hangi yıla aittir?|1993|2022|2001|2010
Steam hangi yıla aittir?|2003|2009|1995|2001
Minecraft'ın tam sürümü hangi yıla aittir?|2011|2003|1972|2010
Walkman hangi şirketin ürünüdür?|Sony|Renault|Epic Games|Apple
Galaxy telefonlar hangi şirketin ürünüdür?|Samsung|Baykar|Meta|Renault
ThinkPad hangi şirketin ürünüdür?|Lenovo|iRobot|Kodak|Apple
Xbox hangi şirketin ürünüdür?|Microsoft|iRobot|Google|Nintendo
Switch hangi şirketin ürünüdür?|Nintendo|Togg|Qualcomm|Adobe
Android hangi şirketin ürünüdür?|Google|Baykar|Microsoft|İntel
Photoshop hangi şirketin ürünüdür?|Adobe|Renault|Sony|Togg
Kindle hangi şirketin ürünüdür?|Amazon|iRobot|Renault|Xiaomi
AirPods hangi şirketin ürünüdür?|Apple|Microsoft|Nintendo|Tesla
GeForce hangi şirketin ürünüdür?|Nvidia|Baykar|Apple|Anthropic
Ryzen hangi şirketin ürünüdür?|AMD|Adobe|Apple|Sony
Core i7 hangi şirketin ürünüdür?|İntel|Togg|Baykar|Qualcomm
Alexa hangi şirketin ürünüdür?|Amazon|Nvidia|İntel|Adobe
Siri hangi şirketin ürünüdür?|Apple|Nintendo|Anthropic|Amazon
Roomba hangi şirketin ürünüdür?|iRobot|Amazon|Epic Games|Apple
Messenger hangi şirketin ürünüdür?|Meta|Sega|Samsung|Amazon
Clio hangi şirketin ürünüdür?|Renault|Microsoft|Epic Games|Lenovo
Model 3 hangi şirketin ürünüdür?|Tesla|Baykar|Apple|Nintendo
Bayraktar TB2 hangi şirketin ürünüdür?|Baykar|Sega|Adobe|Kodak
Brownie fotoğraf makinesi hangi şirketin ürünüdür?|Kodak|Tesla|Nintendo|Sega
Snapdragon hangi şirketin ürünüdür?|Qualcomm|Sony|Tesla|Amazon
Redmi hangi şirketin ürünüdür?|Xiaomi|Microsoft|Apple|Lenovo
Super Mario hangi şirketin ürünüdür?|Nintendo|Meta|Fujifilm|Google
Instax hangi şirketin ürünüdür?|Fujifilm|Qualcomm|Sony|Meta
T10X hangi şirketin ürünüdür?|Togg|Lenovo|Sega|Nvidia
Excel hangi şirketin ürünüdür?|Microsoft|Baykar|iRobot|Kodak
ChatGPT hangi şirketin ürünüdür?|OpenAİ|Samsung|Apple|Xiaomi
Dreamcast hangi şirketin ürünüdür?|Sega|Qualcomm|Amazon|Fujifilm
Fortnite hangi şirketin ürünüdür?|Epic Games|Anthropic|Nintendo|Qualcomm
Claude hangi şirketin ürünüdür?|Anthropic|Apple|Sony|Nintendo
Barometre ne işe yarar?|hava basıncını ölçmeye|araçta aküyü şarj etmeye|elektrik üretmeye|denizaltından dışarıyı görmeye
Anemometre ne işe yarar?|rüzgâr hızını ölçmeye|küçük uzunlukları hassas ölçmeye|araçta aküyü şarj etmeye|gidilen yolu ölçmeye
Higrometre ne işe yarar?|nemi ölçmeye|gerilimi değiştirmeye|motor devrini ölçmeye|gidilen yolu ölçmeye
Altimetre ne işe yarar?|yüksekliği ölçmeye|nemi ölçmeye|elektrik üretmeye|sıcaklığı sabit tutmaya
Sismograf ne işe yarar?|depremi kaydetmeye|yüksekliği ölçmeye|hava basıncını ölçmeye|denizde konum bulmaya
Stetoskop ne işe yarar?|iç organları dinlemeye|nemi ölçmeye|ağ trafiğini yönlendirmeye|hava basıncını ölçmeye
Periskop ne işe yarar?|denizaltından dışarıyı görmeye|depremi kaydetmeye|radyasyonu ölçmeye|sesle su altını taramaya
Odometre ne işe yarar?|gidilen yolu ölçmeye|elektrik üretmeye|sıcaklığı sabit tutmaya|araçta aküyü şarj etmeye
Takometre ne işe yarar?|motor devrini ölçmeye|denizaltından dışarıyı görmeye|hava basıncını ölçmeye|basınçlı buharla mikrop öldürmeye
Geiger sayacı ne işe yarar?|radyasyonu ölçmeye|nemi ölçmeye|gidilen yolu ölçmeye|elektrik üretmeye
Kumpas ne işe yarar?|küçük uzunlukları hassas ölçmeye|yüksekliği ölçmeye|şifreli yayını çözmeye|nemi ölçmeye
Multimetre ne işe yarar?|elektriksel değerleri ölçmeye|motor devrini ölçmeye|yüksekliği ölçmeye|karışımı döndürerek ayırmaya
Jeneratör ne işe yarar?|elektrik üretmeye|yakıtla havayı karıştırmaya|rüzgâr hızını ölçmeye|sıcaklığı sabit tutmaya
Transformatör ne işe yarar?|gerilimi değiştirmeye|elektrik üretmeye|denizde konum bulmaya|küçük uzunlukları hassas ölçmeye
Termostat ne işe yarar?|sıcaklığı sabit tutmaya|egzoz gazını temizlemeye|yüksekliği ölçmeye|denizaltından dışarıyı görmeye
Karbüratör ne işe yarar?|yakıtla havayı karıştırmaya|depremi kaydetmeye|yüksekliği ölçmeye|nemi ölçmeye
Alternatör ne işe yarar?|araçta aküyü şarj etmeye|küçük uzunlukları hassas ölçmeye|şifreli yayını çözmeye|rüzgâr hızını ölçmeye
Sekstant ne işe yarar?|denizde konum bulmaya|depremi kaydetmeye|ağ trafiğini yönlendirmeye|elektriksel değerleri ölçmeye
Sonar ne işe yarar?|sesle su altını taramaya|egzoz gazını temizlemeye|internete bağlanmaya|denizde konum bulmaya
Dekoder ne işe yarar?|şifreli yayını çözmeye|sesle su altını taramaya|karışımı döndürerek ayırmaya|radyasyonu ölçmeye
Modem ne işe yarar?|internete bağlanmaya|karışımı döndürerek ayırmaya|sesle su altını taramaya|gidilen yolu ölçmeye
Router ne işe yarar?|ağ trafiğini yönlendirmeye|araçta aküyü şarj etmeye|iç organları dinlemeye|sıcaklığı sabit tutmaya
Katalitik konvertör ne işe yarar?|egzoz gazını temizlemeye|yüksekliği ölçmeye|yakıtla havayı karıştırmaya|motor devrini ölçmeye
Santrifüj ne işe yarar?|karışımı döndürerek ayırmaya|nemi ölçmeye|rüzgâr hızını ölçmeye|denizde konum bulmaya
Otoklav ne işe yarar?|basınçlı buharla mikrop öldürmeye|karışımı döndürerek ayırmaya|sıcaklığı sabit tutmaya|elektrik üretmeye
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
