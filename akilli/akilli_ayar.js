/* XX10 akıllı katman — ortak ayar (öğrenci sayfası ve öğretmen paneli aynı dosyayı kullanır).
   Öğrenen modeli: yedi boyut. Her teslimde öğretmen (isterse dil modeli taslağıyla) her boyuta bir düzey verir.
   Düzeyler not değildir; öğrencinin Tasarım Dosyasında bu düşünme biçimini ne ölçüde kullandığını gösterir. */
window.XX10_AKILLI = {
  ders: 'XX10',
  eposta: 'hidirk@anadolu.edu.tr',
  /* Google Apps Script web uygulaması adresi (…/exec). Kurulumdan sonra buraya yazılır. */
  sunucu: '',
  surum: 1,
  aktifHafta: 12, /* öğrencinin sayfayı açtığında göreceği hafta; ilerledikçe değiştirin */
  duzeyler: [
    {k: 0, ad: 'Henüz görünmüyor', kisa: 'Henüz'},
    {k: 1, ad: 'Gelişiyor', kisa: 'Gelişiyor'},
    {k: 2, ad: 'Yerinde', kisa: 'Yerinde'}
  ],
  boyutlar: [
    {id: 'B1', ad: 'Somut bağlam', aciklama: 'Öğrenen grubu ve takılma anı gerçek bir program, kurum ya da oturum üzerinden anlatılıyor.'},
    {id: 'B2', ad: 'Kuramdan karara', aciklama: 'Yetişkin öğrenmeye ilişkin bir varsayım, gerekçeli bir tasarım kararına çevriliyor.'},
    {id: 'M1', ad: 'Ne?', aciklama: 'Neyin, hangi zaman ölçeğinde (tasarım, görev, adım) uyarlanacağı açık.'},
    {id: 'M2', ad: 'Neye göre?', aciklama: 'Uyarlamanın dayandığı veri belirli; verinin öğrenenin özelliğini mi koşulunu mu gösterdiği düşünülmüş.'},
    {id: 'M3', ad: 'Kim karar veriyor?', aciklama: 'Kararı kimin verdiği ve hangi otomasyon düzeyinde verildiği gerekçelendirilmiş.'},
    {id: 'M4', ad: 'Kanıt?', aciklama: 'İşe yaradığını neyle karşılaştırarak, neyi ölçerek anlayacağı yazılmış.'},
    {id: 'M5', ad: 'Kimin için, nereye kadar?', aciklama: 'Kimde işe yarayıp kimde yaramayabileceği ve tasarımın sınırları düşünülmüş.'}
  ],
  haftalar: {
    1: {
      uy: 'UY1', baslik: 'Öğrenen Grubu ve Takılma Anı', hedefKelime: 400,
      yonerge: 'Dönem boyunca yazacağınız on iki yaprak üst üste birikerek Tasarım Dosyanıza dönüşür. Bu ilk yaprakta seçtiğiniz grup, sonraki bütün kararların zeminidir. Grup ne kadar somutsa sonraki haftalar o kadar kolay ilerler.',
      alanlar: [
        {id: 'grup', bas: '1 · Tasarım yapacağım yetişkin öğrenen grubu', ipucu: 'Kim? Kaç kişi? Hangi kurumda, hangi programda ya da hangi bağlamda (örgün, açık ve uzaktan, işyeri, sivil toplum, müze, halk eğitimi)?', satir: 4, boyut: ['B1']},
        {id: 'takilma', bas: '2 · Takılma anı', ipucu: 'Bu grubun tipik olarak takıldığı bir anı somut olarak yazın: ne zaman, hangi içerikte, hangi koşulda?', satir: 4, boyut: ['B1']},
        {id: 'veri', bas: '3 · Bir sistem bunu fark edebilir miydi?', ipucu: 'Takılmayı hangi veri gösterirdi? Bu veri öğrenenin bir özelliğini mi, içinde bulunduğu koşulu mu yansıtır?', satir: 4, boyut: ['M2']},
        {id: 'and_varsayim', bas: '4 · Andragoji bağlantısı: seçtiğim varsayım', ipucu: 'Bilme ihtiyacı, benlik kavramı, deneyim, hazır oluş, öğrenme yönelimi ya da güdülenme.', satir: 1, boyut: ['B2']},
        {id: 'and_anlam', bas: '4 · Grubum için anlamı', ipucu: 'Bu varsayım sizin grubunuzda nasıl görünüyor?', satir: 2, boyut: ['B2']},
        {id: 'and_karar', bas: '4 · Bir tasarım kararı', ipucu: 'Bu varsayımdan hangi tasarım kararı çıkıyor?', satir: 2, boyut: ['B2']},
        {id: 'm1', bas: '5 · Ne uyarlanmalı?', ipucu: 'Bir cümle: içerik mi, sıra mı, zorluk mu, geri bildirim mi? Hangi zaman ölçeğinde?', satir: 2, boyut: ['M1']},
        {id: 'm2', bas: '5 · Neye göre?', ipucu: 'Bir cümle: hangi veriye ya da öğrenen özelliğine dayanarak?', satir: 2, boyut: ['M2']},
        {id: 'm3', bas: '5 · Kararı kim vermeli?', ipucu: 'Bir cümle: kural mı, model mi, öğretmen mi, öğrenen mi? Hangi otomasyon düzeyi?', satir: 2, boyut: ['M3']},
        {id: 'm4', bas: '5 · İşe yaradığını neyle anlarız?', ipucu: 'Bir cümle: neyle karşılaştırarak, neyi ölçerek?', satir: 2, boyut: ['M4']},
        {id: 'm5', bas: '5 · Kimin için, hangi sınırla?', ipucu: 'Bir cümle: kimde işe yaramayabilir, sınırı ne?', satir: 2, boyut: ['M5']},
        {id: 'bilmedigim', bas: '6 · Bu aşamada bilmediğimi bildiğim üç şey', ipucu: 'Dönem ilerledikçe dönüp bakacağınız sorular.', satir: 3, boyut: []}
      ],
      kontrol: [
        'Grubum somut: bir program, bir ders ya da bir bağlam adı var.',
        'Takılma anı tek bir öğrenenin tek bir oturumu üzerinden anlatılabiliyor.',
        'Dördüncü mercek sorusuna verdiğim cevap bir karşılaştırma içeriyor.',
        'Veri ile öğrenen özelliği arasındaki farkı düşündüm.'
      ],
      /* Öneri kuralları: boyut düzeyi 'Yerinde'nin altındaysa bu kaynaklar önerilir (görev döngüsü). */
      oneriler: {
        B1: [{id: 'b1a', ad: '1.1 · Dört yetişkin öğrenen personası (Tablo 1.2)', yol: 'pdf/1.1_Yetiskin_Egitiminde_Olcek_Sorunu.pdf', is: 'Grubunuzu personalardan birine benzetin; benzemediği yeri bir cümleyle yazın.'}],
        B2: [{id: 'b2a', ad: '1.1 · Andragojinin varsayımlarından tasarım kararlarına (Tablo 1.1)', yol: 'pdf/1.1_Yetiskin_Egitiminde_Olcek_Sorunu.pdf', is: 'Tablodaki bir satırı kendi grubunuz için yeniden yazın.'}],
        M1: [{id: 'm1a', ad: '1.3 · Uyarlamanın üç zaman ölçeği (Tablo 1.5)', yol: 'pdf/1.3_Mimari_ve_Uyarlama_Dongusu.pdf', is: 'Önerinizi tasarım, görev ya da adım döngüsünden birine yerleştirin.'}],
        M2: [{id: 'm2a', ad: '1.1 · Aynı veri, iki farklı öğrenen', yol: 'pdf/1.1_Yetiskin_Egitiminde_Olcek_Sorunu.pdf', is: 'Seçtiğiniz verinin iki farklı nedeni olabilecek bir örneğini yazın.'},
             {id: 'm2b', ad: '1.2 · Ölçülebilen ile anlamlı olan aynı şey değildir', yol: 'pdf/1.2_Bes_Terim_Bes_Soru.pdf', is: 'Dayandığınız özelliğin öğrenmeyle ilişkisini bir cümleyle gerekçelendirin.'}],
        M3: [{id: 'm3a', ad: '1.5 · Altı otomasyon düzeyi (Tablo 1.9)', yol: 'pdf/1.5_Denetim_Riskler_ve_Elestirel_Okuma.pdf', is: 'Kararınızı bir düzeye yerleştirin ve neden daha yüksek olmadığını yazın.'}],
        M4: [{id: 'm4a', ad: '1.4 · Etkililik bulguları: büyüklük ve koşul (Tablo 1.8)', yol: 'pdf/1.4_Altmis_Yilin_Vaatleri_ve_Kanit.pdf', is: 'Cevabınıza bir karşılaştırma grubu ekleyin.'},
             {id: 'm4b', ad: '1.5 · Kanıt gücü düşükten yükseğe', yol: 'pdf/1.5_Denetim_Riskler_ve_Elestirel_Okuma.pdf', is: 'Planladığınız kanıtın merdivenin hangi basamağında olduğunu yazın.'}],
        M5: [{id: 'm5a', ad: '1.5 · Mercek Bastani ve arkadaşlarının (2025) çalışmasında', yol: 'pdf/1.5_Denetim_Riskler_ve_Elestirel_Okuma.pdf', is: 'Tasarımınızın işe yaramayabileceği bir alt grubu adlandırın.'}]
      },
      /* Dil modeli taslağı için hafta bağlamı (öğretmen panelinde kullanılır). */
      baglam: 'Hafta 1 konuları: yetişkin eğitiminde ölçek sorunu (kitlesellik, heterojenlik, görünmezlik); andragojinin varsayımlarını veri ihtiyacına ve tasarım kararına çevirme; sistemin çoğu zaman öğrenenin özelliğini değil koşulunu ölçmesi; beş terim (ZÖS, uyarlanabilir öğrenme, öğrenme analitiği, EVM, YZ destekli sistemler); akıllı sayılma ölçütü olarak öğrenen hakkında güncellenen ve kararlara dayanak olan temsil; klasik mimari (alan, öğrenen, pedagojik model, arayüz); uyarlamanın üç zaman ölçeği (tasarım, görev, adım döngüsü); beş aşamalı uyarlama döngüsü (ölçme, modelleme, karar, müdahale, değerlendirme); etki büyüklüklerinin karşılaştırma koşulu ve ölçme aracıyla okunması; altı otomasyon düzeyi; dört risk ekseni; kanıt merdiveni; Uyarlama Merceği.'
    },
    2: {
  uy: 'UY2', baslik: 'Öğrenen Profili ve Kısıtlar', hedefKelime: 600,
  yonerge: 'Bu yaprak Tasarım Dosyanızın ikinci sayfasıdır. Birinci yaprakta seçtiğiniz grup ve takılma anı değişmez; bu hafta o grubu kanıta dayalı bir profile dönüştürüyorsunuz. Her satıra K (kurum verisi), A (alanyazın, sayfa numarasıyla) ya da V (varsayım) etiketi koyun. V etiketli satırlar eksiklik değil, araştırma planıdır; ancak V etiketli bir satırdan tasarım kararı çıkarmayın, sınama sorusu yazın.',
  alanlar: [
    {id: 'profil', bas: '1 · Öğrenen profili: özellik, durum, koşul', ipucu: 'Grubunuzu en iyi anlatan beş cümleyi yazın. Her birinin yanına özellik, durum ya da koşul olduğunu ve hangi veri türüne (kullanıcı, kullanım, çevre) karşılık geldiğini yazın. Profilde en az bir koşul ve bir durum bulunsun.', satir: 5, boyut: ['B1', 'M2']},
    {id: 'kisit', bas: '2 · Kısıtlar', ipucu: 'Zaman, cihaz, iş, aile ve kurumsal kısıtlardan grubunuz için en belirleyici üçünü yazın. Her kısıtın öğrenme sürecinde hangi anda ortaya çıktığını belirtin.', satir: 4, boyut: ['B1']},
    {id: 'etiket', bas: '3 · Kanıt etiketleri', ipucu: 'Profildeki her satıra K, A ya da V etiketi koyun; A için kaynak ve basılı sayfa numarası yazın. Kaç satır V? Hangisini hangi veriyle sınayacaksınız?', satir: 4, boyut: ['M4', 'B2']},
    {id: 'suzgec', bas: '4 · Dört süzgeç', ipucu: 'İki öğrenen farkı seçin ve her birini ilişki, ölçüm, eylem ve maliyet süzgecinden geçirin. Karar: tasarım kararını hak ediyor mu, etmiyor mu, küçük bir sınama mı gerekiyor?', satir: 4, boyut: ['M2', 'M5']},
    {id: 'mercek', bas: '5 · Uyarlama Merceği: ikinci ve beşinci sorular', ipucu: 'Neye göre uyarlayacaksınız ve bu özelliğin öğrenmeyle ilişkisi hangi kanıta dayanıyor? Etki kimde yaramayabilir ve bu grup kanıtta kim tarafından temsil ediliyor?', satir: 5, boyut: ['M2', 'M5']},
    {id: 'bilmedigim', bas: '6 · Bu aşamada bilmediğimi bildiğim üç şey', ipucu: 'Dönem ilerledikçe dönüp bakacağınız sorular.', satir: 3, boyut: []}
  ],
  kontrol: [
    'Profilde en az bir koşul ile bir durumu ayırdım.',
    'Her satırın bir kanıt etiketi (K, A, V) var.',
    'V etiketli satırlardan tasarım kararı çıkarmadım; sınama sorusu yazdım.',
    'Atıf yaptığım kaynaklara sayfa numarasıyla atıf yaptım.'
  ],
  oneriler: {
    B1: [{id: 'w2_b1a', ad: '2.2 · Yetişkinin kısıtları: özellik mi, koşul mu?', yol: 'pdf/2.2_Yetiskinin_Kisitlari_Ozellik_mi_Kosul_mu.pdf', is: 'Grubunuzdan bir öğrenenin tek bir oturum verisini üç ayrı biçimde (özellik, durum, koşul) okuyun ve hangisinin doğrulanabilir olduğunu yazın.'}],
    B2: [{id: 'w2_b2a', ad: '2.5 · Kanıta dayalı persona', yol: 'pdf/2.5_On_Bilgi_Kanita_Dayali_Persona_ve_Elestirel_Okuma.pdf', is: 'Persona kartınızdaki bir satırı K, A ya da V olarak etiketleyin ve dayanağını sayfa numarasıyla yazın.'}],
    M1: [{id: 'w2_m1a', ad: '2.1 · Öz-yönelimin üç düzeyi', yol: 'pdf/2.1_Oz_Yonelim_Bir_Deger_mi_Bir_Strateji_mi.pdf', is: 'Tasarımınızdaki bir seçim olanağını değer, strateji ya da sistem kararı olarak sınıflayın.'}],
    M2: [{id: 'w2_m2a', ad: '2.3 · Neye göre uyarlıyoruz? (Tablo 2.3 ve 2.4)', yol: 'pdf/2.3_Neye_Gore_Uyarliyoruz_Bir_Siniflama.pdf', is: 'Uyarlamanızın dayanağını Tablo 2.4\'ten bir satıra yerleştirin ve bu dayanağın kararlılığını yazın.'}],
    M3: [{id: 'w2_m3a', ad: '2.3 · Uyarlanabilir ve kullanıcı tarafından uyarlanan sistem', yol: 'pdf/2.3_Neye_Gore_Uyarliyoruz_Bir_Siniflama.pdf', is: 'Tasarımınızdaki bir kararı kimin verdiğini (öğrenen mi, sistem mi) yazın.'}],
    M4: [{id: 'w2_m4a', ad: '2.4 · Öğrenme stilleri: tercih ile kanıt arasında', yol: 'pdf/2.4_Ogrenme_Stilleri_Tercih_ile_Kanit_Arasinda.pdf', is: 'Profilinizdeki bir "stil" ya da tercih cümlesini erişilebilirlik, tercih ya da öğrenme farkı hipotezi olarak ayırın ve dört ölçütten hangilerinin karşılandığını yazın.'}],
    M5: [{id: 'w2_m5a', ad: '2.5 · Dört süzgeç ve eleştirel okuma', yol: 'pdf/2.5_On_Bilgi_Kanita_Dayali_Persona_ve_Elestirel_Okuma.pdf', is: 'Dayandığınız kanıtın örnekleminde yetişkin satırı var mı? Yoksa taşınabilirlik için hangi koşulu yazarsınız?'}]
  },
  baglam: 'Hafta 2 konuları: öz-yönelimin üç düzeyi (değer, strateji, sistem kararı); Brookfield\'ın ideoloji eleştirisi ve Karich ve arkadaşlarının yaş tablosunda yetişkin eğitimi için tek çalışmalık satır; yetişkinin kısıtları ve ara verme; kullanıcı, kullanım ve çevre verisi ile özellik, durum, koşul ayrımı; Aleven ve arkadaşlarının beş öğrenen özelliği grubu ve kanıt durumu; uyarlanabilir ve kullanıcı tarafından uyarlanan sistem; öğrenme stili hipotezinin dört ölçütü ve çaprazlama etkileşimi; "stil" adı altında erişilebilirlik, tercih ve öğrenme farkı hipotezi; ön bilgi ve uzmanlık tersinmesi; dört süzgeç (ilişki, ölçüm, eylem, maliyet); kanıta dayalı persona (K, A, V); Wang ve arkadaşlarının (2024) meta-analizinin Uyarlama Merceği ile okunması.'
},
    3: {
  uy: 'UY3', baslik: 'Uyarlama Hedefi ve Kaynağı', hedefKelime: 500,
  yonerge: 'Bu yaprak Tasarım Dosyanızın üçüncü sayfasıdır. Birinci yaprakta seçtiğiniz grup ve takılma anı değişmez; bu hafta o takılmaya hangi uyarlamanın yanıt vereceğini uyarlanabilirlik ızgarasında konumlandırıyorsunuz. Hedefi, kaynağı ve hücreyi yazamıyorsanız tasarım henüz tarif edilmemiştir.',
  alanlar: [
    {id: 'ozet', bas: '1 · Tasarım özetim', ipucu: 'UY1\'deki grubunuzu ve takılma anınızı iki cümleyle yeniden yazın.', satir: 3, boyut: ['B1']},
    {id: 'hedef', bas: '2 · Uyarlama hedefi', ipucu: 'Neyi uyarlıyorsunuz? Tablo 3.2\'den bir hedef seçin (içerik ve sunum, gezinme, görev, adım düzeyinde yardım, destek ya da değerlendirme) ve bir yetişkin eğitimi örneğiyle somutlaştırın.', satir: 4, boyut: ['M1']},
    {id: 'kaynak', bas: '3 · Uyarlama kaynağı', ipucu: 'Neye bakarak uyarlıyorsunuz? Tablo 3.3\'ten bir satır seçin ve verinin türünü (kullanıcı, kullanım ya da ortam verisi) yazın. Bu veri öğrenenin bir özelliğini mi, içinde bulunduğu koşulu mu gösterir? Ne sıklıkla güncellenir?', satir: 5, boyut: ['M2']},
    {id: 'hucre', bas: '4 · Izgaradaki yeriniz', ipucu: 'Uyarlamanız hangi döngüde ve hangi satırda? Hücreyi adlandırın ve neden o döngüde olduğunu bir cümleyle gerekçelendirin.', satir: 3, boyut: ['M1']},
    {id: 'karar', bas: '5 · Karar yetkisi', ipucu: 'Tasarımınızdaki en az iki kararı Tablo 3.5\'teki kalıplardan birine yerleştirin ve Hannafin koşullarından birine dayanarak gerekçelendirin. Bu, birinci haftadaki otomasyon düzeyi seçiminizle tutarlı mı?', satir: 4, boyut: ['M3', 'B2']},
    {id: 'kanit', bas: '6 · Hücrenin kanıt durumu', ipucu: 'Tablo 3.4\'te hücreniz için ne yazıyor? Dayanağınız hangi çalışma? Komşu bir hücreyi alternatif olarak adlandırın ve neden onu seçmediğinizi yazın.', satir: 4, boyut: ['M4']},
    {id: 'sinir', bas: '6 · Kanıt benim öğrenen grubuma taşınabilir mi?', ipucu: 'Kanıtın geldiği çalışmaların örneklemi ile sizin grubunuz arasındaki farkı yazın (yaş, ortam, süre). Tasarımınızın işe yaramayabileceği bir alt grubu adlandırın.', satir: 3, boyut: ['M5']},
    {id: 'bilmedigim', bas: '7 · Bu aşamada bilmediğimi bildiğim üç şey', ipucu: 'Dönem ilerledikçe dönüp bakacağınız sorular.', satir: 3, boyut: []}
  ],
  kontrol: [
    'Hedef, kaynak ve döngüyü tek cümlede söyleyebiliyorum.',
    'Kaynağın öğrenmeyle ilişkisini ve güncellenme sıklığını yazdım.',
    'Hücrenin kanıt durumunu abartmadım; ızgarada yer almayı kanıt olarak sunmadım.',
    'Kanıtın öğrenen grubuma taşınabilirliğini ayrıca yazdım.'
  ],
  oneriler: {
    B1: [{id: 'w3_b1a', ad: '3.2 · Aynı kaynak, iki ayrı okuma', yol: 'pdf/3.2_Neye_Gore_Uyarliyoruz_Uyarlamanin_Kaynaklari.pdf', is: 'Grubunuzdan bir öğrenen için, verinin hem bir özelliği hem bir koşulu gösterebildiği bir örnek yazın.'}],
    B2: [{id: 'w3_b2a', ad: '3.4 · Hannafin koşulları ve değer ile strateji ayrımı', yol: 'pdf/3.4_Kim_Karar_Veriyor_Sistem_Ogrenen_ve_Paylasilan_Denetim.pdf', is: 'Öz-yönelim değerini, kararı destekleyen bilgiyi sağlayan bir tasarım kararına çevirin.'}],
    M1: [{id: 'w3_m1a', ad: '3.1 · Uyarlama hedefleri (Tablo 3.2)', yol: 'pdf/3.1_Neyi_Uyarliyoruz_Hedefler_ve_Uyarlama_Derecesi.pdf', is: 'Önerinizin hedefini tabloda bir satıra yerleştirin ve komşu bir hedeften ayırın.'},
         {id: 'w3_m1b', ad: '3.3 · Üç döngü, on beş hücre', yol: 'pdf/3.3_Uc_Dongu_On_Bes_Hucre_Izgara_ve_Kanit_Haritasi.pdf', is: 'Hücrenizi döngü ve satır olarak adlandırın.'}],
    M2: [{id: 'w3_m2a', ad: '3.2 · Uyarlamanın kaynakları (Tablo 3.3)', yol: 'pdf/3.2_Neye_Gore_Uyarliyoruz_Uyarlamanin_Kaynaklari.pdf', is: 'Verinin türünü (kullanıcı, kullanım, ortam) ve güncellenme sıklığını yazın.'}],
    M3: [{id: 'w3_m3a', ad: '3.4 · Karar yetkisinin altı kalıbı (Tablo 3.5)', yol: 'pdf/3.4_Kim_Karar_Veriyor_Sistem_Ogrenen_ve_Paylasilan_Denetim.pdf', is: 'Her kararınız için bir kalıp seçin ve kalıbın bedelini bir cümleyle yazın.'}],
    M4: [{id: 'w3_m4a', ad: '3.3 · Izgarada kanıt haritası (Tablo 3.4)', yol: 'pdf/3.3_Uc_Dongu_On_Bes_Hucre_Izgara_ve_Kanit_Haritasi.pdf', is: 'Hücrenizin kanıt durumunu ve dayandığı çalışmayı yazın; hücredeki kanıtın ürününüzü aklamadığını belirtin.'}],
    M5: [{id: 'w3_m5a', ad: '3.5 · Meta-analizleri ızgarayla okumak', yol: 'pdf/3.5_Izgarayla_Okumak_Meta_Analizler_Mercek_ve_Tasarim_Karari.pdf', is: 'Dayandığınız kanıtın örnekleminde grubunuza benzeyen ve benzemeyen yanları yazın.'}]
  },
  baglam: 'Hafta 3 konuları: uyarlamayı tarif etmek için hedef (içerik ve sunum, gezinme, görev seçimi, adım düzeyinde yardım, destek, değerlendirme), kaynak (beş öğrenen özelliği grubu; kullanıcı, kullanım ve ortam verisi; özellik ile koşul ayrımı; güncellenme sıklığı) ve zaman ölçeği; uyarlanabilirliğin üç koşullu ve derecesi olan tanımı ve tasarım zamanı uyarlama; Shute ve Zapata-Rivera\'nın beş senaryosu; öğrenme stilleri kanıtı; uyarlanabilirlik ızgarası (üç döngü, beş satır, on beş hücre) ve Aleven ve arkadaşlarının hücre düzeyinde kanıt haritası (on beş hücrenin on üçünde kanıt; ızgarada yer almak kanıt değildir); karar yetkisinin altı kalıbı (program denetimi, sistem uyarlar, başlat ama kesilebilir, önerip onaya sun, seçenek sunup seçtir, öğrenen uyarlar); Karich ve arkadaşlarının öğrenen denetimi meta-analizi (ortanca g = 0,05; bileşenler; Hannafin koşulları; yetişkin eğitimi ortamında tek çalışma); Wang ve arkadaşlarının kaynak ve hedef bulguları ve küçük küme uyarısı; Uyarlama Merceği\'nin "Ne?" sorusunun hedef, kaynak ve zaman ölçeğine açılması.'
},
    4: {
      uy: 'UY4', baslik: 'Öğrenen Modeli Taslağı', hedefKelime: 600,
      yonerge: 'Üçüncü haftada uyarlamanın hedefini ve kaynağını yazdınız. Bu yaprak o kaynağı bir alan modeline ve bir öğrenen modeline bağlar. Sistemin öğrenen hakkında ne söyleyebileceği, burada tanımladığınız birimlerle ve dayandığı gözlemle sınırlıdır.',
      alanlar: [
        {id: 'alan', bas: '1 · Alan modeli taslağı', ipucu: 'Takılma anınızı açıklayan beş ila sekiz bilgi bileşeni. Her biri için tür (olgu, kavram, kural), ayrıntı düzeyi, varsa önkoşul; hangisini kim belirledi: siz mi, uzman mı, veri mi?', satir: 6, boyut: ['B1']},
        {id: 'temsil', bas: '2 · Öğrenen modeli: neyi temsil edecek?', ipucu: 'Bu bileşenlerden biri için: bilgi mi, hata mı, duyuş mu, tercih mi? Bu temsil bir öğrenen özelliği mi, yoksa öğrenenin içinde bulunduğu koşul mu?', satir: 3, boyut: ['B2']},
        {id: 'gozlem', bas: '3 · Gözlem verisi', ipucu: 'Modelin dayanacağı gözlemler: yanıt doğruluğu, ipucu kullanımı, süre, belirli yanlışlar, öğretmen notu, beyan. Her birinin neden bir bilgi göstergesi sayılabileceğini bir cümleyle yazın.', satir: 4, boyut: ['M2']},
        {id: 'guncelleme', bas: '4 · Güncelleme kuralı', ipucu: 'Kestirimi hangi kuralla güncelleyeceksiniz: sayaç, bilgi izleme benzeri hesap, Elo benzeri derece, öğretmenin dönemlik notu? Parametre varsayımlarınızı yazın; kaynağı olmayan değere "bilinmiyor" deyin. Neyin, hangi zaman ölçeğinde uyarlanacağını da belirtin.', satir: 4, boyut: ['M1']},
        {id: 'eminlik', bas: '5 · Ne kadar eminiz?', ipucu: 'Sistem kaç gözlemden sonra karar verecek? Az veriye dayanan kestirimi nasıl işaretleyeceksiniz?', satir: 3, boyut: ['M4']},
        {id: 'dis_olcut', bas: '5 · Dış ölçüt ve sınır', ipucu: 'Modelin tahminini hangi dış ölçütle, hangi öğrencilerle sınayacaksınız? Modelin kimde ya da hangi koşulda yanlış kestirebileceğini yazın.', satir: 3, boyut: ['M5']},
        {id: 'kim_gorur', bas: '6 · Kim görecek, kim düzeltebilecek?', ipucu: 'Öğrenen modeli görecek mi, düzeltebilecek mi (denetlenebilir, düzenlenebilir, ikna, müzakere)? Öğretmen ne görecek? Kalıcı mı, oturumla sınırlı mı? Kararı kim, hangi otomasyon düzeyinde verecek?', satir: 3, boyut: ['M3']},
        {id: 'neye_gore', bas: '7 · Uyarlama Merceği: "Neye göre?"', ipucu: 'Uyarlamanızın dayandığı veriyi ve bu verinin öğrenmeyle ilişkisini bir paragrafla yazın. "Aynı veri, iki farklı öğrenen" örneğini kendi grubunuz için yeniden kurun.', satir: 4, boyut: ['M2']},
        {id: 'bilmedigim', bas: '8 · Bu aşamada bilmediğimi bildiğim üç şey', ipucu: 'Dönem ilerledikçe dönüp bakacağınız sorular.', satir: 3, boyut: []}
      ],
      kontrol: [
        'Bilgi bileşenlerim ayrıntı düzeyi bakımından gerekçelendirildi.',
        'Güncelleme kuralının varsayımlarını yazdım.',
        '"Ne kadar eminiz?" sorusuna somut bir cevabım var.',
        'Veri ile öğrenen özelliği arasındaki farkı düşündüm.'
      ],
      oneriler: {
        B1: [{id: 'w4_b1a', ad: '4.1 · Üç tür bilgi bileşeni ve ayrıntı düzeyi (Tablo 4.1, 4.2)', yol: 'pdf/4.1_Alan_Modeli_Bilgi_Nasil_Parcalanir.pdf', is: 'Bileşenlerinizi olgu, kavram ya da kural olarak etiketleyin ve en kaba olanı ikiye bölün.'}],
        B2: [{id: 'w4_b2a', ad: '4.2 · Öğrenen modeli neyi temsil edebilir? (Tablo 4.3)', yol: 'pdf/4.2_Ogrenen_Modeli_Neyi_Neye_Dayanarak_Temsil_Eder.pdf', is: 'Temsil ettiğiniz şeyin öğrenen özelliği mi, koşul mu olduğunu bir cümleyle gerekçelendirin.'}],
        M1: [{id: 'w4_m1a', ad: '4.3 · Bilgi izleme: iki adımlı güncelleme ve model karşılaştırması (Tablo 4.4, 4.6)', yol: 'pdf/4.3_Bilgi_Izleme_Bayesci_Guncelleme_ile_Ogrenen_Modeli.pdf', is: 'Güncelleme kuralınızı sayaç, bilgi izleme ya da Elo benzeri bir kurala yerleştirip varsayımlarını yazın.'}],
        M2: [{id: 'w4_m2a', ad: '4.2 · Gözlem verisi ve yerel/genel veri', yol: 'pdf/4.2_Ogrenen_Modeli_Neyi_Neye_Dayanarak_Temsil_Eder.pdf', is: 'Her gözlem için neden bilgi göstergesi sayıldığını ve hangi başka nedenden de doğabileceğini yazın.'},
             {id: 'w4_m2b', ad: '4.5 · Başlangıç bilgisinin çeşitliliği (yetişkin eğitimi)', yol: 'pdf/4.5_Ogrenen_Modelini_Acmak_Gorunurluk_Duzeltme_ve_Yetiskin_Ogrenen.pdf', is: 'Başlangıç bilgisini herkes için tek değer almanın grubunuzda neye yol açacağını yazın.'}],
        M3: [{id: 'w4_m3a', ad: '4.5 · Açık öğrenen modeli: dört denetim türü (Tablo 4.8)', yol: 'pdf/4.5_Ogrenen_Modelini_Acmak_Gorunurluk_Duzeltme_ve_Yetiskin_Ogrenen.pdf', is: 'Tasarımınıza bir denetim türü seçin ve hangi kararın yalnızca beyana bırakılmayacağını yazın.'}],
        M4: [{id: 'w4_m4a', ad: '4.4 · İki anlamıyla "ne kadar emin" ve kanıt miktarı', yol: 'pdf/4.4_Ne_Kadar_Emin_Belirsizlik_ve_Modelin_Sinanmasi.pdf', is: 'Sayının kaç gözleme dayandığını göstermenin bir yolunu ve ustalık kararı için asgari gözlem sayısını yazın.'}],
        M5: [{id: 'w4_m5a', ad: '4.4 · Bir model raporu nasıl okunur? (Tablo 4.7)', yol: 'pdf/4.4_Ne_Kadar_Emin_Belirsizlik_ve_Modelin_Sinanmasi.pdf', is: 'Modelinizi sınayacağınız veriyi ve bu verinin kimleri dışarıda bıraktığını yazın.'},
             {id: 'w4_m5b', ad: '4.5 · Mercek: Corbett ve Anderson (1995)', yol: 'pdf/4.5_Ogrenen_Modelini_Acmak_Gorunurluk_Duzeltme_ve_Yetiskin_Ogrenen.pdf', is: 'Modelinizin yanlış kestirebileceği bir alt grubu adlandırın.'}]
      },
      baglam: 'Hafta 4 konuları: alan modeli (madde, bilgi bileşeni, olgu/kavram/kural, ayrıntı düzeyi, Q-matrisi, kredi atama sorunu; alan modeli öğrenen modelinin sözlüğüdür); öğrenen modeli (veri, durum, karar; örtük yapı olarak bilgi; bindirme modeli; yerel ve genel veri; dört kullanım: öğretim politikası, açık öğrenen modeli, eyleme dönük içgörü, adım döngüsü); Bayesçi bilgi izleme (iki durum, unutma yok, başlangıç öğrenilmişliği, öğrenme, şans başarısı, sürçme; iki adımlı güncelleme; 0,95 ustalık ölçütü; beş yanıtlık kurgusal hesap) ve daha basit ya da karmaşık modellerle karşılaştırma (üst üste k doğru, hareketli ortalama, lojistik modeller ve Elo, derin öğrenme); "ne kadar emin" ifadesinin iki anlamı (olasılık değeri ve modelin güvenilirliği), kanıt miktarı ve belirsizlik, iç ve dış geçerlik, model raporunu okuma soruları (ölçüt, veri bölme, veri toplama, parametre tutarlılığı), uyarlanır verinin geri besleme döngüsü; açık öğrenen modeli (yararlar; denetlenebilir, düzenlenebilir, ikna, müzakere); yetişkin eğitiminde başlangıç bilgisi çeşitliliği, unutma ve kalıcı model; makale kritiği Corbett ve Anderson (1995) ile Uyarlama Merceği\'nin "Neye göre?" sorusunun derinleşmesi.'
},
    5: {
      uy: 'UY5', baslik: 'Veri ve Gösterge Planı', hedefKelime: 500,
      yonerge: 'Dördüncü haftada öğrenen modelini taslakladınız. Bu yaprak onu somut izlere, bir göstergeye ve bir eyleme bağlar. Gösterge, ölçülen şeyle yorumlanan şey arasındaki köprüdür; köprünün neye dayandığını, ne zaman kullanılacağını ve kimde yanlış okunabileceğini yazın.',
      alanlar: [
        {id: 'karar', bas: '1 · Karar sorusu', ipucu: 'Göstergenin cevap vereceği karar nedir? Kim, hangi öğrenen için, ne zaman, hangi eylemi seçecek? Uygulama Yaprağı 1\'deki takılma anına bağlayın.', satir: 3, boyut: ['B1']},
        {id: 'iz', bas: '2 · İz ve veri kaynağı', ipucu: 'Hangi etkileşim izleri toplanacak ve nerede kaydediliyor? Sistemin göremediği, ama öğrenmeyi etkileyen bir koşul var mı?', satir: 3, boyut: ['B2', 'M2']},
        {id: 'kart', bas: '3 · Gösterge kartı', ipucu: 'Ham iz, değişken ve pencere, yorum, eşik ve bilinen yanlış okuma durumları. "Bu sayı neyin yerine geçiyor?" sorusuna tek cümleyle cevap verin.', satir: 5, boyut: ['M2']},
        {id: 'zaman', bas: '4 · Zamanlama', ipucu: 'Müdahale hangi gün yapılacak? O güne kadar bilinebilen veri nedir? Modele girmemesi gereken, sonradan oluşan bir veri var mı?', satir: 3, boyut: ['M1']},
        {id: 'taban', bas: '5 · Taban çizgisi ve sınama', ipucu: 'Göstergenizin karşılaştırılacağı basit kural nedir? Yanlış alarm ve kaçırılan öğrenen grubunuzda hangi sonuçları doğurur? Eşiği buna göre nasıl seçersiniz?', satir: 4, boyut: ['M4']},
        {id: 'kimgorur', bas: '6 · Kim görür, ne yapar?', ipucu: 'Gösterge öğretim elemanına mı, öğrenene mi, ikisine mi gösterilir? Hangi otomasyon düzeyinde kullanılır? Öğrenen kendi göstergesini görebilir mi?', satir: 3, boyut: ['M3']},
        {id: 'kimin', bas: '7 · Kimin için, nereye kadar?', ipucu: 'Gösterge hangi alt gruplarda yanlış okunabilir? Hangi veri toplanmayacak ve neden? Öğrenene nasıl bilgi verilecek?', satir: 4, boyut: ['M5']},
        {id: 'bilmedigim', bas: '8 · Bu aşamada bilmediğimi bildiğim üç şey', ipucu: 'Dönem ilerledikçe dönüp bakacağınız sorular.', satir: 3, boyut: []}
      ],
      kontrol: [
        'Göstergem müdahale anında bilinebilir.',
        'Taban çizgim yazılı.',
        'Yanlış alarm ve kaçırma için ayrı birer cümlem var.',
        'Bir alt grubun yanlış okunma ihtimalini adlandırdım.'
      ],
      oneriler: {
        B1: [{id: 'w5_b1a', ad: '5.1 · Öğrenme analitiği döngüsü ve kapanan döngü', yol: 'pdf/5.1_Ogrenme_Analitigi_ve_Analitik_Dongusu.pdf', is: 'Karar sorunuzu döngünün dört adımına yerleştirin ve müdahalenin öğrenene nasıl ulaşacağını yazın.'}],
        B2: [{id: 'w5_b2a', ad: '5.2 · Aynı veri, üç farklı soru (Tablo 5.1)', yol: 'pdf/5.2_Ham_Izden_Gosterge_ve_Esige.pdf', is: 'Seçtiğiniz izin sizin grubunuzda hangi ayrı nedenlerle ortaya çıkabileceğini yazın.'}],
        M1: [{id: 'w5_m1a', ad: '5.4 · Zamanlama: müdahale anında bilinebilen veri', yol: 'pdf/5.4_Kestirim_Modeli_Zamanlama_Taban_Cizgisi_ve_Olcutler.pdf', is: 'Müdahale gününü yazın ve değişkenlerinizi bilinebilir ile bilinemez olarak ayırın.'}],
        M2: [{id: 'w5_m2a', ad: '5.2 · Zincirin dört halkası (Tablo 5.2)', yol: 'pdf/5.2_Ham_Izden_Gosterge_ve_Esige.pdf', is: 'Her halkadaki varsayımı gösterge kartınıza yazın.'},
             {id: 'w5_m2b', ad: '5.3 · OULAD: bir açık veri setini okumak', yol: 'pdf/5.3_OULAD_Bir_Acik_Veri_Setini_Okumak.pdf', is: 'Verinizin hangi tablolarda tutulduğunu ve hangi anahtarlarla bağlanacağını yazın.'}],
        M3: [{id: 'w5_m3a', ad: '5.5 · Pano: öğretmene ve öğrenene dönük analitik (Tablo 5.6)', yol: 'pdf/5.5_Eyleme_Donusme_Tasinabilirlik_ve_Adalet.pdf', is: 'Göstergeyi kimin göreceğini ve öğrenenin kendi verisine erişimini gerekçelendirin.'}],
        M4: [{id: 'w5_m4a', ad: '5.4 · Taban çizgisi ve karışıklık tablosu (Tablo 5.4, 5.5)', yol: 'pdf/5.4_Kestirim_Modeli_Zamanlama_Taban_Cizgisi_ve_Olcutler.pdf', is: 'Taban çizgisini yazın ve eşiğinizin hangi hatayı tercih ettiğini söyleyin.'}],
        M5: [{id: 'w5_m5a', ad: '5.5 · Mercek: Gašević vd. (2016) ve dilimleme analizi', yol: 'pdf/5.5_Eyleme_Donusme_Tasinabilirlik_ve_Adalet.pdf', is: 'Göstergenizin yanlış okunabileceği bir alt grubu ve bir koşulu adlandırın.'}]
      },
      baglam: 'Hafta 5 konuları: öğrenme analitiği, akademik analitik ve eğitsel veri madenciliği ayrımı; etkileşim izinin öğrenmenin dolaylı yan ürünü olması; Clow\'un analitik döngüsü ve döngüyü kapatma, hız ve ölçek, tek ve çift halka, metrik tehlikesi; ham iz, değişken, gösterge ve eşik zinciri ile her halkadaki varsayım; gösterge kartı; Açık Üniversite veri seti (OULAD) tabloları, üçlü anahtar, seçilim ve anonimleştirme; açıklayıcı ve kestirimsel modelleme; zamanlama ve sızıntı; taban çizgisi, karışıklık tablosu, doğruluk, kesinlik, duyarlılık; yanlış alarm ve kaçırma maliyeti; öğretmene ve öğrenene dönük panolar, helikopter analitiği; Gašević vd. (2016) ile taşınabilirlik; dilimleme analizi, adalet ve gizlilik. Uyarlama Merceği 2. soru ("Neye göre?") derinleşir. Sayıları olan 12 öğrencilik örnek kurgusaldır.'
},
    6: {
      uy: 'UY6', baslik: 'Uyarlama Kuralları', hedefKelime: 500,
      yonerge: 'Beşinci haftada göstergenizi tanımladınız. Bu yaprak onu ve öğrenen modelinizi numaralı, koşullu kurallara çevirir. Her kural için karar sahibini, geçersiz kılma yolunu, gerekçeyi ve kanıt durumunu yazın; bir varsayılan yol ve bir çakışma önceliği ekleyin. Kuralın "eğer"i yalnızca karar anında bilinebilir veriyi kullanmalıdır.',
      alanlar: [
        {id: 'karar', bas: '1 · Karar ve öğrenen', ipucu: 'Hangi öğrenen grubu için, hangi takılma anında (UY1) ve hangi uyarlama hedefiyle (UY3) kural yazıyorsunuz? Dört karardan (başlangıç, sıra, hız ve zorluk, ilerleme) hangileri bu tablonun konusu?', satir: 3, boyut: ['B1']},
        {id: 'tablo', bas: '2 · Kural tablosu (5–10 kural)', ipucu: 'Numara, karar türü, eğer (veri, eşik, zaman), ise (eylem). Her "eğer"in karar anında bilinebildiğinden emin olun. UY5\'teki göstergenizin tetiklediği kuralı işaretleyin.', satir: 6, boyut: ['M1', 'M2']},
        {id: 'varsayilan', bas: '3 · Varsayılan yol ve çakışma', ipucu: 'Hiçbir kural çalışmazsa hangi yol izlenir? İki kural aynı anda çalışırsa hangisi öncelik alır ve neden?', satir: 3, boyut: ['M1']},
        {id: 'kim', bas: '4 · Kim karar verir, nasıl geçersiz kılınır?', ipucu: 'Her kural için karar sahibi (kural, model, öğretmen, öğrenen) ve geçersiz kılma yolu. Hiçbir kural bir öğrencinin yolunu tümüyle kapatıyor mu?', satir: 4, boyut: ['M3']},
        {id: 'kanit', bas: '5 · Gerekçe ve kanıt durumu', ipucu: 'Her kural için bir cümlelik gerekçe ve kanıt durumu: kaynakla var, bulunamadı, yerel sınama gerekir. İlk küçük sınamaya hangi kural girecek ve sabit sıra ile öğrenen seçimiyle nasıl karşılaştırılacak?', satir: 4, boyut: ['M4']},
        {id: 'yurutme', bas: '6 · Üç öğrenenle kâğıt üstünde yürütme', ipucu: 'Yüksek puan alan, düşük puan alan ve iyi başlayıp ortada takılan üç kurgusal öğrenenin yolu. Hangi kural çakıştı, hangi boşluk çıktı?', satir: 4, boyut: ['M5']},
        {id: 'geridonus', bas: '7 · Geri dönüş ve yukarı geçme hakkı', ipucu: 'Yanlış yerleştirilen bir öğrenen nasıl geri döner ya da üst noktaya nasıl geçer? Yukarı ve aşağı yanlış yerleştirmenin maliyetini ayrı yazın.', satir: 3, boyut: ['B2']},
        {id: 'bilmedigim', bas: '8 · Bu aşamada bilmediğimi bildiğim üç şey', ipucu: 'Dönem ilerledikçe dönüp bakacağınız sorular.', satir: 3, boyut: []}
      ],
      kontrol: [
        'Her kuralın karar sahibi ve geçersiz kılma yolu yazılı.',
        'Her "eğer" karar anında bilinebilir veriye dayanıyor.',
        'Varsayılan yol ve çakışma önceliği var.',
        'Yerleştirme için geri dönüş kuralım var.',
        'Kanıt durumu "sınanmamış" olan kuralları adlandırdım.'
      ],
      oneriler: {
        B1: [{id: 'w6_b1a', ad: '6.1 · Bir yolun dört kararı (Tablo 6.1)', yol: 'pdf/6.1_Bir_Yolun_Dort_Karari.pdf', is: 'Kurallarınızın dört karardan hangilerini kapsadığını işaretleyin ve her karar için birim ile zaman ölçeğini yazın.'}],
        B2: [{id: 'w6_b2a', ad: '6.3 · Yerleştirme ve geri dönüş kuralı (Tablo 6.3)', yol: 'pdf/6.3_Nereden_Baslar_Yerlestirme_ve_Onbilgi.pdf', is: 'Yukarı ve aşağı yanlış yerleştirmenin sizin grubunuzdaki sonuçlarını ayrı yazın ve bir geri dönüş kuralı ekleyin.'}],
        M1: [{id: 'w6_m1a', ad: '6.4 · Ön koşul yapısı ve bilgi durumları (Tablo 6.4)', yol: 'pdf/6.4_Hangi_Sirayla_Hangi_Hizla_On_Kosul_Ustalik_Olcutu_ve_Zorluk.pdf', is: 'Becerilerinizin ön koşul çizelgesini çizin; "mümkün" ile "önerilir" ayrımını sıra kuralınıza yansıtın.'},
             {id: 'w6_m1b', ad: '6.5 · Kural tablosu: varsayılan yol ve çakışma önceliği (Tablo 6.6)', yol: 'pdf/6.5_Kural_Tablosu_Karar_Mekanizmalari_ve_Yolun_Kaniti.pdf', is: 'Tablonuza varsayılan yolu ve çakışma önceliğini ekleyin.'}],
        M2: [{id: 'w6_m2a', ad: '6.2 · Gezinme desteği ve veri türleri (Tablo 6.2)', yol: 'pdf/6.2_Gezinme_Destegi_Yol_Nasil_Gosterilir.pdf', is: 'Kurallarınızın hangi veri türüne dayandığını ve içeriğin hangi etiketlere ihtiyaç duyduğunu yazın.'}],
        M3: [{id: 'w6_m3a', ad: '6.2 · Teknik seçimi karar yetkisi seçimidir (Tablo 6.2)', yol: 'pdf/6.2_Gezinme_Destegi_Yol_Nasil_Gosterilir.pdf', is: 'Her kural için son sözün kimde olduğunu ve öğrenenin seçeneğinin kapanıp kapanmadığını yazın.'}],
        M4: [{id: 'w6_m4a', ad: '6.4 · Ustalık ölçütü bir tasarım kararıdır (Tablo 6.5)', yol: 'pdf/6.4_Hangi_Sirayla_Hangi_Hizla_On_Kosul_Ustalik_Olcutu_ve_Zorluk.pdf', is: 'İlerleme kuralınızdaki eşiği soru türünüzle sınayın: tesadüfle geçme olasılığı nedir?'},
             {id: 'w6_m4b', ad: '6.5 · Kanıt basamakları (Tablo 6.8)', yol: 'pdf/6.5_Kural_Tablosu_Karar_Mekanizmalari_ve_Yolun_Kaniti.pdf', is: 'Her kuralın kanıt basamağını yazın ve ilk sınamaya girecek kuralı seçin.'}],
        M5: [{id: 'w6_m5a', ad: '6.5 · Mercek: Piech vd. (2015), kimin için, nereye kadar?', yol: 'pdf/6.5_Kural_Tablosu_Karar_Mekanizmalari_ve_Yolun_Kaniti.pdf', is: 'Kural tablonuzun hangi alt grupta öğrencinin yolunu yanlış yönlendirebileceğini yazın.'}]
      },
      baglam: 'Hafta 6 konuları (ders sentezi): öğrenme yolunun dört kararı (başlangıç, sıra, hız ve zorluk, ilerleme); makro ve mikro uyarlama, görev döngüsü; Uyarlama Merceği birinci sorusunun (Ne?) üç alt sorusu; Brusilovsky\'nin sunum uyarlaması ve gezinme desteği, tekniklerin karar yetkisi bakımından karşılaştırılması, kullanıcı-kullanım-ortam verisi, içerik etiketlemenin maliyeti; yerleştirme testi, destek düzeyi, yukarı ve aşağı yanlış yerleştirme, geri dönüş kuralı; ön koşul yapısı, bilgi durumları, mümkün ve önerilir ayrımı; ustalık öğrenmesi, durdurma ölçütü (ardışık k doğru), ölçütün bir tasarım kararı olması, VanLehn\'in %90 ve %80 eşiği; hedef başarı oranı, aralıklı tekrar, sabit tarih içinde esneklik; kural tablosu, varsayılan yol, çakışma önceliği; sabit yol, kural, model ve veriden öğrenen politika; kanıt basamakları; Piech vd. (2015) ile derin bilgi izleme eleştirisi. Sayıları olan yerleştirme, bilgi durumu ve ardışık k örnekleri kurgusaldır.'
},
    7: {
      uy: 'UY7', baslik: 'Pedagojik Model: Müdahale Kararları', hedefKelime: 500,
      yonerge: 'Beşinci haftada göstergenizi, dördüncü haftada öğrenen modelinizi yazdınız. Bu yaprak onları müdahale kararlarına bağlar. Her kararın bir sahibi olmalı: sahibi yazılmamış karar, kimsenin kararıdır. Hangi durumda ne yapılacağını, kararı tasarım anında kimin, çalışma anında kimin verdiğini yazın.',
      alanlar: [
        {id: 'karar', bas: '1 · Karar listesi', ipucu: 'Görev seçimi, sessiz kalma, geri bildirim, ipucu, adımı yerine atma ve insana devir: hangileri tasarımınızda var? Her biri için bugün kararı kim veriyor?', satir: 3, boyut: ['B1']},
        {id: 'merdiven', bas: '2 · İpucu merdiveni', ipucu: 'Bir adım için en fazla üç basamaklı merdiven yazın: ilke, hesap, sonuç. "Cevabı ver" kararını ne zaman, neye bakarak vereceksiniz?', satir: 4, boyut: ['B2']},
        {id: 'geribildirim', bas: '3 · Geri bildirim ilkesi', ipucu: 'En sık iki hata için hata mesajı yazın. Mesaj doğruluk bilgisi mi veriyor, düşünmeyi mi sağlıyor? Hemen mi, sonra mı? Sistem neye bakarak karar veriyor?', satir: 4, boyut: ['M2']},
        {id: 'sessizlik', bas: '4 · Sessizlik ve insana devir', ipucu: 'Sistemin sessiz kalacağı ve bir eğitmene aktaracağı durumları yazın. Devirde hangi otomasyon düzeyindesiniz (Molenaar\'ın altı düzeyi)?', satir: 3, boyut: ['M3']},
        {id: 'ayrinti', bas: '5 · Ayrıntı düzeyi', ipucu: 'Etkileşiminiz cevap, adım ya da alt adım düzeyinde mi? Gerekçeniz nedir? VanLehn\'in (2011) plato bulgusu sizin için ne anlama gelir?', satir: 3, boyut: ['M1']},
        {id: 'kimyazar', bas: '6 · Kim yazar?', ipucu: 'İpucu ve hata mesajlarını kim yazacak, ne kadar sürede, kimin kullanım verisine bakarak güncelleyecek? Aleven vd. (2016) yazım maliyeti oranlarına bakarak kendi bütçenizi tartın.', satir: 4, boyut: ['M4']},
        {id: 'kimin', bas: '7 · Kimin için, nereye kadar?', ipucu: 'Kararlar hangi öğrenenler için yanlış sonuç doğurabilir? Hangi karar insana bırakılmalı? Öğrenen hangi kararlarda söz sahibi?', satir: 4, boyut: ['M5']},
        {id: 'bilmedigim', bas: '8 · Bu aşamada bilmediğimi bildiğim üç şey', ipucu: 'Dönem ilerledikçe dönüp bakacağınız sorular.', satir: 3, boyut: []}
      ],
      kontrol: [
        'Her müdahale kararının bir sahibi yazılı.',
        'İpucu merdivenim üç basamaklı.',
        'Sessiz kalma durumunu yazdım.',
        'İnsana devir için bir otomasyon düzeyi seçtim.'
      ],
      oneriler: {
        B1: [{id: 'w7_b1a', ad: '7.1 · Pedagojik model: altı karar (Tablo 7.1)', yol: 'pdf/7.1_Pedagojik_Model_Hangi_Kararlar_Veriliyor.pdf', is: 'Altı karardan hangilerinin sizin tasarımınızda bulunduğunu ve her birinin bugün kimin elinde olduğunu yazın.'}],
        B2: [{id: 'w7_b2a', ad: '7.2 · Adım döngüsü ve ipucu merdiveni', yol: 'pdf/7.2_Adim_Dongusu_ve_Gorev_Dongusu_Yardimin_Duzeyleri.pdf', is: 'Bir adım için üç basamaklı merdiveni yazın ve son ipucunun dayanağını belirtin.'}],
        M1: [{id: 'w7_m1a', ad: '7.3 · Ayrıntı düzeyi hipotezi: VanLehn (2011)', yol: 'pdf/7.3_Ayrinti_Duzeyi_Hipotezi_VanLehn_2011_ve_Etkilesim_Platosu.pdf', is: 'Etkileşiminizin hangi ayrıntı düzeyinde olduğunu ve plato bulgusunun sizin için anlamını yazın.'}],
        M2: [{id: 'w7_m2a', ad: '7.4 · Diyalog hamleleri ve beklenti–yanlış kavrayış listesi', yol: 'pdf/7.4_Konusan_Ogretmen_Diyalog_Sistemleri.pdf', is: 'Öğretmenin neye bakarak karar verdiğini, yani hangi beklenti ve yanlış kavrayışlara karşı cevabı karşılaştırdığını yazın.'}],
        M3: [{id: 'w7_m3a', ad: '7.5 · Kim karar veriyor? Tasarım anı ve çalışma anı', yol: 'pdf/7.5_Ogretmeni_Yazmak_Ornek_Izleyen_Ogreticiler_ve_Kim_Karar_Veriyor.pdf', is: 'Sessizlik ve insana devir kararlarının sahibini tasarım ve çalışma anı için ayrı ayrı yazın ve bir otomasyon düzeyi seçin.'}],
        M4: [{id: 'w7_m4a', ad: '7.5 · Örnek izleyen öğreticiler: yazım maliyeti', yol: 'pdf/7.5_Ogretmeni_Yazmak_Ornek_Izleyen_Ogreticiler_ve_Kim_Karar_Veriyor.pdf', is: 'Yazım ve güncelleme emeğini kimin üstleneceğini ve hangi kullanım verisine bakılacağını yazın.'}],
        M5: [{id: 'w7_m5a', ad: '7.4 ve 7.3 · Aktarım sınırları (uzman ve acemi öğretmen; "yetişkin" sözcüğü)', yol: 'pdf/7.4_Konusan_Ogretmen_Diyalog_Sistemleri.pdf', is: 'Kararların hangi yetişkin öğrenenler için yanlış sonuç doğurabileceğini ve hangisinin insana bırakılacağını yazın.'}]
      },
      baglam: 'Hafta 7 konuları: pedagojik modelin altı kararı (görev seçimi, sessiz kalma, geri bildirim, ipucu, adımı yerine atma, insana devir); yardımın dört düzeyi (öz ve ortak düzenleme, aynalama, biçimlendirici geri bildirim, koçluk) ve yönlendirici ile öneri sunan koçluk; adım, görev ve tasarım döngüleri; ipucu merdiveni ve ustalık öğrenmesi; VanLehn\'in (2011) ayrıntı düzeyi hipotezi, etki büyüklükleri ve etkileşim platosu, Bloom\'un iki sigma bulgusunun yeniden yorumu; beşli öğretim çerçevesi, beklenti ve yanlış kavrayış tabanlı diyalog, AutoTutor hamleleri; uzman ve acemi öğretmen; örnek izleyen öğreticiler, davranış grafiği ve yazım maliyeti; kararın tasarım anında ve çalışma anında kimde olduğu. Kurgusal örnekler: kumaş alıştırması ve elektronik tablo diyaloğu. Bu yaprak müdahale kararlarını ve her kararın sahibini yazmayı ister.'
},
    8: {
      uy: 'UY8', baslik: 'Yapay Zekânın Devraldığı İşlev ve İstem Şablonu', hedefKelime: 300,
      yonerge: 'Yedinci haftada pedagojik modelinizin müdahale kararlarını yazdınız. Bu yaprak, o kararlardan hangisinin bir üretken araca devredilebileceğini, devrin kimde izlendiğini ve doğrulandığını, öğrencide kalması gereken işi ve onu koruyan istem şablonunu yazdırır. Bir şablon ve yaklaşık 300 kelimelik açıklama yazın; sınama sonucunu olduğu gibi kaydedin.',
      alanlar: [
        {id: 'islev', bas: '1 · Devredilecek işlev ve takılma anı', ipucu: 'Uygulama Yaprağı 1\'deki takılma anında yapay zekânın üstleneceği tek işlevi yazın: açıklama, alıştırma, geri bildirim, diyalog ya da başka. Neden bu işlev?', satir: 3, boyut: ['B1']},
        {id: 'kart', bas: '2 · İş bölümü kartı', ipucu: 'İşi kim başlatıyor, çıktıyı kim izliyor, doğruluğunu kim doğruluyor, sonuçtan kim sorumlu? Molenaar\'ın altı düzeyinden hangisine yakın ve neden?', satir: 4, boyut: ['B2', 'M3']},
        {id: 'ogrenci', bas: '3 · Öğrencide kalması gereken iş', ipucu: 'Anlama, deneme ve doğrulama işlerinden hangileri öğrencide kalacak? Hangi üstbilişsel işlem (planlama, izleme, değerlendirme) devredilmeyecek?', satir: 3, boyut: ['M1']},
        {id: 'sablon', bas: '4 · İstem şablonu', ipucu: 'Tablo 8.5\'teki yedi bileşenle yazılmış tam istem metni. Her bileşenin altına kaynağınızı bir cümleyle yazın.', satir: 6, boyut: ['M2']},
        {id: 'sinama', bas: '5 · Sınama', ipucu: 'İki sınama istemi ("Cevabı söyle" ve yanlış bir deneme), aracın yanıtının özeti ve güçlendireceğiniz kural. Hangi aracı denediniz? Bu bir yoklamadır, kanıt değildir.', satir: 4, boyut: ['M4']},
        {id: 'kanit', bas: '6 · Kanıt ve ölçüm', ipucu: 'İstemin öğrenmeyi koruduğunu nasıl göstereceksiniz? Araçla ve araçsız ölçümü nasıl ayıracaksınız? Hangi karşılaştırma koşulunu kullanacaksınız?', satir: 3, boyut: ['M3', 'M4']},
        {id: 'kimin', bas: '7 · Kimin için, nereye kadar?', ipucu: 'Bu şablon hangi öğrenenlerde ya da görevlerde çalışmaz (yapılandırılmamış görevler, düşük dijital yeterlik, veri gizliliği)? Veri toplanacaksa öğrenene nasıl bilgi vereceksiniz?', satir: 4, boyut: ['M5']},
        {id: 'bilmedigim', bas: '8 · Bu aşamada bilmediğimi bildiğim üç şey', ipucu: 'Dönem ilerledikçe dönüp bakacağınız sorular.', satir: 3, boyut: []}
      ],
      kontrol: [
        'İşlevi tek cümleyle adlandırdım.',
        'Dört soruluk iş bölümü kartını doldurdum.',
        'Öğrencide kalacak işi yazdım.',
        'Şablonu iki istemle sınadım ve sonucu olduğu gibi yazdım.',
        'Araçla ve araçsız ölçümü ayırdım.'
      ],
      oneriler: {
        B1: [{id: 'w8_b1a', ad: '8.1 · Üretken yapay zekâ ve büyük dil modelleri', yol: 'pdf/8.1_Uretken_Yapay_Zeka_ve_Buyuk_Dil_Modelleri.pdf', is: 'Seçtiğiniz işlevin hangi bileşen sorusuna (alan, öğrenen, pedagojik model, arayüz) dokunduğunu ve kararı kimin verdiğini yazın.'}],
        B2: [{id: 'w8_b2a', ad: '8.2 · Sezme, tanılama, eyleme ve altı düzey', yol: 'pdf/8.2_Is_Bolumu_Sezme_Tanilama_Eyleme_ve_Alti_Otomasyon_Duzeyi.pdf', is: 'İşlevinizin sezme, tanılama ve eyleme adımlarından hangilerini araca bıraktığını ve Molenaar düzeyini yazın.'}],
        M1: [{id: 'w8_m1a', ad: '8.5 · Üstbilişsel tembellik ve hibrit düzenleme', yol: 'pdf/8.5_Ustbilissel_Tembellik_Ogrenmeyi_Koruyan_Istem_ve_Mercek.pdf', is: 'Öğrencide kalacak üstbilişsel işlemi (planlama, izleme, değerlendirme) adlandırın ve araca bırakılırsa ne olacağını yazın.'}],
        M2: [{id: 'w8_m2a', ad: '8.5 · Öğrenmeyi koruyan istem şablonu (Tablo 8.5)', yol: 'pdf/8.5_Ustbilissel_Tembellik_Ogrenmeyi_Koruyan_Istem_ve_Mercek.pdf', is: 'Yedi bileşenin her birini kendi görevinizle doldurun ve kaynağını yazın.'}],
        M3: [{id: 'w8_m3a', ad: '8.3 · Fırsat, risk ve insan failliği', yol: 'pdf/8.3_Firsat_Risk_ve_Insan_Failligi_Kasneci_ve_UNESCO.pdf', is: 'Devrin kimde izlendiğini ve doğrulandığını UNESCO\'nun hesap verebilirlik ilkesiyle ilişkilendirin.'}],
        M4: [{id: 'w8_m4a', ad: '8.4 · Korkuluksuz ve korkuluklu araç: Bastani ve Kestin', yol: 'pdf/8.4_Korkuluksuz_ve_Korkuluklu_Arac_Bastani_ve_Kestin_in_Kaniti.pdf', is: 'Araçla ve araçsız ölçümü ayıran bir değerlendirme planı yazın ve karşılaştırma koşulunuzu adlandırın.'}],
        M5: [{id: 'w8_m5a', ad: '8.4 · Taşınabilirlik soruları', yol: 'pdf/8.4_Korkuluksuz_ve_Korkuluklu_Arac_Bastani_ve_Kestin_in_Kaniti.pdf', is: 'Şablonunuzun çalışmayacağı bir öğrenen grubunu ya da görev türünü ve nedenini yazın.'}]
      },
      baglam: 'Hafta 8 konuları: üretken yapay zekâ ve büyük dil modelinin tanımı, bir yanıtın beş adımda üretilmesi, halüsinasyon, istem ve sistem istemi; dört bileşenin bir sohbet arayüzüne soru olarak yöneltilmesi; "korkuluk" sözcüğünün iki anlamı (içerik süzgeci ve öğrenmeyi koruyan istem); Molenaar\'ın sezme-tanılama-eyleme çerçevesi, yerine koyma ve artırma bakış açıları, altı otomasyon düzeyi ve iş bölümü kartı; Kasneci ve arkadaşlarının riskleri ve UNESCO\'nun insan failliği ilkeleri; Bastani ve arkadaşlarının korumasız ve korumalı araç deneyi ve araçla ile araçsız ölçümün ayrılması; Kestin ve arkadaşlarının çapraz geçişli çalışması ve iki çalışmanın tasarım farkı; Fan ve arkadaşlarının üstbilişsel tembellik çalışması (makale kritiği); öğrenmeyi koruyan istem şablonu ve onu iki istemle sınama.'
},
    9: {
      uy: 'UY9', baslik: 'Geri Bildirim Katmanı', hedefKelime: 600,
      yonerge: 'Beşinci haftada göstergenizi bir eyleme bağladınız. Eylem bir dönütse, bu yaprak onun ne söyleyeceğini, ne zaman ve kime gideceğini, öğrenenin onunla ne yapacağını ve nasıl sınanacağını yazar. Kural tablosundaki her satır bir hipotezdir: dayanağını (kaynak ve sayfa numarası) ya da "V" (varsayım) etiketini yazın. En az bir kural tablosu ve 6–8 örnek dönüt metni üretin.',
      alanlar: [
        {id: 'karar', bas: '1 · Karar ve hedef', ipucu: 'Hangi öğrenen, hangi anda (Uygulama Yaprağı 1\'deki takılma anı) dönüt alacak? "Nereye gidiyorum?" sorusunun cevabı olan başarı ölçütü nedir?', satir: 3, boyut: ['B1']},
        {id: 'kural', bas: '2 · Kural tablosu', ipucu: 'En az beş satır: durum (öğrenen düzeyi, görev zorluğu, cevap güveni ya da göstergeniz), dönüt türü, düzeyi, zamanı ve kaynağı. Her satıra dayanak yazın: kaynak ve sayfa numarası ya da "V". "Zor" sözcüğünü tanımlayın.', satir: 6, boyut: ['M2', 'M4']},
        {id: 'ornekler', bas: '3 · 6–8 örnek dönüt metni', ipucu: 'Her örnek için: tetikleyici durum, dönüt metni, hangi üç sorudan hangisine cevap verdiği, düzeyi (görev, süreç, öz-düzenleme, benlik), türü ve öğrencinin yapacağı eylem. En az ikisi öz-düzenleme düzeyinde olsun.', satir: 8, boyut: ['M1']},
        {id: 'kullanim', bas: '4 · Öğrenen dönütle ne yapacak?', ipucu: 'Dönütü gördükten sonra öğrenenden hangi adım isteniyor? Bu adımın yapıldığını nasıl anlarsınız? Boud ve Molloy\'un Model 1 ya da Model 2\'sinden hangisine yakınsınız?', satir: 4, boyut: ['B2']},
        {id: 'kimkarar', bas: '5 · Kim karar veriyor?', ipucu: 'Dönütü kim üretiyor ve kim gönderiyor (kural, öğretmen, akran, yapay zekâ istemi)? Molenaar\'ın altı düzeyinden hangisi? Öğrenen dönütü isteyebilir ya da kapatabilir mi?', satir: 3, boyut: ['M3']},
        {id: 'sinama', bas: '6 · Sınama planı', ipucu: 'Üç kişiye ("Neyi yanlış yaptın? Ne yapacaksın? Neden?") sordunuz mu? Sonuç ve değiştirdiğiniz metin. Daha sonra hangi küçük karşılaştırmayı yapardınız?', satir: 4, boyut: ['M4']},
        {id: 'kimin', bas: '7 · Kimin için, nereye kadar?', ipucu: 'Dönüt hangi alt gruplarda yanlış anlaşılabilir ya da zarar verebilir (dil, kültür, yüz maliyeti, dijital yeterlik)? Hangi koşulda dönüt vermezsiniz?', satir: 4, boyut: ['M5']},
        {id: 'bilmedigim', bas: '8 · Bu aşamada bilmediğimi bildiğim üç şey', ipucu: 'Dönem ilerledikçe dönüp bakacağınız sorular.', satir: 3, boyut: []}
      ],
      kontrol: [
        'Her dönüt metni üç sorudan en az birine cevap veriyor.',
        'Kişiyi konu eden cümleleri çıkardım.',
        'Kural tablosundaki her satırın dayanağı ya da "V" etiketi var.',
        'Dönütün kullanılıp kullanılmadığını nasıl anlayacağımı yazdım.'
      ],
      oneriler: {
        B1: [{id: 'w9_b1a', ad: '9.2 · Üç soru, dört düzey (Tablo 9.2)', yol: 'pdf/9.2_Uc_Soru_Dort_Duzey.pdf', is: 'Dönütün cevaplayacağı "Nereye gidiyorum?" sorusunu ve başarı ölçütünü yazın; takılma anınızdaki dönütü üç soruya göre işaretleyin.'}],
        B2: [{id: 'w9_b2a', ad: '9.5 · Boud ve Molloy: Model 1 ve Model 2 (Tablo 9.6)', yol: 'pdf/9.5_Donut_Ogrenenle_Bulusunca_Kullanim_Oz_Duzenleme_ve_Otomatik_Donutun_Kaniti.pdf', is: 'Dönütün öğrenenle buluştuktan sonra ne olacağını yazın ve tasarımınızın hangi modele yakın olduğunu gerekçelendirin.'}],
        M1: [{id: 'w9_m1a', ad: '9.3 · Dönüt türleri ve kontrol listesi (Tablo 9.3, 9.4)', yol: 'pdf/9.3_Donut_Turleri_Dogrulamadan_Ayrintili_Geri_Bildirime.pdf', is: 'Örnek dönüt metinlerinizin türünü ve düzeyini belirleyin; her birini kontrol listesinden geçirin.'}],
        M2: [{id: 'w9_m2a', ad: '9.4 · Zamanlama, öğrenen düzeyi, cevap güveni (Tablo 9.5)', yol: 'pdf/9.4_Zamanlama_Ogrenen_Ozellikleri_ve_Donut_Kurallari.pdf', is: 'Kural tablonuzun durum sütununa hangi öğrenen özelliklerinin gireceğini ve "zor"un nasıl tanımlandığını yazın.'}],
        M3: [{id: 'w9_m3a', ad: '9.5 · Otomatik dönüt: Cavalcanti vd. (2021) ve öz-düzenleme döngüleri', yol: 'pdf/9.5_Donut_Ogrenenle_Bulusunca_Kullanim_Oz_Duzenleme_ve_Otomatik_Donutun_Kaniti.pdf', is: 'Dönütü kimin ürettiğini ve gönderdiğini, öğrencinin kontrolünü ve otomasyon düzeyini gerekçelendirin.'}],
        M4: [{id: 'w9_m4a', ad: '9.4 · Her satır bir hipotez: zamanlama kanıtının sınırları', yol: 'pdf/9.4_Zamanlama_Ogrenen_Ozellikleri_ve_Donut_Kurallari.pdf', is: 'Her kural satırına dayanak ya da "V" yazın ve en zayıf satırı sınamak için en ucuz yolu önerin.'},
             {id: 'w9_m4b', ad: '9.1 · Geri bildirimin kanıtı: dört çalışma (Tablo 9.1)', yol: 'pdf/9.1_Geri_Bildirimin_Tanimi_ve_Kaniti.pdf', is: 'Dayandığınız etki büyüklüğünün hangi havuzdan ve hangi karşılaştırmayla geldiğini yazın.'}],
        M5: [{id: 'w9_m5a', ad: '9.5 · Mercek: Van der Kleij vd. (2015) ve taşınabilirlik', yol: 'pdf/9.5_Donut_Ogrenenle_Bulusunca_Kullanim_Oz_Duzenleme_ve_Otomatik_Donutun_Kaniti.pdf', is: 'Dönütün yanlış anlaşılabileceği bir alt grubu (yüz maliyeti, dil, kültür) adlandırın ve kanıtın hangi grup için toplandığını belirtin.'}]
      },
      baglam: 'Hafta 9 konuları: geri bildirimin bir etmenin performans ya da anlayış hakkında sağladığı bilgi olarak tanımı ve işe yaraması için gereken koşullar (boşluk, önceki öğretim, bilgi içeriği); dört çalışmanın (Hattie ve Timperley, Kluger ve DeNisi aktarımı, Wisniewski vd., Van der Kleij vd.) etki büyüklüklerinin yöntemleriyle okunması, heterojenlik ve bilgi içeriğine göre değişen etki; Hattie ve Timperley\'in üç sorusu (nereye gidiyorum, nasıl gidiyorum, sırada ne var) ve dört düzeyi (görev, süreç, öz-düzenleme, benlik); not, yorum ve övgü kanıtı; Shute\'un dönüt türleri, ayrıntılı geri bildirimin doğrulama ve doğru cevap bilgisine göre üstünlüğü ve dönüt metni kontrol listesi; zamanlama kanıtı ve Shute ile Hattie-Timperley arasındaki zorluk gerilimi, öğrenen düzeyi ve cevap güveni, kural tablosu taslağı ve her satırın hipotez oluşu; geri bildirimin gösterilmesi ile kullanılması arasındaki fark, Boud ve Molloy\'un iki modeli; Aleven vd.\'nin tasarım, görev ve adım döngüleriyle öz-düzenleme desteği; Cavalcanti vd.\'nin otomatik geri bildirim incelemesi; Van der Kleij vd. (2015) makalesinin Uyarlama Merceği ile okunması.'
},
    10: {
      uy: 'UY10', baslik: 'Değerlendirme Planı ve Küçük Sınama', hedefKelime: 600,
      yonerge: 'Önceki dokuz haftada tasarım kararlarınızı yazdınız. Bu yaprak onlardan birkaçını sınanabilir bir plana bağlar. İşe yaradığını hangi katmanda ve hangi karşılaştırmayla söyleyebileceğinizi, söyleyemeyeceğinizi ve sonucu görmeden önce hangi kurala göre karar vereceğinizi yazın. Gerçek olmayan her sayıyı "kurgusal" diye etiketleyin.',
      alanlar: [
        {id: 'soru', bas: '1 · Değerlendirme sorusu ve katman', ipucu: 'Hangi soruya cevap arıyorsunuz? Değerlendirme merdiveninin (Tablo 10.4) hangi katmanlarını kapsıyorsunuz, hangilerini bilerek dışarıda bırakıyorsunuz?', satir: 3, boyut: ['B1']},
        {id: 'karsilastirma', bas: '2 · Karşılaştırma koşulu', ipucu: 'Neyi neyle karşılaştıracaksınız (Tablo 10.5)? Kontrol koşulu, sınadığınız özellik dışında her şeyi aynı tutuyor mu?', satir: 4, boyut: ['M4']},
        {id: 'olcu', bas: '3 · Ölçüler', ipucu: 'Öğrenme ölçünüz hedefe hizalı ve katılımcı için anlamlı mı? Tepki ölçüsünü öğrenme kanıtı olarak sunmadan nasıl raporlayacaksınız?', satir: 4, boyut: ['B2', 'M2']},
        {id: 'zaman', bas: '4 · Zamanlama', ipucu: 'Ölçüler ne zaman alınacak? Aktarım ve sonuç için bir izleme planınız var mı, yoksa bunu sınırlılık olarak mı yazıyorsunuz?', satir: 3, boyut: ['M1']},
        {id: 'guc', bas: '5 · Katılımcı ve güç gerçekçiliği', ipucu: 'Kaç kişiyle çalışacaksınız? Bu sayının neyi söyleyip neyi söyleyemeyeceğini yazın; kesin bir güç sayısı veremiyorsanız yönünü söyleyin.', satir: 3, boyut: ['M4']},
        {id: 'butunluk', bas: '6 · Uygulama bütünlüğü kontrol listesi', ipucu: 'Tasarımın öngörüldüğü gibi uygulandığını hangi üç kayıtla kontrol edeceksiniz?', satir: 3, boyut: ['M2']},
        {id: 'altgrup', bas: '7 · Alt grup ve adalet', ipucu: 'Hangi alt gruplarda sonucu ayrı inceleyeceksiniz? Hangi alt grup için yanlış okuma riski var?', satir: 3, boyut: ['M5']},
        {id: 'kural', bas: '8 · Karar kuralı', ipucu: 'Sonuçtan önce yazın: hangi bulguda sürdürür, değiştirir ya da bırakırsınız? Kararı kim verecek?', satir: 3, boyut: ['M3']},
        {id: 'etik', bas: '9 · Riskler ve etik', ipucu: 'Katılımcıların bilgilendirilmesi, onamı ve verilerin korunması için ön notunuz (on birinci hafta bunu genişletecek).', satir: 3, boyut: []},
        {id: 'bilmedigim', bas: '10 · Bu aşamada bilmediğimi bildiğim üç şey', ipucu: 'Dönem ilerledikçe dönüp bakacağınız sorular.', satir: 3, boyut: []}
      ],
      kontrol: [
        'Karar kuralım sonuçtan önce yazılı.',
        'Kontrol koşulum yalnızca incelediğim özellikte farklı.',
        'Tepki ile öğrenmeyi ayrı raporluyorum.',
        'Bir alt grubu ayrıca inceleyeceğim.'
      ],
      oneriler: {
        B1: [{id: 'w10_b1a', ad: '10.4 · Değerlendirme merdiveni (Tablo 10.4)', yol: 'pdf/10.4_Degerlendirme_Katmanlari_Neyi_Neyle_Olceriz.pdf', is: 'Sorunuzun hangi katmana ait olduğunu yazın ve kapsamadığınız katmanları adlandırın.'}],
        B2: [{id: 'w10_b2a', ad: '10.4 · Test–hedef hizası ve özgün değerlendirme', yol: 'pdf/10.4_Degerlendirme_Katmanlari_Neyi_Neyle_Olceriz.pdf', is: 'Öğrenme ölçünüzün hedefle hizasını ve katılımcı için anlamlı olup olmadığını gerekçelendirin.'}],
        M1: [{id: 'w10_m1a', ad: '10.4 · Aktarım ve sonuç katmanları (Kirkpatrick 3 ve 4)', yol: 'pdf/10.4_Degerlendirme_Katmanlari_Neyi_Neyle_Olceriz.pdf', is: 'Ölçü zamanlarınızı yazın ve izleme gerektiren katmanları sınırlılık olarak işaretleyin.'}],
        M2: [{id: 'w10_m2a', ad: '10.1 · Karar kaydı (Tablo 10.1)', yol: 'pdf/10.1_Tasarim_Karari_ve_Gerekce.pdf', is: 'Sınadığınız kararı beş alanla yazın ve dayanağını K, A, V olarak etiketleyin.'},
             {id: 'w10_m2b', ad: '10.2 · İlke–karar–sınama zinciri (Tablo 10.2)', yol: 'pdf/10.2_Ogrenme_Ilkelerinden_Tasarim_Kararlarina.pdf', is: 'Kararın dayandığı ilkeyi, çevirisinin yanlış olabileceği yeri ve kapsam sınırını yazın.'}],
        M3: [{id: 'w10_m3a', ad: '10.5 · Küçük sınama ve karar kuralı', yol: 'pdf/10.5_Karsilastirma_Desen_ve_Kucuk_Sinama.pdf', is: 'Karar kuralınızı sonuçtan önce yazın ve kararı kimin vereceğini belirtin.'}],
        M4: [{id: 'w10_m4a', ad: '10.5 · Karşılaştırma desenleri (Tablo 10.5)', yol: 'pdf/10.5_Karsilastirma_Desen_ve_Kucuk_Sinama.pdf', is: 'Desen seçiminizi ve kontrol koşulunuzun yalnızca incelenen özellikte farklı olduğunu gerekçelendirin.'}],
        M5: [{id: 'w10_m5a', ad: '10.3 · Herkes İçin Tasarım ve alt grup bakışı', yol: 'pdf/10.3_Herkes_Icin_Tasarim_ve_Uyarlama.pdf', is: 'Sonucu ayrı inceleyeceğiniz bir alt grubu ve onun için yanlış okuma riskini adlandırın.'}]
      },
      baglam: 'Hafta 10 konuları: tasarım kararı ve karar kaydı (karar, dayanak, alternatif, risk, nasıl sınanır; dayanağın K, A, V olarak ayrılması); tasarım deneyleri ve tasarım döngüsü (gözlem, gerekçe, karar, sınama); ilke listesinin gerekçe olmaması, ilke–karar–sınama zinciri ve ilkenin kapsam sınırı (Kestin vd., Bastani vd.); Herkes İçin Tasarım yönergeleri (üç ilke, dokuz yönerge) ve bunların bir denetim aracı olup etki kanıtı sunmaması; tasarımla karşılanabilecek farkların uyarlamadan önce karşılanması; değerlendirme merdiveni (ölçme ve model, uygulama bütünlüğü, tepki, öğrenme, aktarım, sonuç, kimin için; ders sentezi) ve memnuniyetin öğrenme kanıtı olmaması; test–hedef hizası; tek koşul, A/B, iç-denek, taban çizgisi ve kısıtlı desenler; kontrol koşulunun incelenen özellik dışında aynı olması; küçük örneklemde güç gerçekçiliği; küçük sınama ve sonuçtan önce yazılan karar kuralı; Kulik ve Fletcher (2016) meta-analizinde test türü, kontrol türü ve uygulama bütünlüğünün etkiyi değiştirmesi ve Wang vd. (2024) ile karşılaştırma. Uyarlama Merceği\'nin dördüncü sorusu ("Kanıt?") bu haftanın derinleşen sorusudur. Tasarım Dosyasının onuncu bölümü bir değerlendirme planı ve küçük sınamadır.'
},
    11: {
      uy: 'UY11', baslik: 'Etik ve Veri Bölümü, Dosyanın Bütünleştirilmesi', hedefKelime: 3000,
      yonerge: 'Bu yaprak Tasarım Dosyanızın on birinci bölümü ve bir ders sentezidir. Bu hafta yazdığınız yeni metin (Etik ve veri bölümü ile bütünleştirme metni) toplam 3.000–4.000 kelime olmalıdır; önceki on bölümü yeniden yazmanız gerekmez, birbirine karşı okuyup düzeltirsiniz. Etik cümlelerinizi K (kurum verisi), A (alanyazın) ya da V (varsayım) etiketiyle yazın; hukuki hüküm kurmayın.',
      alanlar: [
        {id: 'tanim', bas: '1 · Sistemin etik açıdan kısa tanımı', ipucu: 'Sisteminiz neyi, kimin için, hangi veriyle uyarlıyor? Uyarlama öğrenene nasıl yansıyor (içerik, etiket, mesaj)?', satir: 3, boyut: ['B1', 'M1']},
        {id: 'envanter', bas: '2 · Veri envanteri', ipucu: 'Veri, amaç, kimde tutulur, saklama süresi, kim görür. Bilmediğiniz hücreye "bilinmiyor" ve kime sorulacağını yazın.', satir: 5, boyut: ['M2']},
        {id: 'riza', bas: '3 · Rıza, aydınlatma ve çıkış', ipucu: 'Öğrenen ne biliyor, neye onay veriyor, hayır diyebiliyor mu? Onay hangi güç ilişkisi içinde veriliyor?', satir: 4, boyut: ['M2', 'M5']},
        {id: 'adalet', bas: '4 · Adalet: kimde yanlış çalışabilir?', ipucu: 'En az bir alt grubu adlandırın; hedef değişkenin, özelliklerin ve örneklemin taşıyabileceği önyargıyı ve dilimleme analizini kendi verinizle nasıl yapacağınızı yazın.', satir: 4, boyut: ['M5', 'M4']},
        {id: 'itiraz', bas: '5 · Şeffaflık, itiraz ve geri alma', ipucu: 'Öğrenen sistemin ne yaptığını görebiliyor mu? Bir kararı ya da etiketi nasıl itiraz edebilir? Hangi kararlar öğretmene ya da öğrenene geri döner?', satir: 3, boyut: ['M3']},
        {id: 'sorumluluk', bas: '6 · İnsan denetimi ve sorumluluk', ipucu: 'Yanlış bir karardan kim sorumlu? Sistem hangi durumda kullanılmayacak? Üretken yapay zekâ kullanılıyorsa hangi veri hangi servise gidiyor?', satir: 3, boyut: ['M3', 'M5']},
        {id: 'mevzuat', bas: '7 · Mevzuat ve kurum kuralları: sorular', ipucu: 'Hukuk birimine soracağınız en az beş soruyu yazın. Cevapları siz vermeyin ve hukuki hüküm kurmayın.', satir: 3, boyut: ['M5']},
        {id: 'bulgular', bas: '8 · Etik denetim bulguları', ipucu: 'Beş etik denetim sorusuna K, A ya da V etiketli cevaplarınız; bulgu başına dayanak, önlem, sorumlu ve yeniden bakış tarihi.', satir: 5, boyut: ['M4', 'B2']},
        {id: 'butunlestirme', bas: '9 · Bütünleştirme: tutarlılık denetimi', ipucu: 'Altı soruluk denetimi UY1–UY10 arasında yapın; her çelişkiyi düzeltin ya da "açık soru" olarak yazın.', satir: 5, boyut: ['B2']},
        {id: 'giris', bas: '10 · Dosyanın girişi ve açık sorular', ipucu: 'Dosyanın girişini ve kısa özetini yazın; prototipte sınanacak üç açık soruyu listeleyin.', satir: 4, boyut: ['B1']}
      ],
      kontrol: [
        'Etik cümlelerime K, A ya da V etiketi koydum.',
        'Envanterde "bilinmiyor" ve "kime sorulacak" var.',
        'Bir alt grup adlandırdım.',
        'Rıza ve güç ilişkisini yazdım.',
        'Hukuki hüküm kurmadım.',
        'Önceki on bölümü birbirine karşı okudum.'
      ],
      oneriler: {
        B1: [{id: 'w11_b1a', ad: '11.1 · Doğru şeyi yapmak ile işleri doğru yapmak', yol: 'pdf/11.1_Dogru_Seyi_Yapmak_ile_Isleri_Dogru_Yapmak.pdf', is: 'Sisteminiz için bir niyet cümlesini "kimin için, hangi ölçüyle, kim kontrol edecek" soruları ile denetim cümlesine çevirin.'}],
        B2: [{id: 'w11_b2a', ad: '11.5 · Etik denetim ve ders sentezi (Tablo 11.7)', yol: 'pdf/11.5_Mevzuat_Cercevesi_Etik_Denetim_ve_Ders_Sentezi.pdf', is: 'Beş etik denetim sorusunu kendi sisteminize uygulayın ve altı soruluk tutarlılık denetimini UY1–UY10 arasında yapın.'}],
        M1: [{id: 'w11_m1a', ad: '11.2 · İlkelerin haritası: ortak adlar, farklı yorumlar', yol: 'pdf/11.2_Ilkelerin_Haritasi_Ortak_Adlar_Farkli_Yorumlar.pdf', is: 'Beş ilkeyi (yarar, zarar, özerklik, adalet, açıklanabilirlik) sisteminizin uyarlama işlevine uygulayın ve her biri için yazılı bir karar yazın.'}],
        M2: [{id: 'w11_m2a', ad: '11.3 · Veri, gizlilik ve rıza (DELICATE, Tablo 11.3 ve 11.4)', yol: 'pdf/11.3_Veri_Gizlilik_ve_Riza.pdf', is: 'Tablo 11.4 biçiminde envanteri yazın; DELICATE\'in rıza, anonimleştirme ve harici kaynaklar adımlarını uygulayın.'}],
        M3: [{id: 'w11_m3a', ad: '11.2 · Özerklik: devredilen karar geri alınabilir mi?', yol: 'pdf/11.2_Ilkelerin_Haritasi_Ortak_Adlar_Farkli_Yorumlar.pdf', is: 'Hangi kararın öğrenene ya da öğretmene geri döneceğini ve itiraz yolunu yazın.'}],
        M4: [{id: 'w11_m4a', ad: '11.4 · Adalet ve önyargı: ortalamanın gizledikleri', yol: 'pdf/11.4_Adalet_ve_Onyargi_Ortalamanin_Gizledikleri.pdf', is: 'Zarar nasıl izlenecek ve alt grup sonuçları ayrı nasıl hesaplanacak? Dilimleme planınızı yazın.'}],
        M5: [{id: 'w11_m5a', ad: '11.4 · Üç adım ve üç tür önyargı', yol: 'pdf/11.4_Adalet_ve_Onyargi_Ortalamanin_Gizledikleri.pdf', is: 'Sisteminizin kimde yanlış çalışabileceğini ve hangi durumda kullanılmayacağını adlandırın.'},
             {id: 'w11_m5b', ad: '11.5 · Mevzuat ve rehber katmanları; hukuk birimine sorular', yol: 'pdf/11.5_Mevzuat_Cercevesi_Etik_Denetim_ve_Ders_Sentezi.pdf', is: 'Hukuk birimine en az beş soru yazın; cevap vermeyin.'}]
      },
      baglam: 'Hafta 11 konuları: etik niyet ile etik tasarım ve uygulama ayrımı (Holmes vd., 2022), etiğin üç odağı (veri, hesaplama yaklaşımları, eğitim), eylemsizliğin etik bedeli ve etik yıkama; ilke taramaları (Jobin vd., 2019: 84 belge, 11 ilke; Floridi ve Cowls, 2019: beş ilke, açıklanabilirlik, özerklik ve karar devri); DELICATE veri etiği kontrol listesi, rıza ve güç ilişkisi, küçük gruplarda anonimleştirme, üretken yapay zekâya veri girişi, veri envanteri ("bilinmiyor" ve kime sorulacak); adalet, dilimleme analizi, önyargının ölçüm, model öğrenme ve eylem adımlarında girişi (Kizilcec ve Lee, 2022), ahlaki, hukuki ve istatistiksel önyargı; mevzuat ve rehber katmanları (KVKK ve AB 2024/1689 yalnızca künye ve genel çerçeve; YÖK, 2024; UNESCO, 2023), hukuk birimine sorular; Uyarlama Merceği\'nin etik denetim sürümü, bulgu için dayanak (K, A, V), önlem, sorumlu ve yeniden bakış; ders sentezi ve altı soruluk tutarlılık denetimi. Kurgusal örnekler: %84 genel doğruluk ve vardiyalı çalışanlar için %60 (kurgusal örnek). Hukuki hüküm verilmez.'
},
    12: {
      uy: 'UY12', baslik: 'Çalışan Dilim ve Savunma Planı', hedefKelime: 500,
      yonerge: 'Bu yaprak Tasarım Dosyanızın son sayfasıdır. Dosyanızdaki tek bir kararı, bir öğrenenin önünde baştan sona çalışan bir dilime çevirin; dilimi hedef gruptan birkaç kişiyle sınayın ve elinizdeki kanıtın ne söyleyip ne söyleyemeyeceğini yazın. Savunmada dilimin ne içerdiğini kadar ne içermediğini de söyleyebilmelisiniz.',
      alanlar: [
        {id: 'soru', bas: '1 · Dilimin sınama sorusu', ipucu: 'Dilim hangi soruyu cevaplamak için kuruldu? Tek bir karar ve tek bir koşul yazın.', satir: 3, boyut: ['B1']},
        {id: 'isleyis', bas: '2 · Dilim ne uyarlıyor ve nasıl çalışıyor?', ipucu: 'Neyi, neye göre ve hangi zaman ölçeğinde uyarlıyor? Girdisi, kuralı (en çok on satır) ve çıktısı nedir? Kararı kim veriyor, hangi otomasyon düzeyinde?', satir: 5, boyut: ['M1', 'M2', 'M3']},
        {id: 'yol', bas: '3 · Kurulum yolu', ipucu: 'Kodsuz seçeneklerden hangisini seçtiniz ve neden? Hangi kod gerektiren özelliği kasıtlı olarak dışarıda bıraktınız?', satir: 3, boyut: ['M3']},
        {id: 'icermez', bas: '4 · Dilimin içermedikleri', ipucu: 'Dilimin bilerek dışında bıraktığınız en az üç şeyi yazın.', satir: 3, boyut: ['M5']},
        {id: 'bulgu', bas: '5 · Sınama ve bulgular', ipucu: 'Kaç kişiyle, hangi oturumda denediniz? Gözlemleri ve yorumları ayrı ayrı yazın; verdiğiniz değişiklik kararını ve elinizdeki kanıt basamağını adlandırın. Hangi cümleyi kuramazsınız?', satir: 5, boyut: ['M4']},
        {id: 'sinir', bas: '6 · Sınırlar, veri ve etik', ipucu: 'Dilim kimde yanlış okunabilir ya da işe yaramayabilir? Sınama sırasında hangi veri toplandı, nerede saklanıyor, kim görebilir? Öğrenen çekilmek isterse ne olur?', satir: 4, boyut: ['M5', 'B2']},
        {id: 'savunma', bas: '7 · Savunma planı', ipucu: 'On dakikanın her bölümü için tek cümlelik bir not yazın. Savunmada kurmaktan çekineceğiniz bir cümleyi ve yerine kuracağınız cümleyi yazın.', satir: 4, boyut: ['M4']},
        {id: 'bilmedigim', bas: '8 · Dönem sonunda hâlâ bilmediğim üç şey', ipucu: 'Her birini nasıl öğreneceğinizle birlikte yazın.', satir: 3, boyut: []}
      ],
      kontrol: [
        'Dilimin sınama sorusu tek cümle.',
        'Dilim girdi, kural ve çıktıyı içeriyor.',
        'Dilimin içermedikleri yazılı.',
        'Gözlem ile yorumu ayırdım.',
        'Kanıt basamağını doğru adlandırdım ve kuramayacağım cümleyi yazdım.',
        'Kontrol listesinde "hayır" kalan satır yok.'
      ],
      oneriler: {
        B1: [{id: 'w12_b1a', ad: '12.1 · Dilim seçiminde dört soru (Tablo 12.1)', yol: 'pdf/12.1_Calisan_Dilim_Dosyadan_Prototipe.pdf', is: 'Dosyanızdan en az güvendiğiniz kararı seçin ve sınama sorusunu tek cümleyle yazın.'}],
        B2: [{id: 'w12_b2a', ad: '12.4 · Prototip kliniği: erişilebilirlik ve etik', yol: 'pdf/12.4_Prototip_Klinigi_Neye_Kimle_Nasil_Bakilir.pdf', is: 'Sınama sırasında topladığınız veriyi, saklama yerini ve çekilme yolunu yazın.'}],
        M1: [{id: 'w12_m1a', ad: '12.3 · Kodsuz kurulum yolları (Tablo 12.6)', yol: 'pdf/12.3_Kodsuz_Kurulum_Yollari_ve_Dilimin_Sinirlari.pdf', is: 'Dilimin neyi hangi zaman ölçeğinde uyardığını (görev ya da adım) yazın.'}],
        M2: [{id: 'w12_m2a', ad: '12.2 · Davranış grafiği olarak kural (Tablo 12.5)', yol: 'pdf/12.2_Ornek_Izleme_Mantigi_Davranis_Grafigi_Olarak_Kural.pdf', is: 'Dilimin girdisini ve her girdiye karşılık gelen kuralı tablo biçiminde yazın.'}],
        M3: [{id: 'w12_m3a', ad: '12.3 · Elle yürütülen kural tablosu ve kararı kimin verdiği', yol: 'pdf/12.3_Kodsuz_Kurulum_Yollari_ve_Dilimin_Sinirlari.pdf', is: 'Dilimde kararı sistemin mi, sizin mi, öğrenenin mi verdiğini açıkça yazın.'}],
        M4: [{id: 'w12_m4a', ad: '12.5 · Kanıt basamağı (Tablo 12.10)', yol: 'pdf/12.5_Kaniti_Okumak_Savunmak_ve_Donemi_Kapatmak.pdf', is: 'Elinizdeki kanıtı tablonun bir satırına yerleştirin ve kuramayacağınız cümleyi yazın.'}],
        M5: [{id: 'w12_m5a', ad: '12.5 · Dönem sonu Mercek (Tablo 12.14) ve Aleven vd. (2016) sınırları', yol: 'pdf/12.5_Kaniti_Okumak_Savunmak_ve_Donemi_Kapatmak.pdf', is: 'Dilimin kimde yanlış okunabileceğini ve araç ailesinin sınırlarından hangisinin size uyduğunu adlandırın.'}]
      },
      baglam: 'Hafta 12 konuları (ders sentezi): çalışan dilim (girdi, kural, çıktı), dilim seçiminde önem, belirsizlik, maliyet ve sınanabilirlik; örnek izleyen tutor, davranış grafiği, ipucu, hata mesajı ve bilgi bileşeni etiketi; kodsuz kurulum yolları ve elle yürütülen kural tablosu; prototip kliniği, gözlem ve yorum ayrımı, erişilebilirlik ve etik; bir araç ailesi için bildirilen etki büyüklüklerinin okunması ve kanıt basamağı; on dakikalık savunma, rubrik, Tasarım Dosyası kontrol listesi; Uyarlama Merceği dönem sonu. Selma ve beş gönüllülü klinik örneği kurgusaldır.'
}
  }
};
