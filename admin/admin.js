// IndexedDB Helper
const IDB_NAME = "EldravanAssetsDB";
const IDB_VERSION = 9;
let _assetsDb = null;

function ensureAssetsDbSchema(db) {
    if (!db.objectStoreNames.contains("playerImages")) db.createObjectStore("playerImages");
    if (!db.objectStoreNames.contains("npcImages")) db.createObjectStore("npcImages");
    if (!db.objectStoreNames.contains("weAssets")) db.createObjectStore("weAssets");
    if (!db.objectStoreNames.contains("customRegions")) db.createObjectStore("customRegions", { keyPath: "id" });
    if (!db.objectStoreNames.contains("customChampions")) db.createObjectStore("customChampions", { keyPath: "id" });
    if (!db.objectStoreNames.contains("customClasses")) db.createObjectStore("customClasses", { keyPath: "id" });
    if (!db.objectStoreNames.contains("customRaces")) db.createObjectStore("customRaces", { keyPath: "id" });
    if (!db.objectStoreNames.contains("encounterBg")) db.createObjectStore("encounterBg");
}

function openAssetsDB() {
    if (_assetsDb) return Promise.resolve(_assetsDb);
    return new Promise((resolve, reject) => {
        const req = indexedDB.open(IDB_NAME, IDB_VERSION);
        req.onupgradeneeded = (e) => {
            const db = e.target.result;
            ensureAssetsDbSchema(db);
        };
        req.onsuccess = (e) => { _assetsDb = e.target.result; resolve(_assetsDb); };
        req.onerror = (e) => reject(e.target.error);
    });
}

async function idbGetAll(storeName) {
    const db = await openAssetsDB();
    return new Promise((resolve, reject) => {
        if (!db.objectStoreNames.contains(storeName)) return resolve([]);
        const tx = db.transaction(storeName, "readonly");
        const req = tx.objectStore(storeName).getAll();
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
    });
}

async function idbPut(storeName, value) {
    const db = await openAssetsDB();
    return new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, "readwrite");
        tx.objectStore(storeName).put(value);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
    });
}

async function idbDelete(storeName, key) {
    const db = await openAssetsDB();
    return new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, "readwrite");
        tx.objectStore(storeName).delete(key);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
    });
}

let mergedRegions = [];

window.loadRegions = async function () {
    await openAssetsDB();
    const customRegions = await idbGetAll("customRegions") || [];

    // Merge: Custom ones overwrite defaults if IDs match
    mergedRegions = [...(window.REGIONS || [])];
    customRegions.forEach(cr => {
        if (cr.deleted) {
            mergedRegions = mergedRegions.filter(r => r.id !== cr.id);
        } else {
            const idx = mergedRegions.findIndex(r => r.id === cr.id);
            if (idx !== -1) {
                mergedRegions[idx] = cr;
            } else {
                mergedRegions.push(cr);
            }
        }
    });

    renderRegionsList();
}

function renderRegionsList() {
    const listHtml = mergedRegions.map(r => `
        <div class="list-item">
            <div>
              <div class="list-item-title">${r.name}</div>
              <div class="list-item-subtitle">${r.type || "Bilinmiyor"} - ${r.dynasty || "Hanedan Yok"}</div>
            </div>
            <div class="actions">
              <button class="btn secondary" onclick="editRegion('${r.id}')">Düzenle</button>
              <button class="btn danger" onclick="deleteRegion('${r.id}')">Sil</button>
            </div>
        </div>
    `).join("");

    document.getElementById("regionsList").innerHTML = listHtml;
}

window.openRegionForm = function () {
    document.getElementById("tab-regions").classList.add("hidden");
    document.getElementById("form-region").classList.remove("hidden");
    document.getElementById("regionForm").reset();
    document.getElementById("featuresContainer").innerHTML = ""; // Clear dynamic features
    document.getElementById("regionFormTitle").innerText = "Yeni Bölge Ekle";
    document.getElementById("r_id").value = "";
}

// ─── Dynamic Features UI ───
window.addFeatureRow = function (title = "", desc = "") {
    const container = document.getElementById("featuresContainer");
    const row = document.createElement("div");
    row.style = "display: flex; gap: 10px; align-items: flex-start; background: #2a2a2a; padding: 10px; border-radius: 4px;";
    row.className = "feature-item";

    row.innerHTML = `
        <div style="flex: 1;">
            <input type="text" placeholder="Başlık (Örn: Tapınaklar)" class="f-title" value="${title}" style="margin-bottom: 5px;" required>
            <textarea placeholder="Açıklama (Örn: Sehrin ortasındakı buyuk tapinaklar...)" class="f-desc" rows="2" required>${desc}</textarea>
        </div>
        <button type="button" class="btn danger" onclick="this.parentElement.remove()" style="padding: 10px;">X</button>
    `;
    container.appendChild(row);
}

window.closeRegionForm = function () {
    document.getElementById("tab-regions").classList.remove("hidden");
    document.getElementById("form-region").classList.add("hidden");
}

window.editRegion = function (id) {
    const r = mergedRegions.find(x => x.id === id);
    if (!r) return;

    openRegionForm();
    document.getElementById("regionFormTitle").innerText = "Bölgeyi Düzenle: " + r.name;

    document.getElementById("r_id").value = r.id; // Original ID for updates
    document.getElementById("r_slug").value = r.id;
    document.getElementById("r_name").value = r.name || "";
    document.getElementById("r_type").value = r.type || "";
    document.getElementById("r_dynasty").value = r.dynasty || "";
    document.getElementById("r_dynastyLabel").value = r.dynastyLabel || "";
    document.getElementById("r_slogan").value = r.slogan || "";
    document.getElementById("r_image").value = r.image || "";
    document.getElementById("r_video").value = r.video || "";
    document.getElementById("r_crest").value = r.crest || "";
    document.getElementById("r_detailCrest").value = r.detailCrest || "";
    document.getElementById("r_flag").value = r.flag || "";
    document.getElementById("r_lore").value = r.lore || "";

    // Load Features
    document.getElementById("featuresContainer").innerHTML = "";
    if (r.features && Array.isArray(r.features)) {
        r.features.forEach(f => window.addFeatureRow(f.title, f.desc));
    }
}

window.saveRegion = async function (e) {
    if (e) e.preventDefault();
    try {
        await openAssetsDB();

        // Gather dynamic features
        let featuresJson = [];
        document.querySelectorAll("#featuresContainer .feature-item").forEach(row => {
            const title = row.querySelector(".f-title").value.trim();
            const desc = row.querySelector(".f-desc").value.trim();
            if (title || desc) {
                featuresJson.push({ title, desc });
            }
        });

        const sanitizeUrl = (url) => {
            if (!url) return "";
            url = url.replace(/\\/g, "/");
            if (!url.startsWith("/") && !url.startsWith("http")) {
                url = "/" + url;
            }
            return url;
        };

        const regionObj = {
            id: document.getElementById("r_slug").value.trim(),
            name: document.getElementById("r_name").value.trim(),
            type: document.getElementById("r_type").value.trim(),
            dynasty: document.getElementById("r_dynasty").value.trim(),
            dynastyLabel: document.getElementById("r_dynastyLabel").value.trim(),
            slogan: document.getElementById("r_slogan").value.trim(),
            image: sanitizeUrl(document.getElementById("r_image").value.trim()),
            video: sanitizeUrl(document.getElementById("r_video").value.trim()),
            crest: sanitizeUrl(document.getElementById("r_crest").value.trim()),
            detailCrest: sanitizeUrl(document.getElementById("r_detailCrest").value.trim()),
            flag: sanitizeUrl(document.getElementById("r_flag").value.trim()),
            lore: document.getElementById("r_lore").value.trim(),
            features: featuresJson
        };

        if (!regionObj.id || !regionObj.name) {
            alert("Lütfen zorunlu alanları (Ad, Slug) doldurun.");
            return;
        }

        // Save to IDB
        await idbPut("customRegions", regionObj);

        // Handle rename case: if they modified the ID, delete the old one
        const oldId = document.getElementById("r_id").value;
        if (oldId && oldId !== regionObj.id) {
            // Optionally delete old entry from IDB if it was a custom one
            await idbDelete("customRegions", oldId);
        }

        alert("Bölge başarıyla kaydedildi!");
        closeRegionForm();
        loadRegions();
    } catch (err) {
        console.error("Region save error:", err);
        alert("Kaydedilirken bir hata oluştu: " + err.message);
    }
}

window.deleteRegion = async function (id) {
    if (!confirm("Bu bölgeyi silmek istediğinize emin misiniz?")) return;
    try {
        await openAssetsDB();
        const isDefault = window.REGIONS && window.REGIONS.some(r => r.id === id);
        if (isDefault) {
            await idbPut("customRegions", { id: id, deleted: true });
        } else {
            await idbDelete("customRegions", id);
        }
        alert("Bölge silindi.");
        loadRegions();
    } catch (err) {
        console.error(err);
        alert("Hata oluştu!");
    }
}

window.exportData = async function () {
    const customRegions = await idbGetAll("customRegions") || [];
    const customChampions = await idbGetAll("customChampions") || [];
    const customClasses = await idbGetAll("customClasses") || [];
    const customRaces = await idbGetAll("customRaces") || [];
    const dbExport = {
        customRegions: customRegions,
        customChampions: customChampions,
        customClasses: customClasses,
        customRaces: customRaces
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(dbExport, null, 2));
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute("href", dataStr);
    dlAnchorElem.setAttribute("download", "eldravan_admin_backup.json");
    dlAnchorElem.click();
}

window.importData = async function (event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async function (e) {
        try {
            const contents = JSON.parse(e.target.result);
            if (contents.customRegions && Array.isArray(contents.customRegions)) {
                for (const r of contents.customRegions) {
                    await idbPut("customRegions", r);
                }
            }
            if (contents.customChampions && Array.isArray(contents.customChampions)) {
                for (const c of contents.customChampions) {
                    await idbPut("customChampions", c);
                }
            }
            if (contents.customClasses && Array.isArray(contents.customClasses)) {
                for (const c of contents.customClasses) {
                    await idbPut("customClasses", c);
                }
            }
            if (contents.customRaces && Array.isArray(contents.customRaces)) {
                for (const r of contents.customRaces) {
                    await idbPut("customRaces", r);
                }
            }

            // Only alert if we found at least one of these formats
            if (contents.customRegions || contents.customChampions || contents.customClasses || contents.customRaces) {
                alert("Yedek başarıyla yüklendi!");
                loadRegions();
                if (typeof loadChampions === 'function') loadChampions();
                if (typeof loadClasses === 'function') loadClasses();
                if (typeof loadRaces === 'function') loadRaces();
            } else {
                alert("Geçersiz yedek dosyası!");
            }
        } catch (err) {
            console.error(err);
            alert("Dosya okunamadı.");
        }
    };
    reader.readAsText(file);
}

// Init
window.addEventListener("DOMContentLoaded", () => {
    const hash = window.location.hash.replace('#', '');
    if (['regions', 'champions', 'classes', 'races'].includes(hash)) {
        switchTab(hash);
    } else {
        loadRegions();
    }
});

window.addEventListener("popstate", (e) => {
    if (e.state && e.state.tab) {
        switchTab(e.state.tab);
    } else {
        const hash = window.location.hash.replace('#', '');
        if (['regions', 'champions', 'classes', 'races'].includes(hash)) {
            switchTab(hash);
        } else {
            switchTab('regions');
        }
    }
});

// ==========================================
// TABS & INIT (Re-added)
// ==========================================
window.switchTab = function (tabId) {
    document.getElementById("tab-regions").classList.add("hidden");
    document.getElementById("form-region").classList.add("hidden");
    document.getElementById("tab-champions").classList.add("hidden");
    document.getElementById("form-champion").classList.add("hidden");
    document.getElementById("tab-classes").classList.add("hidden");
    document.getElementById("form-class").classList.add("hidden");
    document.getElementById("tab-races").classList.add("hidden");
    document.getElementById("form-race").classList.add("hidden");

    document.querySelectorAll(".sidebar .menu-item").forEach(el => el.classList.remove("active"));

    // Safely apply active state to navigation element
    if (window.event && window.event.type === 'click' && window.event.target.classList.contains("menu-item")) {
        window.event.target.classList.add("active");
    } else {
        const activeLink = document.querySelector(`.sidebar .menu-item[onclick*="'${tabId}'"]`);
        if (activeLink) activeLink.classList.add("active");
    }

    if (tabId === 'regions') {
        document.getElementById("tab-regions").classList.remove("hidden");
        loadRegions();
    } else if (tabId === 'champions') {
        document.getElementById("tab-champions").classList.remove("hidden");
        loadChampions();
    } else if (tabId === 'classes') {
        document.getElementById("tab-classes").classList.remove("hidden");
        loadClasses();
    } else if (tabId === 'races') {
        document.getElementById("tab-races").classList.remove("hidden");
        loadRaces();
    }

    // Only push state if it differs from current hash to prevent duplicate history records
    if (window.location.hash.replace('#', '') !== tabId) {
        history.pushState({ tab: tabId }, '', '#' + tabId);
    }
}

// ==========================================
// CHAMPIONS LOGIC
// ==========================================
let mergedChampions = [];

window.loadChampions = async function () {
    await openAssetsDB();
    const customChampions = await idbGetAll("customChampions") || [];
    const defaultCharsObj = window.ELDRAVAN_CHARACTERS || {};
    const defaultChampions = Object.keys(defaultCharsObj).map(k => defaultCharsObj[k]);

    mergedChampions = [...defaultChampions];
    customChampions.forEach(cc => {
        if (cc.deleted) {
            mergedChampions = mergedChampions.filter(c => c.id !== cc.id);
        } else {
            const idx = mergedChampions.findIndex(c => c.id === cc.id);
            if (idx !== -1) {
                mergedChampions[idx] = cc; // Overwrite
            } else {
                mergedChampions.push(cc); // Append new
            }
        }
    });

    renderChampions();
}

window.renderChampions = function () {
    const list = document.getElementById("championsList");
    if (!list) return;
    list.innerHTML = "";

    if (mergedChampions.length === 0) {
        list.innerHTML = "<p class='muted'>Hiç şampiyon bulunamadı.</p>";
        return;
    }

    mergedChampions.forEach(c => {
        const div = document.createElement("div");
        div.className = "list-item";
        div.innerHTML = `
            <div>
                <div class="list-item-title">${c.name} <span class="muted" style="font-size:12px; font-weight:normal;">(${c.id})</span></div>
                <div class="list-item-subtitle">${c.role || "Rol Belirtilmemiş"} - ${c.region || "Bölge Yok"}</div>
            </div>
            <div class="actions">
                <button class="btn secondary" onclick="openChampionForm('${c.id}')">Düzenle</button>
                <button class="btn danger" onclick="deleteChampion('${c.id}')">Sil</button>
            </div>
        `;
        list.appendChild(div);
    });
}

window.openChampionForm = function (id) {
    document.getElementById("tab-champions").classList.add("hidden");
    document.getElementById("form-champion").classList.remove("hidden");
    document.getElementById("championForm").reset();
    document.getElementById("fullStoryContainer").innerHTML = ""; // Clear dynamic stories

    if (!id) {
        document.getElementById("championFormTitle").innerText = "Yeni Şampiyon Ekle";
        document.getElementById("c_id").value = "";
        return;
    }

    document.getElementById("championFormTitle").innerText = "Şampiyon Düzenle";
    const c = mergedChampions.find(x => x.id === id);
    if (!c) return;

    document.getElementById("c_id").value = c.id;
    document.getElementById("c_slug").value = c.id; // Usually same as ID
    document.getElementById("c_name").value = c.name || "";
    document.getElementById("c_kicker").value = c.kicker || "";
    document.getElementById("c_motto").value = c.motto || "";
    // Remove " quotes from start and end if exist for cleaner editing
    document.getElementById("c_quote").value = c.quote ? c.quote.replace(/^"|"$/g, '') : "";
    document.getElementById("c_heroImage").value = c.heroImage || "";
    document.getElementById("c_heroVideo").value = c.heroVideo || "";
    document.getElementById("c_race").value = c.race || "";
    document.getElementById("c_role").value = c.role || "";
    document.getElementById("c_roleDetail").value = c.roleDetail || "";
    document.getElementById("c_region").value = c.region || "";
    document.getElementById("c_regionId").value = c.regionId || "";
    document.getElementById("c_regionSub").value = c.regionSub || "";
    document.getElementById("c_storyTitle").value = c.storyTitle || "";
    document.getElementById("c_storyAuthor").value = c.storyAuthor || "";
    document.getElementById("c_storyExcerpt").value = c.storyExcerpt || "";
    document.getElementById("c_bio").value = c.bio || "";

    // Load Full Story Paragraphs
    if (c.fullStory && Array.isArray(c.fullStory)) {
        c.fullStory.forEach(p => window.addFullStoryRow(p));
    }
}

window.closeChampionForm = function () {
    document.getElementById("form-champion").classList.add("hidden");
    document.getElementById("tab-champions").classList.remove("hidden");
}

window.addFullStoryRow = function (text = "") {
    const container = document.getElementById("fullStoryContainer");
    const row = document.createElement("div");
    row.style = "display: flex; gap: 10px; align-items: flex-start; background: #2a2a2a; padding: 10px; border-radius: 4px;";
    row.className = "story-item";

    row.innerHTML = `
        <div style="flex: 1;">
            <textarea placeholder="Paragraf metni..." class="s-text" rows="3" required style="width: 100%;">${text}</textarea>
        </div>
        <button type="button" class="btn danger" onclick="this.parentElement.remove()" style="padding: 10px;">X</button>
    `;
    container.appendChild(row);
}

window.saveChampion = async function (e) {
    if (e) e.preventDefault();
    try {
        await openAssetsDB();

        // Gather dynamic story paragraphs
        let fullStoryArr = [];
        document.querySelectorAll("#fullStoryContainer .story-item").forEach(row => {
            const text = row.querySelector(".s-text").value.trim();
            if (text) {
                fullStoryArr.push(text);
            }
        });

        const sanitizeUrl = (url) => {
            if (!url) return "";
            url = url.replace(/\\/g, "/");
            if (!url.startsWith("/") && !url.startsWith("http")) {
                url = "/" + url;
            }
            return url;
        };

        let quoteVal = document.getElementById("c_quote").value.trim();
        if (quoteVal && !quoteVal.startsWith('"')) quoteVal = '"' + quoteVal;
        if (quoteVal && !quoteVal.endsWith('"')) quoteVal = quoteVal + '"';

        const cObj = {
            id: document.getElementById("c_slug").value.trim(),
            name: document.getElementById("c_name").value.trim(),
            kicker: document.getElementById("c_kicker").value.trim(),
            motto: document.getElementById("c_motto").value.trim(),
            quote: quoteVal,
            heroImage: sanitizeUrl(document.getElementById("c_heroImage").value.trim()),
            heroVideo: sanitizeUrl(document.getElementById("c_heroVideo").value.trim()),
            race: document.getElementById("c_race").value.trim(),
            role: document.getElementById("c_role").value.trim(),
            roleDetail: document.getElementById("c_roleDetail").value.trim(),
            region: document.getElementById("c_region").value.trim(),
            regionId: document.getElementById("c_regionId").value.trim(),
            regionSub: document.getElementById("c_regionSub").value.trim(),
            storyTitle: document.getElementById("c_storyTitle").value.trim(),
            storyAuthor: document.getElementById("c_storyAuthor").value.trim(),
            storyExcerpt: document.getElementById("c_storyExcerpt").value.trim(),
            fullStory: fullStoryArr,
            bioFirstLetter: document.getElementById("c_bio").value.trim() ? document.getElementById("c_bio").value.trim().charAt(0) : "A",
            bio: document.getElementById("c_bio").value.trim()
        };

        if (!cObj.id || !cObj.name) {
            alert("Lütfen zorunlu alanları (Ad, Slug) doldurun.");
            return;
        }

        await idbPut("customChampions", cObj);

        // Rename logic
        const existingId = document.getElementById("c_id").value;
        if (existingId && existingId !== cObj.id) {
            await idbDelete("customChampions", existingId);
        }

        alert("Şampiyon başarıyla kaydedildi!");
        closeChampionForm();
        loadChampions();
    } catch (err) {
        console.error("Champion save error:", err);
        alert("Kaydedilirken bir hata oluştu: " + err.message);
    }
}


window.deleteChampion = async function (id) {
    if (!confirm("Bu şampiyonu silmek istediğine emin misin?")) return;
    try {
        await openAssetsDB();
        const isDefault = window.ELDRAVAN_CHARACTERS && window.ELDRAVAN_CHARACTERS[id];
        if (isDefault) {
            await idbPut("customChampions", { id: id, deleted: true });
        } else {
            await idbDelete("customChampions", id);
        }
        alert("Şampiyon silindi.");
        loadChampions();
    } catch (err) {
        console.error(err);
        alert("Hata oluştu!");
    }
}

// ==========================================
// CLASSES LOGIC
// ==========================================
let mergedClasses = [];

window.loadClasses = async function () {
    await openAssetsDB();
    const customClasses = (await idbGetAll("customClasses")) || [];
    const customChampions = (await idbGetAll("customChampions")) || [];

    // 1. Get predefined D&D classes
    const defaultClassesObj = window.ELDRAVAN_CLASSES || {};
    const classMap = {};

    Object.keys(defaultClassesObj).forEach(key => {
        const c = defaultClassesObj[key];
        classMap[c.id] = { ...c, key: c.id };
    });

    // 2. Gather all champions (defaults + custom) to find non-D&D roles
    const charsObj = window.ELDRAVAN_CHARACTERS || {};
    const allChamps = Object.keys(charsObj).map(k => charsObj[k]);

    customChampions.forEach(cc => {
        const idx = allChamps.findIndex(c => c.id === cc.id);
        if (idx !== -1) allChamps[idx] = cc;
        else allChamps.push(cc);
    });

    const normalizeRoleKey = (role) => (role || "bilinmiyor").trim().toLowerCase().replace(/[\s\/·]+/g, "-");

    // Extract unique roles from champions
    allChamps.forEach(c => {
        const role = c.role || "Bilinmiyor";
        const key = normalizeRoleKey(role);

        // Try to match with predefined
        let matched = false;
        Object.keys(classMap).forEach(clsKey => {
            const cls = classMap[clsKey];
            const nameNorm = normalizeRoleKey(cls.name);
            const nameEnNorm = cls.nameEn ? normalizeRoleKey(cls.nameEn) : "";
            if (key === clsKey || key === nameNorm || key === nameEnNorm || key.includes(clsKey) || clsKey.includes(key)) {
                matched = true;
            }
        });

        if (!matched && !classMap[key]) {
            classMap[key] = { key, id: key, name: role };
        }
    });

    // 3. Apply custom class overrides from IDB
    customClasses.forEach(cc => {
        if (cc.deleted) {
            delete classMap[cc.id];
        } else if (classMap[cc.id]) {
            classMap[cc.id] = { ...classMap[cc.id], ...cc };
        } else {
            classMap[cc.id] = { ...cc, key: cc.id };
        }
    });

    mergedClasses = Object.values(classMap);
    renderClasses();
}

function renderClasses() {
    const container = document.getElementById("classesList");
    if (!container) return;
    if (mergedClasses.length === 0) {
        container.innerHTML = `<p class="muted">Hiç sınıf bulunamadı.</p>`;
        return;
    }

    // Check if a class is default (from ELDRAVAN_CLASSES)
    const defaultIds = Object.keys(window.ELDRAVAN_CLASSES || {});

    container.innerHTML = mergedClasses.map(cl => {
        const isDefault = defaultIds.includes(cl.id);
        return `
        <div class="list-item" style="display:flex; justify-content:space-between; align-items:center; padding: 12px 16px; border-bottom: 1px solid var(--border);">
            <div style="display:flex; align-items:center; gap:12px;">
                ${cl.icon ? `<img src="${cl.icon}" alt="" style="width:32px;height:32px;object-fit:contain;">` : ''}
                <div>
                    <strong>${cl.name}</strong> ${isDefault ? '<span class="muted" style="font-size:11px; margin-left:8px; border:1px solid #444; border-radius:3px; padding:1px 4px;">D&D Sınıfı</span>' : ''}
                    <div style="color:var(--muted);font-size:12px;">${cl.id} ${cl.nameEn ? `(${cl.nameEn})` : ''}</div>
                </div>
            </div>
            <div style="display:flex; gap:8px;">
                <button class="btn secondary" onclick="editClass('${cl.id}')">Düzenle</button>
                <button class="btn danger" onclick="deleteClass('${cl.id}')">Sil</button>
            </div>
        </div>
        `;
    }).join("");
}

window.addClassFeatureRow = function (name = "", desc = "") {
    const container = document.getElementById("classFeaturesContainer");
    const row = document.createElement("div");
    row.style = "display: flex; gap: 10px; align-items: flex-start; background: #2a2a2a; padding: 10px; border-radius: 4px;";
    row.className = "class-feature-item-row";

    row.innerHTML = `
        <div style="flex: 1;">
            <input type="text" placeholder="Özellik Adı (Örn: Öfke)" class="cf-name" value="${name}" style="margin-bottom: 5px;" required>
            <textarea placeholder="Açıklama" class="cf-desc" rows="2" required>${desc}</textarea>
        </div>
        <button type="button" class="btn danger" onclick="this.parentElement.remove()" style="padding: 10px;">X</button>
    `;
    container.appendChild(row);
}

window.openClassForm = function (id) {
    document.getElementById("tab-classes").classList.add("hidden");
    document.getElementById("form-class").classList.remove("hidden");
    document.getElementById("classForm").reset();
    document.getElementById("classFeaturesContainer").innerHTML = "";

    if (id) {
        const cl = mergedClasses.find(c => c.id === id);
        if (cl) {
            document.getElementById("cl_id").value = cl.id;
            document.getElementById("cl_slug").value = cl.id;
            document.getElementById("cl_name").value = cl.name || "";
            document.getElementById("cl_nameEn").value = cl.nameEn || "";
            document.getElementById("cl_icon").value = cl.icon || "";

            document.getElementById("cl_hitDie").value = cl.hitDie || "";
            document.getElementById("cl_primaryAbility").value = cl.primaryAbility || "";
            document.getElementById("cl_savingThrows").value = (cl.savingThrows || []).join(", ");
            document.getElementById("cl_armorProficiencies").value = cl.armorProficiencies || "";
            document.getElementById("cl_weaponProficiencies").value = cl.weaponProficiencies || "";
            document.getElementById("cl_skillChoices").value = cl.skillChoices || "";
            document.getElementById("cl_skillCount").value = cl.skillCount || "";

            document.getElementById("cl_description").value = cl.description || "";
            document.getElementById("classFormTitle").textContent = "Sınıf Düzenle: " + cl.name;

            if (cl.features && Array.isArray(cl.features)) {
                cl.features.forEach(f => window.addClassFeatureRow(f.name, f.desc));
            }
        }
    } else {
        document.getElementById("cl_id").value = "";
        document.getElementById("classFormTitle").textContent = "Yeni Sınıf Ekle";
    }
}

window.closeClassForm = function () {
    document.getElementById("form-class").classList.add("hidden");
    document.getElementById("tab-classes").classList.remove("hidden");
}

window.editClass = function (id) {
    openClassForm(id);
}

window.saveClass = async function (e) {
    if (e) e.preventDefault();
    try {
        await openAssetsDB();

        const existingId = document.getElementById("cl_id").value;
        const slug = document.getElementById("cl_slug").value.trim().toLowerCase().replace(/[^a-z0-9\-]/g, "-");
        const name = document.getElementById("cl_name").value.trim();

        if (!slug || !name) {
            alert("Ad ve Slug zorunludur!");
            return;
        }

        // Gather features
        let featuresJson = [];
        document.querySelectorAll("#classFeaturesContainer .class-feature-item-row").forEach(row => {
            const fName = row.querySelector(".cf-name").value.trim();
            const fDesc = row.querySelector(".cf-desc").value.trim();
            if (fName || fDesc) {
                featuresJson.push({ name: fName, desc: fDesc });
            }
        });

        const savingThrowsRaw = document.getElementById("cl_savingThrows").value.trim();
        const savingThrows = savingThrowsRaw ? savingThrowsRaw.split(",").map(s => s.trim()) : [];

        const sanitizeUrl = (url, type) => {
            if (!url) return "";
            url = url.trim().replace(/\\/g, "/");
            // If just a filename, add .png
            if (!url.includes(".") && !url.includes("/") && !url.startsWith("http")) {
                url += ".png";
            }
            if (!url.startsWith("/") && !url.startsWith("http")) {
                if (type === 'class') return "/classes/" + url;
                if (type === 'race') return "/races/" + url;
                return "/" + url;
            }
            return url;
        };

        const classData = {
            id: slug,
            name,
            nameEn: document.getElementById("cl_nameEn").value.trim(),
            icon: sanitizeUrl(document.getElementById("cl_icon").value.trim(), 'class'),
            hitDie: document.getElementById("cl_hitDie").value.trim(),
            primaryAbility: document.getElementById("cl_primaryAbility").value.trim(),
            savingThrows,
            armorProficiencies: document.getElementById("cl_armorProficiencies").value.trim(),
            weaponProficiencies: document.getElementById("cl_weaponProficiencies").value.trim(),
            skillChoices: document.getElementById("cl_skillChoices").value.trim(),
            skillCount: parseInt(document.getElementById("cl_skillCount").value) || 0,
            description: document.getElementById("cl_description").value.trim(),
            features: featuresJson
        };

        await idbPut("customClasses", classData);

        // If id changed, delete old custom
        if (existingId && existingId !== slug) {
            await idbDelete("customClasses", existingId);
        }

        closeClassForm();
        loadClasses();
        alert("Sınıf başarıyla kaydedildi!");
    } catch (err) {
        console.error("Class save error:", err);
        alert("Kaydedilirken bir hata oluştu: " + err.message);
    }
}

window.deleteClass = async function (id) {
    if (!confirm("Bu sınıfı silmek istediğinize emin misiniz?")) return;
    try {
        await openAssetsDB();
        // Always use soft-delete to prevent "infer from champions" from re-adding it
        await idbPut("customClasses", { id: id, deleted: true });
        alert("Sınıf silindi.");
        loadClasses();
    } catch (err) {
        console.error(err);
        alert("Hata oluştu!");
    }
}

// ==========================================
// RACES LOGIC
// ==========================================
let mergedRaces = [];

window.loadRaces = async function () {
    await openAssetsDB();
    const customRaces = (await idbGetAll("customRaces")) || [];
    const customChampions = (await idbGetAll("customChampions")) || [];

    // 1. Get predefined D&D races
    const defaultRacesObj = window.ELDRAVAN_RACES || {};
    const raceMap = {};

    Object.keys(defaultRacesObj).forEach(key => {
        const r = defaultRacesObj[key];
        raceMap[r.id] = { ...r, key: r.id };
    });

    // 2. Gather all champions (defaults + custom) to find non-D&D races
    const charsObj = window.ELDRAVAN_CHARACTERS || {};
    const allChamps = Object.keys(charsObj).map(k => charsObj[k]);

    customChampions.forEach(cc => {
        const idx = allChamps.findIndex(c => c.id === cc.id);
        if (idx !== -1) allChamps[idx] = cc;
        else allChamps.push(cc);
    });

    const normalizeRaceKey = (race) => (race || "bilinmiyor").trim().toLowerCase().replace(/[\s\/·]+/g, "-");

    // Extract unique races from champions
    allChamps.forEach(c => {
        const race = c.race || "Bilinmiyor";
        const key = normalizeRaceKey(race);

        // Try to match with predefined
        let matched = false;
        Object.keys(raceMap).forEach(rcKey => {
            const rc = raceMap[rcKey];
            const nameNorm = normalizeRaceKey(rc.name);
            const nameEnNorm = rc.nameEn ? normalizeRaceKey(rc.nameEn) : "";
            if (key === rcKey || key === nameNorm || key === nameEnNorm || key.includes(rcKey) || rcKey.includes(key)) {
                matched = true;
            }
        });

        if (!matched && !raceMap[key]) {
            raceMap[key] = { key, id: key, name: race };
        }
    });

    // 3. Apply custom race overrides from IDB
    customRaces.forEach(cr => {
        if (cr.deleted) {
            delete raceMap[cr.id];
        } else if (raceMap[cr.id]) {
            raceMap[cr.id] = { ...raceMap[cr.id], ...cr };
        } else {
            raceMap[cr.id] = { ...cr, key: cr.id };
        }
    });

    mergedRaces = Object.values(raceMap);
    renderRaces();
}

function renderRaces() {
    const container = document.getElementById("racesList");
    if (!container) return;
    if (mergedRaces.length === 0) {
        container.innerHTML = `<p class="muted">Hiç ırk bulunamadı.</p>`;
        return;
    }

    // Check if a race is default (from ELDRAVAN_RACES)
    const defaultIds = Object.keys(window.ELDRAVAN_RACES || {});

    container.innerHTML = mergedRaces.map(rc => {
        const isDefault = defaultIds.includes(rc.id);
        return `
        <div class="list-item" style="display:flex; justify-content:space-between; align-items:center; padding: 12px 16px; border-bottom: 1px solid var(--border);">
            <div style="display:flex; align-items:center; gap:12px;">
                ${rc.icon ? `<img src="${rc.icon}" alt="" style="width:32px;height:32px;object-fit:contain;">` : ''}
                <div>
                    <strong>${rc.name}</strong> ${isDefault ? '<span class="muted" style="font-size:11px; margin-left:8px; border:1px solid #444; border-radius:3px; padding:1px 4px;">D&D Irkı</span>' : ''}
                    <div style="color:var(--muted);font-size:12px;">${rc.id} ${rc.nameEn ? `(${rc.nameEn})` : ''}</div>
                </div>
            </div>
            <div style="display:flex; gap:8px;">
                <button class="btn secondary" onclick="editRace('${rc.id}')">Düzenle</button>
                <button class="btn danger" onclick="deleteRace('${rc.id}')">Sil</button>
            </div>
        </div>
        `;
    }).join("");
}

window.addRaceFeatureRow = function (name = "", desc = "") {
    const container = document.getElementById("raceFeaturesContainer");
    const row = document.createElement("div");
    row.style = "display: flex; gap: 10px; align-items: flex-start; background: #2a2a2a; padding: 10px; border-radius: 4px;";
    row.className = "race-feature-item-row";

    row.innerHTML = `
        <div style="flex: 1;">
            <input type="text" placeholder="Özellik Adı" class="rf-name" value="${name}" style="margin-bottom: 5px;" required>
            <textarea placeholder="Açıklama" class="rf-desc" rows="2" required>${desc}</textarea>
        </div>
        <button type="button" class="btn danger" onclick="this.parentElement.remove()" style="padding: 10px;">X</button>
    `;
    container.appendChild(row);
}

window.openRaceForm = function (id) {
    document.getElementById("tab-races").classList.add("hidden");
    document.getElementById("form-race").classList.remove("hidden");
    document.getElementById("raceForm").reset();
    document.getElementById("raceFeaturesContainer").innerHTML = "";

    if (id) {
        const rc = mergedRaces.find(r => r.id === id);
        if (rc) {
            document.getElementById("rc_id").value = rc.id;
            document.getElementById("rc_slug").value = rc.id;
            document.getElementById("rc_name").value = rc.name || "";
            document.getElementById("rc_nameEn").value = rc.nameEn || "";
            document.getElementById("rc_icon").value = rc.icon || "";

            document.getElementById("rc_speed").value = rc.speed || "";
            document.getElementById("rc_size").value = rc.size || "";
            document.getElementById("rc_languages").value = rc.languages || "";

            document.getElementById("rc_description").value = rc.description || "";
            document.getElementById("raceFormTitle").textContent = "Irk Düzenle: " + rc.name;

            if (rc.features && Array.isArray(rc.features)) {
                rc.features.forEach(f => window.addRaceFeatureRow(f.name, f.desc));
            }
        }
    } else {
        document.getElementById("rc_id").value = "";
        document.getElementById("raceFormTitle").textContent = "Yeni Irk Ekle";
    }
}

window.closeRaceForm = function () {
    document.getElementById("form-race").classList.add("hidden");
    document.getElementById("tab-races").classList.remove("hidden");
}

window.editRace = function (id) {
    openRaceForm(id);
}

window.saveRace = async function (e) {
    if (e) e.preventDefault();
    try {
        await openAssetsDB();

        const existingId = document.getElementById("rc_id").value;
        const slug = document.getElementById("rc_slug").value.trim().toLowerCase().replace(/[^a-z0-9\-]/g, "-");
        const name = document.getElementById("rc_name").value.trim();

        if (!slug || !name) {
            alert("Ad ve Slug zorunludur!");
            return;
        }

        // Gather features
        let featuresJson = [];
        document.querySelectorAll("#raceFeaturesContainer .race-feature-item-row").forEach(row => {
            const fName = row.querySelector(".rf-name").value.trim();
            const fDesc = row.querySelector(".rf-desc").value.trim();
            if (fName || fDesc) {
                featuresJson.push({ name: fName, desc: fDesc });
            }
        });

        const sanitizeUrl = (url, type) => {
            if (!url) return "";
            url = url.trim().replace(/\\/g, "/");
            if (!url.startsWith("/") && !url.startsWith("http")) {
                if (type === 'class') return "/classes/" + url;
                if (type === 'race') return "/races/" + url;
                return "/" + url;
            }
            return url;
        };

        const raceData = {
            id: slug,
            name,
            nameEn: document.getElementById("rc_nameEn").value.trim(),
            icon: sanitizeUrl(document.getElementById("rc_icon").value.trim(), 'race'),
            speed: document.getElementById("rc_speed").value.trim(),
            size: document.getElementById("rc_size").value.trim(),
            languages: document.getElementById("rc_languages").value.trim(),
            description: document.getElementById("rc_description").value.trim(),
            features: featuresJson
        };

        await idbPut("customRaces", raceData);

        // If id changed, delete old custom
        if (existingId && existingId !== slug) {
            await idbDelete("customRaces", existingId);
        }

        closeRaceForm();
        loadRaces();
        alert("Irk başarıyla kaydedildi!");
    } catch (err) {
        console.error("Race save error:", err);
        alert("Kaydedilirken bir hata oluştu: " + err.message);
    }
}


window.deleteRace = async function (id) {
    if (!confirm("Bu ırkı silmek istediğinize emin misiniz?")) return;
    try {
        await openAssetsDB();
        // Always use soft-delete to prevent "infer from champions" from re-adding it
        await idbPut("customRaces", { id: id, deleted: true });
        alert("Irk silindi.");
        loadRaces();
    } catch (err) {
        console.error(err);
        alert("Hata oluştu!");
    }
}
