# Fork çalışma listesi

Önce gerçek cihazlarda akıcılık ve güvenilir oynatma. Bir iş, ilgili kullanıcı akışı ve testler doğrulanmadan tamamlanmış sayılmaz. Her sürüm öncesinde Beko TV ve bir telefonda aynı performans kontrolü tekrarlanır; emülatör ölçümleri ayrı tutulur.

## Uygulama sırası

### Temel deneyim
- [ ] 01 — TV ve telefon açılış, afiş, gezinme ve ilk görüntü ölçümü; performans iyileştirmesi.
- [x] 02 — TV kumandası: kart odağını geri yükle ve son aramalara erişim sağla.
- [x] 03 — TV okunabilirliği ve belirgin odak.
- [ ] 04 — Telefonda daha kısa gezinme; geri dönünce arama ve kaydırma konumunu koru.
- [x] 05 — Yavaş bağlantıda son başarılı kataloğu göster.
- [x] 06 — Telefon veri tasarrufu (afiş ve video).

### Oynatma
- [ ] 07 — Oynatma hatasında aynı bölüm ve dakika ile başka kaynak dene.
- [ ] 08 — Bağlantı gelince aynı konumdan devam et.
- [ ] 09 — Önizlenebilir kaynak hata raporu.
- [ ] 10 — TV ve telefonda ayrı kaynak sırası, gizleme ve sıfırlama.
- [ ] 11 — Ekran okuyucuyla erişilebilir oynatıcı.
- [ ] 12 — Oynatmadan önce varsa kaynak dil bilgisi.
- [ ] 13 — Ses ve altyazı tercihlerini hatırla.
- [ ] 14 — Altyazı gecikmesi ayarı.
- [ ] 15 — Telefonda oynatıcı ekran kilidi.
- [ ] 16 — Kumandada basılı tutarak hızlı sarma.
- [ ] 17 — 10 saniye geri sar ve altyazıyı geçici aç.

### Arama ve dizi takibi
- [ ] 18 — Arama sonuçlarında aynı yapımı birleştir; farklı yapımları ayrı tut.
- [ ] 19 — Türkçe karakter ve yazım hatası toleranslı arama.
- [ ] 20 — Aramadan doğrudan bölüm açma.
- [ ] 21 — Devam et listesini düzenleme ve izlendi işaretleme.
- [ ] 22 — Takip edilen dizilerde yeni bölüm rozeti.
- [ ] 23 — İzlenmeyen bölüm görsellerini ve özetlerini gizleme.
- [ ] 24 — İptal edilebilir sonraki bölüm geri sayımı.
- [ ] 25 — Uyku zamanlayıcısı; otomatik bölüm geçişine üstün gelir.
- [ ] 26 — Doğrulanmış zaman bilgisiyle jenerik atlama.

### Canlı TV
- [ ] 27 — Son iki kanal arasında tek tuşla geçiş.
- [ ] 28 — Favori kanal sıralama.
- [ ] 29 — Yayın rehberinde Şimdi / Sırada.
- [ ] 30 — Yayın rehberinden program hatırlatıcısı.
- [ ] 31 — TV açılış ekranı seçimi.

### Profiller ve cihazlar arası kullanım
- [ ] 32 — Listeler, geçmiş ve tercihlerin yedekleme ve geri yüklemesi.
- [ ] 33 — Ayrı izleyici profilleri.
- [ ] 34 — Telefon ve TV arasında kaldığın yerden devam etme.
- [ ] 35 — Telefondan seçilen içeriği eşleştirilmiş TV’de açma.
- [ ] 36 — TV’de QR ile eşleşip telefondan arama yazma.
- [ ] 37 — Desteklenen telefonlarda küçük pencerede oynatma (PiP).

## Test günlüğü

### İlk ölçüm — Beko Android TV

- Android 11, 1920 × 1080; mevcut paket `com.ozgurceizle.app`, sürüm `1.12.0`, ABI `armeabi-v7a`. Telefona bağlı bir ADB cihazı görülmedi.
- `adb shell am start -W -S -n com.ozgurceizle.app/.MainActivity`: `LaunchState: COLD`, `TotalTime` 1114 / 1131 / 479 ms (medyan 1114 ms). Bu Activity başlangıç ölçümüdür, katalog hazır süresi değildir; ilk UI dökümünde `Açılıyor…` görünüyordu.
- Mevcut sürümde katalog ve kumandayla **Filmler** odağı görüldü. Yerel `PlayerActivity` açıldı; ilk video karesi doğrulanmadı.
- ARMv7 debug APK derlendi. İmzası kurulu sürümle farklı; Android yerinde güncellemeyi reddetti. Mevcut uygulama kaldırılmadı veya verileri silinmedi. Ayrı paketle test için `CONTRIBUTING.md` adımlarını izle.
- TV odak taramasında kart kutuları yön tuşu başına bir kez ölçülüyor; iç içe öğeler için tüm çiftler karşılaştırılmıyor. Telefon genişliğinde arama/katalog ızgarasının ilk kart limiti 60 yerine 30. Bunlar henüz cihazda ölçülmüş hız kazanımları değil.
- Gerçek Tauri arka ucuyla 390 px dokunma simülasyonunda **The Mentalist** araması, filtre açma ve yatay taşma olmaması doğrulandı. Bu bir fiziksel telefon testi değildir.
- Masaüstünde gerçek Tauri arka ucuyla TV simülasyonu: sekmeler kumanda tuşlarıyla geçildi; **The Mentalist** sonucunda uzun OK ile detay açıldı, geri dönüşte odak aynı karta geldi ve **Son aramalar** üzerinden arama yeniden çalıştı. Fiziksel TV doğrulaması bekliyor.
- Test paketi `com.ozgurceizle.app.dev` doğrulandı. İki mimarili debug APK 560 MB ve Beko'da 479 MB boş alan vardı (`INSTALL_FAILED_INSUFFICIENT_STORAGE`). Kullanıcı verisi silinmeden daha küçük bir ARMv7 test paketi hazırlanıyor.
- 390 px Tauri dokunma simülasyonunda üst çubukta **Ana sayfa**, **Ara**, **Listelerim** göründü; detay akışından sonra arama metni korundu. Kaydırma konumu ve fiziksel telefon doğrulaması bekliyor.
- Android 14 x86_64 telefon emülatöründe test paketi kuruldu. İlk iki `am start -W` denemesi zaman aşımına uğradı; üçüncüsü 5010 ms sürdü. Android daha sonra MainActivity odak olayında 5004 ms bekleyerek ANR bildirdi. Bu sonuç fiziksel telefon performansı olarak yorumlanmamalı; daha küçük yapı ile yeniden dene.
- Tek mimarili 268 MB ARMv7 test paketi Beko'ya kuruldu; asıl uygulama da kurulu kaldı. Activity soğuk açılışı 9618 / 3207 / 4521 ms (medyan 4521 ms); sonraki deneme 2924 ms. Ayrı paket ve debug yapı nedeniyle bunlar doğrudan sürüm performansı karşılaştırması değildir. WebView'de gerçek Tauri, TV düzeni, 96 kart ve 12 yüklenmiş görsel görüldü.
- Gerçek katalogla Tauri yeniden yükleme testinde kayıtlı kartlar yeni katalog yazımından 339 ms önce göründü (tek masaüstü denemesi, cihaz performans iddiası değil). Kayıtlı yerel proxy adresleri bir sonraki oturumda kullanılmıyor.
- Fiziksel Beko testinde yukarı yönünde odak, uygulama kabuğunun erişilebilirlik atlama bağlantısına gitti. Bağlantı Tab ile erişilebilir kalırken TV yön tuşlarının adaylarından çıkarıldı. Oynatıcıya debug ilk kare ölçümü eklendi.
- İlk 268 MB test paketi güncellemesinde geçici alan yetmedi. Sonraki ARMv7 `.dev` güncellemesi başarılı oldu; asıl paketin `lastUpdateTime` değeri `2026-12-05 02:13:32` olarak kaldı. Yeni yapıda `am start -W` soğuk Activity açılışları 7536 / 5045 / 3614 ms (medyan 5045 ms); ilk UI dökümü hâlâ `Açılıyor…` gösterdi. Sonraki WebView kontrolünde gerçek Tauri, TV düzeni ve 277 kart görüldü; katalog hazır süresi ölçülmedi. Yerel kitaplık 47.394.944 bayta inmesine rağmen APK dosyasının toplamı 267.899.266 bayt olarak raporlandı; paket boyutu küçüldü denemez. ZIP kayıtları arasında yaklaşık 210 MB boşluk ölçüldü; paket boyutu karşılaştırması için temiz Gradle paketlemesi gerekir. TV'deki `base.apk` ile yerel APK'nın SHA-256 değeri eşleşti (`06a46111ae2bc75f5c1d7a6dc7f321f2d2c30f96f7094712f781f7d61a04e727`).
- Fiziksel Beko'da gerçek **The Mentalist** sonucunda kumanda OK ile `PlayerActivity` gözlendi (~14,4 sn, cihaz sorguları dahil). Bu denemede 65 sn içinde `First video frame` kaydı gelmedi; ilk kare doğrulanmadı. Geri tuşuyla iki arama kartına dönüldü. Yeni ölçüm yapısında aynı akış ile resmî bir canlı kanal veya NASA içeriği ayrı denenmeli.
- Fiziksel Beko'da **ATV** canlı yayını WebView oynatıcısında doğrulandı: 1920 × 1080, `readyState=4`, hata yok; iki örnekte oynatma zamanı 2723,33 → 2724,93 sn, video kare sayacı 1836 → 1876. İlk ölçüm betiği yalnızca yerel `PlayerActivity` logunu beklediği için yanlış negatif verdi. Bu ilk kontrol oynatmanın sürdüğünü kanıtladı.
- Aynı ARMv7 `.dev` yapısında **ATV** için üç tekrar: ADB kumanda OK olayı WebView’e ulaştıktan sonra ilk gözlenen video karesi 6092 / 6625 / 5453 ms (medyan **6092 ms**, 1920 × 1080). Ölçüm `requestVideoFrameCallback` ile alındı; kare sayaçları sırasıyla 2 / 1 / 1. Bu ölçüm, uygulama açıkken kanalın yeniden başlatılması içindir; soğuk uygulama açılışı, yerel oynatıcı veya önceki sürüm ile karşılaştırma değildir.
- Beko ARMv7 `.dev` kumanda testi: ADB yön tuşuyla `home → movie → series → anime → live → search` doğrulandı. **The Mentalist** gerçek katalogda iki kart döndürdü. Android klavyesi açıkken Aşağı klavyede kaldı; Geri ile klavyeyi kapattıktan sonra Aşağı karta geçti. Uzun OK (WebView tuş olayıyla) detay açtı; ADB Geri ile tam aynı kart adresine odak döndü. **Son aramalar** girdisi ADB OK ile aynı gerçek sonucu yeniden getirdi.
- Görev 03 öncesi Beko ekran görüntüsü (1920 × 1080): gerçek **The Mentalist** kartına ADB Aşağı ile odaklanınca beyaz çerçeve göründü (4 CSS px, cihaz ölçeği 2×, kart ölçeği 1,06). Aynı görüntüde üst çubukta **Canlı TV** ve **Ara** etiketleri kırpılıyordu. WebView görünürlük denetimi de altı etiketten yalnızca ilk dördünün bütünüyle görünür olduğunu doğruladı. Düzeltme: TV sekmelerine ayrı satır.
- Görev 03 sonrası aynı Beko’da ARMv7 `.dev` APK başarıyla güncellendi (SHA‑256 `72fd998c2fc75b2f4fa07cce73bef94e2f7f606f31d56816a2f667edaf52772c`). Asıl paket `lastUpdateTime=2026-12-05 02:13:32` olarak kaldı. Aynı görünürlük denetimi şimdi **6/6** etiketi tam görünür buldu. ADB Sağ ile tüm sekmeler gezildi; OK ile **Ara** açıldı. Son aramalardan **The Mentalist** tekrar arandı; klavye Geri ile kapatıldıktan sonra Aşağı karta odaklandı. Fiziksel TV ekran yakalamalarında sekme ve gerçek sonuç kartının beyaz odak çerçevesi görüldü. TypeScript, web derlemesi ve `git diff --check` geçti; Astryx 14 geçer / 2 uyarı / 0 hata.

### Android telefon emülatörü — Android 14, x86_64

- Güncel `com.ozgurceizle.app.dev` APK’sı başarıyla güncellendi (77.970.329 bayt, SHA‑256 `bdfda85a55cdb1b6e745c9268b5baf098fa44cd432749f428c666d596ffad2fc`). APK’daki x86_64 kitaplık güncel derleme çıktısıyla aynı. WebView 113.0.5672.136.
- Üç soğuk Activity açılışı başarılı: **1816 / 2306 / 1412 ms** (`TotalTime`, medyan **1816 ms**). 32 kartın bulunduğu telefon düzeni her denemede gözlendi: WebView gezinme başlangıcından **8427 / 1991 / 1759 ms**, ADB çağrısının başlangıcından **18285 / 4861 / 3770 ms**. Bunlar ilk gözlem süreleri; DevTools bağlanma ve sorgu gecikmesi içerir. İlk kurulum değil; `.dev` verisi korunarak güncellendi.
- Üç deneme sırasında yeni uygulama ANR kaydı yoktu. Sonraki pencere kontrolünde emülatörün `com.android.systemui` ANR uyarısı görüldü; uygulama ANR’siyle aynı şey değildir. Önceki emülatör koşusu farklı paketle yapıldığı için bu sonuçlar tek başına hız kazanımı kanıtı değildir. Fiziksel telefon hâlâ doğrulanmadı.
- ATV oynatma denemesi, emülatörün 393 CSS px genişliğinde menü düğmesi ekran dışında kaldığı için kanala ulaşamadı. DOM ölçümü: menü düğmesi x=610–642; menü kapalıyken üst çubuğun liste açılır menüsüne ait 240 px genişliğindeki öğe yatay yer kaplıyordu. Bu yüzden yalnızca sayfanın `scrollWidth` değerini ölçmek yeterli değil. Mobil kısayolları sadeleştiren `327e01b` yapısı kuruldu (x86_64 APK SHA‑256 `ca81c8d2d0288578b8a8511b6bd7e46b0cb0606395c9df1e4a0a2606f1a9f70f`). `elementFromPoint` bu kez menü için ekran içinde x=369, y=24 noktasını doğruladı. Üç soğuk Activity açılışı 2973 / 2104 / 3021 ms; ilk kart gözlemi ADB çağrısından 6288 / 5773 / 6126 ms. Emülatör süreç süresi dolunca bağlantı kesildi; bu koşuda menüden kanal seçimi, ilk kare ve son ANR kontrolü tamamlanmadı.

- Aynı APK yeniden başlatılan emülatörde **Listelerim** kısayoluyla liste bölümünü açtı. Bu koşuda yeni uygulama ANR’si görüldü: ilk pencere odak olayı 5006 ms bekledi. Android DropBox izinde ana iş parçacığı Wry üzerinden `WebView.<init>` ve Chromium `BrowserStartupControllerImpl` içindeydi. Bu bulgu açılışta WebView’i işaret eder; liste kısayolunun ANR’ye neden olduğunu göstermez. Test paketi verileri silinmeden yeniden açıldı; sonraki Activity gösterimi 2454 ms sürdü ve katalog geri geldi.

- Uygulama açıkken emülatörde menü → Canlı TV → **ATV** akışı tamamlandı ve yeni ANR gözlenmedi. Video 1920 × 1080 olarak tanındı; oynatma zamanı 6,36 → 8,02 sn ilerledi, fakat kare sayacı iki örnekte de 0 kaldı ve 55 sn içinde `requestVideoFrameCallback` alınmadı. İlk video karesi doğrulanmadı; bu sonuç Beko’da doğrulanan ATV oynatmasından ayrı. Aşağıdaki host GPU denemesi grafik modu karşılaştırmasıdır.
- Aynı x86_64 APK, Android 14 emülatörü `-gpu host` (NVIDIA GTX 1060, GLES 3.1, WebView 113.0.5672.136) ile denendi. APK SHA‑256 aynıydı. Activity açılışları **7651 / 1699 / 1270 ms** (medyan **1699 ms**); 32 kart gözlemi ADB başlangıcından **27338 / 4282 / 4240 ms**, WebView performans zamanından 5964 / 2028 / 1922 ms. Bu koşuda da yeni ANR oluştu: FocusEvent beklemesi **5003 ms**. ATV videosu 1920×1080 ve `readyState=4` idi, oynatma zamanı 13,69 → 15,20 sn ilerledi; iki örnekte kare sayacı **0**, 55 sn içinde `requestVideoFrameCallback` yoktu. Grafik modu değiştirmek ilk kare sorununu çözmedi; emülatör WebView/codec sonucu olarak kaydedildi. Fiziksel telefon testi hâlâ yok.
- 393 CSS px emülatöründe Ana sayfa kısayolu kullanıldı. Gerçek **Dar Alanda Kısa Paslaşmalar** detayını açıp kapattıktan sonra katalog kaydırma konumu değişmedi (`scrollTop`: 288,73 → 288,73). Ayrı dokunma koşusunda **Ara → The Mentalist → gerçek sonuç detayı → geri** tamamlandı; arama kutusunda aynı metin ve sonuç kartı kaldı (`PHONE_SEARCH_RETURN`, 393 CSS px). Kısayollar, katalog kaydırma konumu ve arama dönüşü emülatörde doğrulandı; görev 04 fiziksel telefon kontrolü için açık.

- Görev 05: Android emülatöründe 2500 ms ağ gecikmesi ve EDGE hız sınırı altında sayfa yenilendi. WebView gezinmesinden **1267 ms** sonra **32 kart** gözlendi; hepsi önceden kaydedilmiş 600 öğelik gerçek katalogdaydı ve `savedAt` henüz değişmemişti. Önbellekte eski localhost afiş adresi yoktu (`stalePosters=0`). Ağ ayarları geri alındı (`OK OK`). Bu, masaüstü Tauri önbellek testiyle birlikte akışı doğrular; fiziksel telefon performans ölçümü değildir.

- Görev 06 — katalog, yerel oynatıcı ve ilk HLS denemeleri: Android telefon ayarlarında varsayılanı kapalı veri tasarrufu; katalog kartı/vitrin görsellerini atlar, yerel oynatıcıya 480p tercihi iletir, WebView hls.js yolunda uygun kaliteyi seçer ve daha kısa tampon kullanır. Tek kalite sunan kaynak küçültülemez; Rust proxy ön okuması bu değişiklikte aynı. TypeScript, web derlemesi ve Astryx (14 geçer / 2 uyarı / 0 hata) geçti. Kalite seçiminde 4 birim testi geçti. Aynı Android 14 x86_64 `.dev` APK’sında (`0692e4a9ea9bb0fdbf05df71121a87dfdd13726b7e195e463cf071a81a4d1fec`) ayar arayüzünden açık/kapalı değiştirildi ve sayfa yenilendi. Gerçek katalog iki koşulda da 32 kart gösterdi; kart görsel öğeleri **32 → 0**, kısa gözlem penceresinde kaydedilen `img` kaynak girişleri **2 → 0**. Bu sayılar toplam bayt ölçümü değildir. Tekrarda katalog yine 32 → 32 kart, 32 → 0 görsel öğesi ve `img` kaynak girişleri 5 → 0 verdi. Aynı **ATV** yayınında video iki koşulda da 1920 × 1080 olarak tanındı, saat ilerledi ancak gözlenen kare sayısı 0 kaldı. Bu yayınla çözünürlük düşüşü veya video bayt kazancı doğrulanmadı. Red Bull TV’nin resmî HLS manifestinde 180p / 240p / 360p / 540p / 720p / 1080p bulundu. Uygulamadaki Red Bull TV açık/kapalı denemesinde kanal kartına dokunuldu, ancak iki koşulda da 35 sn içinde video boyutu ile ilerleyen oynatma saati birlikte gözlenmedi. Bu koşu seçilen kaliteyi veya ilk kareyi doğrulamadı. DW English’in resmî manifesti 270p / 360p / 540p / 720p / 1080p sundu. Android emülatöründeki uygulama açık ve kapalı koşulların ikisinde de 35 sn içinde ilk kare vermedi (`requestVideoFrameCallback`: yok; `readyState=0`, `MediaError.code=4`, boyut 0 × 0). Oynatıcı video dosyasını açamadığını bildirdi; bu sonuç kalite seçimini ölçmez. NASA+ ana manifesti aynı 720p çözünürlükte üç farklı bit hızı sundu, ancak uygulamanın kanal kartı iki koşulda da 50 sn içinde erişilebilir olmadı ve video öğesi oluşmadı. Bu bir oynatma hatası veya kalite karşılaştırması değildir. Geçici IPTV listesiyle TRT-1 resmî HLS manifesti denendi. Manifestte 360p / 480p / 720p / 1080p / 1440p varyantları ve 360p/720p segmentleri yerel olarak doğrulandı. Emülatör uygulamasında liste kartına erişim ve tıklama iki koşulda da doğrulandı (`clickObserved=true`), ancak veri tasarrufu kapalı ve açıkken 35 sn içinde ilk kare alınmadı; video `0×0`, `readyState=0`, `MediaError.code=4` oldu. Proxy manifest isteği ilk denemede 200 döndü, sonraki isteklerde uygulama oynatıcısı açamadı uyarısı verdi. Geçici `Oz Data Saver Probe` listesi test sonunda kaldırıldı. Bloomberg’in resmî 272p / 360p / 540p / 720p yayını da aynı emülatör APK’sında denendi. Her iki koşulda DevTools ağ kaydında ana manifest için HTTP 206 ve `net::ERR_ABORTED` görüldü; alt oynatma listesi ve segment isteği, seçili çözünürlük veya ilk kare gözlenmedi. Uygulama günlüğü önce HLS yükleme hatasını, sonra dosya kipine geçişteki hatayı gösterdi. 206 tek başına kök nedeni kanıtlamaz. Geçici liste kaldırıldı. Bu nedenle WebView HLS kalite seçimi ve ilk kare karşılaştırması tahmin edilmedi; İlk HTML medya hatası, MSE desteği ve manifest gövdesi dosya geri dönüşünden ayrı ölçüldü; düzeltmenin sonucu aşağıda. Yerel Android denemeleri henüz oynatma kanıtı üretmedi: ilk DevTools denemesi nesne serileştirme hatası, ikinci deneme detay sonrası Ana sayfa düğmesinde zaman aşımı verdi. Temiz WebView gezinmesiyle üçüncü denemede film detayına ve Oynat düğmesine ulaşıldı, ancak köprü çağrısı gözlenmedi. Kod akışı film düğmesinden sonra kaynak seçimi gerektiriyor; test artık **Önerilen kaynakla hemen izle** adımını da içeriyor. Bunlar yerel oynatma hatası olarak sayılmadı. Kaynak seçimi eklendikten sonra kapalı koşulda gerçek **Dar Alanda Kısa Paslaşmalar** için tek kaynak, köprüde `maxHeight=720`, `PlayerActivity` ve oluşturulmadan **2934 ms** sonra ExoPlayer ilk kare kaydı doğrulandı. Ardından Android’in `ImmersiveModeConfirmation` penceresi dokunmayı engelledi; emülatörde **Got it** ile kapatılıp açık koşul ayrı başlatıldı. Veri tasarrufu açıkken aynı içerik yine tek kaynakla `maxHeight=480`, `PlayerActivity` ve ilk kare **2584 ms** verdi; kapalı karşılığı `maxHeight=720`, **2934 ms** idi. Bu, ExoPlayer köprüsünün ayarı taşıdığını ve oynatmanın devam ettiğini doğrular; tek kaynaklı içerik çözünürlük düşüşünü kanıtlamaz. İlk HLS denemelerindeki engel, aşağıdaki Bloomberg doğrulamasında giderildi.

- Görev 06 — Bloomberg WebView doğrulaması: aynı Android 14 x86_64 `.dev` APK’sında (`6170100b24259034d90718dde5ac5a6c8d3c7f09deca2b57f9852e85adda5936`) gerçek kullanıcı akışında kanal kartı tıklandı. Medya hatası taşımayan olaylar artık HLS isteğini iptal eden kip değişikliğine yol açmıyor; MSE kurtarması hls.js’de. Düzeltmeden önce iki koşulda da alt liste ve ilk kare yoktu. Düzeltmeyle iki koşulda da ana ve seçili alt liste HTTP 200; kapalı **1280×720, 5978 ms**, açık **640×360, 4551 ms** (`requestVideoFrameCallback`, kart tıklamasından ilk sunulan kareye, koşul başına bir ölçüm). İki koşulda da oynatıcı `readyState=4` ve medya hatası yok; geçici IPTV listesi kaldırıldı. Bu koşu eşit süreli video bayt ölçümü veya genel hız kazancı değildir. TypeScript, Android APK derlemesi, 4 kalite testi, Astryx (14 geçer / 2 uyarı / 0 hata) ve `git diff --check` geçti. Telefon akışı emülatörde doğrulandı. Fiziksel Beko Android 11 ARMv7 `.dev` APK’sında (`b156f22a3bd13e334faefdfd3b541930427f91e4f98b3320f689ce3dfc3c6ca5`) aynı ATV WebView ölçümü, kumanda OK → ilk kare: **10111 / 11372 / 10883 ms** (medyan **10883 ms**, üçünde de 1920×1080 ve en az bir kare). Önceki `.dev` koşusunun medyanı **6092 ms** idi; farklı oturumlardaki **+4791 ms** fark ağ/yayın etkisinden ayrıştırılmadı. Oynatma 3/3 çalıştı, ancak açılışta regresyon olmadığı söylenemez. Aynı Beko ve ATV yayınıyla yakın zamanlı, aynı imzalı iki `.dev` APK A/B testi tamamlandı. Önceki `77072b9` medyanı **6943 ms** (7909 / 6943 / 6884); güncel `ce4911d` medyanı **6840 ms** (10593 / 6840 / 5237). Her iki sürümde 3/3 deneme 1920×1080 ilk kare verdi. Medyan farkı **−103 ms** (yaklaşık −%1,5), yani anlamlı regresyon kanıtı yok; tekil güncel 10593 ms denemesi değişkenliği gösteriyor. Test sonunda güncel `.dev` paketi kuruldu. Orijinal paketin `lastUpdateTime=2026-12-05 02:13:32` kaldı. Görev 06’nın WebView ve native emülatör doğrulaması, Beko ATV regresyon kontrolü ve roadmap kayıtları tamamlandı; fiziksel telefon ve eşit pencereli toplam bayt ölçümü bilinen yayın öncesi sınırlamalardır. Fiziksel telefon ve eşit pencereli bayt doğrulaması yayın öncesi tekrar listesinde.

- Sırada 07: aynı gerçek bölümde birinci kaynak oynarken denetimli hata oluştur; yedek kaynak açıldığında bölüm kimliğini ve geri yüklenen saniyeyi WebView ve Media3’te ayrı doğrula. Kod incelemesinde her iki yolda da kaynak geçişi bulundu; hata anındaki konumun korunması henüz cihazda ölçülmedi.

### Ortak kontroller

- Son doğrulama: TypeScript, web derlemesi ve Rust tüm hedef kontrolü geçti; Astryx 14 geçer / 2 uyarı / 0 hata, Rust kitaplık testleri 111 geçti / 0 hata / 3 atlandı. Telefon genişliğinde ekran dışındaki afiş sorguları daha yakına kadar erteleniyor; cihaz performans iddiası için ölçüm bekliyor.
