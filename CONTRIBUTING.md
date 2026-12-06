# Katkıda bulunma rehberi

Özgürce İzle'ye katkı vermek istediğin için teşekkürler. Hata bildirmek, yeni bir kaynak (site)
eklemek, arayüzü iyileştirmek ya da belgeleri düzeltmek; hepsi katkıdır. Birleştirilen her Pull
Request'in sahibi [Contributors](https://github.com/zersjs/ozgurceizle/graphs/contributors)
sayfasında görünür.

## Kod yazmadan katkı

- **Hata bildir:** [Issues → New issue → Hata bildirimi](https://github.com/zersjs/ozgurceizle/issues/new/choose).
  Hangi film/dizi, hangi kaynak, hangi cihaz (Windows, macOS, Linux, Android telefon, Android TV) ve
  uygulama sürümünü (Güncelleme penceresinde ya da Releases sayfasında) yaz.
- **Öneri yap:** yeni özellik ya da eklenmesini istediğin bir site için "Öneri" şablonunu kullan.
- **Dene ve geri bildirim ver:** yeni sürümleri farklı cihazlarda denemek çok işe yarar.

## Kodla katkı: adım adım

1. Repo'yu **fork**'la (sağ üstteki *Fork* düğmesi).
2. Kendi kopyanı indir ve bir dal aç:
   ```sh
   git clone https://github.com/<kullanıcı-adın>/ozgurceizle.git
   cd ozgurceizle
   git checkout -b duzeltme/kisa-aciklama
   ```
3. Bağımlılıkları kur ve uygulamayı çalıştır (Node.js 22, Rust stable ve
   [Tauri ön koşulları](https://tauri.app/start/prerequisites/) gerekir):
   ```sh
   npm ci
   npx tauri dev
   ```
4. Değişikliğini yap, aşağıdaki kontrolleri çalıştır.
5. Commit'le ve kendi fork'una gönder:
   ```sh
   git commit -m "Kısa ve açıklayıcı bir mesaj"
   git push origin duzeltme/kisa-aciklama
   ```
6. GitHub'da **Pull Request** aç (hedef: `main`). Şablondaki kutuları doldur.
7. PR'da otomatik kontroller (`CI`) çalışır. Yeşil olunca proje sahibi inceler, gerekirse yorum
   yazar, sonra birleştirir. Sürüm çıkarmak proje sahibinin işidir; senin bir şey yapmana gerek yok.

## Arayüzü gerçek katalogla deneme

- `npm run tauri:dev` uygulamayı gerçek Rust arka ucuyla açar. Pencere açıkken arayüz değişiklikleri otomatik yansır. İlk derleme bağımlılıkları indirdiği için daha uzun sürer.
- `npm run dev` adresini doğrudan tarayıcıda açarsan örnek katalog görünür. Bunu yerleşim kontrolü için kullan; kaynak, afiş ve oynatma doğrulamasını Tauri penceresinde yap.
- Telefonda Android uygulaması için `npm run tauri -- android dev` kullan. Android TV'de veya emülatörde kumandayla sekmeler arasında dolaş, **Ara** sekmesinden bir başlık ara ve geri dön. Tarayıcıdaki `?tv` TV yerleşimini gösterir ama gerçek kumanda ve oynatma testinin yerini tutmaz.
- PR öncesi masaüstünde aramayı ve filtreleri, telefonda dar ekranda menüyü, TV'de kumandayla odağı ayrı ayrı kontrol et.

### Android'de mevcut kuruluma dokunmadan test

TV'deki APK farklı bir anahtarla imzalanmışsa uygulamayı kaldırma. PowerShell'de ayrı test paketi üret:

```powershell
$env:OZGURCEIZLE_SIDE_BY_SIDE = '1'
$env:CARGO_PROFILE_DEV_STRIP = 'debuginfo'
npm run tauri -- android build --debug --target armv7 --apk
Remove-Item Env:OZGURCEIZLE_SIDE_BY_SIDE, Env:CARGO_PROFILE_DEV_STRIP
```

Kurulumdan önce `aapt dump badging <apk>` çıktısında `com.ozgurceizle.app.dev` ve TV'nin ABI'sini doğrula. Bu paket ayrı uygulama verisi kullanır; mevcut kurulumun ayarlarını taşımaz. x86_64 telefon emülatörü için `--target x86_64` kullan. Normal sürüm için bu ortam değişkenini ayarlama.

Performans karşılaştırmalarında aynı cihaz, ağ ve içerikle üç tekrar yapıp medyanı kaydet. `adb shell am start -W -S -n com.ozgurceizle.app.dev/com.ozgurceizle.app.MainActivity` çıktısındaki `TotalTime` Activity açılışıdır; ilk katalog kartını ve ilk video karesini ayrı ölç. İlk kurulum ile önbellek doluyken açılışı birbirine karıştırma. Emülatör ve tarayıcı sonuçlarını fiziksel cihaz sonuçlarından ayrı yaz.

İlk kareyi ölçerken oynatma yolunu da kaydet. WebView'de kumanda OK `keydown` olayından `<video>` üzerindeki ilk `requestVideoFrameCallback` çağrısına kadar geçen süreyi ölç; `presentedFrames` birden büyükse bunun ilk gözlenen kare olduğunu belirt. Yerel Android debug oynatıcıda `adb logcat -s OzgurceizlePerf:I '*:S'` çıktısındaki `First video frame` kaydı yalnızca oynatıcı oluşturulduktan sonraki süreyi verir. WebView oynatmasında bu log beklenmez; Activity odağı veya `readyState` tek başına ilk kare kanıtı değildir.

## PR göndermeden önce

```sh
npm run typecheck                           # TypeScript
cd src-tauri && cargo fmt && cargo clippy   # Rust biçim ve uyarılar
cargo test                                  # varsa testler
```

- Bir PR tek bir işi yapsın (bir hata düzeltmesi ya da bir özellik). Küçük PR'lar daha hızlı birleşir.
- Arayüzde [Astryx](https://astryx.atmeta.com/) bileşenlerini kullan; özel CSS ekleme
  (oynatıcı `web/src/player/` kendi CSS modüllerini kullanır, o bir istisna).
- Arayüz değiştirdiysen PR'a ekran görüntüsü ekle; TV arayüzünü `?tv` ile masaüstünde deneyebilirsin.
- Gizli anahtar, şifre, kişisel bilgi ya da derlenmiş dosya (`.apk`, `.exe`, `target/`) commit'leme.

## Yeni bir kaynak (site) eklemek

1. `src-tauri/src/providers/` altına `siteadi.rs` ekle ve `MediaProvider` trait'ini uygula
   (`search`, `get_popular`, `get_details`, `extract_stream`). Benzer bir sağlayıcıyı örnek al.
2. `providers/mod.rs` içinde modülü tanıt, `aggregator.rs` içindeki sağlayıcı listesine ekle.
3. Oynatmayı test et:
   ```sh
   cd src-tauri
   cargo run --release --example massprobe -- 10 5 out.json                       # sağlayıcı bazında
   cargo run --release --example massprobe -- 0 0 out.json user "Film adı"        # arama ile
   ```
   PR açıklamasına kaç içeriğin oynadığını yaz.

## Proje yapısı

```
src-tauri/src/
  aggregator.rs   arama, birleştirme, kaynak doğrulama
  providers/      site başına kazıyıcılar
  proxy.rs        yerel akış / altyazı / görsel vekili (segment ön-indirme)
  dns.rs          DNS-over-HTTPS çözücü
  lib.rs          Tauri komutları, güncelleme kontrolü
web/src/
  App.tsx         masaüstü ve telefon arayüzü
  TvApp.tsx       Android TV arayüzü, tv.ts kumanda gezintisi
  SourcePicker.tsx, UpdateNotice.tsx, player/
```

## Davranış

Saygılı ve yapıcı ol. Kişisel saldırı, taciz ya da ayrımcılık içeren katkılar kabul edilmez.

Katkıların [MIT lisansı](LICENSE) altında yayınlanır.
