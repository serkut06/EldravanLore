// ═══════════════════════════════════════════════════════════════
// ELDRAVAN CLASS DATA — D&D 5E (2024) Sınıfları
// ═══════════════════════════════════════════════════════════════

window.ELDRAVAN_CLASSES = {
    "barbar": {
        id: "barbar",
        name: "Barbar",
        nameEn: "Barbarian",
        icon: "/assets/images/ic-damage.png",
        hitDie: "d12",
        primaryAbility: "Kuvvet",
        savingThrows: ["KUV", "DAY"],
        armorProficiencies: "Hafif zırh, Orta zırh, Kalkanlar",
        weaponProficiencies: "Basit silahlar, Dövüş silahları",
        skillChoices: "Hayvan İdaresi, Atletizm, Gözdağı, Tabiat, Algılama, Yaban İrfanı",
        skillCount: 2,
        description: "Öfkelerini savaş gücüne dönüştüren vahşi savaşçılar. Zırhsız bile son derece dayanıklıdırlar ve düşmanlarına korku salarlar.",
        features: [
            { name: "Öfke (Rage)", desc: "Bonus aksiyon olarak öfkelenirsiniz. Yakın dövüş hasar bonusu, Kuvvet kontrollerinde avantaj, ezici hasara direnç." },
            { name: "Zırhsız Savunma", desc: "Zırh giymezken AC = 10 + ÇEV bonus + DAY bonus." },
            { name: "Pervasız Saldırı", desc: "Kuvvet bazlı saldırılarda avantaj kazanırsınız, ama size yapılan saldırılar da avantajlı olur." },
            { name: "Tehlike Sezgisi", desc: "Çeviklik kurtarma atışlarında avantaj (görebildiğiniz tehlikelere karşı)." },
            { name: "Ekstra Saldırı", desc: "5. seviyede turda 2 saldırı hakkı." },
            { name: "Vahşi İçgüdü", desc: "İnisiyatif kontrollerinde avantaj. Şaşırtılmışken bile öfkelenebilirsiniz." },
            { name: "Acımasız Kritik", desc: "Kritik vuruşta ekstra hasar zarı." },
            { name: "İlkel Şampiyon", desc: "20. seviyede KUV ve DAY +4 (maksimum 24)." }
        ]
    },
    "ozan": {
        id: "ozan",
        name: "Ozan",
        nameEn: "Bard",
        icon: "/assets/images/ic-damage.png",
        hitDie: "d8",
        primaryAbility: "Karizma",
        savingThrows: ["ÇEV", "KAR"],
        armorProficiencies: "Hafif zırh",
        weaponProficiencies: "Basit silahlar, El arbaletleri, Uzun kılıçlar, Kısa kılıçlar, Rapierler",
        skillChoices: "Herhangi 3 beceri",
        skillCount: 3,
        description: "Müzik ve sözlerin büyüsünü kullanan karizmatik sanatçılar. Müttefiklerine ilham verir, düşmanlarını büyülerle alt ederler.",
        features: [
            { name: "Büyü Yapma", desc: "Karizma bazlı tam büyücü. Bilinen büyüler sistemi." },
            { name: "Ozan İlhamı", desc: "Bonus aksiyon ile müttefiğe ilham zarı verme. Yetenek kontrolü, saldırı veya kurtarma atışına eklenebilir." },
            { name: "Her İşin Erbabı", desc: "Yetkin olmadığınız yetenek kontrollerine yeterlilik bonusunun yarısını ekleyin." },
            { name: "Dinlenme Şarkısı", desc: "Kısa dinlenmede müttefikler ekstra HP iyileşme kazanır." },
            { name: "Ozan Koleji", desc: "3. seviyede uzmanlık alt sınıfı seçilir." },
            { name: "Uzmanlık", desc: "Seçtiğiniz 2 beceride çift yeterlilik bonusu." },
            { name: "Büyülü Sırlar", desc: "10. seviyede herhangi bir sınıftan büyü öğrenme." }
        ]
    },
    "ruhban": {
        id: "ruhban",
        name: "Ruhban",
        nameEn: "Cleric",
        icon: "/assets/images/ic-damage.png",
        hitDie: "d8",
        primaryAbility: "Bilgelik",
        savingThrows: ["BİL", "KAR"],
        armorProficiencies: "Hafif zırh, Orta zırh, Kalkanlar",
        weaponProficiencies: "Basit silahlar",
        skillChoices: "Tarih, İç Görü, Tıp, İkna, Din",
        skillCount: 2,
        description: "İlahi güçlerle donatılmış kutsal savaşçılar. Tanrılarının gücünü kanalize ederek iyileştirme ve yıkım gerçekleştirirler.",
        features: [
            { name: "Büyü Yapma", desc: "Bilgelik bazlı tam büyücü. Her gün büyü listesinden hazırlama." },
            { name: "İlahi Alan (Divine Domain)", desc: "1. seviyede tanrı alanı seçilir (Yaşam, Işık, Savaş vb.). Alan büyüleri ve bonus yetenekler verir." },
            { name: "Kanal İlahi", desc: "2. seviyede ilahi güçle özel yetenek kullanma." },
            { name: "Hortlak Defetme", desc: "Kanal İlahi ile ölümsüzleri korkutma veya yok etme." },
            { name: "İlahi Müdahale", desc: "10. seviyede tanrıdan doğrudan yardım isteme." }
        ]
    },
    "druid": {
        id: "druid",
        name: "Druid",
        nameEn: "Druid",
        icon: "/assets/images/ic-damage.png",
        hitDie: "d8",
        primaryAbility: "Bilgelik",
        savingThrows: ["ZEK", "BİL"],
        armorProficiencies: "Hafif zırh, Orta zırh, Kalkanlar (metal olmayan)",
        weaponProficiencies: "Sopalar, Hançerler, Dartlar, Mızraklar, Topuzlar, Asalar, Palalar, Sapanlar, Oraklar",
        skillChoices: "Gizemcilik, Hayvan İdaresi, İç Görü, Tıp, Tabiat, Algılama, Din, Yaban İrfanı",
        skillCount: 2,
        description: "Doğanın güçlerini kullanan bilge büyücüler. Hayvanlara dönüşebilir, elementleri kontrol edebilir ve doğanın dengesini korurlar.",
        features: [
            { name: "Büyü Yapma", desc: "Bilgelik bazlı büyücü, büyü hazırlama sistemi." },
            { name: "Druid Dili", desc: "Druidlere özel gizli dil." },
            { name: "Yaban Formu (Wild Shape)", desc: "2. seviyede hayvana dönüşme. Kullanım hakları kısa/uzun dinlenmede yenilenir." },
            { name: "Druid Çemberi", desc: "2. seviyede alt sınıf seçimi (Ay, Toprak vb.)." },
            { name: "Başdruid", desc: "20. seviyede sınırsız Yaban Formu kullanımı." }
        ]
    },
    "savasci": {
        id: "savasci",
        name: "Savaşçı",
        nameEn: "Fighter",
        icon: "/assets/images/ic-damage.png",
        hitDie: "d10",
        primaryAbility: "Kuvvet veya Çeviklik",
        savingThrows: ["KUV", "DAY"],
        armorProficiencies: "Tüm zırhlar, Kalkanlar",
        weaponProficiencies: "Basit silahlar, Dövüş silahları",
        skillChoices: "Akrobasi, Hayvan İdaresi, Atletizm, Tarih, İç Görü, Gözdağı, Algılama, Yaban İrfanı",
        skillCount: 2,
        description: "Her türlü silah ve zırhta uzmanlaşmış disiplinli dövüşçüler. Savaş alanının en çok yönlü ve dayanıklı sınıfıdır.",
        features: [
            { name: "Dövüş Stili", desc: "1. seviyede bir dövüş stili seçimi (Okçuluk, Savunma, Düellöculük, İki Elle Dövüş vb.)." },
            { name: "İkinci Soluk", desc: "Bonus aksiyon ile 1d10 + seviye kadar HP iyileşme." },
            { name: "Eylem Patlaması (Action Surge)", desc: "2. seviyede turda ekstra aksiyon (1/kısa dinlenme)." },
            { name: "Dövüşsel Arketip", desc: "3. seviyede alt sınıf seçimi (Şampiyon, Savaş Ustası, Eldritch Şövalye vb.)." },
            { name: "Ekstra Saldırı", desc: "5. seviyede 2, 11. seviyede 3, 20. seviyede 4 saldırı hakkı." },
            { name: "Boyun Eğmez", desc: "9. seviyede başarısız kurtarma atışını tekrar atma." }
        ]
    },
    "kesis": {
        id: "kesis",
        name: "Keşiş",
        nameEn: "Monk",
        icon: "/assets/images/ic-damage.png",
        hitDie: "d8",
        primaryAbility: "Çeviklik ve Bilgelik",
        savingThrows: ["KUV", "ÇEV"],
        armorProficiencies: "Yok",
        weaponProficiencies: "Basit silahlar, Kısa kılıçlar",
        skillChoices: "Akrobasi, Atletizm, Tarih, İç Görü, Din, Gizlilik",
        skillCount: 2,
        description: "Ki enerjisini kullanan dövüş sanatı ustaları. Zırhsız ve silahsız bile ölümcül derecede hızlı ve tehlikelidirler.",
        features: [
            { name: "Zırhsız Savunma", desc: "AC = 10 + ÇEV bonus + BİL bonus." },
            { name: "Dövüş Sanatları", desc: "ÇEV bazlı silahsız saldırı + bonus yumruk." },
            { name: "Ki Enerjisi", desc: "2. seviyede Ki puanlarıyla özel yetenekler." },
            { name: "Darbe Yağmuru", desc: "1 Ki ile bonus aksiyon olarak 2 silahsız saldırı." },
            { name: "Hasta Savunması", desc: "1 Ki ile bonus aksiyon olarak Savuşturma." },
            { name: "Rüzgar Adımı", desc: "1 Ki ile bonus aksiyon olarak Hızlanma veya Geri Çekilme." },
            { name: "Zırhsız Hareket", desc: "Hız bonusu (2. seviyede +10 fit, seviyeyle artar)." },
            { name: "Sakınma", desc: "ÇEV kurtarma atışından yarım hasar yerine 0 hasar." },
            { name: "Ok Yakalama", desc: "Menzilli saldırılardan gelen hasarı azaltma." }
        ]
    },
    "paladin": {
        id: "paladin",
        name: "Paladin",
        nameEn: "Paladin",
        icon: "/assets/images/ic-damage.png",
        hitDie: "d10",
        primaryAbility: "Kuvvet ve Karizma",
        savingThrows: ["BİL", "KAR"],
        armorProficiencies: "Tüm zırhlar, Kalkanlar",
        weaponProficiencies: "Basit silahlar, Dövüş silahları",
        skillChoices: "Atletizm, İç Görü, Gözdağı, Tıp, İkna, Din",
        skillCount: 2,
        description: "Kutsal yeminlerle bağlanmış ilahi savaşçılar. Adalet ve ışık adına savaşır, müttefiklerini koruyucu harelerle sarlarlar.",
        features: [
            { name: "İlahi Sezi", desc: "Göksel, şeytani ve ölümsüz varlıkların konumunu algılama." },
            { name: "Şifa Eli (Lay on Hands)", desc: "Dokunarak HP iyileştirme havuzu (5 × Paladin seviyesi)." },
            { name: "Dövüş Stili", desc: "2. seviyede dövüş stili seçimi." },
            { name: "İlahi Darbe (Divine Smite)", desc: "Vuruş sırasında büyü yuvası harcayarak ekstra ışıklı hasar." },
            { name: "Kutsal Yemin", desc: "3. seviyede Yemin seçimi (Adanmışlık, Antikler, İntikam vb.)." },
            { name: "Koruma Haresi", desc: "6. seviyede 10 fit içindeki müttefiklere kurtarma atışlarına KAR bonusu." },
            { name: "Cesaret Haresi", desc: "10. seviyede 10 fit içindeki müttefikler korkuya bağışık." }
        ]
    },
    "korucu": {
        id: "korucu",
        name: "Korucu",
        nameEn: "Ranger",
        icon: "/assets/images/ic-damage.png",
        hitDie: "d10",
        primaryAbility: "Çeviklik ve Bilgelik",
        savingThrows: ["KUV", "ÇEV"],
        armorProficiencies: "Hafif zırh, Orta zırh, Kalkanlar",
        weaponProficiencies: "Basit silahlar, Dövüş silahları",
        skillChoices: "Hayvan İdaresi, Atletizm, İç Görü, Soruşturma, Tabiat, Algılama, Gizlilik, Yaban İrfanı",
        skillCount: 3,
        description: "Doğanın izini süren avcılar ve gözcüler. Vahşi doğada hayatta kalma ustaları olup büyü ve dövüş becerilerini birleştirirler.",
        features: [
            { name: "Favori Düşman", desc: "Seçilen yaratık türüne karşı izleme ve bilgi avantajları." },
            { name: "Doğal Gezgin", desc: "Seçilen arazide seyahat ve hayatta kalma avantajları." },
            { name: "Dövüş Stili", desc: "2. seviyede dövüş stili seçimi." },
            { name: "Büyü Yapma", desc: "2. seviyede Bilgelik bazlı büyü yeteneği." },
            { name: "Korucu Arketipi", desc: "3. seviyede alt sınıf (Avcı, Hayvan Ustası vb.)." },
            { name: "İlkel Farkındalık", desc: "Büyü yuvası harcayarak çevredeki belirli yaratıkları algılama." },
            { name: "Kaybolmaz", desc: "14. seviyede bonus aksiyon olarak saklanma, izlenemezlik." }
        ]
    },
    "duzenbaz": {
        id: "duzenbaz",
        name: "Düzenbaz",
        nameEn: "Rogue",
        icon: "/assets/images/ic-damage.png",
        hitDie: "d8",
        primaryAbility: "Çeviklik",
        savingThrows: ["ÇEV", "ZEK"],
        armorProficiencies: "Hafif zırh",
        weaponProficiencies: "Basit silahlar, El arbaletleri, Uzun kılıçlar, Rapierler, Kısa kılıçlar",
        skillChoices: "Akrobasi, Atletizm, Aldatma, İç Görü, Gözdağı, Soruşturma, Algılama, Performans, İkna, El Çabukluğu, Gizlilik",
        skillCount: 4,
        description: "Gölgelerin ustaları, kurnaz ve çevik. Gizlilik, hile ve hassas darbelerle düşmanlarını alt eden sinsi savaşçılardır.",
        features: [
            { name: "Uzmanlık", desc: "2 beceride çift yeterlilik bonusu." },
            { name: "Sinsi Saldırı (Sneak Attack)", desc: "Avantajlı veya müttefik yakınken ekstra hasar (1d6, seviyeyle artar)." },
            { name: "Hırsız Argüsü", desc: "Hırsızlara özel gizli dil ve semboller." },
            { name: "Kurnaz Eylem", desc: "2. seviyede bonus aksiyon olarak Hızlanma, Geri Çekilme veya Saklanma." },
            { name: "Düzenbaz Arketipi", desc: "3. seviyede alt sınıf (Hırsız, Suikastçı, Gizemci Cambaz vb.)." },
            { name: "Sakınma", desc: "7. seviyede ÇEV kurtarma atışından 0 hasar." },
            { name: "Güvenilir Yetenek", desc: "11. seviyede yetkin olunan d20 kontrollerinde minimum sonuç 10." }
        ]
    },
    "buyucu-wizard": {
        id: "buyucu-wizard",
        name: "Büyücü (Wizard)",
        nameEn: "Wizard",
        icon: "/assets/images/ic-damage.png",
        hitDie: "d6",
        primaryAbility: "Zekâ",
        savingThrows: ["ZEK", "BİL"],
        armorProficiencies: "Yok",
        weaponProficiencies: "Hançerler, Dartlar, Sapanlar, Asalar, Hafif Arbaletler",
        skillChoices: "Gizemcilik, Tarih, İç Görü, Soruşturma, Tıp, Din",
        skillCount: 2,
        description: "Yılların çalışmasıyla arkane güçlere hükmetmeyi öğrenmiş akademik büyücüler. En geniş büyü repertuarına sahip sınıftır.",
        features: [
            { name: "Büyü Yapma", desc: "Zekâ bazlı tam büyücü. Büyü kitabından hazırlama." },
            { name: "Arkane Onarım", desc: "Kısa dinlenmede büyü yuvası geri kazanma." },
            { name: "Arkane Gelenek", desc: "2. seviyede büyü okulu seçimi (Cinselam, İllüzyon, Evorasyon vb.)." },
            { name: "Büyü Ustalığı", desc: "18. seviyede seçilen 1. ve 2. seviye büyüleri yuvasız kullanma." },
            { name: "İmza Büyüleri", desc: "20. seviyede seçilen 3. seviye büyüleri 1/kısa dinlenme ücretsiz kullanma." }
        ]
    },
    "buyucu-sorcerer": {
        id: "buyucu-sorcerer",
        name: "Büyücü (Sorcerer)",
        nameEn: "Sorcerer",
        icon: "/assets/images/ic-damage.png",
        hitDie: "d6",
        primaryAbility: "Karizma",
        savingThrows: ["DAY", "KAR"],
        armorProficiencies: "Yok",
        weaponProficiencies: "Hançerler, Dartlar, Sapanlar, Asalar, Hafif Arbaletler",
        skillChoices: "Gizemcilik, Aldatma, İç Görü, Gözdağı, İkna, Din",
        skillCount: 2,
        description: "Doğuştan gelen büyüsel güçlere sahip kişiler. İçlerindeki ham büyü enerjisini şekillendirerek güçlü ve esnek büyüler yaratırlar.",
        features: [
            { name: "Büyü Yapma", desc: "Karizma bazlı doğuştan büyücü. Bilinen büyüler sistemi." },
            { name: "Büyüsel Köken", desc: "1. seviyede köken seçimi (Ejderha Kanı, Vahşi Büyü, İlahi Ruh vb.)." },
            { name: "Büyü Puanları", desc: "2. seviyede büyü yuvaları oluşturma/dönüştürme." },
            { name: "Metabüyü (Metamagic)", desc: "3. seviyede büyüleri özelleştirme (İkizleme, Hızlandırma, Güçlendirme vb.)." }
        ]
    },
    "sehhar": {
        id: "sehhar",
        name: "Sehhar",
        nameEn: "Warlock",
        icon: "/assets/images/ic-damage.png",
        hitDie: "d8",
        primaryAbility: "Karizma",
        savingThrows: ["BİL", "KAR"],
        armorProficiencies: "Hafif zırh",
        weaponProficiencies: "Basit silahlar",
        skillChoices: "Gizemcilik, Aldatma, Tarih, Gözdağı, Soruşturma, Tabiat, Din",
        skillCount: 2,
        description: "Güçlü varlıklarla pakt yaparak büyü gücü kazanan gizemli büyücüler. Hamilerinden aldıkları güç, onları benzersiz ve tehlikeli kılar.",
        features: [
            { name: "Hami Varlık (Patron)", desc: "1. seviyede hami seçimi (Fey Lord, Fiend, Great Old One vb.)." },
            { name: "Pakt Büyüsü", desc: "Sınırlı sayıda büyü yuvası ama kısa dinlenmede yenilenir. Tüm yuvalar aynı seviyede." },
            { name: "Mistik İrfan", desc: "2. seviyede özel güçler seçimi (Eldritch Blast geliştirmeleri, karanlık görüş vb.)." },
            { name: "Pakt Nimeti", desc: "3. seviyede Zincir Paktı (familiar), Bıçak Paktı (silah) veya Kitap Paktı (büyüler)." },
            { name: "Mistik Arcanum", desc: "11. seviyede günde 1 kez yüksek seviye büyü (6-9. seviye)." }
        ]
    }
};
