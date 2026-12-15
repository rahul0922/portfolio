document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // 1. Mobile Menu Overlay Toggle
    // ----------------------------------------------------
    const toggleBtn = document.querySelector('.fs-menu-toggle');
    const overlay = document.querySelector('.fs-nav-overlay');
    const mobileLinks = document.querySelectorAll('.fs-nav-overlay .fs-nav-item a');

    if (toggleBtn && overlay) {
        toggleBtn.addEventListener('click', () => {
            const isOpen = toggleBtn.classList.contains('is-open');
            if (isOpen) {
                toggleBtn.classList.remove('is-open');
                overlay.classList.remove('is-active');
            } else {
                toggleBtn.classList.add('is-open');
                overlay.classList.add('is-active');
            }
        });

        // Close mobile overlay on link click
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                toggleBtn.classList.remove('is-open');
                overlay.classList.remove('is-active');
            });
        });
    }

    // ----------------------------------------------------
    // 2. Desktop Sliding Pill Background Indicator
    // ----------------------------------------------------
    const linksContainer = document.querySelector('.fs-nav-links');
    const pill = document.querySelector('.fs-nav-pill');
    const items = document.querySelectorAll('.fs-nav-desktop .fs-nav-item');

    if (linksContainer && pill && items.length > 0) {
        let activeItem = linksContainer.querySelector('.is-active');

        // Function to reposition and resize the pill behind an item
        const positionPill = (item) => {
            if (!item) {
                pill.style.opacity = '0';
                return;
            }
            const rect = item.getBoundingClientRect();
            const containerRect = linksContainer.getBoundingClientRect();

            // Calculate position relative to container
            const left = rect.left - containerRect.left;
            const top = rect.top - containerRect.top;

            pill.style.transform = `translate3d(${left}px, ${top}px, 0)`;
            pill.style.width = `${rect.width}px`;
            pill.style.height = `${rect.height}px`;
            pill.style.opacity = '1';
        };

        // Initialize pill position
        const initPill = () => {
            activeItem = linksContainer.querySelector('.is-active') || linksContainer.querySelector('.fs-nav-item');
            if (activeItem) {
                positionPill(activeItem);
            }
        };

        // Run initialization (with slight delays to ensure layouts/fonts are loaded and layout is calculated)
        setTimeout(initPill, 100);
        setTimeout(initPill, 800); // Back-up for lazy-loaded layouts

        // Resize handler to recalculate coordinates when window layout changes
        window.addEventListener('resize', initPill);

        // Hover handlers
        items.forEach(item => {
            item.addEventListener('mouseenter', () => {
                positionPill(item);
            });
        });

        // Reset to active item when mouse leaves the navbar capsule
        linksContainer.addEventListener('mouseleave', () => {
            activeItem = linksContainer.querySelector('.is-active') || linksContainer.querySelector('.fs-nav-item');
            positionPill(activeItem);
        });

        // MutationObserver to automatically slide pill when ScrollTrigger changes .is-active class on scroll
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                    const target = mutation.target;
                    if (target.classList.contains('is-active')) {
                        // Only auto-slide if user is not hovering the menu
                        const isHovered = linksContainer.matches(':hover');
                        if (!isHovered) {
                            positionPill(target);
                        }
                    }
                }
            });
        });

        // Observe class changes on all menu items
        items.forEach(item => {
            observer.observe(item, { attributes: true, attributeFilter: ['class'] });
        });
    }

    // ----------------------------------------------------
    // 3. Case Study Full-Page Video Audio & Playback Controls
    // ----------------------------------------------------
    const videoWrappers = document.querySelectorAll('.video-wrapper');
    videoWrappers.forEach(wrapper => {
        const video = wrapper.querySelector('video');
        if (!video || wrapper.querySelector('.case-video-controls')) return;

        const controls = document.createElement('div');
        controls.className = 'case-video-controls';
        controls.innerHTML = `
            <button type="button" class="case-video-btn case-video-sound-btn" aria-label="Toggle video audio" title="Toggle Sound">
                <svg class="icon-unmuted" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>
                <svg class="icon-muted" viewBox="0 0 24 24" aria-hidden="true" style="display:none;"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.21.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>
                <span class="case-video-sound-label">Unmute</span>
            </button>
            <button type="button" class="case-video-btn case-video-play-btn" aria-label="Play or pause video" title="Play / Pause">
                <svg class="icon-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
                <svg class="icon-play" viewBox="0 0 24 24" aria-hidden="true" style="display:none;"><path d="M8 5v14l11-7z"/></svg>
            </button>
            <button type="button" class="case-video-btn case-video-fs-btn" aria-label="Toggle fullscreen" title="Fullscreen">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/></svg>
            </button>
        `;
        wrapper.appendChild(controls);

        const soundBtn = controls.querySelector('.case-video-sound-btn');
        const soundLabel = controls.querySelector('.case-video-sound-label');
        const iconUnmuted = soundBtn.querySelector('.icon-unmuted');
        const iconMuted = soundBtn.querySelector('.icon-muted');
        const playBtn = controls.querySelector('.case-video-play-btn');
        const iconPause = playBtn.querySelector('.icon-pause');
        const iconPlay = playBtn.querySelector('.icon-play');
        const fsBtn = controls.querySelector('.case-video-fs-btn');

        function syncControls() {
            const isMuted = video.muted || video.volume === 0;
            soundBtn.classList.toggle('is-muted', isMuted);
            soundBtn.setAttribute('aria-pressed', String(!isMuted));
            iconUnmuted.style.display = isMuted ? 'none' : '';
            iconMuted.style.display = isMuted ? '' : 'none';
            soundLabel.textContent = isMuted ? 'Unmute' : 'Sound On';

            const isPaused = video.paused;
            playBtn.setAttribute('aria-pressed', String(!isPaused));
            iconPause.style.display = isPaused ? 'none' : '';
            iconPlay.style.display = isPaused ? '' : 'none';
        }

        function enableAudioAndPlay() {
            tryingAutoUnmute = false;
            video.muted = false;
            if (video.volume === 0) video.volume = 1;
            const playPromise = video.play();
            if (playPromise !== undefined) {
                playPromise.then(syncControls).catch(() => {
                    syncControls();
                });
            } else {
                syncControls();
            }
        }

        let tryingAutoUnmute = true;

        soundBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            tryingAutoUnmute = false;
            if (video.muted || video.volume === 0) {
                enableAudioAndPlay();
            } else {
                video.muted = true;
                syncControls();
            }
        });

        playBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            tryingAutoUnmute = false;
            if (video.paused) {
                video.play().then(syncControls).catch(() => syncControls());
            } else {
                video.pause();
                syncControls();
            }
        });

        fsBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (document.fullscreenElement) {
                document.exitFullscreen();
            } else if (wrapper.requestFullscreen) {
                wrapper.requestFullscreen().catch(() => {
                    if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
                });
            } else if (video.webkitEnterFullscreen) {
                video.webkitEnterFullscreen();
            }
        });

        video.addEventListener('click', () => {
            tryingAutoUnmute = false;
            if (video.muted || video.volume === 0) {
                enableAudioAndPlay();
            } else if (video.paused) {
                video.play().then(syncControls).catch(() => syncControls());
            } else {
                video.pause();
                syncControls();
            }
        });

        video.addEventListener('volumechange', syncControls);
        video.addEventListener('play', syncControls);
        video.addEventListener('pause', () => {
            if (tryingAutoUnmute) {
                tryingAutoUnmute = false;
                video.muted = true;
                video.play().catch(() => {});
            }
            syncControls();
        });

        // Attempt unmuted autoplay; fall back to muted autoplay if browser blocks sound without gesture
        video.playsInline = true;
        video.muted = false;
        video.volume = 1;
        const initialPlay = video.play();
        if (initialPlay !== undefined) {
            initialPlay.then(() => {
                setTimeout(() => {
                    if (tryingAutoUnmute && video.paused) {
                        tryingAutoUnmute = false;
                        video.muted = true;
                        video.play().catch(() => {});
                    }
                    tryingAutoUnmute = false;
                    syncControls();
                }, 150);
            }).catch(() => {
                tryingAutoUnmute = false;
                video.muted = true;
                video.play().catch(() => {});
                syncControls();
            });
        } else {
            tryingAutoUnmute = false;
            syncControls();
        }
    });
});
