// ═══════════════════════════════════════════════════════════════
// ELDRAVAN RACE DATA — D&D 5E (2024) Irkları
// ═══════════════════════════════════════════════════════════════

window.ELDRAVAN_RACES = {
    "bucukluk": {
        id: "bucukluk",
        name: "Buçukluk",
        nameEn: "Halfling",
        speed: "25 fit",
        size: "Küçük",
        languages: "Ortak Dil, Buçukluk Dili",
        description: "Cesur ve şanslı olan buçukluklar, boylarına rağmen büyük tehlikelerden kıvrakça sıyrılabilen neşeli bir halktır.",
        icon: "/races/halfling.png",
        features: [
            { name: "Cesur (Brave)", desc: "Korkmaya karşı kurtarma atışlarında avantaj." },
            { name: "Buçukluk Çevikliği (Halfling Nimbleness)", desc: "Sizden büyük yaratıkların alanından geçebilirsiniz." },
            { name: "Şanslı (Lucky)", desc: "Saldırı, yetenek veya kurtarma atışında 1 gelirse d20'yi tekrar atabilirsiniz." }
        ]
    },
    "cuce": {
        id: "cuce",
        name: "Cüce",
        nameEn: "Dwarf",
        speed: "25 fit",
        size: "Orta",
        languages: "Ortak Dil, Cüce Dili",
        description: "Dağların derinliklerinden gelen sağlam dayanıklılıklı ve usta zanaatkar cüceler.",
        icon: "/races/cüce.png",
        features: [
            { name: "Karanlık Görüş (Darkvision)", desc: "60 fit karanlık görüş." },
            { name: "Cüce Dayanıklılığı", desc: "Zehire karşı kurtarma atışlarında avantaj, zehir hasarına direnç." },
            { name: "Taş İşçiliği (Stonecunning)", desc: "Taş işçiliğiyle ilgili Tarih kontrollerinde çift yeterlilik bonusu." },
            { name: "Cüce Silah Eğitimi", desc: "Balta ve çekiç silahlarında ustalık." },
            { name: "Alet Ustalığı", desc: "Demirci, Bira Yapımcısı veya Taşçı aletlerinden birinde yetkinlik." }
        ]
    },
    "ejderdogan": {
        id: "ejderdogan",
        name: "Ejderdoğan",
        nameEn: "Dragonborn",
        speed: "30 fit",
        size: "Orta",
        languages: "Ortak Dil, Ejder Dili",
        description: "Asil ejderhaların kanını taşıyan, güçlü fiziksel yapılı ve nefes silahına sahip gururlu bir ırk.",
        icon: "/races/dragonborn.png",
        features: [
            { name: "Ejderha Atası", desc: "Ejderha tablosundan bir tür seçilir. Nefes silahı ve hasar direnci bu türe göre belirlenir." },
            { name: "Nefes Silahı", desc: "Aksiyon olarak seçtiğiniz hasar türünde koni/çizgi nefes saldırısı (2d6 hasar)." },
            { name: "Hasar Direnci", desc: "Seçilen ejderha türünün hasar tipine karşı direnç." }
        ]
    },
    "elf": {
        id: "elf",
        name: "Elf",
        nameEn: "Elf",
        speed: "30 fit",
        size: "Orta",
        languages: "Ortak Dil, Elfçe",
        description: "Zarif, uzun ömürlü ve doğayla, sihirle iç içe yaşayan çevik bir halk.",
        icon: "/races/elf.png",
        features: [
            { name: "Karanlık Görüş", desc: "60 fit karanlık görüş." },
            { name: "Keskin Duyular", desc: "Algı (Perception) becerisinde yetkinlik." },
            { name: "Fey Atası", desc: "Büyülenmeye karşı kurtarma atışlarında avantaj. Büyü ile uyutulamazsınız." },
            { name: "Trans", desc: "Uyku yerine 4 saat yarı-bilinçli meditasyon yeterlidir." }
        ]
    },
    "gnom": {
        id: "gnom",
        name: "Gnom",
        nameEn: "Gnome",
        speed: "25 fit",
        size: "Küçük",
        languages: "Ortak Dil, Gnom Dili",
        description: "Mucizevi zekâlı, bitmek bilmez bir merak ve enerjiye sahip küçük, kurnaz bir ırk.",
        icon: "/races/gnom.png",
        features: [
            { name: "Karanlık Görüş", desc: "60 fit karanlık görüş." },
            { name: "Gnom Kurnazlığı", desc: "Zekâ, Bilgelik ve Karizma bazlı büyü kurtarma atışlarında avantaj." }
        ]
    },
    "insan": {
        id: "insan",
        name: "İnsan",
        nameEn: "Human",
        speed: "30 fit",
        size: "Orta",
        languages: "Ortak Dil + seçilen 1 ek dil",
        description: "Kısacık ömürlerine rağmen en büyük imparatorlukları kuran hevesli ve çok yönlü halk.",
        icon: "/races/insan.png",
        features: [
            { name: "Kaynaklılık (Resourceful)", desc: "İlham puanı ile başlarsınız." },
            { name: "Becerikli (Skillful)", desc: "Seçtiğiniz bir beceride yetkinlik kazanırsınız." },
            { name: "Çok Yönlü (Versatile)", desc: "1. seviyede bir Köken Becerisi (Origin Feat) alırsınız." }
        ]
    },
    "tiefling": {
        id: "tiefling",
        name: "Tiefling",
        nameEn: "Tiefling",
        speed: "30 fit",
        size: "Orta",
        languages: "Ortak Dil, Cehennem Dili",
        description: "Damarlarında dolaşan karanlık miras yüzünden sıkça dışlanan ama ateşin gücünü taşıyan gizemli ırk.",
        icon: "/races/tiefling.png",
        features: [
            { name: "Karanlık Görüş", desc: "60 fit karanlık görüş." },
            { name: "Cehennem Mirası", desc: "1'de Thaumaturgy, 3'te Hellish Rebuke, 5'te Darkness büyü yeteneği." },
            { name: "Ateş Direnci", desc: "Ateş hasarına karşı direnç." }
        ]
    },
    "yari-elf": {
        id: "yari-elf",
        name: "Yarı-Elf",
        nameEn: "Half-Elf",
        speed: "30 fit",
        size: "Orta",
        languages: "Ortak Dil, Elfçe + 1 ek dil",
        description: "İnsanların uyum yeteneği ile elflerin zarif doğasını birleştiren çok yönlü gezginler.",
        icon: "/races/yarıelf.png",
        features: [
            { name: "Karanlık Görüş", desc: "60 fit karanlık görüş." },
            { name: "Fey Atası", desc: "Büyülenmeye karşı kurtarma atışlarında avantaj. Büyü ile uyutulamazsınız." },
            { name: "Beceri Çok Yönlülüğü", desc: "Seçtiğiniz iki beceride yetkinlik." }
        ]
    },
    "yari-ork": {
        id: "yari-ork",
        name: "Yarı-Ork",
        nameEn: "Half-Orc",
        speed: "30 fit",
        size: "Orta",
        languages: "Ortak Dil, Ork Dili",
        description: "Orkların vahşi gücünü ve sert mizacını taşıyan efsanevi dayanıklılıktaki savaşçılar.",
        icon: "/races/yarıork.png",
        features: [
            { name: "Karanlık Görüş", desc: "60 fit karanlık görüş." },
            { name: "Amansız Dayanıklılık", desc: "Can puanınız 0'a düştüğünde 1 HP ile ayakta kalırsınız (Uzun dinlenmede 1)." },
            { name: "Vahşi Saldırılar", desc: "Yakın dövüş silahıyla kritik vurduğunuzda ekstra hasar zarı atarsınız." },
            { name: "Gözdağı Yetkinliği", desc: "Gözdağı (Intimidation) becerisinde yetkinlik." }
        ]
    }
};
