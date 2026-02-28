import Swiper from 'swiper';

(() => {
    const HOME_SLIDER_REPEAT = 7;
    let homeSliderIndex = 0;
    let homePhotoSwiper = null;
    let homeInfoSwiper = null;
    let homeBaseSlides = [];
    let homeSeedSlides = [];

    function byId(id) {
        return document.getElementById(id);
    }

    function mod(n, m) {
        return ((n % m) + m) % m;
    }

    function getSlideMeta(slide) {
        return {
            kicker: String(slide?.dataset?.kicker || ""),
            name: String(slide?.dataset?.name || ""),
            motto: String(slide?.dataset?.motto || "")
        };
    }

    function getSliderBaseSlides() {
        const wrapper = document.querySelector("#homeSlider .swiper-wrapper");
        if (!wrapper) return [];
        const slides = Array.from(wrapper.querySelectorAll(".home-slide"))
            .filter((slide) => slide.parentElement === wrapper);

        return slides.map((slide, index) => {
            const img = slide.querySelector(".home-slide-img");
            const meta = getSlideMeta(slide);
            return {
                baseIndex: index,
                kicker: meta.kicker,
                name: meta.name,
                motto: meta.motto,
                src: String(img?.getAttribute("src") || ""),
                alt: String(img?.getAttribute("alt") || meta.name || ""),
                loading: img?.getAttribute("loading") === "lazy" ? "lazy" : ""
            };
        });
    }

    function buildSliderSequence(baseSlides) {
        const sequence = [];
        for (let cycle = 0; cycle < HOME_SLIDER_REPEAT; cycle += 1) {
            for (let i = 0; i < baseSlides.length; i += 1) {
                sequence.push({ ...baseSlides[i] });
            }
        }
        return sequence;
    }

    function renderPhotoSlides(sequence) {
        const wrapper = document.querySelector("#homeSlider .swiper-wrapper");
        if (!wrapper) return;
        wrapper.innerHTML = "";
        sequence.forEach((slide) => {
            const article = document.createElement("article");
            article.className = "home-slide swiper-slide";
            article.dataset.baseIndex = String(slide.baseIndex);
            article.dataset.kicker = slide.kicker;
            article.dataset.name = slide.name;
            article.dataset.motto = slide.motto;

            const image = document.createElement("img");
            image.className = "home-slide-img";
            image.src = slide.src;
            image.alt = slide.alt;
            if (slide.loading) image.loading = "lazy";

            article.appendChild(image);
            wrapper.appendChild(article);
        });
    }

    function renderInfoSlides(sequence) {
        const infoSlider = byId("homeInfoSlider");
        if (!infoSlider) return;

        let wrapper = infoSlider.querySelector(".swiper-wrapper");
        if (!wrapper) {
            wrapper = document.createElement("div");
            wrapper.className = "swiper-wrapper";
            infoSlider.appendChild(wrapper);
        }

        wrapper.innerHTML = "";
        sequence.forEach((slide) => {
            const info = document.createElement("article");
            info.className = "home-info-slide swiper-slide";
            info.dataset.baseIndex = String(slide.baseIndex);

            const upperTriangle = document.createElement("div");
            upperTriangle.className = "home-info-upper-triangle";
            const upperTriangleBg = document.createElement("div");
            upperTriangleBg.className = "home-info-triangle-bg";
            upperTriangle.appendChild(upperTriangleBg);

            const kicker = document.createElement("h2");
            kicker.className = "home-info-kicker";
            kicker.textContent = slide.kicker.toUpperCase();

            const name = document.createElement("h1");
            name.className = "home-info-name";
            name.textContent = slide.name;

            const motto = document.createElement("p");
            motto.className = "home-info-motto";
            motto.textContent = slide.motto;

            const lowerTriangle = document.createElement("div");
            lowerTriangle.className = "home-info-lower-triangle";
            const lowerTriangleBg = document.createElement("div");
            lowerTriangleBg.className = "home-info-triangle-bg";
            lowerTriangle.appendChild(lowerTriangleBg);

            info.append(upperTriangle, kicker, name, motto, lowerTriangle);
            wrapper.appendChild(info);
        });
    }

    function findNearestDuplicateIndex(swiper, baseIndex, originIndex) {
        if (!swiper || !swiper.slides || !swiper.slides.length) return -1;
        const origin = Number.isFinite(originIndex) ? Number(originIndex) : swiper.activeIndex;
        const normalized = Number(baseIndex);
        let nearest = -1;
        let shortestDistance = Number.POSITIVE_INFINITY;

        for (let i = 0; i < swiper.slides.length; i += 1) {
            const candidate = Number(swiper.slides[i]?.dataset?.baseIndex ?? -1);
            if (candidate !== normalized) continue;
            const distance = Math.abs(i - origin);
            if (distance < shortestDistance) {
                shortestDistance = distance;
                nearest = i;
            }
        }

        return nearest;
    }

    function getActiveBaseIndex(swiper) {
        if (!swiper || !swiper.slides || !swiper.slides.length) return 0;
        const raw = Number(swiper.slides[swiper.activeIndex]?.dataset?.baseIndex ?? 0);
        const baseCount = Math.max(1, homeBaseSlides.length);
        return mod(raw, baseCount);
    }

    function recenterPhotoSwiper(swiper) {
        if (!swiper || !homeBaseSlides.length) return;
        const totalSlides = swiper.slides.length;
        const baseCount = homeBaseSlides.length;
        const minSafeIndex = baseCount;
        const maxSafeIndex = totalSlides - baseCount - 1;
        if (swiper.activeIndex > minSafeIndex && swiper.activeIndex < maxSafeIndex) return;

        const centerCycle = Math.floor(HOME_SLIDER_REPEAT / 2);
        const activeBase = getActiveBaseIndex(swiper);
        const centeredIndex = centerCycle * baseCount + activeBase;
        if (centeredIndex !== swiper.activeIndex) {
            swiper.slideTo(centeredIndex, 0, false);
        }
    }

    function syncInfoSliderToPhoto(instant) {
        if (!homePhotoSwiper || !homeInfoSwiper || !homeBaseSlides.length) return;
        recenterPhotoSwiper(homePhotoSwiper);
        const baseIndex = getActiveBaseIndex(homePhotoSwiper);
        homeSliderIndex = baseIndex;

        const infoTarget = findNearestDuplicateIndex(homeInfoSwiper, baseIndex, homeInfoSwiper.activeIndex);
        if (infoTarget >= 0 && infoTarget !== homeInfoSwiper.activeIndex) {
            homeInfoSwiper.slideTo(infoTarget, instant ? 0 : homePhotoSwiper.params.speed);
        }
    }

    function jumpHomeSliderToBase(baseIndex, instant) {
        if (!homePhotoSwiper || !homeBaseSlides.length) return;
        const normalized = mod(Number(baseIndex || 0), homeBaseSlides.length);
        if (!instant && normalized === homeSliderIndex) return;

        const targetIndex = findNearestDuplicateIndex(homePhotoSwiper, normalized, homePhotoSwiper.activeIndex);
        if (targetIndex < 0) return;
        homePhotoSwiper.slideTo(targetIndex, instant ? 0 : homePhotoSwiper.params.speed);
        if (instant) syncInfoSliderToPhoto(true);
    }

    function startHomeSlider() {
        const slider = byId("homeChampionCarousel") || byId("homeSlider");
        const photoSlider = byId("homeSlider");
        const infoSlider = byId("homeInfoSlider");
        if (!slider || !photoSlider || !infoSlider) return;
        if (typeof Swiper !== "function") return;

        photoSlider.classList.add("swiper");
        infoSlider.classList.add("swiper");

        let photoWrapper = photoSlider.querySelector(".swiper-wrapper");
        if (!photoWrapper) {
            photoWrapper = document.createElement("div");
            photoWrapper.className = "swiper-wrapper";
            const currentSlides = Array.from(photoSlider.querySelectorAll(".home-slide"));
            currentSlides.forEach((slide) => photoWrapper.appendChild(slide));
            photoSlider.appendChild(photoWrapper);
        }

        let infoWrapper = infoSlider.querySelector(".swiper-wrapper");
        if (!infoWrapper) {
            infoWrapper = document.createElement("div");
            infoWrapper.className = "swiper-wrapper";
            infoSlider.appendChild(infoWrapper);
        }

        if (!homeSeedSlides.length) {
            homeSeedSlides = getSliderBaseSlides();
        }
        if (!homeSeedSlides.length) return;

        homeBaseSlides = homeSeedSlides.map((slide, index) => ({ ...slide, baseIndex: index }));
        const sequence = buildSliderSequence(homeBaseSlides);
        renderPhotoSlides(sequence);
        renderInfoSlides(sequence);

        const baseCount = homeBaseSlides.length;
        const middleCycle = Math.floor(HOME_SLIDER_REPEAT / 2);
        const initialSlide = middleCycle * baseCount + mod(homeSliderIndex, baseCount);

        if (homePhotoSwiper) {
            homePhotoSwiper.destroy(true, true);
            homePhotoSwiper = null;
        }
        if (homeInfoSwiper) {
            homeInfoSwiper.destroy(true, true);
            homeInfoSwiper = null;
        }

        homeInfoSwiper = new Swiper(infoSlider, {
            centeredSlides: true,
            observer: true,
            observeParents: true,
            slidesPerView: 3,
            watchSlidesProgress: true,
            watchSlidesVisibility: true,
            speed: 500,
            allowTouchMove: false,
            initialSlide,
            breakpoints: {
                0: { slidesPerView: 1 },
                768: { slidesPerView: 3 }
            }
        });

        homePhotoSwiper = new Swiper(photoSlider, {
            centeredSlides: true,
            observer: true,
            observeParents: true,
            slidesPerView: "auto",
            watchSlidesProgress: true,
            watchSlidesVisibility: true,
            speed: 500,
            simulateTouch: false,
            allowTouchMove: false,
            initialSlide,
            on: {
                init() {
                    syncInfoSliderToPhoto(true);
                },
                slideChangeTransitionStart() {
                    syncInfoSliderToPhoto(false);
                },
                touchEnd() {
                    syncInfoSliderToPhoto(false);
                }
            }
        });

        if (slider.dataset.bound !== "1") {
            slider.addEventListener("click", (ev) => {
                const slideEl = ev.target.closest(".home-slide");
                const infoEl = ev.target.closest(".home-info-slide");
                const target = slideEl || infoEl;
                if (!target) return;
                const baseIndex = Number(target.dataset.baseIndex ?? -1);
                if (baseIndex < 0) return;

                if (infoEl && infoEl.classList.contains("swiper-slide-active") && typeof window.openCharacterPage === "function") {
                    const charIds = ["arelia-vorn", "arthur", "kael", "uldrak", "vaelor", "vorian-drax"];
                    const charId = charIds[baseIndex % charIds.length];
                    if (charId) { window.openCharacterPage(charId); return; }
                }

                jumpHomeSliderToBase(baseIndex, false);
            });

            slider.addEventListener("keydown", (ev) => {
                if (ev.key === "ArrowLeft") {
                    ev.preventDefault();
                    window.homeSliderPrev();
                } else if (ev.key === "ArrowRight") {
                    ev.preventDefault();
                    window.homeSliderNext();
                }
            });
            slider.dataset.bound = "1";
        }

        syncInfoSliderToPhoto(true);
    }

    window.homeSliderNext = function () {
        if (!homePhotoSwiper) return;
        recenterPhotoSwiper(homePhotoSwiper);
        homePhotoSwiper.slideNext();
    };

    window.homeSliderPrev = function () {
        if (!homePhotoSwiper) return;
        recenterPhotoSwiper(homePhotoSwiper);
        homePhotoSwiper.slidePrev();
    };

    window.homeSliderJump = function (idx) {
        jumpHomeSliderToBase(Number(idx || 0), false);
    };

    function init() {
        setTimeout(startHomeSlider, 100);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
