# Loopcade SDK & Kit

[English](#one-repository-plan) · [Türkçe](#tek-depo-plani) · [Roadmap](ROADMAP.md)

<a id="one-repository-plan"></a>
## Choose a package

Download [Kit and Engine](https://github.com/Zeatrex01/loopcade-kit/archive/refs/tags/v1.0.0.zip) to start a game. For an existing game use [the SDK 1.5.1](https://github.com/Zeatrex01/loopcade-sdk/tree/v1.5.1). Keep each SDK file paired with its manifest version.

<a id="tek-depo-plani"></a>
## Hangi paketi kullanmalıyım?

Yeni oyun için Kit ve Engine paketini ayrı bir klasöre al. Hazır bir oyun için [SDK](https://github.com/Zeatrex01/loopcade-sdk/tree/v1.5.1) yeterli.

```sh
git clone --single-branch --branch v1.0.0 https://github.com/Zeatrex01/loopcade-kit.git loopcade-kit
```

| Başlangıç | İlk adım | Beklenen sonuç |
| --- | --- | --- |
| Çalışan oyun veya oynanabilen prototip | [SDK bağlantısını](README.md#add-the-sdk-to-a-game-you-already-have) bir kopyada kontrol et. Mevcut SDK sürümünü ve oyun kimliğini tespit et. | Oyunun kendi motoru, girdileri ve kayıtları korunur. SDK bir kez yüklenir. |
| Fikir veya çalışmayan taslak | [Türkçe başlangıcı](BASLA.md) izle. Yeni klasörde örneği aç ve ilk turu oyna. Kullanılabilir taslak dosyalarını seçerek taşı. | Oyun kodu `src/game/` içinde, ortak 2D motoru `src/engine/` içinde kalır. |
| Belirsiz proje | Önce mevcut giriş dosyasını, sahneleri ve kayıtları incele. Taşıma kararı belirsizse geliştiriciye sor. | Şablon mevcut projenin üzerine yazılmaz. |

Loopcade’e gönderilen her iki paket türünde de resmî SDK bulunur. Oyun geliştirirken testler ve raporlar isteğe bağlıdır. Kit kurulumu, oyunu yayımlama yetkisi vermez.

## Compatibility

Kit v1.0.0 includes the unmodified [SDK 1.5.1](https://github.com/Zeatrex01/loopcade-sdk/tree/v1.5.1). The Kit version is `loopcade.version` in `package.json`. `guide.25` is the compatibility ID. The top-level version belongs to the sample game.

| Kit | SDK | Distribution | Published source |
| --- | --- | --- | --- |
| Kit 1.0.0 | 1.5.1 | `guide.25` | [ZIP](https://github.com/Zeatrex01/loopcade-kit/archive/refs/tags/v1.0.0.zip) |
| Release candidate | 1.5.1 | `guide.25` | [Original ZIP](https://github.com/Zeatrex01/loopcade-kit/archive/refs/tags/guide.25-rc.1.zip) |
| Public Beta 1 | [1.5.0](https://github.com/Zeatrex01/loopcade-sdk/tree/v1.5.0) | `guide.24` | [Original ZIP](https://github.com/Zeatrex01/loopcade-sdk/releases/download/guide.24-public-beta.1/Loopcade-Kit-guide.24-public-beta.1.zip) |
| Public Beta 2 | [1.5.0](https://github.com/Zeatrex01/loopcade-sdk/tree/v1.5.0) | `guide.24` | [ZIP](https://github.com/Zeatrex01/loopcade-sdk/archive/refs/tags/kit-v1.5.0-beta.2.zip) |
