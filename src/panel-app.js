/**
 * Eldravan DM Panel — Application Bridge
 * 
 * Bu dosya Swiper'ı npm'den import edip global scope'a koyar,
 * sonra orijinal panel.js'i yükler.
 * 
 * İleride panel.js modüllere ayrıldıkça bu dosya küçülecek.
 */

// Swiper'ı npm'den import et ve global scope'a koy (panel.js bunu bekliyor)
import Swiper from 'swiper';
import { Navigation, Pagination, EffectFade, Autoplay } from 'swiper/modules';

// Swiper'ı global yap
Swiper.use([Navigation, Pagination, EffectFade, Autoplay]);
window.Swiper = Swiper;

// =====================================================
// IndexedDB Helper Functions (components.js'den)
// =====================================================
const IDB_NAME = "EldravanAssetsDB";
const IDB_VERSION = 7;
let _assetsDb = null;

function openAssetsDB() {
    if (_assetsDb) return Promise.resolve(_assetsDb);
    return new Promise((resolve, reject) => {
        const req = indexedDB.open(IDB_NAME, IDB_VERSION);
        req.onupgradeneeded = (e) => {
            const db = e.target.result;
            if (!db.objectStoreNames.contains("playerImages")) db.createObjectStore("playerImages");
            if (!db.objectStoreNames.contains("npcImages")) db.createObjectStore("npcImages");
            if (!db.objectStoreNames.contains("weAssets")) db.createObjectStore("weAssets");
            if (!db.objectStoreNames.contains("customRegions")) db.createObjectStore("customRegions", { keyPath: "id" });
            if (!db.objectStoreNames.contains("customChampions")) db.createObjectStore("customChampions", { keyPath: "id" });
            if (!db.objectStoreNames.contains("customClasses")) db.createObjectStore("customClasses", { keyPath: "id" });
        };
        req.onsuccess = (e) => { _assetsDb = e.target.result; resolve(_assetsDb); };
        req.onerror = (e) => reject(e.target.error);
    });
}

window.idbPut = async function (storeName, key, value) {
    const db = await openAssetsDB();
    return new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, "readwrite");
        tx.objectStore(storeName).put(value, key);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
    });
};

window.idbGet = async function (storeName, key) {
    const db = await openAssetsDB();
    return new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, "readonly");
        const req = tx.objectStore(storeName).get(key);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
    });
};

window.idbDel = async function (storeName, key) {
    const db = await openAssetsDB();
    return new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, "readwrite");
        tx.objectStore(storeName).delete(key);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
    });
};

window.dataURLToBlob = function (dataURL) {
    if (!dataURL || typeof dataURL !== "string") return null;
    try {
        const parts = dataURL.split(",");
        if (parts.length < 2) return null;
        const mime = parts[0].match(/:(.*?);/)?.[1] || "image/png";
        const byteString = atob(parts[1]);
        const ab = new ArrayBuffer(byteString.length);
        const ia = new Uint8Array(ab);
        for (let i = 0; i < byteString.length; i++) ia[i] = byteString.charCodeAt(i);
        return new Blob([ab], { type: mime });
    } catch (e) {
        console.error("dataURLToBlob error:", e);
        return null;
    }
};

window.blobToDataURL = function (blob) {
    return new Promise((resolve, reject) => {
        if (!blob) return resolve(null);
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(blob);
    });
};

// Assets DB'yi hemen aç
openAssetsDB().catch(e => console.error("Assets DB open error:", e));
