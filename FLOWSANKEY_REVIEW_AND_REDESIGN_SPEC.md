# FlowSankey — Mantık Denetimi, UI/UX Eleştirisi ve Yeniden Tasarım Spesifikasyonu

> **Amaç:** Bu belge, mevcut `FlowSankey` kod tabanının uçtan uca mantık/matematik denetimini, **AI Slop (şablon yapay zeka arayüzü)** teşhisini, animasyon/hareket standartlarını ve diğer kodlama ajanlarının doğrudan uygulayabileceği **kendi kendine yeten (self-contained) teknik dönüşüm planını** içerir.
>
> **Kullanılan Denetim Çerçeveleri:** `impeccable` (Operate Mode & Craft Floor + `detect.mjs`), `frontend-design`, `ui-ux-pro-max`, `ui-styling`, `review-animations`, `find-animation-opportunities`, `improve-animations` (Emil Kowalski hareket standartları).

---

## 0. Kırmızı Çizgiler (`AGENTS.md` Kısıtları — İhlal Edilemez)

Uygulayıcı ajanlar aşağıdaki kuralları **kesinlikle** bozmamalıdır:
1. **Sıfır Yeni Paket (`package.json` kilitli):** Yalnızca `react`, `react-dom`, `lucide-react` ve `tailwindcss` kullanılabilir. `framer-motion`, `gsap`, `d3`, `radix-ui`, `shadcn` CLI paketleri veya harici kütüphane kurmak **yasaktır**.
2. **Sıfır Harici Ağ / CDN Çağrısı:** Harici Google Fonts `@import` URL'i veya CDN eklenmemelidir. *(Kritik teknik neden: `exportPng.ts` SVG'yi `XMLSerializer` -> `Blob` -> `<img>` üzerinden `<canvas>`'a çizer; tarayıcı güvenlik duvarı SVG `<img>` içindeki harici web fontlarını engeller ve PNG çıktısında fontlar patlar.)*
3. **2x PNG Çıktısı Koruması:** `SankeyChart.tsx` içindeki tüm `<svg>` şekil ve `<text>` elemanlarında satır içi (`inline`) `fill`, `stroke`, `fontFamily`, `fontSize`, `fontWeight` öznitelikleri korunmalıdır (Tailwind sınıfları Canvas serileştirmesinde çalışmaz).
4. **5 Dilli Yapı ve `localStorage` Geriye Dönük Uyumluluk:** `AGENTS.md` ilk yazıldığında yalnızca İngilizce öngörmüş olsa da projede çalışan 5 dilli (`en`, `de`, `tr`, `es`, `fr`) bir yerelleştirme sistemi ve `flowsankey_v1_*` depolama anahtarları vardır. Yeni eklenen tüm metinler `src/i18n/translations.ts` içinde 5 dilde tanımlanmalı, mevcut `localStorage` şeması kırılmamalıdır.

---

## 1. Genel Kod ve Mantık Hataları (Core Logic & Engineering Audit)

Kod tabanı temiz modüllere ayrılmış ve `NaN` / sıfıra bölünme korumaları düşünülmüş; ancak gerçek kullanıcı senaryolarında patlayan **6 önemli mantık ve veri akışı hatası** tespit edildi:

### 1.1. Sayı Kutularında "Yapışık Sıfır" ve Ondalık Yutma Hatası (Yüksek Öncelik)
- **Konum:** `src/components/BudgetEditor.tsx:72-75`, `278-280`, `379-382` ve `src/components/JobEditor.tsx:34-40`, `69-71`
- **Sorun:** Input değeri doğrudan `value={inc.amount}` / `value={value}` sayısına bağlı. Kullanıcı kutudaki sayıyı silip yeni bir değer yazmak için `Backspace`'e bastığında `raw.trim() === ''` anında `0` döndürüyor ve kutuya `0` yapışıyor (`500` yazmak isterken `0500` yazılması veya imlecin kayması). Ayrıca bütçe modunda `12.5` yazmak isteyen kullanıcı `12.` yazdığı anda `Number("12.")` -> `12` olduğu için ondalık noktası yutuluyor veya düzenleme bozuluyor.
- **Çözüm:** Sayısal inputlar için hafif bir yerel taslak metin (`draftValue: string`) sarmalayıcısı (`NumericInput` bileşeni) oluşturun. Kullanıcı odaktayken (`isFocused`) kutunun boş kalmasına veya `"12."` / `"12,5"` yazmasına izin verin; geçerli sayısal karşılığı canlı olarak üst state'e iletin (`virgülü noktaya normalize ederek`), `onBlur` veya `Enter` anında temizlenmiş sayıyı biçimlendirin.

### 1.2. İş Arama Hunisinde "Sessiz Veri Ezme" (Destructive Clamping Bug — Yüksek Öncelik)
- **Konum:** `src/components/JobEditor.tsx:90-106` ve `src/engine/jobGraph.ts:51-83`
- **Sorun:** `patchAndSanitize` fonksiyonu her tuş vuruşunda alt aşamaları üst aşamaya göre kırpıp (`clampInt`) **kalıcı olarak state'e ve `localStorage`'a yazıyor**. Örneğin `totalApps = 240`, `firstInterviews = 34`, `technicalInterviews = 16`, `offersAccepted = 1` iken kullanıcı `240`'ı `250` yapmak için kutuyu silip `2` yazdığı ilk milisaniyede `totalApps = 2` oluyor ve `patchAndSanitize` alt kademedeki **bütün mülakat ve teklif verilerini kalıcı olarak `0` veya `2`'ye ezip siliyor**! Kullanıcı `250` yazmayı bitirdiğinde alt hunideki tüm verisi uçmuş oluyor.
- **Çözüm:** `JobSearchState` içinde kullanıcının girdiği ham sayıları tuş vuruşu sırasında kalıcı olarak ezmeyin!
  - `JobEditor.tsx` içinde `onChange` doğrudan ham alanı güncellesin (`onChange({ ...state, ...patch })`), yalnızca `+/-` butonlarında kendi alanının sınırına dikkat etsin.
  - Zaten `buildJobGraph` içinde `sanitizeJobState(state)` çalıştığı için grafik ve KPI'lar matematiksel olarak her zaman güvenli/tutarlı çizilir.
  - Eğer kullanıcının girdiği alt aşama sayısı üst aşama havuzunu aşıyorsa (ör. 10 ilk mülakattan 14 teknik mülakat girilmişse), veriyi sessizce silmek yerine ilgili kartta küçük bir satır içi uyarı (`"Havuz aşıldı: Grafikte 10 olarak sınırlandı"` + tek tıkla `"Sayıları Dengele"` aksiyonu) gösterin.

### 1.3. Bütçe Açığı (Deficit) Durumunda Çelişkili KPI ve 50/30/20 Çubuğu Hatası (Yüksek Öncelik)
- **Konum:** `src/engine/budgetGraph.ts:45-72` ve `src/components/BudgetKpiBar.tsx:76-97`, `124-140`
- **Sorunlar:**
  1. **Sahte Tasarruf Oranı:** Gelir `4.000$`, Zorunlu Gider `3.500$`, Keyfi Gider `1.000$`, Manuel Yatırım `1.000$` olduğunda toplam tahsis `5.500$` (`1.500$` Bütçe Açığı var). Ama `savingsRatePct = safePercent(savingsTotal, totalIncome)` hala yeşil renkle **`%25 Savings Rate`** gösteriyor! Gelirden `500$` fazla harcama yapmış birine "%25 tasarruf oranındasın" demek yanıltıcıdır; ayrıca `totalIncome = 0` iken gider girildiğinde oranlar sıfırlanıyor.
  2. **Toplam Çıkış vs Bütçe Açığı Uyuşmazlığı:** `totalOutflow = needsTotal + wantsTotal` olarak hesaplanıyor (manuel tasarruflar hariç), ancak `deficitAmount = totalAllocated - totalIncome` (manuel tasarruflar dahil). Kullanıcı `4.000$` gelir, `3.500$` harcama (`Outflow`), `1.000$` yatırım girdiğinde kartta `Income: $4,000` ve `Outflow: $3,500` görüyor ama tepede kırmızı `Budget Deficit: $500` uyarısı çıkıyor! Etiket ya **"Toplam Harcama (Needs + Wants)"** olarak netleştirilmeli ve açık uyarısında **"Harcama + Tasarruf tahsisi geliri aşıyor"** denmeli, ya da kartta tahsis detayı açıkça yazılmalıdır.
  3. **50/30/20 Çubuğu Oran Sapması:** `denominator = totalIncome > 0 ? totalIncome : totalAllocated` yüzünden bütçe açığı olduğunda `needsPct + wantsPct + savingsPct` toplamı `%100`'ü aşıyor (ör. `%87.5 + %25 + %25 = %137.5`). Çubuk dilimlerine `width: ${Math.min(100, pct)}%` verildiği için CSS Flexbox bunları otomatik sıkıştırıyor ama üstte yazan yüzdelerle çubuğun görsel genişliği ve 50/30/20 hedef çizgileri birbirini tutmuyor. Çubuk genişlikleri her zaman `totalAllocated` / `poolTotal` üzerinden normalize edilmeli ve çubuk üzerinde `50%` ve `80%` (`50+30`) hedef referans çentikleri (tick marks) gösterilmelidir.

### 1.4. Yerelleştirme (`i18n`) ve Sayı/Para Biçimlendirme Tutarsızlığı (Orta Öncelik)
- **Konum:** `src/utils/format.ts:27-49`
- **Sorun:** Uygulama 5 dil desteklemesine rağmen `formatCurrency` ve `formatCount` sabit `'en-US'` yerel ayarına kilitli (`₺28,000` yerine Türkçede `₺28.000` veya Almancada `2.850 €` beklenir). Ayrıca `truncateLabel` boş metin geldiğinde dil fark etmeksizin sabit İngilizce `'Untitled'` döndürüyor.
- **Çözüm:** `LanguageCode` -> BCP-47 eşlemesi (`en: 'en-US'`, `de: 'de-DE'`, `tr: 'tr-TR'`, `es: 'es-ES'`, `fr: 'fr-FR'`) ekleyin ve `formatCurrency` / `formatCount` fonksiyonlarına opsiyonel `locale` parametresi geçirin. `truncateLabel` içindeki `'Untitled'` sabitini kaldırıp çağrıldığı yerdeki çeviri yedeklerine (`t.chart.defaultTitle` vb.) bırakın.

### 1.5. PNG Dışa Aktarımında Aktif Hover Sızıntısı ve SVG Hap (Pill) Taşması (Orta Öncelik)
- **Konum:** `src/utils/exportPng.ts:11-18` ve `src/components/SankeyChart.tsx:261`, `505-508`
- **Sorun:**
  1. `exportSvgToPng` doğrudan `svgElement.cloneNode(true)` yapıyor. Eğer dışa aktarım tetiklendiği sırada grafikte bir düğüm/şerit seçili veya soluk (`opacity="0.14"`) durumdaysa, indirilen PNG bozuk/soluk çıkıyor.
  2. `SankeyChart.tsx:507` ara sütun etiket kutularının genişliğini `maxChars * 6.5 + 18` ve üst sınır `136px / 168px` ile hesaplıyor. Almanca ve Türkçe gibi geniş harfli metinlerde (`₺115.000 · %100` veya büyük harfli etiketler) metin SVG hap kutusunun sağ sınırından taşıyor.
- **Çözüm:**
  - `exportPng.ts` içinde klonlanan SVG'de dışa aktarım öncesi tüm düğüm/şerit opaklıklarını varsayılan tam görünür değerlerine (`link: 0.72`, `node: 1`, `label: 1`) sıfırlayın veya `App.tsx` dışa aktarım başlatırken hover seçimini temizlesin.
  - `SankeyChart.tsx` karakter genişlik çarpanını büyük/geniş karakterleri hesaba katan hafif bir ağırlıklı ölçüme (`~7.1px` ortalama + rakamlar için `tabular` payı) güncelleyin ve `truncateLabel` sınırını hap genişliğiyle senkronize edin.

### 1.6. Bütçe Kalemi Sıralaması ve Akış Okunabilirliği (Düşük-Orta Öncelik)
- **Konum:** `src/engine/budgetGraph.ts:157-161`
- **Sorun:** Kategori içindeki kalemler eklenme sırasıyla çiziliyor; `150$` -> `2.300$` -> `60$` -> `540$` gibi düzensiz boyutlar Sankey şeritlerinde görsel dağınıklık yaratıyor.
- **Çözüm:** Grafik motorunda (`buildBudgetGraph`) aynı kategori içindeki kalemleri (ve gelir kaynaklarını) varsayılan olarak **tutara göre büyükten küçüğe** sıralayarak (`b.amount - a.amount`, eşitlikte orijinal sıra) çizin (editördeki satır sırasını bozmadan, yalnızca grafik düğümlerinde!). Böylece Sankey şelalesi her zaman profesyonel bir veri görselleştirmesi gibi yukarıdan aşağıya pürüzsüz akar.

---

## 2. UI / UX Eleştirisi: Neden Şu An "AI Slop" Duruyor?

### 2.1. Otomatik Tasarım Denetleyicisi (`impeccable detect.mjs`) Bulguları
Kod tabanında çalıştırılan deterministik tarayıcı **7 doğrudan uyarı** verdi:
1. **`overused-font` (`src/index.css:7`):** `'Inter'` bildirimi — üstelik `index.html` içinde yüklü bile değil; Windows'ta kaba sistem fontuna düşüyor.
2. **`gray-on-color` (`src/components/BudgetEditor.tsx:168`, `288`, `390` ve `src/components/JobEditor.tsx:125` — 6 örnek):** Renkli arka planlar (`bg-indigo-50`, `bg-rose-50`) üzerinde soluk gri metin/ikon (`text-slate-700`, `text-slate-400`) kullanımı. Yıkanmış, çamurlu kontrast yaratıyor.

### 2.2. Nielsen Sezgisel Kullanılabilirlik Skoru (`impeccable critique` — Operate Mode)

| # | Sezgisel Kural | Skor | Temel Kusur |
|---|---|---|---|
| 1 | Sistem Durumu Görünürlüğü | 2/4 | Otomatik kayıt var ama sıfırlama/silme geri bildirimi yok; bütçe açığında tasarruf oranı yanıltıcı. |
| 2 | Gerçek Dünya ile Uyum | 2/4 | `PromoTipCard` içinde geliştirici şablon notu (*"Pro Templates & Custom Watermark slot — reserved space..."*) son kullanıcıya sızmış! |
| 3 | Kullanıcı Kontrolü ve Özgürlük | 1/4 | Tek tıkla tüm bütçeyi/huniyi sıfırlayan `Reset` butonunda onay veya `Geri Al (Undo)` yok; iş hunisi yazarken alt verileri siliyor. |
| 4 | Tutarlılık ve Standartlar | 3/4 | İki mod benzer yapıda ama para/sayı formatı seçilen dille uyumsuz (`en-US` sabit). |
| 5 | Hata Önleme | 2/4 | Yıkıcı aksiyonlarda koruma yok; sayı kutularında sıfır silinemiyor. |
| 6 | Hatırlama Yerine Tanıma | 3/4 | Hazır şablonlar (presets) iyi çalışıyor, fakat 50/30/20 çubuğunda hedef eşik çizgileri görünmüyor. |
| 7 | Esneklik ve Verimlilik | 1/4 | Sıfır klavye kısayolu: `Enter` ile yeni satır ekleme yok, hızlı temizleme yok, klavyeyle grafik inceleme yok. |
| 8 | Estetik ve Minimalist Tasarım | 2/4 | **Kutu çorbası (Card Soup)**, aynı veriyi alt alta iki kez gösteren çift KPI barı, 3 ayrı yerde "100% Private" rozeti. |
| 9 | Hata Tanıma ve Kurtarma | 2/4 | Bütçe açığı uyarısı var ama nasıl dengeleneceğine dair tek tık aksiyon/rehber yok. |
| 10 | Yardım ve Dokümantasyon | 2/4 | Sadece kapatılabilir şablon ipucu kartı var; boş durum (empty state) metni düz ve hareketsiz. |
| **Toplam** | | **20/40** | **Kabul Edilebilir Alt Sınır (%50) — Ciddi Arayüz ve Deneyim Revizyonu Gerekli** |

### 2.3. "AI Slop" Teşhisinin 5 Kök Nedeni (`frontend-design` & `craft-floor`)
1. **Kutu İçinde Kutu Sendromu (Card-Soup):** Sol panelde 5 ayrı beyaz kart, sağda 3 KPI kartı + 1 kural kartı + 1 grafik kartı + 1 ipucu kartı + sol altta gizlilik kartı = tek ekranda **12+ adet aynı `rounded-xl border bg-white shadow-2xs` kutusu**! Her şey aynı görsel ağırlıkta bağırdığı için hiçbir şey öne çıkmıyor.
2. **Çift KPI Tekrarı (Redundant Dual-KPI):** Sağ sütunun en tepesinde 3 büyük HTML KPI kartı (`Total Income`, `Total Outflow`, `Savings Rate`) var; **16px altında** SVG grafiğinin içinde birebir aynı 3 KPI bir kez daha çiziliyor!
3. **Şablon Sızıntısı ve Rozet Enflasyonu:**
   - `PromoTipCard.tsx` içindeki *"Pro Templates & Custom Watermark slot — reserved space for future FlowSankey tips or partner perks"* metni doğrudan "ben yapay zeka tarafından üretilmiş yarım bir şablonum" diye bağırıyor.
   - *"Client-Side"* (Header), *"100% Private"* (Sol panel altı) ve *"100% Private"* (Footer) olmak üzere aynı mesaj 3 ayrı yerde tekrarlanıyor.
4. **Varsayılan `Indigo-600` + Gökkuşağı Noktalar:** AI arayüzlerinin varsayılan `indigo-600` rengi üzerine `sky-500`, `orange-500`, `purple-500`, `emerald-500`, `teal-500`, `rose-500`, `amber-500` olmak üzere aynı anda 8 farklı ham Tailwind rengi boca edilmiş.
5. **Kutu Yığını Formlar (Boxy Inputs) ve Küçük Dokunma Hedefleri:** Sol paneldeki her satırda kalın çerçeveli inputlar yan yana dizilmiş; silme ve `+/-` düğmeleri `28x28px` (`h-7 w-7`) ile mobil/dokunmatik ve WCAG 2.2 hedef standartlarının altında.

---

## 3. Yeni Görsel Kimlik ve Tasarım Sistemi (`frontend-design` + `ui-styling` + `ui-ux-pro-max`)

### 3.1. Tasarım Yönü: *"Precision Financial Ledger & Flow Studio"*
Linear, Mercury ve Stripe Press veri grafiklerinden ilham alan; **editörün sessiz bir denetçi (inspector) gibi geri çekildiği, Sankey diyagramının ise mimari bir çizim masası (drafting stage) üzerinde başrolde parladığı** net, otoriter bir çalışma alanı.

### 3.2. Yapısal Yerleşim (App Shell) Dönüşümü
- **Sol Panel (Floating Kartlar YERİNE Tek Parça "Docked Inspector"):**
  - `main` grid yapısını koruyarak (`lg:grid-cols-[390px_minmax(0,1fr)]`) veya tam ekran çalışma alanı (`lg:grid-cols-[400px_1fr]`) olarak kurgulayın; ancak sol paneldeki 5 ayrı gölgeli beyaz kartı **kaldırın**.
  - Sol panel tek bir bütünleşik yüzey (`bg-[var(--surface-panel)] border border-[var(--border-subtle)] rounded-2xl`) olsun ve bölümler birbirinden ince `1px` yatay çizgilerle (`divide-y`) ayrılsın.
  - **Tablo-Satırı (Flush Row) Inputlar:** Gelir ve gider kalemleri kalın çerçeveli kutular yerine düz, sıkı (`compact`) liste satırları olsun. İsim ve tutar alanlarının kenarlığı normalde görünmez/çok hafif (`border-transparent bg-transparent hover:bg-black/[0.025] focus:bg-[var(--surface-elevated)] focus:border-[var(--border-focus)]`) olsun. Böylece 12 kalemlik bir bütçe bile göz yormayan tek bir finans defteri gibi okunur.
- **Sağ Sahne (Çift KPI Tekrarını Bitirme + Drafting Canvas):**
  - Üstteki devasa 3'lü HTML `BudgetKpiBar` / `JobKpiBar` kartlarını **kaldırın veya tek satırlık kompakt bir "Analiz & Benchmark Şeridi"ne (Insight Strip) dönüştürün**! Çünkü 3 ana rakam zaten hemen altındaki SVG diyagramının başlığında net biçimde yer alıyor.
  - Sağ üst şeritte yalnızca SVG'de **olmayan** katma değerli kontrol/analiz yer alsın:
    - *Bütçe Modunda:* Kompakt **50 / 30 / 20 Hedef Karşılaştırma Çubuğu** (üzerinde `50%` ve `80%` hedef çentikleri olan) + varsa tek tık aksiyonlu **Bütçe Açığı / Fazlası Durum Şeridi**.
    - *İş Arama Modunda:* **Darboğaz Analizi Şeridi** (en yüksek elenme yaşanan aşamayı otomatik vurgulayan tek satırlık özet: ör. *"En büyük kayıp: Başvuru → İlk Yanıt (%85,8 cevapsız/red)"* + aşamalar arası dönüşüm hapları).
  - **Sankey Tuvali (`SankeyChart`):** Tuval çerçevesine hafif bir derinlik ve üst araç çubuğu (başlık düzenleme kısayolu, tam ekran/odak görünümü veya klavye/tablo özeti açma düğmesi) ekleyin.
- **Gürültü Temizliği (Distill):**
  - `PromoTipCard.tsx` içindeki geliştirici yer tutucu metnini **tamamen silin** (bileşeni kaldırın veya yalnızca ilk kullanımda görünen, tek satırlık temiz bir klavye/etkileşim ipucuna indirgeyin).
  - Sol panelin altındaki ikinci `ShieldCheck` gizlilik kutusunu kaldırın; gizlilik vurgusu yalnızca Footer'da (veya Header'da tek bir zarif rozette) kalsın.

### 3.3. Renk Sistemi (`src/index.css` Semantik Tokenları)
`indigo-600` şablon rengini terk edin. Marka ve aktif vurgu rengi olarak **Derin Mürekkep / Arduvaz (`#0F172A` açık modda, `#E2E8F0` koyu modda)** ve **Zümrüt-Çam / Okyanus Çeliği (`#0D9488` veya `#2563EB` ölçülü veri vurgusu)** kullanın:

```css
:root {
  /* Yüzeyler — Saf beyaz yerine sıcak/nötr kağıt & net tuval kontrastı */
  --surface-app: #F6F7F9;
  --surface-panel: #FFFFFF;
  --surface-subtle: #F1F3F6;
  --surface-canvas: #FFFFFF;

  /* Kenarlıklar */
  --border-subtle: #E3E7EE;
  --border-strong: #CBD2DF;
  --border-focus: #0F172A;

  /* Tipografi & Mürekkep */
  --ink-primary: #0B1220;
  --ink-secondary: #475467;
  --ink-muted: #667085;

  /* Aksiyon & Vurgu */
  --accent-primary: #0F172A;
  --accent-primary-fg: #FFFFFF;
  --accent-interactive: #1D4ED8;

  /* Kalibre Edilmiş Veri Görselleştirme Paleti (Açık Mod) */
  --flow-income: #0284C7;
  --flow-pool: #334155;      /* Indigo yerine ağırbaşlı arduvaz-çelik merkez havuz */
  --flow-needs: #D97706;     /* Çiğ turuncu yerine sıcak kehribar/terrakotta */
  --flow-wants: #7C3AED;     /* Rafine ametist */
  --flow-savings: #059669;   /* Finansal zümrüt */
  --flow-surplus: #0D9488;
  --flow-deficit: #E11D48;
  --flow-ghosted: #64748B;
}

.dark {
  --surface-app: #070A10;
  --surface-panel: #0D121C;
  --surface-subtle: #141B29;
  --surface-canvas: #0B101B;

  --border-subtle: #1D2638;
  --border-strong: #2C3952;
  --border-focus: #94A3B8;

  --ink-primary: #F1F5F9;
  --ink-secondary: #94A3B8;
  --ink-muted: #64748B;

  --accent-primary: #F8FAFC;
  --accent-primary-fg: #0B1220;
  --accent-interactive: #60A5FA;

  /* Kalibre Edilmiş Veri Görselleştirme Paleti (Koyu Mod) */
  --flow-income: #38BDF8;
  --flow-pool: #94A3B8;
  --flow-needs: #F59E0B;
  --flow-wants: #A78BFA;
  --flow-savings: #34D399;
  --flow-surplus: #2DD4BF;
  --flow-deficit: #FB7185;
  --flow-ghosted: #64748B;
}
```
> **Not (`exportPng.ts` uyumu):** SVG içindeki `fill` ve `stroke` değerleri Canvas dışa aktarımında CSS değişkenlerini çözemeyebileceği için `budgetGraph.ts`, `jobGraph.ts` ve `SankeyChart.tsx` içinde bu yeni hex değerlerini doğrudan JS tema paleti nesnesinden (`palette`) satır içi olarak basmaya devam edin!

### 3.4. Tipografi Sistemi (Harici CDN Olmadan Karakter ve Keskinlik)
1. **Arayüz Yazı Tipi (`--font-sans`):** `'Inter'` bildirimini kaldırın (`detect.mjs` `overused-font` uyarısını temizler ve zaten yüklü olmayan font yanılsamasını bitirir). Yerine modern sistem geometrik/hümanist yığınını (`ui-sans-serif, -apple-system, BlinkMacSystemFont, 'Segoe UI Variable Display', 'Segoe UI', system-ui, sans-serif`) sıkı başlık harf aralığı (`tracking-[-0.02em]`) ve net ağırlık basamaklarıyla (`500` etiket, `600` alt başlık, `700` ana rakam) kullanın.
2. **Finansal Veri ve Tutarlar (`--font-mono`):** Tüm para tutarlarında, yüzde rozetlerinde, sayı inputlarında ve KPI değerlerinde `tabular-nums` özelliğine sahip net bir **Monospace veri yığını** (`'JetBrains Mono', 'SF Mono', 'Cascadia Mono', 'Fira Code', ui-monospace, monospace`) kullanın. Bu tercih, uygulamaya anında ciddi bir **fintech/veri aracı imzası** kazandırır.
3. **Tarayıcı Yüzeyleri (`craft-floor`):** Metin seçimi (`::selection`), odak halkaları (`:focus-visible`), input imleç rengi (`caret-color`) ve ince kaydırma çubuğunu yeni semantik paletle eşleştirin.

### 3.5. Erişilebilirlik ve Etkileşim Zorunlulukları (`ui-ux-pro-max` WCAG 2.2 AA)
1. **Klavye ve Dokunmatik Sankey Deneyimi (`SankeyChart.tsx`):**
   - Her SVG düğüm grubuna (`<g>`) `tabIndex={0}`, `role="button"`, anlamlı `aria-label` (`"Rent / Housing: $1,550 (33.7%)"`) ve `onFocus` / `onBlur` / `onClick` ekleyin. Böylece hem klavyeyle `Tab` yapıldığında hem de mobilde parmakla dokunulduğunda akış yolu vurgulanır ve bilgi kutusu açılır.
   - Grafiğin hemen altına (veya üst köşesine) açılır/kapanır **"Tablo Görünümü (Data Summary)"** çekmecesi (`<details>` veya erişilebilir buton) ekleyin; böylece ekran okuyucular ve tabloyu kopyalamak isteyen kullanıcılar tüm kaynak → hedef akışlarını metin olarak okuyabilir.
2. **Dokunma Hedefleri:** Editördeki silme (`Trash2`) ve `+/-` düğmelerinin tıklanabilir alanını en az `36x36px` (mobilde `44x44px` hit-area) yapın.
3. **Dil Menüsü Klavye Desteği (`Header.tsx`):** Açılır listede `ArrowDown`, `ArrowUp`, `Home`, `End` ve `Escape` tuşlarıyla seçenekler arasında odak geçişi sağlayın.
4. **Yıkıcı İşlem Koruması (`Footer.tsx`):** `Reset` butonuna basıldığında anında silmek yerine **2 aşamalı satır içi onay** (`"Emin misiniz? [Evet, Sıfırla] [İptal]"`) veya sıfırlama sonrası 5 saniyelik **"Geri Al (Undo)"** bildirimi ekleyin.

---

## 4. Hareket ve Animasyon Denetimi (`review-animations` + `improve-animations` + `find-animation-opportunities`)

Emil Kowalski'nin tasarım mühendisliği standartlarına göre mevcut kodun hareket denetimi şu an **BLOCK** durumundadır.

### 4.1. Mevcut Animasyon Hataları (`review-animations` Bulgular Tablosu)

| Önce (Mevcut Kod) | Sonra (Hedef Kod) | Neden |
|---|---|---|
| `Header.tsx:93,105` — Mod sekme butonlarında `transition-all` | `transition: color 150ms ease, background-color 150ms ease` + kayan aktif hapta `transform 180ms var(--ease-out)` | `transition: all` GPU dışı özellikleri tetikler; standart ihlali. |
| `BudgetKpiBar.tsx:126,131,136` — 50/30/20 çubuğunda `transition-all duration-200` + `style={{ width: ... }}` | `width` yerine sabit konteynerde `transform: scaleX(...)` (`transform-origin: left`) veya yalnızca `transform 180ms var(--ease-out)` | Her tuş vuruşunda `width` animasyonu layout + paint + composite tetikler. |
| `index.css:13` — `body` üzerinde `transition-colors duration-150`, alt kartlarda `0ms` | Tema geçişinde tutarlı yüzey geçişi veya anlık temiz kesme (`0ms`), yarım yamalak iki zamanlı yanıp sönmeyi kaldır | Gövde 150ms'de kararırken kartların 0ms'de atlaması gözü yoran çift flaş yaratıyor. |
| Tüm `src/` — `prefers-reduced-motion` ve `@media (hover: hover)` kontrolü **yok** | `index.css` içinde global `@media (prefers-reduced-motion: reduce)` ve hover hareketlerinde `@media (hover: hover) and (pointer: fine)` | Hareket hassasiyeti olan kullanıcılar ve dokunmatik cihazlarda sahte takılı kalan hover'lar için zorunlu. |

### 4.2. Ortak Hareket Tokenları (`src/index.css` içine eklenecek)
```css
:root {
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
  --duration-press: 140ms;
  --duration-ui: 180ms;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 120ms !important;
  }
  .motion-translate {
    transform: none !important;
  }
}
```

### 4.3. Eklenmesi Gereken Yüksek Kaldıraçlı 5 Mikro-Animasyon (`find-animation-opportunities`)

| # | Konum | Mevcut Durum | Amaç | Sıklık | Tam Uygulama Reçetesi |
|---|---|---|---|---|---|
| 1 | `Header.tsx:135-165` (Dil Menüsü) | `{isLangOpen && ...}` ile `0ms`'de ışınlanarak açılıyor | Mekansal süreklilik (Spatial consistency) | Ara sıra | `transform-origin: top right;` + `@starting-style { opacity: 0; transform: translateY(-4px) scale(0.96); }` -> `transition: opacity 160ms var(--ease-out), transform 160ms var(--ease-out)` |
| 2 | `Header.tsx:86-114` (Mod Seçici Sekme) | Aktif sekme arka planı aniden yer değiştiriyor | Durum gösterimi (State indication) | Ara sıra | İki eşit genişlikli sekme arkasında mutlak konumlu tek bir aktif hap (`span`): `transform: translateX(0%)` ↔ `translateX(100%)`, `transition: transform 180ms var(--ease-out)` |
| 3 | `Header.tsx:178`, Preset Çipleri ve Birincil Butonlar | Basıldığında (`:active`) fiziksel tepki yok | Geri bildirim (Feedback) | Günde onlarca | `@media (hover: hover)` uyumlu `:active { transform: scale(0.97); }`, `transition: transform 140ms var(--ease-out)` (disabled iken devre dışı) |
| 4 | `Header.tsx:184-195` (PNG İndir -> Kaydedildi) | İkon ve metin aniden sıçrıyor | Durum gösterimi | Ara sıra | Buton genişliğini sabitleyin veya `min-w` koruyun; başarı durumunda ikon `scale(0.92) + opacity: 0` -> `scale(1) + opacity: 1` (`160ms var(--ease-out)`) ile yerleşsin |
| 5 | `Footer.tsx:24-31` (Sıfırlama Onayı / Geri Al Bildirimi) | Tek tıkla uyarı vermeden tüm veriyi siliyor | Hata önleme & mekansal süreklilik | Nadir | Sıfırla'ya basınca satır içi onay açılsın veya alttan `@starting-style { opacity: 0; transform: translateY(100%); }` (`220ms var(--ease-out)`) ile "Varsayılana sıfırlandı · [Geri Al]" çubuğu çıksın |

### 4.4. Bilinçli Olarak Reddedilen Animasyonlar (Kesinlikle Eklemeyin!)
- **Sankey SVG `<path d="...">` şeritlerinin her tuş vuruşunda morph/tween edilmesi:** **REDDEDİLDİ.** Kullanıcı sayı yazarken (günde 100+ kez) ana iş parçacığında Bézier eğrisi hesaplayıp kaydırmak gecikme hissi yaratır ve okunan veriyi bulandırır.
- **Sayfa ilk açılışında kartların sırayla yukarı kayarak gelmesi (Page-load stagger):** **REDDEDİLDİ.** `impeccable/operate.md` kuralı: *"Üretkenlik araçları doğrudan göreve açılır; kullanıcı uygulamanın şov yapmasını beklemek istemez."*
- **İş arama editöründeki `+/-` düğmelerinde animasyon:** **REDDEDİLDİ.** Seri tıklanan kontrollerde animasyon tepki süresini yavaşlatır.

---

## 5. Uygulayıcı Ajanlar İçin Dosya Bazlı Kabul Kriterleri (Checklist)

Değişiklikler tamamlandığında aşağıdaki maddelerin tamamı sağlanmış olmalıdır:
- [ ] `npm run build` (`tsc --noEmit && vite build`) **0 hata** ile tamamlanıyor.
- [ ] `node C:\Users\badur\.agents\skills\impeccable\scripts\detect.mjs --json src` komutu **0 uyarı** döndürüyor (`overused-font` ve 6 adet `gray-on-color` tamamen temizlenmiş).
- [ ] `package.json` içinde **hiçbir yeni bağımlılık** eklenmemiş; `index.html` veya CSS içinde **hiçbir harici CDN/font URL'i** yok.
- [ ] Bütçe ve İş Arama sayı kutularında mevcut sayıyı tamamen silip (`Backspace`) yeni sayı ve ondalık (`12.50`) yazmak takılmadan çalışıyor.
- [ ] İş Arama modunda `Total Applications` kutusunu silip yeniden yazarken alt aşamalardaki mülakat ve teklif sayıları **kalıcı olarak sıfırlanmıyor**.
- [ ] Sağ paneldeki çift KPI tekrarı giderilmiş; `PromoTipCard` içindeki geliştirici yer tutucu metni ve sol panel altındaki mükerrer gizlilik rozeti kaldırılmış.
- [ ] Sol panel 5 ayrı kutu yığını yerine tek parça, ince çizgili, yüksek yoğunluklu bir "Docked Inspector" olarak çalışıyor.
- [ ] Kod tabanında hiçbir yerde `transition-all` veya `width`/`height` CSS geçişi kalmamış; `prefers-reduced-motion` ve `@media (hover: hover) and (pointer: fine)` kuralları `src/index.css`'e işlenmiş.
- [ ] 2x PNG dışa aktarımı hem Açık hem Koyu temada, aktif hover solukluğu sızmadan, keskin metinlerle çalışıyor.
