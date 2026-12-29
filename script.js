(function () {
    const nav = document.getElementById("nav");
    const toggle = document.getElementById("nav-toggle");
    const links = document.getElementById("nav-links");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const setMenu = (open) => {
        const wasOpen = links.classList.contains("open");
        links.classList.toggle("open", open);
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        if (open) {
            const first = links.querySelector("a");
            if (first) first.focus();
        } else if (wasOpen) {
            toggle.focus();
        }
    };
    toggle.addEventListener("click", () => setMenu(!links.classList.contains("open")));
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") setMenu(false);
    });
    links.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
            links.classList.remove("open");
            toggle.setAttribute("aria-expanded", "false");
        });
    });

    const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const reveals = [...document.querySelectorAll(".reveal")];
    const show = (el) => {
        if (el.classList.contains("in")) return;
        const group = el.parentElement ? [...el.parentElement.querySelectorAll(".reveal")] : [el];
        const i = Math.max(0, group.indexOf(el));
        el.style.transitionDelay = Math.min(i, 6) * 70 + "ms";
        el.classList.add("in");
    };
    if (reduce || !("IntersectionObserver" in window)) {
        reveals.forEach(show);
    } else {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                show(entry.target);
                io.unobserve(entry.target);
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
        reveals.forEach((el) => io.observe(el));
        const scan = () => {
            const vh = window.innerHeight || 800;
            reveals.forEach((el) => {
                if (el.getBoundingClientRect().top < vh * 0.92) show(el);
            });
        };
        scan();
        window.addEventListener("scroll", scan, { passive: true });
        window.addEventListener("load", scan);
        window.addEventListener("hashchange", () => requestAnimationFrame(scan));
    }

    const counters = document.querySelectorAll("[data-count]");
    const runCount = (el) => {
        const target = parseFloat(el.dataset.count);
        const decimals = parseInt(el.dataset.decimals || "0", 10);
        const start = performance.now();
        const dur = 1100;
        const tick = (now) => {
            const t = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - t, 3);
            el.textContent = (target * eased).toFixed(decimals);
            if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    };
    if (reduce || !("IntersectionObserver" in window)) {
        counters.forEach((el) => { el.textContent = el.dataset.count; });
    } else {
        const cio = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                runCount(entry.target);
                cio.unobserve(entry.target);
            });
        }, { threshold: 0.6 });
        counters.forEach((el) => cio.observe(el));
    }

    /* Gallery (#gallery): edit these arrays to add or swap photos / videos */
    const makeupLooks = [
        { type: "image", src: "images/culture-look.jpg?v=51", alt: "Traditional festive look with gajra and ritual makeup", position: "center 24%" },
        { type: "image", src: "images/makeup-look-02.png?v=51", alt: "Sunset gradient eye makeup with pearl face paint", position: "center 38%" },
        { type: "image", src: "images/makeup-look-03.jpg?v=51", alt: "Graphic liner makeup look with gold hoops", position: "center 42%" },
        { type: "image", src: "images/makeup-look-04.png?v=51", alt: "Butterfly creative eye makeup under blue light", position: "center 40%" },
    ];
    const normalPhotos = [
        { type: "image", src: "images/gallery-event-lehenga.jpg?v=54", alt: "Outdoor event in a blue and green lehenga", position: "center 42%", group: "festive" },
        { type: "image", src: "images/gallery-carousel-10k-cake.jpg?v=54", alt: "Celebrating 10K with a custom cake", position: "center 45%", group: "lifestyle" },
        { type: "image", src: "images/gallery-carousel-cafe.jpg?v=54", alt: "Casual fit at a café", position: "center 40%", group: "lifestyle" },
        { type: "image", src: "images/gallery-carousel-travel.jpg?v=54", alt: "Travel day in the hills", position: "center 42%", group: "travel" },
        { type: "image", src: "images/gallery-carousel-food-outdoor.jpg?v=54", alt: "Outdoor food table moment", position: "center 44%", group: "food" },
        { type: "image", src: "images/gallery-carousel-rage-room.jpg?v=54", alt: "Rage room experience in safety gear", position: "center 38%", group: "activity" },
        { type: "image", src: "images/gallery-carousel-ethnic-booth.jpg?v=54", alt: "Festive ethnic look at an event booth", position: "center 40%", group: "festive" },
        { type: "image", src: "images/gallery-carousel-lotus-saree.jpg?v=54", alt: "Traditional saree with lotus flower", position: "center 36%", group: "saree" },
        { type: "image", src: "images/gallery-carousel-bar-night.jpg?v=54", alt: "Evening look at a bar", position: "center 42%", group: "lifestyle" },
        { type: "image", src: "images/gallery-carousel-red-saree-home.jpg?v=54", alt: "Red saree at home", position: "center 40%", group: "saree" },
        { type: "image", src: "images/gallery-carousel-orange-event.jpg?v=54", alt: "Orange festive outfit at an event", position: "center 38%", group: "festive" },
        { type: "image", src: "images/gallery-carousel-event-lounge.jpg?v=54", alt: "Event lounge moment", position: "center 44%", group: "event" },
        { type: "image", src: "images/gallery-carousel-glide-booth.jpg?v=54", alt: "Brand booth at an event", position: "center 42%", group: "brand" },
    ];

    const gallerySection = document.getElementById("gallery");
    if (gallerySection) {
        const orderMarqueeItems = (items) => {
            const unique = [];
            const seenSrc = new Set();
            items.forEach((item) => {
                if (seenSrc.has(item.src)) return;
                seenSrc.add(item.src);
                unique.push(item);
            });
            if (unique.length <= 1) return unique;
            const tag = (item) => item.group || item.src;
            const remaining = [...unique];
            const ordered = [remaining.shift()];
            while (remaining.length) {
                const prev = tag(ordered[ordered.length - 1]);
                let pick = remaining.findIndex((item) => tag(item) !== prev);
                if (pick < 0) pick = 0;
                ordered.push(remaining.splice(pick, 1)[0]);
            }
            const seamA = tag(ordered[0]);
            const seamB = tag(ordered[ordered.length - 1]);
            if (seamA === seamB && ordered.length > 2) {
                for (let i = 1; i < ordered.length - 1; i += 1) {
                    const mid = tag(ordered[i]);
                    if (mid !== seamA && tag(ordered[i - 1]) !== seamB) {
                        const last = ordered[ordered.length - 1];
                        ordered[ordered.length - 1] = ordered[i];
                        ordered[i] = last;
                        break;
                    }
                }
            }
            return ordered;
        };
        const createPhotoMarqueeItem = (item) => {
            const fig = document.createElement("figure");
            fig.className = "photo-marquee-item";
            if (item.type === "video") {
                const vid = document.createElement("video");
                vid.src = item.src;
                if (item.poster) vid.poster = item.poster;
                vid.muted = true;
                vid.loop = true;
                vid.playsInline = true;
                vid.preload = "metadata";
                vid.setAttribute("data-gallery-video", "");
                vid.setAttribute("aria-label", item.alt || "");
                if (item.position) vid.style.objectPosition = item.position;
                fig.appendChild(vid);
            } else {
                const img = document.createElement("img");
                img.src = item.src;
                img.alt = item.alt || "";
                img.loading = "lazy";
                img.decoding = "async";
                if (item.position) img.style.objectPosition = item.position;
                fig.appendChild(img);
            }
            return fig;
        };
        const fillMarqueeTrack = (track, items, opts) => {
            if (!track || !items.length) return;
            const options = opts || {};
            const buildSet = () => {
                const set = document.createElement("div");
                set.className = "photo-marquee-set";
                set.style.display = "contents";
                items.forEach((item) => set.appendChild(createPhotoMarqueeItem(item)));
                return set;
            };
            track.appendChild(buildSet());
            if (options.duplicate !== false) {
                const clone = buildSet();
                clone.setAttribute("aria-hidden", "true");
                track.appendChild(clone);
            }
            if (options.durationSec != null) {
                track.style.animationDuration = options.durationSec + "s";
            } else if (options.duplicate !== false) {
                track.style.animationDuration = Math.max(26, items.length * 11) + "s";
            }
        };
        fillMarqueeTrack(
            gallerySection.querySelector('[data-photo-marquee-track="makeup"]'),
            makeupLooks,
            { duplicate: false },
        );
        const carouselItems = orderMarqueeItems(normalPhotos);
        const carouselDuration = Math.max(22, carouselItems.length * 2.4);
        fillMarqueeTrack(
            gallerySection.querySelector('[data-photo-marquee-track="normal"]'),
            carouselItems,
            { durationSec: carouselDuration },
        );
        gallerySection.querySelectorAll("[data-photo-marquee-row]").forEach((row) => {
            const pause = () => row.classList.add("is-paused");
            const resume = () => row.classList.remove("is-paused");
            row.addEventListener("touchstart", pause, { passive: true });
            row.addEventListener("touchend", resume, { passive: true });
            row.addEventListener("touchcancel", resume, { passive: true });
        });
    }

    const aboutReels = document.querySelector("[data-about-reels]");
    if (aboutReels) {
        const aboutVids = [...aboutReels.querySelectorAll("video[data-about-video]")];
        if (aboutVids.length) {
            const playAboutVid = (v) => {
                const p = v.play();
                if (p && typeof p.catch === "function") p.catch(() => {});
            };
            let aboutIdx = aboutVids.findIndex((v) => v.classList.contains("is-on"));
            if (aboutIdx < 0) {
                aboutIdx = 0;
                aboutVids[0].classList.add("is-on");
            }
            const setAboutOn = (i) => {
                aboutVids.forEach((v, j) => v.classList.toggle("is-on", j === i));
            };
            const playAboutCurrent = (fromStart) => {
                aboutVids.forEach((v, j) => {
                    if (j !== aboutIdx) v.pause();
                });
                const v = aboutVids[aboutIdx];
                if (fromStart) v.currentTime = 0;
                playAboutVid(v);
            };
            const advanceAboutReel = () => {
                aboutVids[aboutIdx].pause();
                aboutIdx = (aboutIdx + 1) % aboutVids.length;
                setAboutOn(aboutIdx);
                playAboutCurrent(true);
            };
            if (reduce) {
                aboutVids.forEach((v) => v.pause());
            } else {
                aboutVids.forEach((v) => {
                    v.addEventListener("ended", advanceAboutReel);
                });
                const aboutIo = new IntersectionObserver(
                    (entries) => {
                        entries.forEach((entry) => {
                            if (!entry.isIntersecting) {
                                aboutVids.forEach((v) => v.pause());
                                return;
                            }
                            const v = aboutVids[aboutIdx];
                            if (v.ended) advanceAboutReel();
                            else playAboutCurrent(false);
                        });
                    },
                    { threshold: 0.35 },
                );
                aboutIo.observe(aboutReels);
            }
        }
    }

    const galleryVids = [...document.querySelectorAll("video[data-gallery-video]")];
    if (galleryVids.length) {
        const playVid = (v) => {
            const p = v.play();
            if (p && typeof p.catch === "function") p.catch(() => {});
        };
        if (reduce) {
            galleryVids.forEach((v) => {
                v.removeAttribute("autoplay");
                v.pause();
            });
        } else {
            const vio = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        const v = entry.target;
                        if (entry.isIntersecting) playVid(v);
                        else v.pause();
                    });
                },
                { threshold: 0.35 },
            );
            galleryVids.forEach((v) => vio.observe(v));
        }
    }

    const layers = [...document.querySelectorAll("[data-parallax]")];
    if (!reduce && layers.length) {
        let ticking = false;
        const mobileAmp = () => (window.innerWidth < 760 ? 0.55 : 1);
        const update = () => {
            const vh = window.innerHeight || 1;
            const scale = mobileAmp();
            for (const el of layers) {
                const frame = el.parentElement.getBoundingClientRect();
                if (frame.bottom < -80 || frame.top > vh + 80) continue;
                const progress = (frame.top + frame.height / 2 - vh / 2) / vh;
                const amp = parseFloat(el.dataset.amp || "24") * scale;
                el.style.transform = "translate3d(0," + (progress * amp).toFixed(2) + "px,0) scale(1.08)";
            }
            ticking = false;
        };
        const request = () => {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(update);
            }
        };
        update();
        window.addEventListener("scroll", request, { passive: true });
        window.addEventListener("resize", request, { passive: true });
    }

    const openers = [...document.querySelectorAll("[data-opener]")];
    if (openers.length && !reduce) {
        let openTick = false;
        const paintOpen = () => {
            const vh = window.innerHeight || 1;
            const minH = Math.round(Math.max(110, vh * 0.16));
            const maxH = Math.round(vh * 0.86);
            const travel = Math.round(vh * 0.9);
            for (const stage of openers) {
                const frame = stage.querySelector(".opener-frame");
                const img = frame.querySelector("img");
                stage.style.height = (minH + travel) + "px";
                const start = stage.getBoundingClientRect().top + window.scrollY;
                const raw = window.scrollY - (start - vh + minH);
                const p = Math.min(1, Math.max(0, raw / travel));
                const h = Math.round(minH + (maxH - minH) * p);
                const scale = (1.55 - 0.55 * p).toFixed(3);
                frame.style.height = h + "px";
                img.style.transform = "scale(" + scale + ")";
                frame.style.left = "0";
                frame.style.right = "0";
                frame.style.width = "100%";
                const dock = window.innerWidth < 980 ? 78 : 0;
                if (p > 0 && p < 1) {
                    frame.style.position = "fixed";
                    frame.style.bottom = dock + "px";
                    frame.style.top = "auto";
                } else if (p >= 1) {
                    frame.style.position = "absolute";
                    frame.style.top = (minH + travel - maxH) + "px";
                    frame.style.bottom = "auto";
                } else {
                    frame.style.position = "absolute";
                    frame.style.top = "0";
                    frame.style.bottom = "auto";
                }
            }
            openTick = false;
        };
        const requestOpen = () => {
            if (!openTick) {
                openTick = true;
                requestAnimationFrame(paintOpen);
            }
        };
        paintOpen();
        window.addEventListener("scroll", requestOpen, { passive: true });
        window.addEventListener("resize", requestOpen, { passive: true });
    }

    const floatCta = document.getElementById("float-cta");
    if (floatCta) {
        const placeCta = () => floatCta.classList.toggle("show", window.scrollY > 520);
        placeCta();
        window.addEventListener("scroll", placeCta, { passive: true });
    }

    const belief = document.querySelector("[data-belief]");
    if (belief) {
        const track = belief.querySelector(".belief-track");
        let beliefTick = false;
        const paintBelief = () => {
            if (reduce) {
                track.style.transform = "";
                beliefTick = false;
                return;
            }
            const total = belief.offsetHeight - window.innerHeight;
            const raw = -belief.getBoundingClientRect().top;
            const p = total > 0 ? Math.min(1, Math.max(0, raw / total)) : 0;
            const start = window.innerWidth * 0.42;
            const end = Math.min(start, window.innerWidth - track.scrollWidth - window.innerWidth * 0.06);
            const x = start + (end - start) * p;
            track.style.transform = "translate3d(" + x.toFixed(1) + "px,0,0)";
            beliefTick = false;
        };
        const requestBelief = () => {
            if (!beliefTick) {
                beliefTick = true;
                requestAnimationFrame(paintBelief);
            }
        };
        paintBelief();
        window.addEventListener("scroll", requestBelief, { passive: true });
        window.addEventListener("resize", requestBelief, { passive: true });
        const beliefWatch = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                document.body.classList.toggle("belief-open", entry.isIntersecting);
            });
        }, { threshold: 0.08 });
        beliefWatch.observe(belief);
    }

    const dialog = document.getElementById("lightbox");
    const frame = document.getElementById("lb-frame");
    const title = document.getElementById("lb-title");
    const out = document.getElementById("lb-out");
    const closeLb = () => {
        if (!dialog.open) return;
        const vid = frame.querySelector("video");
        if (vid) {
            vid.pause();
            vid.removeAttribute("src");
            vid.load();
        }
        dialog.close();
        frame.replaceChildren();
        document.body.classList.remove("lb-open");
    };
    document.querySelectorAll(".reel[data-video], .reel[data-embed]").forEach((btn) => {
        btn.addEventListener("click", () => {
            title.textContent = btn.dataset.title || "Reel";
            out.href = btn.dataset.href || "https://instagram.com/shreyys.ch";
            frame.replaceChildren();
            if (btn.dataset.video) {
                const video = document.createElement("video");
                video.src = btn.dataset.video;
                video.controls = true;
                video.playsInline = true;
                video.autoplay = true;
                video.title = btn.dataset.title || "Reel";
                frame.appendChild(video);
            } else {
                const iframe = document.createElement("iframe");
                iframe.src = btn.dataset.embed;
                iframe.title = btn.dataset.title || "Instagram reel";
                iframe.allow = "autoplay; encrypted-media";
                iframe.setAttribute("allowfullscreen", "");
                frame.appendChild(iframe);
            }
            document.body.classList.add("lb-open");
            dialog.showModal();
        });
    });
    document.getElementById("lb-close").addEventListener("click", closeLb);
    dialog.addEventListener("click", (e) => {
        if (e.target === dialog) closeLb();
    });
    dialog.addEventListener("cancel", (e) => {
        e.preventDefault();
        closeLb();
    });

    const letterNotes = [
        { no: "NO 01", text: "Launch-day energy with room to explain the product — like Bond Repair at P&G LOOP with Pantene.", from: "Haircare & event coverage" },
        { no: "NO 02", text: "Shade, texture and a honest voice — the kind of beauty review my audience saves.", from: "Makeup & skincare reviews" },
        { no: "NO 03", text: "Food and café reels that feel local and shareable — easy to pair with @shreyys.fooddiary.", from: "Food & lifestyle spots" },
        { no: "NO 04", text: "UGC you can run on ads or Amazon without changing how I usually shoot.", from: "UGC-only deliverables" }
    ];
    const letterNo = document.getElementById("letter-no");
    const letterText = document.getElementById("letter-text");
    const letterFrom = document.getElementById("letter-from");
    const letterPrev = document.getElementById("letter-prev");
    const letterNext = document.getElementById("letter-next");
    if (letterNo && letterText && letterFrom && letterPrev && letterNext) {
        let letterIndex = 0;
        const showLetter = (next) => {
            letterIndex = (next + letterNotes.length) % letterNotes.length;
            const note = letterNotes[letterIndex];
            letterNo.textContent = note.no;
            letterText.textContent = note.text;
            letterFrom.textContent = note.from;
        };
        letterPrev.addEventListener("click", () => showLetter(letterIndex - 1));
        letterNext.addEventListener("click", () => showLetter(letterIndex + 1));
    }

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (fine && !reduce) {
        document.querySelectorAll(".tilt").forEach((card) => {
            card.addEventListener("mousemove", (e) => {
                const r = card.getBoundingClientRect();
                const x = (e.clientX - r.left) / r.width - 0.5;
                const y = (e.clientY - r.top) / r.height - 0.5;
                card.style.transform = "perspective(900px) rotateX(" + (-y * 5).toFixed(2) + "deg) rotateY(" + (x * 6).toFixed(2) + "deg)";
            });
            card.addEventListener("mouseleave", () => { card.style.transform = ""; });
        });
        document.querySelectorAll(".btn").forEach((btn) => {
            btn.addEventListener("mousemove", (e) => {
                const r = btn.getBoundingClientRect();
                const x = e.clientX - (r.left + r.width / 2);
                const y = e.clientY - (r.top + r.height / 2);
                btn.style.transform = "translate(" + (x * 0.18).toFixed(1) + "px," + (y * 0.28).toFixed(1) + "px)";
            });
            btn.addEventListener("mouseleave", () => { btn.style.transform = ""; });
        });
    }
})();
