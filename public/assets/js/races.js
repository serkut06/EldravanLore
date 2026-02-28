// ═══════════════════════════════════════════════════════════════
// IRKLAR (RACES) — Eldravan Universe
// Uses ELDRAVAN_RACES from race-data.js as primary source
// ═══════════════════════════════════════════════════════════════

(function () {
    "use strict";

    let _allRaces = []; // merged array

    // Helper to read from IndexedDB
    function getCustomRaces() {
        return new Promise((resolve) => {
            const req = indexedDB.open("EldravanAssetsDB", 7);
            req.onupgradeneeded = (e) => {
                const db = e.target.result;
                if (!db.objectStoreNames.contains("customRaces")) db.createObjectStore("customRaces", { keyPath: "id" });
            };
            req.onsuccess = (e) => {
                const db = e.target.result;
                if (!db.objectStoreNames.contains("customRaces")) return resolve([]);
                const tx = db.transaction("customRaces", "readonly");
                const store = tx.objectStore("customRaces");
                const getReq = store.getAll();
                getReq.onsuccess = () => resolve(getReq.result || []);
                getReq.onerror = () => resolve([]);
            };
            req.onerror = () => resolve([]);
        });
    }

    function getCustomChampions() {
        return new Promise((resolve) => {
            const req = indexedDB.open("EldravanAssetsDB", 7);
            req.onupgradeneeded = (e) => {
                const db = e.target.result;
                if (!db.objectStoreNames.contains("customChampions")) db.createObjectStore("customChampions", { keyPath: "id" });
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

    function normalizeRaceKey(race) {
        if (!race) return "";
        const turkishMap = {
            'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u',
            'Ç': 'c', 'Ğ': 'g', 'I': 'i', 'Ö': 'o', 'Ş': 's', 'Ü': 'u',
            'İ': 'i'
        };
        let normalized = race.trim().replace(/[çğıöşüÇĞIÖŞÜİ]/g, m => turkishMap[m]);
        return normalized.toLowerCase().replace(/[\s\/·\-\.]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
    }

    async function initRaces() {
        // 1. Start with predefined D&D 5E races
        const predefined = window.ELDRAVAN_RACES || {};
        const raceMap = {};

        Object.keys(predefined).forEach(key => {
            const r = predefined[key];
            raceMap[r.id] = {
                ...r,
                key: r.id,
                champions: []
            };
        });

        // 2. Gather all champions (defaults + custom)
        const charsObj = window.ELDRAVAN_CHARACTERS || {};
        const allChamps = Object.keys(charsObj).map(k => charsObj[k]);

        try {
            const customChamps = await getCustomChampions();
            if (customChamps && customChamps.length > 0) {
                customChamps.forEach(cc => {
                    const idx = allChamps.findIndex(c => c.id === cc.id);
                    if (idx !== -1) allChamps[idx] = cc;
                    else allChamps.push(cc);
                });
            }
        } catch (e) { console.error("Failed to load custom champions for races", e); }

        // 3. Map champions to races by race field
        allChamps.forEach(c => {
            const raceStr = c.race || "";
            const racesArray = raceStr.split(/[,/|]+/).map(r => r.trim()).filter(Boolean);

            racesArray.forEach(race => {
                const key = normalizeRaceKey(race);

                // Try to find matching predefined race
                let matched = false;
                Object.keys(raceMap).forEach(rKey => {
                    const rc = raceMap[rKey];
                    const nameNorm = normalizeRaceKey(rc.name);
                    const nameEnNorm = rc.nameEn ? normalizeRaceKey(rc.nameEn) : "";
                    if (key === rKey || key === nameNorm || key === nameEnNorm || key.includes(rKey) || rKey.includes(key)) {
                        if (!rc.champions.find(x => x.id === c.id)) {
                            rc.champions.push(c);
                        }
                        matched = true;
                    }
                });

                // If no matched race, create an entry
                if (!matched) {
                    if (!raceMap[key]) {
                        raceMap[key] = { key, id: key, name: race, champions: [], features: [] };
                    }
                    if (!raceMap[key].champions.find(x => x.id === c.id)) {
                        raceMap[key].champions.push(c);
                    }
                }
            });
        });

        // 4. Apply admin custom race overrides
        try {
            const customRaces = await getCustomRaces();
            if (customRaces && customRaces.length > 0) {
                customRaces.forEach(cr => {
                    if (cr.deleted) {
                        delete raceMap[cr.id];
                        if (window.ELDRAVAN_RACES) delete window.ELDRAVAN_RACES[cr.id];
                    } else if (raceMap[cr.id]) {
                        raceMap[cr.id] = { ...raceMap[cr.id], ...cr };
                    } else {
                        raceMap[cr.id] = {
                            key: cr.id,
                            id: cr.id,
                            champions: [],
                            features: [],
                            ...cr
                        };
                    }
                });
            }
        } catch (e) { console.error("Failed to load custom races", e); }

        _allRaces = Object.values(raceMap);
    }

    // ─── Show / Hide Races Page ───
    window.showRacesPage = async function () {
        const cp = document.getElementById("champions-page");
        const rp = document.getElementById("regions-page");
        const clp = document.getElementById("classes-page");

        if (cp) cp.style.display = "none";
        if (rp) rp.style.display = "none";
        if (clp) clp.style.display = "none";

        const rap = document.getElementById("races-page");
        if (rap) rap.style.display = "block";

        document.querySelectorAll(".top-navbar-link").forEach(l => l.classList.remove("active"));
        document.querySelectorAll(".top-navbar-link").forEach(l => {
            if (l.textContent.trim() === "IRKLAR") l.classList.add("active");
        });

        await renderRacesGrid();

        history.pushState({ page: 'races-grid' }, '', '#races');
    };

    window.hideRacesPage = function () {
        const rap = document.getElementById("races-page");
        if (rap) rap.style.display = "none";
    };

    // ─── Render Grid ───
    async function renderRacesGrid() {
        if (_allRaces.length === 0) await initRaces();

        const gridView = document.getElementById("races-grid-view");
        const detailView = document.getElementById("races-detail-view");
        if (gridView) gridView.style.display = "block";
        if (detailView) detailView.style.display = "none";

        const grid = document.getElementById("racesGrid");
        if (!grid) return;
        grid.innerHTML = "";

        if (_allRaces.length === 0) {
            grid.innerHTML = `<div style="text-align:center; padding: 40px; color:#7a7a85; grid-column:1/-1;">Henüz ırk verisi bulunamadı.</div>`;
            return;
        }

        _allRaces.forEach(rc => {
            const card = document.createElement("div");
            card.className = "class-card"; // Reusing class-card styles
            card.onclick = () => showRaceDetail(rc.key);

            const iconSrc = rc.icon || "/assets/images/ic-damage.png";

            card.innerHTML = `
                <img class="class-card-icon" src="${iconSrc}" alt="${rc.name}" onerror="this.style.display='none'">
                <div class="class-card-name">${rc.name}</div>
                ${rc.nameEn ? `<div class="class-card-name-en">${rc.nameEn}</div>` : ''}
                <div class="class-card-count">${rc.champions.length} Şampiyon</div>
            `;
            grid.appendChild(card);
        });
    }

    // ─── Show Race Detail ───
    async function showRaceDetail(raceKey) {
        if (_allRaces.length === 0) await initRaces();

        let rc = _allRaces.find(r => r.key === raceKey || r.id === raceKey);

        if (!rc) {
            const searchKey = normalizeRaceKey(raceKey);
            rc = _allRaces.find(r => {
                const nameNorm = normalizeRaceKey(r.name);
                const nameEnNorm = r.nameEn ? normalizeRaceKey(r.nameEn) : "";
                return searchKey === r.key || searchKey === r.id || searchKey === nameNorm || searchKey === nameEnNorm || searchKey.includes(r.key) || r.key.includes(searchKey);
            });
        }

        if (!rc) {
            alert("Bu ırk artık mevcut değil.");
            if (typeof showRacesPage === 'function') showRacesPage();
            return;
        }

        const gridView = document.getElementById("races-grid-view");
        const detailView = document.getElementById("races-detail-view");
        if (gridView) gridView.style.display = "none";
        if (detailView) detailView.style.display = "block";

        history.pushState({ page: 'race-detail', raceId: rc.key }, '', '#race/' + rc.key);

        const iconSrc = rc.icon || "/assets/images/ic-damage.png";

        // Build stats section
        let statsHtml = '';
        if (rc.speed || rc.size || rc.languages) {
            statsHtml = `<div class="class-detail-stats">`; // Reusing class-detail-stats layout

            if (rc.speed) {
                statsHtml += `<div class="class-stat-box">
                    <div class="class-stat-label">HIZ</div>
                    <div class="class-stat-value">${rc.speed}</div>
                </div>`;
            }
            if (rc.size) {
                statsHtml += `<div class="class-stat-box">
                    <div class="class-stat-label">BOYUT</div>
                    <div class="class-stat-value">${rc.size}</div>
                </div>`;
            }
            if (rc.languages) {
                statsHtml += `<div class="class-stat-box">
                    <div class="class-stat-label">DİLLER</div>
                    <div class="class-stat-value" style="font-size: 1.2rem;">${rc.languages}</div>
                </div>`;
            }
            statsHtml += `</div>`;
        }

        // Build features section
        let featuresHtml = '';
        if (rc.features && rc.features.length > 0) {
            featuresHtml = `
                <div class="class-detail-features-title">ÖZELLİKLER</div>
                <div class="class-detail-features">
                    ${rc.features.map(f => `
                        <div class="class-feature-item">
                            <div class="class-feature-name">${f.name}</div>
                            <div class="class-feature-desc">${f.desc}</div>
                        </div>
                    `).join('')}
                </div>
            `;
        }

        // Build champions section
        let champsHtml = "";
        rc.champions.forEach(c => {
            champsHtml += `
                <a href="#" class="class-champ-card" onclick="event.preventDefault(); if(typeof openChampionDetail==='function'){ hideRacesPage(); showChampionsPage(); setTimeout(()=>openChampionDetail('${c.id}'),150); }">
                    <div class="class-champ-card-image" style="background-image: url('${c.heroImage || ""}')"></div>
                    <div class="class-champ-card-gradient"></div>
                    <div class="class-champ-card-content">
                        <div class="class-champ-card-name">${c.name}</div>
                        <div class="class-champ-card-role">${c.roleDetail || ""}</div>
                    </div>
                </a>
            `;
        });

        const champsSection = rc.champions.length > 0 ? `
            <div class="class-champions-title">BU IRKTAKI ŞAMPİYONLAR</div>
            <div class="class-champions-grid">${champsHtml}</div>
        ` : `<div class="class-champions-title" style="opacity:0.5;">Bu ırkta henüz şampiyon bulunmuyor.</div>`;

        detailView.innerHTML = `
            <button class="class-detail-back" onclick="backToRacesGrid()">◂ IRKLARA DÖN</button>

            <div class="class-detail-header">
                <img class="class-detail-icon" src="${iconSrc}" alt="${rc.name}" onerror="this.style.display='none'">
                <div class="class-detail-name">${rc.name}</div>
                ${rc.nameEn ? `<div class="class-detail-name-en">${rc.nameEn}</div>` : ''}
                ${rc.description ? `<div class="class-detail-desc">${rc.description}</div>` : ''}
            </div>

            ${statsHtml}
            ${featuresHtml}

            ${champsSection}

            <div class="class-page-footer">
                <button class="class-page-back-footer" onclick="backToRacesGrid()">◂ IRKLARA DÖN</button>
            </div>
        `;

        const rap = document.getElementById("races-page");
        if (rap) rap.scrollTop = 0;
    }

    window.backToRacesGrid = function () {
        const gridView = document.getElementById("races-grid-view");
        const detailView = document.getElementById("races-detail-view");
        if (gridView) gridView.style.display = "block";
        if (detailView) detailView.style.display = "none";
        const rap = document.getElementById("races-page");
        if (rap) rap.scrollTop = 0;
    };

    window.openRaceDetail = async function (raceKey) {
        await window.showRacesPage();
        await showRaceDetail(raceKey);
    };

    window.getRaceData = async function (raceKey) {
        if (!raceKey) return null;
        if (_allRaces.length === 0) await initRaces();

        const searchKey = normalizeRaceKey(raceKey);
        if (!searchKey) return null;

        // 1. Exact match by key/id
        let rc = _allRaces.find(r => r.key === searchKey || r.id === searchKey);

        // 2. Fuzzy match by name or English name
        if (!rc) {
            rc = _allRaces.find(r => {
                const nameNorm = normalizeRaceKey(r.name);
                const nameEnNorm = r.nameEn ? normalizeRaceKey(r.nameEn) : "";
                return searchKey === nameNorm || searchKey === nameEnNorm;
            });
        }

        // 3. Partial match (starts with or contains)
        if (!rc) {
            rc = _allRaces.find(r => {
                const nameNorm = normalizeRaceKey(r.name);
                return searchKey.includes(nameNorm) || nameNorm.includes(searchKey);
            });
        }

        return rc;
    };

    window.getAllRacesData = async function () {
        if (_allRaces.length === 0) await initRaces();
        return _allRaces;
    };

})();
