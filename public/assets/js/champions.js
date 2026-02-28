// ═══════════════════════════════════════════════════════════════
// ŞAMPİYONLAR (CHAMPIONS) — Eldravan Universe
// ═══════════════════════════════════════════════════════════════

(function () {
    "use strict";

    let _allChampions = [];

    // Helper to read from IndexedDB directly since this file doesn't have idbGet
    function getCustomChampions() {
        return new Promise((resolve) => {
            const req = indexedDB.open("EldravanAssetsDB", 7);
            req.onupgradeneeded = (e) => {
                const db = e.target.result;
                if (!db.objectStoreNames.contains("customChampions")) db.createObjectStore("customChampions", { keyPath: "id" });
                if (!db.objectStoreNames.contains("customClasses")) db.createObjectStore("customClasses", { keyPath: "id" });
                if (!db.objectStoreNames.contains("customRaces")) db.createObjectStore("customRaces", { keyPath: "id" });
                if (!db.objectStoreNames.contains("customRegions")) db.createObjectStore("customRegions", { keyPath: "id" });
            };
            req.onsuccess = (e) => {
                const db = e.target.result;
                if (!db.objectStoreNames.contains("customChampions")) return resolve([]);
                const tx = db.transaction("customChampions", "readonly");
                const store = tx.objectStore("customChampions");
                const getReq = store.getAll();
                getReq.onsuccess = () => resolve(getReq.result || []);
                getReq.onerror = () => resolve([]);
            };
            req.onerror = () => resolve([]);
        });
    }

    async function initChampions() {
        const charsObj = window.ELDRAVAN_CHARACTERS || {};
        _allChampions = Object.keys(charsObj).map(key => charsObj[key]);

        // Merge custom champions from IndexedDB
        try {
            const customChamps = await getCustomChampions();
            if (customChamps && customChamps.length > 0) {
                customChamps.forEach(cc => {
                    if (cc.deleted) {
                        delete window.ELDRAVAN_CHARACTERS[cc.id];
                        const idx = _allChampions.findIndex(c => c.id === cc.id);
                        if (idx !== -1) _allChampions.splice(idx, 1);
                    } else {
                        const idx = _allChampions.findIndex(c => c.id === cc.id);
                        if (idx !== -1) {
                            _allChampions[idx] = cc;
                        } else {
                            _allChampions.push(cc);
                        }
                        // Update global obj as well for detail view
                        window.ELDRAVAN_CHARACTERS[cc.id] = cc;
                    }
                });
            }
        } catch (e) {
            console.error("Failed to load custom champions", e);
        }
    }

    async function renderChampionsGrid() {
        if (_allChampions.length === 0) await initChampions();

        if (typeof window.getAllClassesData === 'function') {
            const allClasses = await window.getAllClassesData();
            const roleSelect = document.getElementById("champRoleFilter");
            if (roleSelect && allClasses.length > 0) {
                const currentVal = roleSelect.value;
                roleSelect.innerHTML = '<option value="all">Tüm Sınıflar</option>';
                const sorted = [...allClasses].sort((a, b) => a.name.localeCompare(b.name));
                sorted.forEach(cls => {
                    const opt = document.createElement('option');
                    opt.value = cls.name;
                    opt.textContent = cls.name;
                    roleSelect.appendChild(opt);
                });
                if (Array.from(roleSelect.options).some(o => o.value === currentVal)) {
                    roleSelect.value = currentVal;
                } else {
                    roleSelect.value = 'all';
                }
            }
        }

        filterChampions();
    }
    window.renderChampionsGrid = renderChampionsGrid;

    function normalizeTextForSearch(text) {
        if (!text) return "";
        const turkishMap = {
            'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u',
            'Ç': 'c', 'Ğ': 'g', 'I': 'i', 'Ö': 'o', 'Ş': 's', 'Ü': 'u',
            'İ': 'i'
        };
        return text.trim().replace(/[çğıöşüÇĞIÖŞÜİ]/g, m => turkishMap[m]).toLowerCase();
    }

    function filterChampions() {
        const searchInput = document.getElementById("champSearch");
        const roleSelect = document.getElementById("champRoleFilter");
        const searchVal = searchInput ? normalizeTextForSearch(searchInput.value) : "";

        let roleValRaw = roleSelect ? roleSelect.value : "all";
        const roleVal = normalizeTextForSearch(roleValRaw);

        const filtered = _allChampions.filter(c => {
            const matchSearch = normalizeTextForSearch(c.name).includes(searchVal) ||
                (c.kicker && normalizeTextForSearch(c.kicker).includes(searchVal));
            let matchRole = true;
            if (roleValRaw !== "all" && c.role) {
                matchRole = normalizeTextForSearch(c.role).includes(roleVal);
            }
            return matchSearch && matchRole;
        });

        const grid = document.getElementById("championsGrid");
        if (!grid) return;
        grid.innerHTML = "";

        if (filtered.length === 0) {
            grid.innerHTML = `<div style="text-align:center; padding: 40px; color:#7a7a85; grid-column:1/-1;">Aradığınız kriterlere uygun şampiyon bulunamadı.</div>`;
            return;
        }

        filtered.forEach(c => {
            const card = document.createElement("a");
            card.href = "#";
            card.className = "champion-card";
            card.onclick = (e) => { e.preventDefault(); openChampionDetail(c.id); };
            card.innerHTML = `
                <div class="champion-card-image" style="background-image: url('${c.heroImage || ""}')"></div>
                <div class="champion-card-gradient"></div>
                <div class="champion-card-content">
                    <div class="champion-card-name">${c.name}</div>
                </div>`;
            grid.appendChild(card);
        });
    }
    window.filterChampions = filterChampions;

    // ─── Open Detail ───
    async function openChampionDetail(charId) {
        if (_allChampions.length === 0) await initChampions();

        const gridView = document.getElementById("champions-grid-view");
        const detailView = document.getElementById("champions-detail-view");
        if (!gridView || !detailView) return;

        // Ensure data is loaded from IndexedDB
        await initChampions();

        // Existence check
        if (!window.ELDRAVAN_CHARACTERS[charId]) {
            alert("Bu şampiyon artık mevcut değil.");
            if (typeof showChampionsPage === 'function') showChampionsPage();
            return;
        }

        gridView.style.display = "none";
        detailView.style.display = "block";

        // Push browser history so back button works
        history.pushState({ page: "champion-detail", charId: charId }, "", "#champion/" + charId);

        await renderDedicatedChampionPage(charId, detailView);
    }
    window.openChampionDetail = openChampionDetail;

    // ─── Render Full Champion Page (Bug 1 fix: add ALL content) ───
    async function renderDedicatedChampionPage(charId, detailView) {
        const chars = window.ELDRAVAN_CHARACTERS;
        if (!chars || !chars[charId]) return;
        const c = chars[charId];

        // Build full story paragraphs
        const paragraphs = (c.fullStory || []).map((p, i) => {
            if (i === 0) {
                return `<p class="champ-bio-para"><span class="champ-bio-dropcap">${p.charAt(0)}</span>${p.substring(1)}</p>`;
            }
            return `<p class="champ-bio-para">${p}</p>`;
        }).join('');

        // Short bio section
        const bioIntroHtml = c.bio ? `
            <div class="champ-page-bio-intro">
                <p class="champ-bio-para"><span class="champ-bio-dropcap">${c.bioFirstLetter || c.bio.charAt(0)}</span>${c.bio}</p>
            </div>` : '';

        // Region link
        const regionClickAttr = c.regionId
            ? `onclick="goToRegion('${c.regionId}')" style="cursor:pointer;"`
            : '';
        const regionHint = c.regionId
            ? `<div class="champ-trait-hint">▸ Bölge Detayı İçin Tıkla</div>`
            : '';

        // Safely resolve the region crest
        let regionCrestUrl = "";
        if (window.REGIONS && Array.isArray(window.REGIONS) && c.regionId) {
            const foundRegion = window.REGIONS.find(r => r.id === c.regionId);
            if (foundRegion && foundRegion.crest) {
                regionCrestUrl = foundRegion.crest;
            }
        }

        // RACE LOGIC
        let raceHtml = '';
        let firstRace = null;
        let raceFeatures = [];

        if (c.race) {
            if (typeof window.getRaceData === 'function') {
                firstRace = await window.getRaceData(c.race);
                const rSlug = firstRace ? firstRace.id : c.race.toLowerCase().replace(/[\s·]+/g, "-");

                raceHtml = `<span class="champ-trait-val" style="cursor:pointer; display:inline-block; border-bottom: 1px dotted rgba(255,255,255,0.3); padding-bottom:2px;" onclick="event.stopPropagation(); if(typeof openRaceDetail==='function') openRaceDetail('${rSlug}');">${c.race}</span>`;

                if (firstRace && firstRace.features && firstRace.features.length) {
                    firstRace.features.forEach(f => {
                        raceFeatures.push({
                            raceName: firstRace.name,
                            name: f.name,
                            desc: f.desc
                        });
                    });
                }
            }
        } else {
            raceHtml = `<span class="champ-trait-val">Bilinmiyor</span>`;
        }

        let rolesHtml = '';
        let firstClass = null;
        let allFeatures = [];

        if (c.role) {
            const rolesArray = c.role.split(/[,/]+/).map(r => r.trim()).filter(Boolean);
            rolesHtml = rolesArray.map(r => {
                const rSlug = r.toLowerCase().replace(/[\s·]+/g, "-");
                return `<span class="champ-trait-val" style="cursor:pointer; display:inline-block; border-bottom: 1px dotted rgba(255,255,255,0.3); padding-bottom:2px;" onclick="event.stopPropagation(); if(typeof openClassDetail==='function') openClassDetail('${rSlug}');">${r}</span>`;
            }).join('<span style="color:var(--muted); margin:0 5px;">,</span>');

            if (typeof window.getClassData === 'function') {
                for (let i = 0; i < rolesArray.length; i++) {
                    const originalRoleName = rolesArray[i]; // E.g. "PALADİN"
                    const clsData = await window.getClassData(originalRoleName);
                    if (clsData) {
                        if (i === 0) firstClass = clsData;
                        if (clsData.features && clsData.features.length) {
                            clsData.features.forEach(f => {
                                allFeatures.push({
                                    className: clsData.name,
                                    name: f.name,
                                    desc: f.desc
                                });
                            });
                        }
                    }
                }
            }
        } else {
            rolesHtml = `<span class="champ-trait-val">Bilinmiyor</span>`;
        }

        // Build Class & Race Stats HTML
        let classStatsHtml = '';
        const hasClassStats = firstClass && (firstClass.hitDie || firstClass.primaryAbility || firstClass.savingThrows);
        const hasRaceStats = firstRace && (firstRace.speed || firstRace.size || firstRace.languages);

        if (hasClassStats || hasRaceStats) {
            classStatsHtml += `<div class="class-detail-stats" style="margin-bottom:30px; display:flex; flex-wrap:wrap; gap:15px; margin-top:20px; justify-content:center;">`;

            // Race Stats
            if (firstRace) {
                if (firstRace.speed) {
                    classStatsHtml += `<div class="class-stat-box"><div class="class-stat-label">HIZ (${firstRace.name})</div><div class="class-stat-value">${firstRace.speed}</div></div>`;
                }
                if (firstRace.size) {
                    classStatsHtml += `<div class="class-stat-box"><div class="class-stat-label">BOYUT (${firstRace.name})</div><div class="class-stat-value">${firstRace.size}</div></div>`;
                }
                if (firstRace.languages) {
                    classStatsHtml += `<div class="class-stat-box"><div class="class-stat-label">DİLLER (${firstRace.name})</div><div class="class-stat-value" style="font-size:0.9rem; line-height:1.2; padding-top:5px;">${firstRace.languages}</div></div>`;
                }
            }

            // Class Stats
            if (firstClass) {
                if (firstClass.hitDie) {
                    classStatsHtml += `<div class="class-stat-box"><div class="class-stat-label">CAN ZARI (${firstClass.name})</div><div class="class-stat-value">${firstClass.hitDie}</div></div>`;
                }
                if (firstClass.primaryAbility) {
                    classStatsHtml += `<div class="class-stat-box"><div class="class-stat-label">BİRİNCİL YETENEK (${firstClass.name})</div><div class="class-stat-value">${firstClass.primaryAbility}</div></div>`;
                }
                if (firstClass.savingThrows && firstClass.savingThrows.length) {
                    classStatsHtml += `<div class="class-stat-box"><div class="class-stat-label">KURTARMA ATIŞLARI (${firstClass.name})</div><div class="class-stat-badges">${firstClass.savingThrows.map(s => `<span class="class-badge">${s}</span>`).join('')}</div></div>`;
                }
            }
            classStatsHtml += `</div>`;
        }

        let featuresHtml = '';
        if (allFeatures.length > 0) {
            featuresHtml = `<div class="class-detail-features-title" style="margin-top:30px; margin-bottom:20px;">SINIF ÖZELLİKLERİ</div>
            <div class="class-detail-features" style="display:grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap:20px; text-align:left;">`;
            allFeatures.forEach(f => {
                featuresHtml += `
                <div class="class-feature-item" style="background: rgba(200, 155, 60, 0.05); border: 1px solid rgba(200, 155, 60, 0.2); padding: 15px; border-radius: 4px;">
                    <div class="class-feature-name" style="color:var(--gold); font-family:'Cinzel', serif; font-size:1.1rem; margin-bottom:10px; display:flex; align-items:center; justify-content:space-between;">
                        ${f.name} <span class="class-badge" style="font-size:0.6rem; margin-left:10px; opacity:0.8; background:rgba(200,155,60,0.2); padding:3px 6px; border-radius:3px;">${f.className}</span>
                    </div>
                    <div class="class-feature-desc" style="color:var(--text-color); font-size:0.9rem; line-height:1.6;">${f.desc}</div>
                </div>`;
            });
            featuresHtml += `</div>`;
        }

        let classInfoSection = '';
        if (classStatsHtml || featuresHtml || raceFeatures.length > 0) {
            let combinedFeaturesHtml = featuresHtml;

            if (raceFeatures.length > 0) {
                let raceFeaturesHtml = `<div class="class-detail-features-title" style="margin-top:30px; margin-bottom:20px;">IRK ÖZELLİKLERİ</div>
                <div class="class-detail-features" style="display:grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap:20px; text-align:left;">`;
                raceFeatures.forEach(f => {
                    raceFeaturesHtml += `
                    <div class="class-feature-item" style="background: rgba(100, 155, 200, 0.05); border: 1px solid rgba(100, 155, 200, 0.2); padding: 15px; border-radius: 4px;">
                        <div class="class-feature-name" style="color:var(--text-color); font-family:'Cinzel', serif; font-size:1.1rem; margin-bottom:10px; display:flex; align-items:center; justify-content:space-between;">
                            ${f.name} <span class="class-badge" style="font-size:0.6rem; margin-left:10px; opacity:0.8; background:rgba(100,155,200,0.2); padding:3px 6px; border-radius:3px;">${f.raceName}</span>
                        </div>
                        <div class="class-feature-desc" style="color:var(--text-color); font-size:0.9rem; line-height:1.6;">${f.desc}</div>
                    </div>`;
                });
                raceFeaturesHtml += `</div>`;
                combinedFeaturesHtml += raceFeaturesHtml;
            }

            classInfoSection = `
            <div class="champ-page-class-info-section" style="margin-top: 40px; padding: 40px; border-top: 1px solid rgba(200, 155, 60, 0.15); text-align:center;">
                <h3 style="color:var(--gold); font-family:'Cinzel', serif; margin-bottom: 20px; font-size:2rem;">Mekanik Bilgiler</h3>
                <p style="color:var(--muted); margin-bottom:30px; max-width:600px; margin-left:auto; margin-right:auto;">Şampiyonun sınıfı ve ırkına dair temel yetenekler.</p>
                ${classStatsHtml}
                ${combinedFeaturesHtml}
            </div>
            `;
        }

        const classIconUrl = (firstClass && firstClass.icon) ? firstClass.icon : '/assets/images/ic-damage.png';
        const raceIconUrl = (firstRace && firstRace.icon) ? firstRace.icon : '/assets/images/ic-health.png';

        const detailViewHtml = `
            <div class="champ-page-hero">
                <img class="champ-page-hero-img" src="${c.heroImage}" alt="${c.name}">
                <div class="champ-page-hero-overlay"></div>

                <button class="champ-page-back" onclick="closeChampionDetail()">
                    ◂ ŞAMPİYONLAR'A DÖN
                </button>

                <div class="champ-page-hero-content">
                    <div class="champ-page-kicker">${c.kicker || ""}</div>
                    <h1 class="champ-page-name">${c.name}</h1>
                    <div class="champ-page-motto-hero">"${c.motto || ""}"</div>
                </div>
            </div>

            <!-- QUOTE SECTION -->
            ${c.quote ? `
            <section class="champ-page-quote-section">
                <p class="champ-page-quote-text">${c.quote}</p>
                <p class="champ-page-quote-attr">— ${c.name}</p>
            </section>` : ''}

            <!-- BIO INTRO -->
            ${bioIntroHtml}

            <!-- TRAITS & STORY CONTENT -->
            <div class="champ-page-container">

                <div class="champ-page-sidebar" style="flex: 0 0 300px; text-align: left; border-right: 1px solid rgba(200, 155, 60, 0.15); padding: 0 40px;">

                    <div class="champ-trait-box" style="display: flex; flex-direction: row; align-items: center; gap: 12px; margin-bottom: 24px;">
                        <div class="champ-trait-crest" style="width: 120px; height: 120px; flex-shrink: 0; display: flex; align-items: center; justify-content: center;">
                            <img src="${classIconUrl}" alt="" style="width: 120px; height: 120px; opacity: 0.7; object-fit: contain;" onerror="this.src='/assets/images/ic-damage.png';">
                        </div>
                        <div style="flex: 1;">
                            <div class="champ-trait-label">SINIF</div>
                            <div>${rolesHtml}</div>
                            <div class="champ-trait-hint">▸ Sınıf Detayı İçin Tıklayın</div>
                        </div>
                    </div>

                    <div class="champ-trait-box" style="display: flex; flex-direction: row; align-items: center; gap: 12px; margin-bottom: 24px;">
                        <div class="champ-trait-crest" style="width: 120px; height: 120px; flex-shrink: 0; display: flex; align-items: center; justify-content: center;">
                            <img src="${raceIconUrl}" alt="" style="width: 120px; height: 120px; opacity: 0.7; object-fit: contain;" onerror="this.src='/assets/images/ic-health.png';">
                        </div>
                        <div style="flex: 1;">
                            <div class="champ-trait-label">IRK</div>
                            <div>${raceHtml}</div>
                            <div class="champ-trait-hint">▸ Irk Detayı İçin Tıklayın</div>
                            ${c.roleDetail ? `<div class="champ-trait-sub">${c.roleDetail}</div>` : ''}
                        </div>
                    </div>

                    <div class="champ-trait-box" ${regionClickAttr} style="display: flex; flex-direction: row; align-items: center; gap: 12px; cursor: pointer;">
                        <div class="champ-trait-crest" style="width: 120px; height: 120px; flex-shrink: 0; display: flex; align-items: center; justify-content: center;">
                            <img src="${regionCrestUrl}" alt="" style="width: 120px; height: 120px; object-fit: contain;" onerror="this.style.display='none'">
                        </div>
                        <div style="flex: 1;">
                            <div class="champ-trait-label">BÖLGE</div>
                            <div class="champ-trait-val">${c.region || "Bağımsız"}</div>
                            ${c.regionSub ? `<div class="champ-trait-sub">${c.regionSub}</div>` : ''}
                            ${regionHint}
                        </div>
                    </div>

                </div>

                <div class="champ-page-content-right" style="flex: 1;">
                    <!-- STORY CARD -->
                    ${c.storyTitle ? `
                    <section class="champ-page-story-card" style="margin: 0; width: 100%; height: 100%; min-height: 400px; max-width: none;">
                        <img class="champ-page-story-bg" src="${c.storyBgImage || c.heroImage}" alt="">
                        <div class="champ-page-story-gradient"></div>
                        <div class="champ-page-story-content">
                            <div class="champ-page-story-badge">KISA HİKÂYE</div>
                            <h2 class="champ-page-story-title">${c.storyTitle}</h2>
                            <div class="champ-page-story-author">YAZAN: ${c.storyAuthor || "ELDRAVAN KRONİKLERİ"}</div>
                            <p class="champ-page-story-excerpt">${c.storyExcerpt || ""}</p>
                            <button class="champ-page-story-btn" onclick="openStoryReader('${charId}')">HİKÂYEYİ OKU</button>
                        </div>
                    </section>` : ''}
                </div>

            </div>
            
            ${classInfoSection}

            <!-- FOOTER -->
            <div class="champ-page-footer">
                <button class="champ-page-back-footer" onclick="closeChampionDetail()">◂ ŞAMPİYONLAR'A DÖN</button>
            </div>
        `;

        // Render the built HTML
        detailView.innerHTML = detailViewHtml;

        // Scroll the page container to top
        const cp = document.getElementById("champions-page");
        if (cp) cp.scrollTop = 0;
        window.scrollTo({ top: 0 });
    }

    function renderAbilitiesBlock(abilities) {
        return '';
    }

    // ─── Close Detail ───
    function closeChampionDetail() {
        const gridView = document.getElementById("champions-grid-view");
        const detailView = document.getElementById("champions-detail-view");
        if (gridView && detailView) {
            detailView.style.display = "none";
            gridView.style.display = "block";
            const cp = document.getElementById("champions-page");
            if (cp) cp.scrollTop = 0;
            window.scrollTo({ top: 0 });
        }
    }
    window.closeChampionDetail = closeChampionDetail;

    // ─── History API (Bug 4 fix + Phase 7) ───
    window.addEventListener("popstate", function (e) {
        if (e.state && e.state.page === "story-reader") {
            // Re-open story reader
            if (typeof openStoryReader === 'function') {
                openStoryReader(e.state.charId);
            }
        } else if (e.state && e.state.page === "champion-detail") {
            // Re-open champion detail and close story reader if it was open
            if (typeof closeStoryReader === 'function') closeStoryReader(true);
            if (typeof showChampionsPage === 'function') showChampionsPage();
            const gv = document.getElementById("champions-grid-view");
            const dv = document.getElementById("champions-detail-view");
            if (gv) gv.style.display = "none";
            if (dv) dv.style.display = "block";
            renderDedicatedChampionPage(e.state.charId, dv);
        } else if (e.state && e.state.page === "champions-grid") {
            if (typeof showChampionsPage === 'function') showChampionsPage();
            closeChampionDetail();
        } else if (e.state && e.state.page === "regions-grid") {
            if (typeof showRegionsPage === 'function') showRegionsPage();
        } else if (e.state && e.state.page === "region-detail") {
            if (typeof showRegionsPage === 'function') showRegionsPage();
            if (typeof showRegionDetail === 'function') {
                setTimeout(() => showRegionDetail(e.state.regionId), 50);
            }
        } else if (e.state && e.state.page === "classes-grid") {
            if (typeof showClassesPage === 'function') showClassesPage();
            if (typeof backToClassesGrid === 'function') backToClassesGrid();
        } else if (e.state && e.state.page === "class-detail") {
            if (typeof openClassDetail === 'function') {
                openClassDetail(e.state.classId);
            }
        } else if (e.state && e.state.page === "races-grid") {
            if (typeof showRacesPage === 'function') showRacesPage();
            if (typeof backToRacesGrid === 'function') backToRacesGrid();
        } else if (e.state && e.state.page === "race-detail") {
            if (typeof openRaceDetail === 'function') {
                openRaceDetail(e.state.raceId);
            }
        } else {
            // Default: go back to Universe home
            if (typeof switchToUniverse === 'function') switchToUniverse();
        }
    });

})();
