# Loopcade Kit

[v1.0.0 indir](https://github.com/Zeatrex01/loopcade-kit/archive/refs/tags/v1.0.0.zip) · [Yol haritası](ROADMAP.md#tr) · [English](README.md)

[Loopcade](https://loopcade.games), oyunları tarayıcıdan açıp oynayabildiğin bir platform. Skor destekleyen oyunlarda diğer oyuncularla yarışabilirsin. Geliştirici olarak oyununu kendi bilgisayarında hazırlayıp web paketi olarak incelemeye gönderebilirsin.

**Kit** ile birlikte oynanabilir bir TypeScript örneği, modüler 2D motor ve SDK 1.5.1 gelir. Kendi kod editörünü kullanabilir veya [START.md](START.md) dosyasını bir kodlama ajanına verebilirsin.

- **Yeni oyun** için aşağıdaki örneği ayrı klasörde aç.
- **Hazır oyun** için [SDK bağlantısını kur](#oyunum-zaten-var). Motorunu ve kontrollerini koru.

## Fikrim var, ilk turu nasıl oynarım?

Node.js 22.15 veya daha yeni bir sürüm kur. Kit ZIP’ini yeni bir klasöre aç. Terminali `package.json` dosyasının olduğu klasörde aç. İlk kurulum için internet gerekir.

```sh
npm ci
npm run dev
```

Terminalde çıkan yerel adresi aç. Paw Dash oyununu başlatmak için ekrana dokun. Balık toplamak için sağa veya sola dokunarak şerit değiştir. Klavyede yön tuşlarını kullanabilirsin. Bir kutuya çarpınca sonuç ekranında yeniden başlatmayı dene.

İlk değişiklik için `src/game/config.ts` içinde `startSpeed` değerini 420’den 320’ye indir. Yeni bir turda hızı karşılaştır. Oyunun kuralları `src/game/`, ortak 2D parçaları `src/engine/` altında. Kendi oyununa geçerken örnek kimliğini, görselleri ve oyun bilgilerini değiştir.

## Oyunum zaten var

1. Oyunun bir kopyasını al. Kit’i ayrı bir klasöre aç. Şablonu oyunun üzerine kopyalama.
2. Mevcut motoru, kontrolleri, oyun kimliğini ve kayıt anahtarlarını koru. SDK bağlantısı için [örneği](INTEGRATION.md) ve [SDK kılavuzunu](SDK.md) kullan.
3. İstersen Kit klasöründe `npm ci` ardından `npm run architecture -- --src "../oyunum/src"` çalıştır. Bu araç JavaScript ve TypeScript kaynaklarını okur. Oyunu çalıştırmaz, değiştirmez veya puanlamaz.
4. Oyunda kayıt varsa eski bir kaydı ve yeni bir turu kopya üzerinde dene. Daha eski bir SDK kullanıyorsan [geçiş notlarına](SDK.md) bak.

## Paket almak

| İhtiyaç | Komut | Çıktı |
| --- | --- | --- |
| Web | `npm run build` | `dist/` |
| Çevrimdışı | `npm run build:offline` | `dist-offline/` |
| Paylaşılan kitaplıkları yerel pakete katmak | `npm run build:standalone` | `dist/` |

Yalnız seçtiğin çıktı klasörünün içini sıkıştır. `index.html` ve `loopcade.json` ZIP’in kökünde olmalı. Kaynak deposunu veya Kit ZIP’ini oyun olarak yükleme. Siteye yükleme ve inceleme için ayrı yetki gerekir.

## İsteğe bağlı kontroller

- [Animasyon ve görsel araçları](ART.md) ile yerel katalogda ara, iskeletleri karşılaştır veya hazır kare dizilerini oynat.
- [Oyun Koruması](PROTECTION.md) için `npm run protection -- dist --save web-1` ile paket ve dosya özetlerini yerel bir rapora kaydet. Raporu oyuna ekleme.
- `npm run rules` yerel paket kurallarını gösterir. `npm run check` web paketini kontrol eder.
- İlk dokunuşu denemek için `npx playwright install chromium`, `npm run build` ve `npm run qa -- dist` çalıştır.
- Android için [USB kılavuzunu](DEVICE.md) izle. Tarayıcı benzetimi fiziksel telefon ölçümü yerine geçmez.
- Kendi oyununun kontrol ayarları için [QA.md](QA.md) dosyasına bak.

Kit’in önerileri, testleri ve raporları isteğe bağlıdır. Kodun veya oyunun ihtiyaç duyduğu bir görselin derlenememesi yine düzeltilmelidir. Sitenin yükleme kuralları geçerlidir.

## Örnek görseller

Paw Dash çizimleri, kapak ve üç ekran görüntüsü [MIT lisansı](LICENSE) kapsamındadır. Kullanırken telif ve lisans metnini koru. Loopcade adı ve logosu bu izne dahil değildir. [Görsel listesi ve kaynaklar](MEDIA.md).
