window.EldravanComponents = {};
window.EldravanComponents['tab-home'] = `<div id="tab-home" class="tab eld-themed" style="display:block;">
      <div class="home-wrap">
        <section class="home-cinematic-hero home-reveal" aria-label="Cinematic campaign hero">
          <img class="home-cinematic-fallback" src="Harita.png" alt="Eldrevan sinematik arka plan" />
          <video
            class="home-cinematic-video"
            id="homeCinematicVideo"
            autoplay
            muted
            loop
            playsinline
            preload="metadata"
            poster="Harita.png">
            <source src="assets/home-cinematic-hero.mp4" type="video/mp4" />
          </video>
          <div class="home-cinematic-overlay-2"></div>
          <div class="home-cinematic-overlay-1"></div>
          <div class="home-cinematic-content">
            <img class="home-cinematic-brand" src="assets/eldravan-wordmark-crop.png" alt="Eldravan logo" />
            <div class="home-cinematic-motto">"Buyuyle yogrulmus bir kita, suya gomulmus bir sehir, parcalanmis bir tarih: Eldravan."</div>
          </div>
        </section>

        <section class="home-hero-shell home-content-shell home-reveal">
          <div class="home-champion-carousel" id="homeChampionCarousel" aria-label="Kampanya karakter secici" tabindex="0">
            <div class="home-slider-wrap">
              <div class="home-slider swiper" id="homeSlider">
                <div class="swiper-wrapper">
                  <article class="home-slide swiper-slide" data-kicker="Yeminli Muhafiz" data-name="Arelia Vorn" data-motto="Kalkan dusmez, yemin sonmez.">
                    <img class="home-slide-img" src="assets/home-characters/arelia-vorn.png" alt="Arelia Vorn" />
                  </article>
                  <article class="home-slide swiper-slide" data-kicker="Son Kaleci" data-name="Arthur" data-motto="Karanlik geri cekilir, ben kalirim.">
                    <img class="home-slide-img" src="assets/home-characters/arthur.png" alt="Arthur" loading="lazy" />
                  </article>
                  <article class="home-slide swiper-slide" data-kicker="Gece Okyusu" data-name="Kael" data-motto="Gece beni saklar, oklarim asla sasmaz.">
                    <img class="home-slide-img" src="assets/home-characters/kael.png" alt="Kael" loading="lazy" />
                  </article>
                  <article class="home-slide swiper-slide" data-kicker="Demir Cekiç" data-name="Uldrak" data-motto="Dov, ic, yeniden dov.">
                    <img class="home-slide-img" src="assets/home-characters/uldrak.png" alt="Uldrak" loading="lazy" />
                  </article>
                  <article class="home-slide swiper-slide" data-kicker="Ay Gecesi" data-name="Vaelor" data-motto="Ay isiginda kiliclar yemin eder.">
                    <img class="home-slide-img" src="assets/home-characters/vaelor.png" alt="Vaelor" loading="lazy" />
                  </article>
                  <article class="home-slide swiper-slide" data-kicker="Alev Muhru" data-name="Vorian Drax" data-motto="Atesin icinde dogar, korkunun icinde degil.">
                    <img class="home-slide-img" src="assets/home-characters/vorian-drax.png" alt="Vorian Drax" loading="lazy" />
                  </article>
                </div>
              </div>

              <button class="home-carousel-arrow left" type="button" onclick="homeSliderPrev()" aria-label="Onceki karakter">
                <svg class="home-direction-button" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
                  <defs>
                    <linearGradient id="home-center-gradient-prev" gradientUnits="userSpaceOnUse" x1="12.6005" y1="47.5209" x2="86.6005" y2="47.5209">
                      <stop offset="0" style="stop-color: #896b37;"></stop>
                      <stop offset="0.5" style="stop-color: #c8b456;"></stop>
                      <stop offset="1" style="stop-color: #896b37;"></stop>
                    </linearGradient>
                    <linearGradient id="home-top-gradient-prev" gradientUnits="userSpaceOnUse" x1="53.4222" y1="27.9995" x2="53.4222" y2="67.0005">
                      <stop offset="0" style="stop-color: #c3a55d;"></stop>
                      <stop offset="1" style="stop-color: #684a20;"></stop>
                    </linearGradient>
                  </defs>
                  <circle class="home-outer-ring" fill="url(#home-top-gradient-prev)" cx="50" cy="50" r="43.5"></circle>
                  <circle class="home-outer-ring-bg" cx="50" cy="50" r="41"></circle>
                  <g>
                    <circle class="home-inner-ring" fill="url(#home-center-gradient-prev)" cx="50" cy="50" r="34"></circle>
                    <circle class="home-inner-ring-bg" cx="50" cy="50" r="30"></circle>
                    <path class="home-arrow-shape home-prev-arrow" fill="url(#home-top-gradient-prev)" d="M48.78,28l-19,19l19,20l6-5l-10-11l21-0.07V43h-21l10-10L48.78,28z"></path>
                  </g>
                </svg>
              </button>
              <button class="home-carousel-arrow right" type="button" onclick="homeSliderNext()" aria-label="Sonraki karakter">
                <svg class="home-direction-button" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
                  <defs>
                    <linearGradient id="home-center-gradient-next" gradientUnits="userSpaceOnUse" x1="12.6005" y1="47.5209" x2="86.6005" y2="47.5209">
                      <stop offset="0" style="stop-color: #896b37;"></stop>
                      <stop offset="0.5" style="stop-color: #c8b456;"></stop>
                      <stop offset="1" style="stop-color: #896b37;"></stop>
                    </linearGradient>
                    <linearGradient id="home-top-gradient-next" gradientUnits="userSpaceOnUse" x1="53.4222" y1="27.9995" x2="53.4222" y2="67.0005">
                      <stop offset="0" style="stop-color: #c3a55d;"></stop>
                      <stop offset="1" style="stop-color: #684a20;"></stop>
                    </linearGradient>
                  </defs>
                  <circle class="home-outer-ring" fill="url(#home-top-gradient-next)" cx="50" cy="50" r="43.5"></circle>
                  <circle class="home-outer-ring-bg" cx="50" cy="50" r="41"></circle>
                  <g>
                    <circle class="home-inner-ring" fill="url(#home-center-gradient-next)" cx="50" cy="50" r="34"></circle>
                    <circle class="home-inner-ring-bg" cx="50" cy="50" r="30"></circle>
                    <path class="home-arrow-shape home-next-arrow" fill="url(#home-top-gradient-next)" d="M44.42,33l10,10h-21v7.93l21,0.07l-10,11l6,5l19-20l-19-19L44.42,33z"></path>
                  </g>
                </svg>
              </button>
            </div>

            <div class="home-info-wrap">
              <div class="home-info-slider swiper" id="homeInfoSlider" aria-live="polite">
                <div class="swiper-wrapper"></div>
              </div>
            </div>
          </div>
        </section>

        <section class="home-kpi-grid home-content-shell home-reveal">
          <div class="home-kpi">
            <div class="k">Oyuncu</div>
            <div class="v" id="homeKpiPlayers">0</div>
          </div>
          <div class="home-kpi">
            <div class="k">NPC</div>
            <div class="v" id="homeKpiNPCs">0</div>
          </div>
          <div class="home-kpi">
            <div class="k">Acik Quest</div>
            <div class="v" id="homeKpiQuestOpen">0</div>
          </div>
          <div class="home-kpi">
            <div class="k">Biten Quest</div>
            <div class="v" id="homeKpiQuestDone">0</div>
          </div>
          <div class="home-kpi">
            <div class="k">Pin</div>
            <div class="v" id="homeKpiPins">0</div>
          </div>
          <div class="home-kpi">
            <div class="k">Event</div>
            <div class="v" id="homeKpiEvents">0</div>
          </div>
          <div class="home-kpi">
            <div class="k">Loot</div>
            <div class="v" id="homeKpiLoot">0</div>
          </div>
          <div class="home-kpi">
            <div class="k">Parti Altini</div>
            <div class="v"><span id="homePartyGold">0</span> <small>gp</small></div>
          </div>
        </section>

        <section class="home-grid home-content-shell home-reveal">
          <div class="home-column">
            <div class="home-card">
              <div class="home-card-head">
                <div class="t">Aktif Encounter</div>
                <div class="s" id="homeEncounterMeta"></div>
              </div>
              <div class="home-card-body">
                <div class="home-big" id="homeEncounterName">Henuz aktif encounter yok.</div>
                <div class="home-muted" id="homeEncounterSub">Encounter sekmesinden savasi baslatabilirsin.</div>
                <div class="home-actions">
                  <button class="btn secondary" onclick="eldGo('tab-encounter')">Encounter Sekmesi</button>
                  <button class="btn secondary" onclick="homeAdvanceTurn()">Tur Ilerle</button>
                  <button class="btn secondary" onclick="homeResetTurn()">Tur Sifirla</button>
                </div>
              </div>
            </div>

            <div class="home-card">
              <div class="home-card-head">
                <div class="t">Son Seans</div>
                <div class="s" id="homeLastSessionMeta"></div>
              </div>
              <div class="home-card-body">
                <div class="home-big" id="homeLastSessionTitle">-</div>
                <div class="home-muted" id="homeLastSessionSummary">Seans ekledikce burada ozet gorulur.</div>
                <div class="home-actions">
                  <button class="btn secondary" onclick="eldGo('tab-sessions')">Seanslar</button>
                  <button class="btn secondary" onclick="eldGo('tab-timeline')">Timeline</button>
                </div>
              </div>
            </div>
          </div>

          <div class="home-column">
            <div class="home-card">
              <div class="home-card-head">
                <div class="t">Hizli Gecis</div>
                <div class="s">Panel Kisa Yollari</div>
              </div>
              <div class="home-card-body">
                <div class="home-links">
                  <button class="btn secondary" onclick="eldGo('tab-players')">Oyuncular</button>
                  <button class="btn secondary" onclick="eldGo('tab-npcs')">NPC</button>
                  <button class="btn secondary" onclick="eldGo('tab-loot')">Loot</button>
                  <button class="btn secondary" onclick="eldGo('tab-pins')">Pinler</button>
                  <button class="btn secondary" onclick="eldGo('tab-maps')">Haritalar</button>
                  <button class="btn secondary" onclick="eldGo('tab-tools')">DM Araclari</button>
                </div>
              </div>
            </div>

            <div class="home-card">
              <div class="home-card-head">
                <div class="t">DM Notu</div>
                <div class="s">Hizli Kayit</div>
              </div>
              <div class="home-card-body">
                <textarea id="homeNote" class="home-note" placeholder="Hizli plan, hook veya sahne notu..."></textarea>
                <div class="home-actions">
                  <button class="btn ok" onclick="homeSaveNote()"><span class="ui-ico ui-ico-save" aria-hidden="true"></span>Kaydet</button>
                  <button class="btn secondary" onclick="homeClearNote()">Temizle</button>
                </div>
                <div class="home-muted">Son yedek: <strong id="homeLastBackup">-</strong></div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>`;

window.EldravanComponents['tab-map'] = `<div id="tab-map" class="tab eld-themed">
    <div class="map-controls">
      <button class="map-btn" onclick="toggleFog()"><span class="ui-ico ui-ico-fog-toggle" aria-hidden="true"></span>Sisi Aç/Kapa</button>
      <button class="map-btn" onclick="resetFog()"><span class="ui-ico ui-ico-fog-reset" aria-hidden="true"></span>Sisi Sıfırla</button>
      <button class="map-btn" onclick="resetView()"><span class="ui-ico ui-ico-center-reset" aria-hidden="true"></span>Merkeze Dön</button>
      <button class="map-btn" onclick="togglePinMode()"><span class="ui-ico ui-ico-pin-mode" aria-hidden="true"></span>Pin Modu</button>
      <button class="map-btn" onclick="openPinsListFromMap()"><span class="ui-ico ui-ico-pin-list" aria-hidden="true"></span>Pin Listesi</button>
    </div>

    <div id="mapViewport" class="map-viewport">
      <div id="map-content">
        <img src="Harita.png" id="worldMap" onload="initMapSystem()" />
        <canvas id="fogCanvas"></canvas>
        <div id="pinLayer"></div>
      </div>
    </div>
  </div>`;

window.EldravanComponents['tab-players'] = `<div id="tab-players" class="tab eld-themed">
    <div class="add-player-form">
      <input type="text" id="pNameInp" placeholder="Karakter Adı"
        style="background:#222; border:1px solid var(--border); color:white; padding:10px; border-radius:12px; font-weight:900;">
      <label for="pImgInp"
        style="background:var(--border); color:white; padding:10px 15px; border-radius:12px; cursor:pointer; font-weight:900; display:inline-flex; align-items:center; gap:6px;"><span class="ui-ico ui-ico-map-upload" aria-hidden="true"></span>Fotoğraf Seç</label>
      <input type="file" id="pImgInp" accept="image/*" style="display:none;">
      <button class="btn ok" onclick="addPlayer()">Karakter Ekle</button>
    </div>

    <div id="playerGrid" class="player-grid"></div>
  </div>`;

window.EldravanComponents['tab-encounter'] = `<div id="tab-encounter" class="tab eld-themed">
    <div class="mgr">
      <div class="mgr-top">
        <input id="encName" placeholder="Encounter adı (örn: Frosthall Baskını)" />
        <select id="encDifficulty">
          <option value="Kolay">Kolay</option>
          <option value="Orta" selected>Orta</option>
          <option value="Zor">Zor</option>
          <option value="Ölümcül">Ölümcül</option>
        </select>
        <div class="spacer"></div>
        <button class="btn ok" onclick="encStartNew()"><span class="ui-ico ui-ico-new-encounter" aria-hidden="true"></span>Yeni Encounter</button>
        <button class="btn secondary" onclick="encClear()"><span class="ui-ico ui-ico-clear" aria-hidden="true"></span>Temizle</button>
      </div>

      <div class="mgr-body" style="display: flex; flex-direction: column;">

        <!-- HIZLI KONTROL (FULL WIDTH) -->
        <div class="card" style="flex: none; min-height: fit-content; margin-bottom: 20px; overflow: visible;">
          <div class="head">
            <h3>DM Hızlı Kontrol</h3>
            <div style="display:flex; gap:8px;">
              <button id="btnEncAutoSort" class="btn ok" onclick="toggleEncAutoSort()"
                title="Kapalıyken katılımcıları sürükleyip bırakarak elinizle sıraya dizebilirsiniz"><span class="ui-ico ui-ico-autosort" aria-hidden="true"></span>Oto Sıralama:
                AÇIK</button>
              <button class="btn secondary" onclick="encNextTurn()"><span class="ui-ico ui-ico-turn-next" aria-hidden="true"></span>Tur İlerle</button>
              <button class="btn secondary" onclick="encResetTurn()"><span class="ui-ico ui-ico-turn-reset" aria-hidden="true"></span>Tur Sıfırla</button>
            </div>
          </div>
          <div class="body"
            style="display:grid; grid-template-columns: 1fr 1fr; gap: 20px; flex: none; overflow: visible;">
            <div class="li" style="gap:10px; flex: none;">
              <div class="title">
                <span>Aktif Tur</span>
                <span class="gs-badge" id="encTurnBadge">0</span>
              </div>

              <div class="form-grid">
                <select id="encQuickTarget"
                  style="background:#111; color:white; border:1px solid var(--border); border-radius:8px; padding:10px; font-weight:bold;">
                  <option value="">-- Hedef Seç --</option>
                </select>
                <input id="encQuickAmount" type="number" placeholder="Hasar/Heal (örn: 7)" />
                <button class="btn danger" onclick="encApply(-1)"><span class="ui-ico ui-ico-damage" aria-hidden="true"></span>Hasar Vur</button>
                <button class="btn ok" onclick="encApply(1)"><span class="ui-ico ui-ico-heal" aria-hidden="true"></span>Heal Yap</button>
              </div>

              <div style="margin-top:10px;" class="smallmuted">
                Not: O an sırası gelen oyuncu listede <span style="color:var(--gold);">Sarı Kenarlık</span> ile
                belirtilir.
              </div>
            </div>

            <div class="li" style="background:transparent; border:none; padding:0;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                <span style="font-weight:bold; font-size:14px;">Encounter Log</span>
                <button class="btn secondary" style="padding:4px 8px; font-size:11px;" onclick="encClearLog()"><span class="ui-ico ui-ico-clear" aria-hidden="true"></span>Temizle</button>
              </div>
              <div id="encLog" class="smallmuted"
                style="white-space:pre-line; line-height:1.6; height:120px; overflow-y:auto; background:rgba(0,0,0,0.6); border:1px solid rgba(255,255,255,0.1); border-radius:8px; padding:10px;">
              </div>
            </div>
          </div>
        </div>

        <!-- KATILIMCILAR İKİ SÜTUN -->
        <div
          style="display:grid; grid-template-columns: 1fr 1fr; gap: 20px; align-items: stretch; flex: 1; min-height: 0;">

          <!-- SOL (PLAYERS) -->
          <div class="card enc-drop-zone" data-side="left" ondragover="encColumnDragOver(event)"
            style="display:flex; flex-direction:column; min-height:0;" ondragleave="encColumnDragLeave(event)"
            ondrop="encColumnDrop(event, 'left')">
            <div class="head">
              <h3>Oyuncular</h3>
              <button class="btn secondary" onclick="encAddFromPlayers()"><span class="ui-ico ui-ico-add" aria-hidden="true"></span>Ekle</button>
            </div>
            <div class="body" style="display:flex; flex-direction:column; min-height:0; overflow:hidden;">
              <div class="smallmuted" style="margin-bottom:10px;">Sürükleyip yerlerini veya taraflarını
                de?i?tirebilirsiniz.</div>
              <div id="encParticipantsLeft" class="list"
                style="flex:1; min-height:0; overflow-y:auto; padding-right:10px; padding-bottom:12px;"></div>
            </div>
          </div>

          <!-- SAĞ (NPCS) -->
          <div class="card enc-drop-zone" data-side="right" ondragover="encColumnDragOver(event)"
            style="display:flex; flex-direction:column; min-height:0;" ondragleave="encColumnDragLeave(event)"
            ondrop="encColumnDrop(event, 'right')">
            <div class="head">
              <h3>Düşmanlar</h3>
              <button class="btn ok" onclick="encAddCustom()"><span class="ui-ico ui-ico-add-custom" aria-hidden="true"></span>Özel Ekle</button>
            </div>
            <div class="body" style="display:flex; flex-direction:column; min-height:0; overflow:hidden;">
              <div class="smallmuted" style="margin-bottom:10px;">NPC/Faction panelinden de eklenebilir.</div>
              <div id="encParticipantsRight" class="list"
                style="flex:1; min-height:0; overflow-y:auto; padding-right:10px; padding-bottom:12px;"></div>
            </div>
          </div>

        </div>

      </div>
    </div>
  </div>`;

window.EldravanComponents['tab-npcs'] = `<div id="tab-npcs" class="tab eld-themed">
    <div class="mgr">
      <div class="mgr-top">
        <input id="npcSearch" placeholder="NPC ara..." />
        <select id="npcFactionFilter"></select>
        <div class="spacer"></div>
        <button class="btn secondary" onclick="openFactionManager()"><span class="ui-ico ui-ico-faction-manage" aria-hidden="true"></span>Faction Yönet</button>
        <button class="btn ok" onclick="openNpcEditor()"><span class="ui-ico ui-ico-add-npc" aria-hidden="true"></span>NPC Ekle</button>
      </div>

      <div class="mgr-body">
        <div class="card">
          <div class="head">
            <h3>NPC Listesi</h3>
            <button class="btn secondary" id="btnToggleHiddenNpc" onclick="toggleHiddenNpcs()">Gizli
              NPC'ler</button>
          </div>
          <div class="body">
            <div id="npcList" class="list"></div>
          </div>
        </div>

        <div class="card">
          <div class="head">
            <h3>NPC Detay</h3>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button class="btn secondary" onclick="npcToEncounter()"><span class="ui-ico ui-ico-add-to-encounter" aria-hidden="true"></span>Encounter'a Ekle</button>
              <button class="btn danger" onclick="npcDelete()"><span class="ui-ico ui-ico-delete" aria-hidden="true"></span>Sil</button>
            </div>
          </div>
          <div class="body">
            <div id="npcDetail" class="smallmuted">Bir NPC seç…</div>
          </div>
        </div>
      </div>
    </div>
  </div>`;

window.EldravanComponents['tab-sessions'] = `<div id="tab-sessions" class="tab eld-themed">
    <div class="mgr">
      <div class="mgr-top">
        <input id="sessionSearch" placeholder="Seans/Quest ara..." />
        <select id="questStatusFilter">
          <option value="all">Tümü</option>
          <option value="open" selected>Açık</option>
          <option value="done">Tamamlandı</option>
        </select>
        <div class="spacer"></div>
        <button class="btn ok" onclick="openSessionEditor()"><span class="ui-ico ui-ico-add-session" aria-hidden="true"></span>Seans Ekle</button>
        <button class="btn ok" onclick="openQuestEditor()"><span class="ui-ico ui-ico-add-quest" aria-hidden="true"></span>Quest Ekle</button>
      </div>

      <div class="mgr-body">
        <div class="card">
          <div class="head">
            <h3>Seanslar</h3>
            <button class="btn secondary" onclick="sessionSeedDefaults()"><span class="ui-ico ui-ico-sample" aria-hidden="true"></span>Örnek Seans</button>
          </div>
          <div class="body">
            <div id="sessionList" class="list"></div>
          </div>
        </div>

        <div class="card">
          <div class="head">
            <h3>Questler</h3>
            <button class="btn secondary" onclick="questSeedDefaults()"><span class="ui-ico ui-ico-sample" aria-hidden="true"></span>Örnek Quest</button>
          </div>
          <div class="body">
            <div id="questList" class="list"></div>
          </div>
        </div>
      </div>
    </div>
  </div>`;

window.EldravanComponents['tab-loot'] = `<div id="tab-loot" class="tab eld-themed">
    <div class="mgr">
      <div class="mgr-top">
        <input id="lootSearch" placeholder="Loot ara..." />
        <select id="lootRarityFilter">
          <option value="all">Tümü</option>
          <option value="Common">Common</option>
          <option value="Uncommon">Uncommon</option>
          <option value="Rare">Rare</option>
          <option value="Very Rare">Very Rare</option>
          <option value="Legendary">Legendary</option>
        </select>
        <div class="spacer"></div>
        <button class="btn ok" onclick="openLootEditor()"><span class="ui-ico ui-ico-add-loot" aria-hidden="true"></span>Loot Ekle</button>
        <button class="btn secondary" onclick="openEconomy()"><span class="ui-ico ui-ico-economy" aria-hidden="true"></span>Ekonomi</button>
      </div>

      <div class="mgr-body">
        <div class="card">
          <div class="head">
            <h3>Loot Listesi</h3>
            <button class="btn secondary" onclick="lootSeedDefaults()"><span class="ui-ico ui-ico-sample" aria-hidden="true"></span>Örnek Loot</button>
          </div>
          <div class="body">
            <div id="lootList" class="list"></div>
          </div>
        </div>

        <div class="card">
          <div class="head">
            <h3>Loot Detay</h3>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button class="btn ok" onclick="lootGive()"><span class="ui-ico ui-ico-give-player" aria-hidden="true"></span>Oyuncuya Ver</button>
              <button class="btn danger" onclick="lootDelete()">Sil</button>
            </div>
          </div>
          <div class="body">
            <div id="lootDetail" class="smallmuted">Bir loot seç…</div>
          </div>
        </div>
      </div>
    </div>
  </div>`;

window.EldravanComponents['tab-pins'] = `<div id="tab-pins" class="tab eld-themed">
    <div class="mgr">
      <div class="mgr-top">
        <input id="pinSearch" placeholder="Pin ara..." />
        <select id="pinVisibilityFilter">
          <option value="all">Tümü</option>
          <option value="dm" selected>Sadece DM</option>
          <option value="player">Oyuncu Görür</option>
        </select>
        <div class="spacer"></div>
        <button class="btn ok" onclick="openPinEditor()"><span class="ui-ico ui-ico-add-pin" aria-hidden="true"></span>Pin Ekle</button>
        <button class="btn secondary" onclick="centerToSelectedPin()"><span class="ui-ico ui-ico-find-on-map" aria-hidden="true"></span>Pini Bul</button>
      </div>

      <div class="mgr-body">
        <div class="card">
          <div class="head">
            <h3>Pin Listesi</h3>
            <button class="btn secondary" onclick="pinSeedDefaults()"><span class="ui-ico ui-ico-sample" aria-hidden="true"></span>Örnek Pin</button>
          </div>
          <div class="body">
            <div class="smallmuted" style="margin-bottom:10px;">
              Haritada "Pin Modu" açıkken tıklarsan direkt pin ekleyebilirsin.
            </div>
            <div id="pinList" class="list"></div>
          </div>
        </div>

        <div class="card">
          <div class="head">
            <h3>Pin Detay</h3>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button class="btn ok" onclick="pinToEncounter()"><span class="ui-ico ui-ico-encounter-start" aria-hidden="true"></span>Encounter Ba?lat</button>
              <button class="btn danger" onclick="pinDelete()">Sil</button>
            </div>
          </div>
          <div class="body">
            <div id="pinDetail" class="smallmuted">Bir pin seç…</div>
          </div>
        </div>
      </div>
    </div>
  </div>`;

window.EldravanComponents['tab-timeline'] = `<div id="tab-timeline" class="tab eld-themed">
    <div class="mgr">
      <div class="mgr-top">
        <input id="eventSearch" placeholder="Olay ara..." />
        <select id="eventTagFilter"></select>
        <div class="spacer"></div>
        <button class="btn ok" onclick="openEventEditor()"><span class="ui-ico ui-ico-add-event" aria-hidden="true"></span>Olay Ekle</button>
        <button class="btn secondary" onclick="eventSeedDefaults()"><span class="ui-ico ui-ico-sample" aria-hidden="true"></span>Örnek Olay</button>
      </div>

      <div class="mgr-body">
        <div class="card">
          <div class="head">
            <h3>Olaylar</h3>
            <span class="gs-badge" id="eventCountBadge">0</span>
          </div>
          <div class="body">
            <div id="eventList" class="list"></div>
          </div>
        </div>

        <div class="card">
          <div class="head">
            <h3>Olay Detay</h3>
            <button class="btn danger" onclick="eventDelete()">Sil</button>
          </div>
          <div class="body">
            <div id="eventDetail" class="smallmuted">Bir olay seç…</div>
          </div>
        </div>
      </div>
    </div>
  </div>`;

window.EldravanComponents['tab-lore'] = `<div id="tab-lore" class="tab eld-themed">
    <div class="book-container">
      <div id="bookCover" class="book-cover" onclick="openBook()">
        <h1>ELDRAVAN</h1>
        <p style="margin-top: 20px; font-size: 24px; letter-spacing: 5px;">KADİM REHBER</p>
        <span class="lore-ico lore-ico-cover lore-ico-timeline" aria-hidden="true"></span>
        <p style="margin-top: 50px; font-style: italic; opacity: 0.8;">
          "Kıyamet sonrası yeniden doğan dünyanın hikayesi..."
        </p>
      </div>

      <div id="bookPages" style="display:none;">

        <div class="book-page active" id="page-0">
          <h2>Genel Tanım</h2>
          <p>Eldravan, kadim büyülerin, hanedan savaşlarının ve antik tanrıların hüküm sürdüğü, üç büyük kıtanın
            etrafına yayıldığı bir dünyadır. Bu evren, geçmişte yaşanmış "Kıyamet Çağı" adlı büyük bir büyüsel
            felaketten sonra yeniden inşa edilmiştir. Eldravan'da hem büyü hem de kılıç hüküm sürer, her bir krallık
            kendi çıkarını korumak adına gizli ittifaklar ve suikastlerle iç içedir.

            Haritanın Tanımı
            Haritanın doğusunda güney yarım kürede El'Varien yer alır. El'Varien eskiden 3 tarafı denizlerle çevrili
            bir yarım ada olmasına karşın ona bağlı olan bir kara parçası yıllar içinde su altında kaldığı için artık
            4 tarafı denizlerle çevrili bir adadır. Haritanın batısında ise Thalmyra, Zar'khal ve Sur'un ötesindeki
            soğuk topraklar bulunur. Thalmyra çok büyük bir kıtadır ve Thalmyra'nın kuzeyinde kilometrelerce uzana Sur
            bulunur Thalmyra ile Surun ötesindeki bilinmez toprakları ayırır. Zar'khal ise Thalmyra'nın güneybatısında
            bulunur.</p>
          <div class="page-nav">
            <button class="nav-btn" onclick="nextPage()">İleri ›</button>
          </div>
        </div>

        <div class="book-page" id="page-1">
          <h2>Güneş Şehri - Sunken City</h2>
          <img src="Sunken_City.png" class="page-illustration">
          <p>Doğuda yer alan El'Varien 'a bağlı olan Güneş Şehri bundan 5000 yıl önce gerçekleşen kıyamet çağının
            sonunda sular altına gömüldü. Sular altında kalmadan önce orda 3 büyük tanrı için yapılmış şuana kadar
            görülmüş en büyük tapınak burda yer alıyordu. Batışıyla beraber sayısız büyü bilgisi ve efsunlanmış eşya
            da kayboldu.

            Sunken City — Ulaşılamayan Günlük Hayat
            Yaşıyor mu? Zaman durmuş mu? Tanrılar gerçekten orada mı?
            Söylentiler: Işıklar, Çan sesleri, Yükselen yapılar.
            Bu şehir: Dünya için bir anı, tanrılar için bir yara.</p>
          <div class="page-nav">
            <button class="nav-btn" onclick="prevPage()">‹ Geri</button>
            <button class="nav-btn" onclick="nextPage()">İleri ›</button>
          </div>
        </div>

        <div class="book-page" id="page-2">
          <h2>El'Varien</h2>
          <img src="El_Varien.png" class="page-illustration">
          <p>Kıyamet çağında savaştan kaynaklı kıtaya yayılan büyüler ve manalar yüzünden büyülü bir kıta. Geniş
            ormanlar, yüzen adalar ve mana nehirleriyle dolu büyülü bir kıta. Bu kıtadan dünyanın 4 bir yanına Ley
            hatları yayılır ve bu hatlar doğaüstü büyü enerjisi barındırır.

            Sil'Nareth: Ay elflerinin başkenti. Zamanda yavaş akan bir bölgededir.
            Gümüş Gölgeler: Gölge elflerinin kurduğu, gizlilik ve suikast üzerine kurulu bir lonca konfederasyonu.
            Kadim Kitaplık: Binlerce yıldır yazılmış büyü metinlerinin saklandığı yer.

            El'Varien Şehirleri — Sessiz Zarafet
            Sil'Nareth (Ay Elfleri Başkenti): Zaman algısı farklı. Geceler uzun hissedilir. Sokaklar sessiz.
            Gündelik Hayat: Yazı, müzik, hafıza sanatı. Yiyecekler hafif. Ateş az kullanılır (ateş tanrısına mesafeli
            saygı).
            Gümüş Gölgeler Bölgesi: Loncalar arası denge. Bilgi = para. Maskeler, gizli anlaşmalar ve gece
            aktiflik.</p>
          <div class="page-nav">
            <button class="nav-btn" onclick="prevPage()">‹ Geri</button>
            <button class="nav-btn" onclick="nextPage()">İleri ›</button>
          </div>
        </div>

        <div class="book-page" id="page-3">
          <h2>Thalmyra – Valdoria</h2>
          <img src="Valdoria.png" class="page-illustration">
          <p>Ormanlarla kaplı, dağlık bir kıta.
            Valdoria: Thalmyra'nın kalbindeki en büyük insan krallığı. Şövalyelik düzenleri, saray entrikaları ve
            kutsal kiliseleriyle bilinir. Büyüye kesinlikle karşılar çünkü kıyamet çağındaki büyük yıkımın tek
            sebebinin büyü olduğunu ve başlarına tekrar geleceğine inanıyorlar. Hanedanlık bazlı yönetilen bir krallık
            7 büyük hanedan ülkeyi 7 ayrı koldan idare eder ve bu 7 hanedandan 1 tanesi kralın hanedanıdır.

            Valdoria'da 3 büyük tanrının da tapınakları bulunur ve paladinlere karışılmaz. Kral hanedanlığındaki en
            önemli tanrı ateş tanrısıdır. Kral muhafızları kendini ispatlamış bir düzine paladinden oluşur. Krallık
            tanrı tarafından seçilmişlik olarak görülür.</p>
          <div class="page-nav">
            <button class="nav-btn" onclick="prevPage()">‹ Geri</button>
            <button class="nav-btn" onclick="nextPage()">İleri ›</button>
          </div>
        </div>

        <div class="book-page" id="page-4">
          <img src="bayrak_leonhart.png" class="page-flag">
          <h2>1. Leonhart Hanedanı</h2>
          <p>Kral Hanedanı. Cesaret, liderlik ve asaleti simgeler. Sarı ve kırmızı zemin üzerine kükreyen altın bir
            aslan armasına sahiptir.
            Mottosu: "Güneş bizimle doğar."
            Bölge: Kraliyet Merkezi (Solendar) | Şehir: Arthalon — Valdoria'nın başkenti.
            Özellik: Yönetim, diplomasi ve dinin kalbidir. Her hanedan burada bir konsey üyesi bulundurur.</p>
          <hr>
          <img src="bayrak_vargmorne.png" class="page-flag">
          <h2>2. Vargmorne Hanedanı</h2>
          <p>Kuzeyin sert muhafızları. Gri kürklü kurt armasına sahiptir.
            Mottosu: "in the black mid winter." ("kara kış ortasında.")
            Şehir: Frosthall — Surlarla çevrili kış şehri. Kuzeyden gelen tehditlere ilk savunma noktası.</p>
          <div class="page-nav">
            <button class="nav-btn" onclick="prevPage()">‹ Geri</button>
            <button class="nav-btn" onclick="nextPage()">İleri ›</button>
          </div>
        </div>

        <div class="book-page" id="page-5">
          <img src="bayrak_aetherwind.png" class="page-flag">
          <h2>3. Aetherwind Hanedanı</h2>
          <p>Hava üstünlüğü ve strateji. Gümüş kartal arması.
            Mottosu: "Yukarıdan gelen her bakış, kaderi görür."
            Şehir: Skyreach — Yüksek kayalıklara kurulmuş, rüzgar kuleleriyle ünlü. Casusluk ve hava haberleşmesi.</p>
          <hr>
          <img src="bayrak_dravenhall.png" class="page-flag">
          <h2>4. Dravenhall Hanedanı</h2>
          <p>Mottosu: "Alevsiz bir ejderha, sadece uyuyordur."
            Şehir: Drakfort — Savaş akademileri, zırh dövme ocakları. Valdoria'nın en büyük ordularından biri buradan
            çıkar.</p>
          <div class="page-nav">
            <button class="nav-btn" onclick="prevPage()">‹ Geri</button>
            <button class="nav-btn" onclick="nextPage()">İleri ›</button>
          </div>
        </div>

        <div class="book-page" id="page-6">
          <img src="bayrak_caventhorne.png" class="page-flag">
          <h2>5. Caventhorne Hanedanı</h2>
          <p>Süvariler ve haberleşme. Gümüş zırhlı at arması.
            Mottosu: "Hızlı giden, hükmeder."
            Şehir: Gallian — Valdoria'nın süvari ve haberleşme merkezidir. At çiftlikleri meşhurdur.</p>
          <hr>
          <img src="bayrak_vensareth.png" class="page-flag">
          <h2>6. Vensareth Hanedanı</h2>
          <p>Diplomasi ve saray entrikaları. Zümrüt bir yılan arması.
            Mottosu: "Fısıltılar hançerden keskindir."
            Şehir: Velmira — Labirent sokaklı entrika şehri. Zehir ve sırların merkezidir.</p>
          <div class="page-nav">
            <button class="nav-btn" onclick="prevPage()">‹ Geri</button>
            <button class="nav-btn" onclick="nextPage()">İleri ›</button>
          </div>
        </div>

        <div class="book-page" id="page-7">
          <img src="bayrak_bjorndal.png" class="page-flag">
          <h2>7. Bjorndal Hanedanı</h2>
          <p>Mottosu: "Yıkılmayan dağ, eğilmez pençe taşır."
            Bölge: Batı Dağları | Şehir: Stoneguard — Kaya oymaları ve madenler. Demir, taş ve silah üretiminde
            liderdir.</p>
          <hr>
          <h2>Agnirion</h2>
          <img src="Agnirion.png" class="page-illustration">
          <p>Mühendislikte ve simyada gelişmiş bir city devleti. Büyüyle çalışan mekanik icatlar üretirler. Valdoria
            ile aralarında asırlık sürtüşmeler devam etmektedir.</p>
          <div class="page-nav">
            <button class="nav-btn" onclick="prevPage()">‹ Geri</button>
            <button class="nav-btn" onclick="nextPage()">İleri ›</button>
          </div>
        </div>

        <div class="book-page" id="page-8">
          <h2 class="lore-h2"><span class="lore-ico lore-ico-unknown" aria-hidden="true"></span><span>Bilinmez Topraklar (Sur)</span></h2>
          <img src="Bilinmez_Topraklar.png" class="page-illustration">
          <p>Binlerce yıl önce insanların tanrılarla anlaşarak inşa ettiği devasa Sur. Tanrılar bu suru efsunlamıştır.
            Surun kuzeyinde kalan insanlar bilinmeyenle ölüme terk edilmiştir. Bereketsiz topraklar, yabanıl hayvanlar
            ve Sur'un inşasına sebep olan bilinmeyen tehdit oradadır.</p>
          <div class="page-nav">
            <button class="nav-btn" onclick="prevPage()">‹ Geri</button>
            <button class="nav-btn" onclick="nextPage()">İleri ›</button>
          </div>
        </div>

        <div class="book-page" id="page-9">
          <h2 class="lore-h2"><span class="lore-ico lore-ico-zarkhal" aria-hidden="true"></span><span>Zar&#39;khal - Ork &amp; C&uuml;ce</span></h2>
          <img src="Or_Grath.png" class="page-illustration">
          <p>Yüksek dağlar, lav çukurları ve uçsuz bucaksız mağaralar. Cüceler binlerce yıl önce Thalmyra'yı terk edip
            buraya taşınmıştır.
            Khaz'Drun: Cücelerin yer altındaki devasa şehri. Demircilik merkezidir.
            Or'Grath: Ork kabilelerinin barbar imparatorluğu. Karanlık Tanrı Gorrul'un mühürlü tapınağı buradadır.</p>
          <div class="page-nav">
            <button class="nav-btn" onclick="prevPage()">‹ Geri</button>
            <button class="nav-btn" onclick="nextPage()">İleri ›</button>
          </div>
        </div>

        <div class="book-page" id="page-10">
          <h2 class="lore-h2"><span class="lore-ico lore-ico-gods" aria-hidden="true"></span><span>ELDRAVAN&#39;IN D&Ouml;RT TANRISI</span></h2>
          <p class="lore-list"><span class="lore-ico lore-ico-phase lore-ico-sm" aria-hidden="true"></span> 1. PYRAEL (ATE&#350;): &#304;lk K&#305;v&#305;lc&#305;m. Tutku ve sava&#351;. &#304;nan&#231;: "Ate&#351; yok etmez; zay&#305;f olan&#305; ay&#305;klar."<br>
            <span class="lore-ico lore-ico-phase lore-ico-sm" aria-hidden="true"></span> 2. THALASSYN (SU): Kader ve denge. &#304;nan&#231;: "Her &#351;ey akar, hi&#231;bir &#351;ey sonsuza dek kalmaz."<br>
            <span class="lore-ico lore-ico-phase lore-ico-sm" aria-hidden="true"></span> 3. ELYNDRA (DO&#286;A): Ye&#351;il Ana. D&ouml;ng&uuml; ve hayvanlar. &#304;nan&#231;: "Do&#287;a affeder, ama unutmaz."<br>
            <span class="lore-ico lore-ico-phase lore-ico-sm" aria-hidden="true"></span> 4. MORVETH (&Ouml;L&Uuml;M): Karanl&#305;k b&uuml;y&uuml; ve unutulu&#351;. &#304;nan&#231;: "Unutulan tanr&#305;, hat&#305;rlatmay&#305; &ouml;&#287;renir." Korku ve &#231;aresizlikten beslenir.</p>
          <div class="page-nav">
            <button class="nav-btn" onclick="prevPage()">‹ Geri</button>
            <button class="nav-btn" onclick="nextPage()">İleri ›</button>
          </div>
        </div>

        <div class="book-page" id="page-11">
          <h2 class="lore-h2"><span class="lore-ico lore-ico-races" aria-hidden="true"></span><span>Irklar ve Statlar</span></h2>
          <p><strong>İnsanlar:</strong> Kuv:+5, Çev:+4, Zek:+4, Bil:+2, Kar:+4
            <strong>Elfler:</strong> Kuv:+3, Çev:+6, Zek:+2, Bil:+7, Kar:+4, Mana:+7, Day:-2
            <strong>Cüceler:</strong> Kuv:+2, Çev:-2, Zek:+7, Bil:+7, Kar:-2, Mana:+7, Day:+5
            <strong>Orklar:</strong> Kuv:+7, Çev:0, Zek:-5, Bil:-5, Kar:-7, Mana:-3, Day:+7
          </p>
          <div class="page-nav">
            <button class="nav-btn" onclick="prevPage()">‹ Geri</button>
            <button class="nav-btn" onclick="nextPage()">İleri ›</button>
          </div>
        </div>

        <div class="book-page" id="page-12">
          <h2 class="lore-h2"><span class="lore-ico lore-ico-timeline" aria-hidden="true"></span><span>ZAMAN &Ccedil;IZELGESI</span></h2>
          <p class="lore-list"><span class="lore-ico lore-ico-phase lore-ico-sm" aria-hidden="true"></span> I. YARATILI&#350;: Tanr&#305;lar&#305;n do&#287;u&#351;u ve denge.<br>
            <span class="lore-ico lore-ico-phase lore-ico-sm" aria-hidden="true"></span> II. ALTIN &Ccedil;A&#286;: Tanr&#305;lar d&uuml;nyada y&uuml;r&uuml;r.<br>
            <span class="lore-ico lore-ico-phase lore-ico-sm" aria-hidden="true"></span> III. B&Uuml;Y&Uuml; Y&Uuml;KSEL&#304;&#350;&#304;: &Ouml;l&uuml;ml&uuml;lerin kibri ve "&Ouml;l&uuml;m&uuml; yenebilir miyiz?" sorusu.<br>
            <span class="lore-ico lore-ico-phase lore-ico-sm" aria-hidden="true"></span> IV. B&Uuml;Y&Uuml;K FELAKET: Sunken City&#39;nin bat&#305;&#351;&#305;, tanr&#305;lar&#305;n &#231;ekilmesi.<br>
            <span class="lore-ico lore-ico-phase lore-ico-sm" aria-hidden="true"></span> VI. YEN&#304;DEN &#304;N&#350;A: Krall&#305;klar&#305;n do&#287;u&#351;u ve Surun in&#351;as&#305;.<br>
            <span class="lore-ico lore-ico-phase lore-ico-sm" aria-hidden="true"></span> VII. G&#304;ZL&#304; SAVA&#350;LAR: Morveth&#39;in nefreti ve oyuncular&#305;n sahneye &#231;&#305;k&#305;&#351;&#305;.</p>
          <div class="page-nav">
            <button class="nav-btn" onclick="prevPage()">‹ Geri</button>
            <button class="nav-btn" onclick="closeBook()"><span class="ui-ico ui-ico-close" aria-hidden="true"></span>Kapat</button>
          </div>
        </div>

      </div>
    </div>
  </div>`;

window.EldravanComponents['tab-tools'] = `<div id="tab-tools" class="tab eld-themed">
    <div class="content-padding" style="padding:20px;">
      <div class="simple-card">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
          <h3 style="margin:0;"><span class="ui-ico ui-ico-saved-notes" aria-hidden="true"></span>Kaydedilen Notlar</h3>
          <span id="dmSavedNotesCount" class="smallmuted">0 not</span>
        </div>
        <div id="dmSavedNotesList" style="margin-top:10px; display:grid; gap:10px;"></div>
      </div>
    </div>
  </div>`;

window.EldravanComponents['tab-backup'] = `<div id="tab-backup" class="tab eld-themed">
    <div class="mgr">
      <div class="mgr-top">
        <div class="smallmuted">Panel verilerini (NPC, quest, loot, pin, event, encounter, notes) dışa aktar / içe
          aktar.</div>
        <div class="spacer"></div>
        <button class="btn ok" onclick="backupExport()"><span class="ui-ico ui-ico-export-json" aria-hidden="true"></span>Export (JSON)</button>
        <button class="btn secondary" onclick="backupImport()"><span class="ui-ico ui-ico-import-json" aria-hidden="true"></span>Import (JSON)</button>
        <button class="btn danger" onclick="backupWipe()"><span class="ui-ico ui-ico-hard-reset" aria-hidden="true"></span>Her Şeyi Sıfırla</button>
      </div>

      <div class="mgr-body">
        <div class="card" style="grid-column:1/-1;">
          <div class="head">
            <h3>Yedek / Geri Yükleme</h3>
          </div>
          <div class="body">
            <div class="li" style="white-space:pre-line; line-height:1.7;">
              <span class="ui-ico ui-ico-export-json" aria-hidden="true"></span> Export: Bir dosya indirir, bunu saklarsın.
              <span class="ui-ico ui-ico-import-json" aria-hidden="true"></span> Import: Daha önce export aldığın dosyayı seçersin, her şey geri gelir.
              <span class="ui-ico ui-ico-hard-reset" aria-hidden="true"></span> Sıfırla: Tüm verileri kalıcı siler (geri dönüş yok).
            </div>
            <input id="importFile" type="file" accept="application/json" style="display:none;" />
          </div>
        </div>
      </div>
    </div>
  </div>`;

window.EldravanComponents['tab-maps'] = `<div id="tab-maps" class="tab eld-themed">
    <div class="maps-layout">

      <div id="maps-drawer" class="maps-left">
        <div id="maps-toggle" onclick="document.getElementById('maps-drawer').classList.toggle('open')">Haritalar</div>
        <div class="maps-left-inner">
          <div class="maps-head">
            <div style="font-size:18px; color:var(--gold); font-weight:800; letter-spacing:1px;">Harita Kütüphanesi
            </div>
            <div class="maps-actions" style="margin-top:10px;">
              <input id="extraMapName" type="text" placeholder="Harita adı (opsiyonel)" class="maps-input">
              <label for="extraMapFile" class="maps-btn"><span class="ui-ico ui-ico-map-upload" aria-hidden="true"></span>Harita Yükle</label>
              <input id="extraMapFile" type="file" accept="image/*" style="display:none;">
            </div>

            <div class="maps-actions" style="margin-top:10px;">
              <button class="maps-btn" onclick="extraMapsRename()"><span class="ui-ico ui-ico-rename" aria-hidden="true"></span>Adlandır</button>
              <button class="maps-btn danger" onclick="extraMapsDelete()"><span class="ui-ico ui-ico-delete" aria-hidden="true"></span>Sil</button>
            </div>

            <div class="smallmuted" style="margin-top:10px; opacity:.8;">
              Not: Çok büyük görseller localStorage sınırını doldurabilir. (Mümkünse 4-8 MB altı)
            </div>
          </div>

          <div id="extraMapList" class="maps-list"></div>
        </div>
      </div>

      <div class="maps-right">
        <div class="map-controls">
          <button class="map-btn" onclick="extraFogToggle()"><span class="ui-ico ui-ico-fog-toggle" aria-hidden="true"></span>Sisi Aç/Kapa</button>
          <button class="map-btn" onclick="extraFogReset()"><span class="ui-ico ui-ico-fog-reset" aria-hidden="true"></span>Sisi Sıfırla</button>
          <button class="map-btn" onclick="extraViewReset()"><span class="ui-ico ui-ico-center-reset" aria-hidden="true"></span>Merkeze Dön</button>
          <button class="map-btn" onclick="extraFogSaveNow()"><span class="ui-ico ui-ico-save" aria-hidden="true"></span>Sisi Kaydet</button>
        </div>

        <div id="mapViewport2" class="map-viewport">
          <div id="map-content2">
            <img id="worldMap2" alt="Ek harita" />
            <canvas id="fogCanvas2"></canvas>
          </div>
        </div>

        <div id="extraMapEmpty" class="maps-empty">
          Sol taraftan harita yükle veya bir harita seç.
        </div>
      </div>
    </div>
  </div>`;

window.EldravanComponents['modalOverlay'] = `<div id="modalOverlay" class="modal-overlay">
    <div class="modal">
      <div class="modal-head">
        <div class="mt" id="modalTitle">Modal</div>
        <button class="btn secondary" onclick="closeModal()"><span class="ui-ico ui-ico-close" aria-hidden="true"></span>Kapat</button>
      </div>
      <div class="modal-body" id="modalBody"></div>
      <div class="modal-foot" id="modalFoot"></div>
    </div>
  </div>`;

window.EldravanComponents['global-dice-widget'] = `<div id="global-dice-widget" class="floating-widget"
    style="position:fixed; bottom:20px; right:20px; background:rgba(15,20,25,0.95); border:2px solid var(--gold); border-radius:12px; box-shadow:0 10px 40px rgba(0,0,0,0.8); z-index:9999; display:flex; flex-direction:column; padding:15px; width:260px; backdrop-filter:blur(10px); transition:transform 0.3s ease-out;">
    <div class="widget-head">
      <button class="widget-toggle-btn" onclick="toggleDiceWidget()" id="dice-toggle-btn" aria-label="Zar Kulesi Aç/Kapat">
        <span class="toggle-icon" aria-hidden="true"></span>
      </button>
      <h3 id="dice-title" class="dice-title widget-title">
        <span class="dice-title-icon" aria-hidden="true"></span>
        <span>Zar Kulesi</span>
      </h3>
    </div>

    <div id="dice-container-wrapper" style="transition:height 0.3s; overflow:hidden;">
      <div id="dice-box"
        style="width:100%; height:200px; position:relative; border-radius:8px; overflow:hidden; background:rgba(0,0,0,0.6); border:1px solid rgba(255,255,255,0.1);">
      </div>

      <div id="dice-result"
        style="margin-top:10px; font-size:32px; font-weight:1000; color:var(--gold); text-shadow:0 4px 14px rgba(0,0,0,0.6); text-align:center; min-height:40px;">
        -</div>

      <button class="dice-btn" style="padding:6px 10px; font-size:13px; border-color:#f1c40f; color:#f1c40f;"
        onclick="rollReal3D(2, '#d35400')">d2</button>
      <button class="dice-btn" style="padding:6px 10px; font-size:13px;" onclick="rollReal3D(4, '#5d4037')">d4</button>
      <button class="dice-btn" style="padding:6px 10px; font-size:13px;" onclick="rollReal3D(6, '#3e2723')">d6</button>
      <button class="dice-btn" style="padding:6px 10px; font-size:13px;" onclick="rollReal3D(8, '#4e342e')">d8</button>
      <button class="dice-btn" style="padding:6px 10px; font-size:13px;"
        onclick="rollReal3D(10, '#2c3e50')">d10</button>
      <button class="dice-btn" style="padding:6px 10px; font-size:13px;"
        onclick="rollReal3D(12, '#8e44ad')">d12</button>
      <button class="dice-btn" style="padding:6px 10px; font-size:13px; border-color:#e67c73; color:#e67c73;"
        onclick="rollReal3D(20, '#e67c73')">d20</button>
      <button class="dice-btn" style="padding:6px 10px; font-size:13px;" onclick="rollReal3D(100, '#222')">d100</button>
    </div>
  </div>`;

window.EldravanComponents['global-notes-widget'] = `<div id="global-notes-widget" class="floating-widget"
    style="position:fixed; bottom:20px; left:96px; background:rgba(15,20,25,0.95); border:2px solid var(--gold); border-radius:12px; box-shadow:0 10px 40px rgba(0,0,0,0.8); z-index:1500; display:flex; flex-direction:column; padding:15px; width:320px; backdrop-filter:blur(10px); transition:transform 0.3s ease-out;">
    <div class="widget-head">
      <button class="widget-toggle-btn" onclick="toggleNotesWidget()" id="notes-toggle-btn" aria-label="Notlar Aç/Kapat">
        <span class="toggle-icon" aria-hidden="true"></span>
      </button>
      <h3 id="notes-title" class="notes-title widget-title">
        <span class="notes-title-icon" aria-hidden="true"></span>
        <span>Notlar</span>
      </h3>
    </div>
    <div id="notes-container-wrapper" style="transition:height 0.3s; overflow:hidden;">
      <div style="display:flex; gap:8px; margin-bottom:8px;">
        <input id="dmNoteTitle" type="text" placeholder="Not başlığı..."
          style="flex:1; background:rgba(0,0,0,0.45); color:var(--text-main); border:1px solid rgba(197,160,89,0.45); border-radius:10px; padding:8px 10px;" />
        <button class="btn ok" style="padding:8px 10px; white-space:nowrap;" onclick="saveCurrentNote()"><span class="ui-ico ui-ico-saved-notes" aria-hidden="true"></span>Kaydet</button>
      </div>
      <textarea id="dmNotes" placeholder="Seans notlarını buraya al..."
        style="height:220px; min-height:220px; resize:none;"></textarea>
    </div>
  </div>`;


// Attach to DOM
document.addEventListener("DOMContentLoaded", () => {
    var mainArea = document.querySelector('.main-area');
    if (mainArea && window.EldravanComponents['tab-home']) { mainArea.insertAdjacentHTML('beforeend', window.EldravanComponents['tab-home']); }
    var mainArea = document.querySelector('.main-area');
    if (mainArea && window.EldravanComponents['tab-map']) { mainArea.insertAdjacentHTML('beforeend', window.EldravanComponents['tab-map']); }
    var mainArea = document.querySelector('.main-area');
    if (mainArea && window.EldravanComponents['tab-players']) { mainArea.insertAdjacentHTML('beforeend', window.EldravanComponents['tab-players']); }
    var mainArea = document.querySelector('.main-area');
    if (mainArea && window.EldravanComponents['tab-encounter']) { mainArea.insertAdjacentHTML('beforeend', window.EldravanComponents['tab-encounter']); }
    var mainArea = document.querySelector('.main-area');
    if (mainArea && window.EldravanComponents['tab-npcs']) { mainArea.insertAdjacentHTML('beforeend', window.EldravanComponents['tab-npcs']); }
    var mainArea = document.querySelector('.main-area');
    if (mainArea && window.EldravanComponents['tab-sessions']) { mainArea.insertAdjacentHTML('beforeend', window.EldravanComponents['tab-sessions']); }
    var mainArea = document.querySelector('.main-area');
    if (mainArea && window.EldravanComponents['tab-loot']) { mainArea.insertAdjacentHTML('beforeend', window.EldravanComponents['tab-loot']); }
    var mainArea = document.querySelector('.main-area');
    if (mainArea && window.EldravanComponents['tab-pins']) { mainArea.insertAdjacentHTML('beforeend', window.EldravanComponents['tab-pins']); }
    var mainArea = document.querySelector('.main-area');
    if (mainArea && window.EldravanComponents['tab-timeline']) { mainArea.insertAdjacentHTML('beforeend', window.EldravanComponents['tab-timeline']); }
    var mainArea = document.querySelector('.main-area');
    if (mainArea && window.EldravanComponents['tab-lore']) { mainArea.insertAdjacentHTML('beforeend', window.EldravanComponents['tab-lore']); }
    var mainArea = document.querySelector('.main-area');
    if (mainArea && window.EldravanComponents['tab-tools']) { mainArea.insertAdjacentHTML('beforeend', window.EldravanComponents['tab-tools']); }
    var mainArea = document.querySelector('.main-area');
    if (mainArea && window.EldravanComponents['tab-backup']) { mainArea.insertAdjacentHTML('beforeend', window.EldravanComponents['tab-backup']); }
    var mainArea = document.querySelector('.main-area');
    if (mainArea && window.EldravanComponents['tab-maps']) { mainArea.insertAdjacentHTML('beforeend', window.EldravanComponents['tab-maps']); }
    if (window.EldravanComponents['modalOverlay']) { document.body.insertAdjacentHTML('beforeend', window.EldravanComponents['modalOverlay']); }
    if (window.EldravanComponents['global-dice-widget']) { document.body.insertAdjacentHTML('beforeend', window.EldravanComponents['global-dice-widget']); }
    if (window.EldravanComponents['global-notes-widget']) { document.body.insertAdjacentHTML('beforeend', window.EldravanComponents['global-notes-widget']); }

    // Re-initialize logic if necessary
    if (typeof initApp === 'function') initApp();
});
