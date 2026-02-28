// ═══════════════════════════════════════════════════════════════
// BÖLGELER (REGIONS) — Eldravan Universe
// ═══════════════════════════════════════════════════════════════

(function () {
    "use strict";

    let REGIONS = [
        {
            id: "el-varien",
            name: "El'Varien",
            image: "/regions/el-varien.png",
            video: "/regions/videos/el-varien.mp4",
            type: "kita",
            dynasty: null,
            slogan: null,
            lore: "Kıyamet çağında savaştan kaynaklı kıtaya yayılan büyüler ve manalar yüzünden büyülü bir kıta. Geniş ormanlar, yüzen adalar ve mana nehirleriyle doludur. Ley hatları buradan dünyaya yayılır. Sessiz zarafet, müzik, yazı ve hafıza sanatı ön plandadır. Ateş tanrısına mesafeli bir saygı duyulur.",
            features: [
                { title: "Ley Hatları", desc: "Tüm dünyaya yayılan büyüsel enerji hatlarının kaynağı." },
                { title: "Yüzen Adalar", desc: "Havada süzülen, mana ile ayakta duran kıta parçaları." },
                { title: "Mana Nehirleri", desc: "Saf büyüsel enerji taşıyan parlak akarsular." }
            ]
        },
        {
            id: "gunes-sehri",
            name: "Güneş Şehri",
            image: "/regions/gunes-sehri.png",
            video: "/regions/videos/gunes-sehri.mp4",
            bgPos: "center top",
            type: "sehir",
            dynasty: null,
            slogan: null,
            lore: "Doğuda yer alan El'Varien'a bağlı olan Güneş Şehri bundan 5000 yıl önce gerçekleşen kıyamet çağının sonunda sular altına gömüldü. Sular altında kalmadan önce orada 3 büyük tanrı için yapılmış şimdiye kadar görülmüş en büyük tapınak burada yer alıyordu. Batışıyla beraber sayısız büyü bilgisi ve efsunlanmış eşya da kayboldu.",
            features: [
                { title: "Söylentiler", desc: "Işıklar, çan sesleri ve yükselen yapılar görüldüğü iddia edilir." },
                { title: "Kadim Tapınak", desc: "Dünya için bir anı, tanrılar için bir yara." }
            ]
        },
        {
            id: "sil-nareth",
            name: "Sil'Nareth",
            image: "/regions/sil-nareth.png",
            video: "/regions/videos/sil-nareth.mp4",
            type: "sehir",
            dynasty: null,
            slogan: null,
            lore: "Ay elflerinin başkenti olan Sil'Nareth, zamanın yavaş aktığı bir bölgedir. Kristal kuleleri ay ışığında parlar, gümüşi ormanları sonsuz bir huzur taşır. El'Varien kıtasının kalbidir ve elf uygarlığının en kadim merkezidir.",
            features: [
                { title: "Zaman Akışı", desc: "Zamanın yavaş aktığı, yüzyılların an gibi geçtiği mistik bir bölge." },
                { title: "Ay Elfleri", desc: "Bilgelik ve büyünün en kadim temsilcileri." }
            ]
        },
        {
            id: "gumus-golgeler",
            name: "Gümüş Gölgeler",
            image: "/regions/gumus-golgeler.png",
            video: "/regions/videos/gumus-golgeler.mp4",
            type: "lonca",
            dynasty: null,
            slogan: null,
            lore: "Gölge elflerinin kurduğu gizlilik ve suikast üzerine kurulu lonca konfederasyonu. Karanlık sokaklarında maskeli figürler hareket eder, her köşede bir hançer parıldar. Burası fısıltıların gerçeğe döndüğü, gölgelerin konuştuğu yerdir.",
            features: [
                { title: "Gölge Loncası", desc: "Suikast, casusluk ve bilgi ticaretinin merkezi." },
                { title: "Gölge Elfleri", desc: "Gizlilik sanatının ustaları, görünmezliğin efendileri." }
            ]
        },
        {
            id: "arthalon",
            name: "Arthalon",
            image: "/regions/arthalon.png",
            video: "/regions/videos/arthalon.mp4",
            type: "baskent",
            dynasty: "Leonhart",
            dynastyLabel: "Leonhart Hanedanı (Kral)",
            slogan: "Güneş bizimle doğar.",
            crest: "/regions/crests/leonhart-v2.png",
            detailCrest: "/regions/crests/leonhart.png",
            flag: "/regions/flags/leonhart.png",
            lore: "Valdoria Krallığının görkemli başkenti ve en büyük insan krallığının kalbidir. Altın kubbeli katedralleri, aslan armalı bayrakları ve güneş ışığında parlayan beyaz taş surları ile tanınır. 7 büyük hanedan tarafından yönetilen Valdoria, büyüye kesinlikle karşıdır — çünkü Kıyamet Çağı'na sebep olduğuna inanırlar.",
            features: [
                { title: "Yedi Hanedan", desc: "Valdoria'yı yöneten 7 güçlü hanedan ailesinin merkezi." },
                { title: "Büyü Yasağı", desc: "Kıyamet Çağı'nın sorumlusu olarak görülen büyü kesinlikle yasaktır." }
            ]
        },
        {
            id: "frosthall",
            name: "Frosthall",
            image: "/regions/frosthall-fixed.png",
            video: "/regions/videos/frosthall.mp4",
            type: "baskent",
            dynasty: "Vargmorne",
            dynastyLabel: "Vargmorne Hanedanı",
            slogan: "Kara kış ortasında.",
            crest: "/regions/crests/vargmorne-v2.png",
            detailCrest: "/regions/crests/vargmorne.png",
            flag: "/regions/flags/vargmorne.png",
            lore: "Kuzeyin koruyucuları olan Vargmorne hanedanının buzlu kalesidir. Karla kaplı dağların arasında, buz rüzgarlarının uluduğu bir vadiye kurulmuştur. Askeri disiplinin ve kutsal görevin simgesidir. Burada yetişen askerler, kışın en acımasız yüzüne bile meydan okur.",
            features: [
                { title: "Kuzey Garnizonu", desc: "Valdoria'nın kuzey sınırını koruyan elit askeri birlikler." },
                { title: "Buz Kalesi", desc: "Yılın 8 ayı karla kaplı, vazgeçilmez bir savunma hattı." }
            ]
        },
        {
            id: "eagleeye",
            name: "Eagleeye",
            image: "/regions/eagleeye.png",
            video: "/regions/videos/eagleeye.mp4",
            type: "baskent",
            dynasty: "Aetherwind",
            dynastyLabel: "Aetherwind Hanedanı",
            slogan: "Yukarıdan gelen her bakış, kaderi görür.",
            crest: "/regions/crests/aetherwind-v2.png",
            detailCrest: "/regions/crests/aetherwind.png",
            flag: "/regions/flags/aetherwind.png",
            lore: "Bulutların üzerinde, sarp kayalıkların zirvesine kurulmuş gözetleme kalesidir. Aetherwind hanedanı buradan tüm Valdoria'yı izler. Casuslar, gözcüler ve kartal savaşçıları bu yüksek noktadan haber taşır. Dünyanın en yüksek yapıları ve en keskin gözleri burada bulunur.",
            features: [
                { title: "Gözetleme Ağı", desc: "Valdoria genelinde yayılan geniş casusluk ve gözetleme şebekesi." },
                { title: "Kartal Muhafızları", desc: "Eğitilmiş savaş kartalları ile hava keşif birlikleri." }
            ]
        },
        {
            id: "drakfort",
            name: "Drakfort",
            image: "/regions/drakfort.png",
            video: "/regions/videos/drakfort.mp4",
            type: "baskent",
            dynasty: "Dravenhall",
            dynastyLabel: "Dravenhall Hanedanı",
            slogan: "Alevsiz bir ejderha, sadece uyuyordur.",
            crest: "/regions/crests/dravenhall-v2.png",
            detailCrest: "/regions/crests/dravenhall.png",
            flag: "/regions/flags/dravenhall.png",
            lore: "Devasa bir orduya ve zırh dövme ocaklarına sahip olan Dravenhall hanedanının kalesidir. Kayalık bir uçurumun üzerine inşa edilmiş bu askeri kale, ejderha kabartmalarıyla süslüdür. Demir ve ateş burada birleşir, dünyanın en dayanıklı zırhları bu ocaklarda dövülür.",
            features: [
                { title: "Zırh Ocakları", desc: "Kıtanın en kaliteli zırh ve silahlarını üreten dövme atölyeleri." },
                { title: "Ejderha Ordusu", desc: "Valdoria'nın en büyük daimi ordusunun merkezi." }
            ]
        },
        {
            id: "gallian",
            name: "Gallian",
            image: "/regions/gallian.png",
            video: "/regions/videos/gallian.mp4",
            type: "baskent",
            dynasty: "Caventhorne",
            dynastyLabel: "Caventhorne Hanedanı",
            slogan: "Hızlı giden, hükmeder.",
            crest: "/regions/crests/caventhorne-v2.png",
            detailCrest: "/regions/crests/caventhorne.png",
            flag: "/regions/flags/caventhorne.png",
            lore: "Geniş düzlüklerin ortasında, at sürülerinin özgürce koştuğu topraklarda kurulmuş bir şehirdir. Caventhorne hanedanı süvari savaş sanatının ve haberleşme ağının ustasıdır. Hiçbir haber Gallian'dan daha hızlı yayılmaz, hiçbir süvari Caventhorne atlılarından daha çevik değildir.",
            features: [
                { title: "Süvari Birliği", desc: "Kıtanın en hızlı ve en ölümcül atlı savaşçıları." },
                { title: "Haberci Ağı", desc: "Valdoria genelinde haberleri ileten hızlı ulak sistemi." }
            ]
        },
        {
            id: "velmira",
            name: "Velmira",
            image: "/regions/velmira-fixed.png",
            video: "/regions/videos/velmira.mp4",
            type: "baskent",
            dynasty: "Vensareth",
            dynastyLabel: "Vensareth Hanedanı",
            slogan: "Fısıltılar hançerden keskindir.",
            crest: "/regions/crests/vensareth-v2.png",
            detailCrest: "/regions/crests/vensareth.png",
            flag: "/regions/flags/vensareth.png",
            lore: "Diplomasi, zehir ve sırların merkezi olan Velmira, sisler içinde gizlenen zarif bir liman şehridir. Vensareth hanedanı burada entrika ve ittifak sanatını icra eder. Fısıltılar sokaklarda yankılanır, her gülümsemenin ardında bir plan saklıdır.",
            features: [
                { title: "Zehir Bahçeleri", desc: "Nadir ve ölümcül bitkilerin yetiştirildiği gizli bahçeler." },
                { title: "Diplomasi Sarayı", desc: "Kıtanın tüm politik entrikalarının döndüğü merkez." }
            ]
        },
        {
            id: "stoneguard",
            name: "Stoneguard",
            image: "/regions/stoneguard.png",
            video: "/regions/videos/stoneguard.mp4",
            type: "baskent",
            dynasty: "Bjorndal",
            dynastyLabel: "Bjorndal Hanedanı",
            slogan: "Yıkılmayan dağ, eğilmez pençe taşır.",
            crest: "/regions/crests/bjorndal-v2.png",
            detailCrest: "/regions/crests/bjorndal.png",
            flag: "/regions/flags/bjorndal.png",
            lore: "Devasa dağların içine oyulmuş bir kaledir. Bjorndal hanedanı madencilik ve ham güçle tanınır. Kapılarında taştan yontulmuş dev muhafızlar nöbet tutar, ocaklarından yükselen duman dağları sarar. Buranın insanları dağ kadar sert, ayı kadar güçlüdür.",
            features: [
                { title: "Dağ Madenleri", desc: "Kıtanın en zengin maden yataklarına sahip devasa ocaklar." },
                { title: "Taş Muhafızları", desc: "Dağın içine oyulmuş devasa heykeller ve savunma hatları." }
            ]
        },
        {
            id: "agnirion",
            name: "Agnirion",
            image: "/regions/agnirion.png",
            video: "/regions/videos/agnirion.mp4",
            type: "sehir",
            dynasty: null,
            slogan: null,
            lore: "Mühendislik ve simyada son derece gelişmiş bir şehir devletidir. Büyüyle çalışan mekanik icatlar yaparlar. Devasa dişliler, bakır borular ve parlayan rünler şehrin her köşesini kaplar. Valdoria ile aralarında tarihsel bir husumet vardır. Burada bilim ve büyü tek bir potada erir.",
            features: [
                { title: "Mekanik İcatlar", desc: "Büyü ve teknolojinin birleştiği benzersiz mühendislik eserleri." },
                { title: "Simya Atölyeleri", desc: "Kıtanın en gelişmiş kimya ve iksir laboratuvarları." }
            ]
        },
        {
            id: "zar-khal",
            name: "Zar'khal",
            image: "/regions/zar-khal.png",
            video: "/regions/videos/zar-khal.mp4",
            type: "kita",
            dynasty: null,
            slogan: null,
            lore: "Ork, cüce ve yaratıkların yaşadığı sert topraklardır. Cüceler insanlarla yapılan savaştan sonra buraya çekilmiş, Khaz'Drun adlı devasa yer altı şehrini ve teknolojiyi kurmuşlardır. Orklar Or'Grath merkezli bir barbar imparatorluğu yönetir. Efsanelere göre karanlık tanrının mühürlendiği Gorrul tapınağı bu kıtanın kalbindedir.",
            features: [
                { title: "Khaz'Drun", desc: "Cücelerin kurduğu devasa yer altı şehri ve teknoloji merkezi." },
                { title: "Or'Grath", desc: "Ork barbar imparatorluğunun başkenti." },
                { title: "Gorrul", desc: "Morveth'in mühürlendiği karanlık tapınak." }
            ]
        },
        {
            id: "sur",
            name: "Sur",
            image: "/regions/sur.png",
            video: "/regions/videos/sur.mp4",
            type: "yapi",
            dynasty: null,
            slogan: null,
            lore: "Thalmyra'nın kuzeyinde kilometrelerce uzanan devasa sur, bilinen dünyayı Surun ötesindeki bilinmez ve soğuk topraklardan ayırır. Kim inşa etti, ne zaman tamamlandı — kimse kesin olarak bilmez. Ama herkes bilir ki surun ötesinden gelenler, hiçbir zaman iyi haberle gelmez.",
            features: [
                { title: "Bilinmez Topraklar", desc: "Surun ötesinde ne olduğunu kesin olarak kimse bilmez." },
                { title: "Nöbetçiler", desc: "Yıl boyunca sur boyunca devriye gezen gönüllü muhafızlar." }
            ]
        }
    ];

    window.REGIONS = REGIONS; // Make available globally for admin panel

    // ─── Grid Render ───
    function renderRegionsGrid() {
        const grid = document.getElementById("regionsGrid");
        if (!grid) return;

        grid.innerHTML = REGIONS.map(r => {
            const crestHtml = r.crest
                ? `<img class="region-card-crest" src="${r.crest}" alt="${r.dynasty || ''}" />`
                : "";
            const dynastyHtml = r.dynastyLabel
                ? `<div class="region-card-dynasty">${r.dynastyLabel}</div>`
                : "";

            return `
        <div class="region-card" onclick="showRegionDetail('${r.id}')">
          <div class="region-card-bg" style="background-image: url('${r.image}')${r.bgPos ? '; background-position:' + r.bgPos : ''}"></div>
          <div class="region-card-overlay"></div>
          <div class="region-card-content">
            ${crestHtml}
            <div class="region-card-name">${r.name}</div>
            ${dynastyHtml}
          </div>
        </div>
      `;
        }).join("");
    }

    // ─── IDB integration ───
    let isCustomRegionsLoaded = false;

    async function loadCustomRegionsFromIDB() {
        if (isCustomRegionsLoaded) return;
        try {
            const db = await new Promise((resolve, reject) => {
                const req = indexedDB.open("EldravanAssetsDB", 4);
                req.onsuccess = (e) => resolve(e.target.result);
                req.onerror = () => reject("IDB Error");
            });

            if (!db.objectStoreNames.contains("customRegions")) {
                isCustomRegionsLoaded = true;
                return;
            }

            const customRegions = await new Promise((resolve, reject) => {
                const tx = db.transaction("customRegions", "readonly");
                const req = tx.objectStore("customRegions").getAll();
                req.onsuccess = () => resolve(req.result);
                req.onerror = () => reject(req.error);
            });

            if (customRegions && customRegions.length > 0) {
                const sanitize = (url) => {
                    if (!url) return "";
                    let clean = url.trim().replace(/\\/g, "/");
                    if (clean === "/" || clean === "") return "";
                    return (!clean.startsWith("/") && !clean.startsWith("http")) ? "/" + clean : clean;
                };

                // Merge
                customRegions.forEach(cr => {
                    if (cr.deleted) {
                        const idx = REGIONS.findIndex(r => r.id === cr.id);
                        if (idx !== -1) REGIONS.splice(idx, 1);
                        if (window.REGIONS) {
                            const wIdx = window.REGIONS.findIndex(r => r.id === cr.id);
                            if (wIdx !== -1) window.REGIONS.splice(wIdx, 1);
                        }
                        return;
                    }

                    cr.image = sanitize(cr.image);
                    cr.video = sanitize(cr.video);
                    cr.crest = sanitize(cr.crest);
                    cr.detailCrest = sanitize(cr.detailCrest);
                    cr.flag = sanitize(cr.flag);

                    const idx = REGIONS.findIndex(r => r.id === cr.id);
                    if (idx !== -1) REGIONS[idx] = cr;
                    else REGIONS.push(cr);
                });
            }

            isCustomRegionsLoaded = true;
            window.REGIONS = REGIONS;
        } catch (e) {
            console.warn("Could not load custom regions from IDB: ", e);
        }
    }

    // ─── Show Regions Page ───
    window.showRegionsPage = async function () {
        if (!isCustomRegionsLoaded) await loadCustomRegionsFromIDB();

        document.getElementById("tab-home").style.display = "none";
        document.querySelectorAll(".tab").forEach(t => t.style.display = "none");

        // Hide champions, classes, and races pages too
        var cp = document.getElementById("champions-page"); if (cp) cp.style.display = "none";
        var clp = document.getElementById("classes-page"); if (clp) clp.style.display = "none";
        var rap = document.getElementById("races-page"); if (rap) rap.style.display = "none";

        const rp = document.getElementById("regions-page");
        rp.style.display = "block";

        document.getElementById("regions-grid-view").style.display = "block";
        document.getElementById("regions-detail-view").style.display = "none";

        rp.scrollTop = 0;

        document.querySelectorAll(".top-navbar-link").forEach(l => l.classList.remove("active"));
        const links = document.querySelectorAll(".top-navbar-link");
        links.forEach(l => { if (l.textContent.trim() === "BÖLGELER") l.classList.add("active"); });

        document.body.classList.remove("dm-mode");
        document.body.classList.add("universe-mode");

        renderRegionsGrid();

        history.pushState({ page: 'regions-grid' }, '', '#regions');
    };

    // ─── Show Region Detail ───
    window.showRegionDetail = function (regionId) {
        const r = (window.REGIONS || []).find(x => x.id === regionId);
        if (!r) {
            alert("Bu bölge artık mevcut değil.");
            // If we came from a direct link, stay on grid
            if (typeof showRegionsPage === 'function') showRegionsPage();
            return;
        }

        const gridView = document.getElementById("regions-grid-view");
        const detailView = document.getElementById("regions-detail-view");

        gridView.style.display = "none";
        detailView.style.display = "block";

        history.pushState({ page: 'region-detail', regionId: regionId }, '', '#region/' + regionId);

        const displayCrest = r.detailCrest || r.crest;
        const topCrest = r.crest || displayCrest; // Always use v2 for the top if available

        const crestHero = topCrest
            ? `<img class="region-detail-crest" src="${topCrest}" alt="${r.dynasty}" />`
            : "";

        const dynastyHero = r.dynastyLabel
            ? `<div class="region-detail-dynasty">${r.dynastyLabel}</div>`
            : "";

        const sloganHero = r.slogan
            ? `<div class="region-detail-slogan">"${r.slogan}"</div>`
            : "";

        // Flag row
        let flagRowHtml = "";
        const hasFlag = r.flag && r.flag.length > 1;
        const hasCrest = displayCrest && displayCrest.length > 1;

        if (hasFlag || hasCrest || r.dynastyLabel) {
            flagRowHtml = `<div class="region-detail-flag-row">`;
            if (hasFlag) flagRowHtml += `<img class="region-detail-flag" style="object-fit: contain;" src="${r.flag}" alt="Bayrak" />`;
            if (r.dynastyLabel) {
                flagRowHtml += `
          <div class="region-detail-info-card">
            <div class="label">Hanedanlık</div>
            <div class="value">${r.dynastyLabel}</div>
          </div>`;
            }
            if (hasCrest) flagRowHtml += `<img class="region-detail-flag" style="object-fit: contain;" src="${displayCrest}" alt="Arma" />`;
            flagRowHtml += `</div>`;
        }

        // Features
        const featuresHtml = (r.features || []).map(f => `
      <div class="region-feature">
        <div class="feat-title">${f.title}</div>
        <div class="feat-desc">${f.desc}</div>
      </div>
    `).join("");

        const heroBackgroundHtml = r.video
            ? `<video class="region-detail-hero-video" src="${r.video}" autoplay loop muted playsinline></video>`
            : `<div class="region-detail-hero-bg" style="background-image: url('${r.image}')"></div>`;

        // Extract associated champions
        const charsObj = window.ELDRAVAN_CHARACTERS || {};
        const regionChampions = Object.keys(charsObj)
            .map(key => charsObj[key])
            .filter(c => c.regionId === regionId || (c.region && c.region.toLowerCase().includes(r.name.toLowerCase())));

        let championsHtml = "";
        if (regionChampions.length > 0) {
            championsHtml = `
            <div class="region-detail-champions" style="margin-top: 60px; padding-top: 40px; border-top: 1px solid rgba(200, 155, 60, 0.15);">
              <h2 class="region-detail-subtitle" style="text-align:center; font-family:'Beaufort for LOL', Georgia, serif; font-size:32px; font-weight:800; color:#f0e6d2; margin-bottom:40px; letter-spacing:0.05em; text-transform:uppercase;">${r.name} ŞAMPİYONLARI</h2>
              <div class="champions-grid" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(220px, 1fr)); gap:24px;">
                ${regionChampions.map(c => `
                  <a href="#" class="champion-card" onclick="event.preventDefault(); goToChampion('${c.id}');">
                    <div class="champion-card-image" style="background-image: url('${c.heroImage || ""}')"></div>
                    <div class="champion-card-gradient"></div>
                    <div class="champion-card-content">
                        <div class="champion-card-name">${c.name}</div>
                    </div>
                  </a>
                `).join('')}
              </div>
            </div>`;
        }

        detailView.innerHTML = `
      <div class="champ-page-hero">
        ${heroBackgroundHtml}
        <div class="champ-page-hero-overlay"></div>
        
        <button class="champ-page-back" onclick="backToRegions()">
            ◂ BÖLGELER'E DÖN
        </button>

        <div class="champ-page-hero-content" style="z-index:3; text-align:center; padding-bottom:60px;">
          ${crestHero}
          <h1 class="champ-page-name">${r.name}</h1>
          ${dynastyHero}
          ${sloganHero}
        </div>
      </div>

      <div class="region-detail-body" style="max-width:1200px; margin:0 auto; padding:60px 40px; color:#a0a0b0; line-height:1.8; font-size:18px;">
        ${flagRowHtml}
        <div class="region-detail-divider"></div>
        <div class="region-detail-lore" style="margin-bottom:40px; font-size: 20px;">
            ${r.lore.charAt(0) ? `<span class="champ-bio-dropcap">${r.lore.charAt(0)}</span>${r.lore.substring(1)}` : r.lore}
        </div>
        <div class="region-detail-features" style="display:grid; grid-template-columns:1fr 1fr; gap:30px; margin-bottom: 60px;">${featuresHtml}</div>
        
        ${championsHtml}
      </div>
    `;

        // Scroll regions page to top
        document.getElementById("regions-page").scrollTop = 0;
    };

    // ─── Back to Grid ───
    window.backToRegions = function () {
        document.getElementById("regions-grid-view").style.display = "block";
        document.getElementById("regions-detail-view").style.display = "none";
        document.getElementById("regions-page").scrollTop = 0;
    };

    window.hideRegionsPage = function () {
        const rap = document.getElementById("regions-page");
        if (rap) rap.style.display = "none";
    };

    // Expose REGIONS globally for map editor — with IndexedDB merge
    function getCustomRegions() {
        return new Promise((resolve) => {
            const req = indexedDB.open("EldravanAssetsDB", 6);
            req.onsuccess = (e) => {
                const db = e.target.result;
                if (!db.objectStoreNames.contains("customRegions")) return resolve([]);
                const tx = db.transaction("customRegions", "readonly");
                const store = tx.objectStore("customRegions");
                const getReq = store.getAll();
                getReq.onsuccess = () => resolve(getReq.result || []);
                getReq.onerror = () => resolve([]);
            };
            req.onerror = () => resolve([]);
        });
    }

    (async function mergeCustomRegions() {
        try {
            const customRegions = await getCustomRegions();
            if (customRegions && customRegions.length > 0) {
                customRegions.forEach(cr => {
                    if (cr.deleted) {
                        const idx = REGIONS.findIndex(r => r.id === cr.id);
                        if (idx !== -1) REGIONS.splice(idx, 1);
                        return;
                    }
                    const idx = REGIONS.findIndex(r => r.id === cr.id);
                    if (idx !== -1) {
                        REGIONS[idx] = cr; // Overwrite existing
                    } else {
                        REGIONS.push(cr); // Append new
                    }
                });
            }
        } catch (e) {
            console.error("Failed to load custom regions", e);
        }
        window.REGIONS = REGIONS;
    })();

    // ─── Navigate directly to a region detail from champion pages ───
    window.goToRegion = function (regionId) {
        // Close the champion overlay if open
        if (typeof closeCharacterPage === "function") {
            closeCharacterPage();
        }
        if (typeof showRegionsPage === "function") showRegionsPage();
        setTimeout(function () {
            showRegionDetail(regionId);
        }, 150);
    };

    window.goToChampion = function (charId) {
        if (typeof showChampionsPage === "function" && typeof openChampionDetail === "function") {
            showChampionsPage();
            setTimeout(function () {
                openChampionDetail(charId);
            }, 100);
        }
    };

})();
