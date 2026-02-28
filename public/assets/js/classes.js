// ═══════════════════════════════════════════════════════════════
// SINIFLAR (CLASSES) — Eldravan Universe
// Uses ELDRAVAN_CLASSES from class-data.js as primary source
// ═══════════════════════════════════════════════════════════════

(function () {
    "use strict";

    let _allClasses = []; // merged array

    // Helper to read from IndexedDB
    function getCustomClasses() {
        return new Promise((resolve) => {
            const req = indexedDB.open("EldravanAssetsDB", 7);
            req.onupgradeneeded = (e) => {
                const db = e.target.result;
                if (!db.objectStoreNames.contains("customClasses")) db.createObjectStore("customClasses", { keyPath: "id" });
            };
            req.onsuccess = (e) => {
                const db = e.target.result;
                if (!db.objectStoreNames.contains("customClasses")) return resolve([]);
                const tx = db.transaction("customClasses", "readonly");
                const store = tx.objectStore("customClasses");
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

    function normalizeRoleKey(role) {
        if (!role) return "";
        const turkishMap = {
            'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u',
            'Ç': 'c', 'Ğ': 'g', 'I': 'i', 'Ö': 'o', 'Ş': 's', 'Ü': 'u',
            'İ': 'i'
        };
        let normalized = role.trim().replace(/[çğıöşüÇĞIÖŞÜİ]/g, m => turkishMap[m]);
        return normalized.toLowerCase().replace(/[\s\/·\-\.]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
    }

    async function initClasses() {
        // 1. Start with predefined D&D 5E classes
        const predefined = window.ELDRAVAN_CLASSES || {};
        const classMap = {};

        Object.keys(predefined).forEach(key => {
            const c = predefined[key];
            classMap[c.id] = {
                ...c,
                key: c.id,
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
        } catch (e) { console.error("Failed to load custom champions for classes", e); }

        // 3. Map champions to classes by role (supporting multiple roles per champion via comma or slash split)
        allChamps.forEach(c => {
            const rolesStr = c.role || "";
            const rolesArray = rolesStr.split(/[,/|]+/).map(r => r.trim()).filter(Boolean);

            rolesArray.forEach(role => {
                const key = normalizeRoleKey(role);

                // Try to find matching predefined class
                let matched = false;
                Object.keys(classMap).forEach(clsKey => {
                    const cls = classMap[clsKey];
                    const nameNorm = normalizeRoleKey(cls.name);
                    const nameEnNorm = cls.nameEn ? normalizeRoleKey(cls.nameEn) : "";
                    // Match by key, name, or English name
                    if (key === clsKey || key === nameNorm || key === nameEnNorm || key.includes(clsKey) || clsKey.includes(key)) {
                        if (!cls.champions.find(x => x.id === c.id)) {
                            cls.champions.push(c);
                        }
                        matched = true;
                    }
                });

                // If no predefined class matched, create an entry
                if (!matched) {
                    if (!classMap[key]) {
                        classMap[key] = { key, id: key, name: role, champions: [], features: [] };
                    }
                    if (!classMap[key].champions.find(x => x.id === c.id)) {
                        classMap[key].champions.push(c);
                    }
                }
            });
        });

        // 4. Apply admin custom class overrides
        try {
            const customClasses = await getCustomClasses();
            if (customClasses && customClasses.length > 0) {
                customClasses.forEach(cc => {
                    if (cc.deleted) {
                        delete classMap[cc.id];
                        if (window.ELDRAVAN_CLASSES) delete window.ELDRAVAN_CLASSES[cc.id];
                    } else if (classMap[cc.id]) {
                        // Merge all properties from custom record into the classMap record
                        classMap[cc.id] = { ...classMap[cc.id], ...cc };
                    } else {
                        // New class entirely
                        classMap[cc.id] = {
                            key: cc.id,
                            id: cc.id,
                            champions: [],
                            features: [],
                            ...cc
                        };
                    }
                });
            }
        } catch (e) { console.error("Failed to load custom classes", e); }

        _allClasses = Object.values(classMap);
    }

    // ─── Show / Hide Classes Page ───
    window.showClassesPage = async function () {
        const cp = document.getElementById("champions-page");
        const rp = document.getElementById("regions-page");
        const rap = document.getElementById("races-page");

        if (cp) cp.style.display = "none";
        if (rp) rp.style.display = "none";
        if (rap) rap.style.display = "none";

        const clp = document.getElementById("classes-page");
        if (clp) clp.style.display = "block";

        document.querySelectorAll(".top-navbar-link").forEach(l => l.classList.remove("active"));
        document.querySelectorAll(".top-navbar-link").forEach(l => {
            if (l.textContent.trim() === "SINIFLAR") l.classList.add("active");
        });

        await renderClassesGrid();

        history.pushState({ page: 'classes-grid' }, '', '#classes');
    };

    window.hideClassesPage = function () {
        const clp = document.getElementById("classes-page");
        if (clp) clp.style.display = "none";
    };

    // ─── Render Grid ───
    async function renderClassesGrid() {
        if (_allClasses.length === 0) await initClasses();

        const gridView = document.getElementById("classes-grid-view");
        const detailView = document.getElementById("classes-detail-view");
        if (gridView) gridView.style.display = "block";
        if (detailView) detailView.style.display = "none";

        const grid = document.getElementById("classesGrid");
        if (!grid) return;
        grid.innerHTML = "";

        if (_allClasses.length === 0) {
            grid.innerHTML = `<div style="text-align:center; padding: 40px; color:#7a7a85; grid-column:1/-1;">Henüz sınıf verisi bulunamadı.</div>`;
            return;
        }

        _allClasses.forEach(cls => {
            const card = document.createElement("div");
            card.className = "class-card";
            card.onclick = () => showClassDetail(cls.key);

            const iconSrc = cls.icon || "/assets/images/ic-damage.png";
            const hitDieHtml = cls.hitDie ? `<div class="class-card-hitdie">${cls.hitDie}</div>` : '';

            card.innerHTML = `
                <img class="class-card-icon" src="${iconSrc}" alt="${cls.name}" onerror="this.style.display='none'">
                <div class="class-card-name">${cls.name}</div>
                ${cls.nameEn ? `<div class="class-card-name-en">${cls.nameEn}</div>` : ''}
                ${hitDieHtml}
                <div class="class-card-count">${cls.champions.length} Şampiyon</div>
            `;
            grid.appendChild(card);
        });
    }

    // ─── Show Class Detail ───
    async function showClassDetail(roleKey) {
        await initClasses();

        let cls = _allClasses.find(c => c.key === roleKey || c.id === roleKey);

        // Fuzzy match if not exact (e.g. from Turkish letters directly clicked)
        if (!cls) {
            const searchKey = normalizeRoleKey(roleKey);
            cls = _allClasses.find(c => {
                const nameNorm = normalizeRoleKey(c.name);
                const nameEnNorm = c.nameEn ? normalizeRoleKey(c.nameEn) : "";
                return searchKey === c.key || searchKey === c.id || searchKey === nameNorm || searchKey === nameEnNorm || searchKey.includes(c.key) || c.key.includes(searchKey);
            });
        }

        if (!cls) {
            alert("Bu sınıf artık mevcut değil.");
            if (typeof showClassesPage === 'function') showClassesPage();
            return;
        }

        const gridView = document.getElementById("classes-grid-view");
        const detailView = document.getElementById("classes-detail-view");
        if (gridView) gridView.style.display = "none";
        if (detailView) detailView.style.display = "block";

        history.pushState({ page: 'class-detail', classId: cls.key }, '', '#class/' + cls.key);

        const iconSrc = cls.icon || "/assets/images/ic-damage.png";

        // Build stats section
        let statsHtml = '';
        if (cls.hitDie || cls.primaryAbility || cls.savingThrows) {
            statsHtml = `<div class="class-detail-stats">`;

            if (cls.hitDie) {
                statsHtml += `<div class="class-stat-box">
                    <div class="class-stat-label">CAN ZARI</div>
                    <div class="class-stat-value">${cls.hitDie}</div>
                </div>`;
            }
            if (cls.primaryAbility) {
                statsHtml += `<div class="class-stat-box">
                    <div class="class-stat-label">BİRİNCİL YETENEK</div>
                    <div class="class-stat-value">${cls.primaryAbility}</div>
                </div>`;
            }
            if (cls.savingThrows && cls.savingThrows.length) {
                statsHtml += `<div class="class-stat-box">
                    <div class="class-stat-label">KURTARMA ATIŞLARI</div>
                    <div class="class-stat-badges">${cls.savingThrows.map(s => `<span class="class-badge">${s}</span>`).join('')}</div>
                </div>`;
            }

            statsHtml += `</div>`;
        }

        // Build proficiencies section
        let profHtml = '';
        if (cls.armorProficiencies || cls.weaponProficiencies || cls.skillChoices) {
            profHtml = `<div class="class-detail-proficiencies">`;

            if (cls.armorProficiencies) {
                profHtml += `<div class="class-prof-row">
                    <span class="class-prof-label">Zırh:</span>
                    <span class="class-prof-value">${cls.armorProficiencies}</span>
                </div>`;
            }
            if (cls.weaponProficiencies) {
                profHtml += `<div class="class-prof-row">
                    <span class="class-prof-label">Silah:</span>
                    <span class="class-prof-value">${cls.weaponProficiencies}</span>
                </div>`;
            }
            if (cls.skillChoices) {
                profHtml += `<div class="class-prof-row">
                    <span class="class-prof-label">Beceriler (${cls.skillCount || '?'} seçin):</span>
                    <span class="class-prof-value">${cls.skillChoices}</span>
                </div>`;
            }

            profHtml += `</div>`;
        }

        // Build features section
        let featuresHtml = '';
        if (cls.features && cls.features.length > 0) {
            featuresHtml = `
                <div class="class-detail-features-title">ÖZELLİKLER</div>
                <div class="class-detail-features">
                    ${cls.features.map(f => `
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
        cls.champions.forEach(c => {
            champsHtml += `
                <a href="#" class="class-champ-card" onclick="event.preventDefault(); if(typeof openChampionDetail==='function'){ hideClassesPage(); showChampionsPage(); setTimeout(()=>openChampionDetail('${c.id}'),150); }">
                    <div class="class-champ-card-image" style="background-image: url('${c.heroImage || ""}')"></div>
                    <div class="class-champ-card-gradient"></div>
                    <div class="class-champ-card-content">
                        <div class="class-champ-card-name">${c.name}</div>
                        <div class="class-champ-card-role">${c.roleDetail || ""}</div>
                    </div>
                </a>
            `;
        });

        const champsSection = cls.champions.length > 0 ? `
            <div class="class-champions-title">BU SINIFTAKI ŞAMPİYONLAR</div>
            <div class="class-champions-grid">${champsHtml}</div>
        ` : `<div class="class-champions-title" style="opacity:0.5;">Bu sınıfta henüz şampiyon bulunmuyor.</div>`;

        detailView.innerHTML = `
            <button class="class-detail-back" onclick="backToClassesGrid()">◂ SINIFLARA DÖN</button>

            <div class="class-detail-header">
                <img class="class-detail-icon" src="${iconSrc}" alt="${cls.name}" onerror="this.style.display='none'">
                <div class="class-detail-name">${cls.name}</div>
                ${cls.nameEn ? `<div class="class-detail-name-en">${cls.nameEn}</div>` : ''}
                ${cls.description ? `<div class="class-detail-desc">${cls.description}</div>` : ''}
            </div>

            ${statsHtml}
            ${profHtml}
            ${featuresHtml}

            ${champsSection}

            <div class="class-page-footer">
                <button class="class-page-back-footer" onclick="backToClassesGrid()">◂ SINIFLARA DÖN</button>
            </div>
        `;

        const clp = document.getElementById("classes-page");
        if (clp) clp.scrollTop = 0;
    }

    window.backToClassesGrid = function () {
        const gridView = document.getElementById("classes-grid-view");
        const detailView = document.getElementById("classes-detail-view");
        if (gridView) gridView.style.display = "block";
        if (detailView) detailView.style.display = "none";
        const clp = document.getElementById("classes-page");
        if (clp) clp.scrollTop = 0;
    };

    // Public exact method for opening from outside
    window.openClassDetail = async function (roleKey) {
        await window.showClassesPage();
        await showClassDetail(roleKey);
    };

    window.getClassData = async function (roleKey) {
        if (!roleKey) return null;
        if (_allClasses.length === 0) await initClasses();

        const searchKey = normalizeRoleKey(roleKey);
        if (!searchKey) return null;

        // 1. Exact match by id/key
        let cls = _allClasses.find(c => c.id === searchKey || c.key === searchKey);

        // 2. Fuzzy match by name or English name
        if (!cls) {
            cls = _allClasses.find(c => {
                const nameNorm = normalizeRoleKey(c.name);
                const nameEnNorm = c.nameEn ? normalizeRoleKey(c.nameEn) : "";
                return searchKey === nameNorm || searchKey === nameEnNorm;
            });
        }

        // 3. Partial match (starts with or contains)
        if (!cls) {
            cls = _allClasses.find(c => {
                const nameNorm = normalizeRoleKey(c.name);
                return searchKey.includes(nameNorm) || nameNorm.includes(searchKey);
            });
        }

        return cls;
    };

    window.getAllClassesData = async function () {
        if (_allClasses.length === 0) await initClasses();
        return _allClasses;
    };

})();
