/**
 * Hero Background — Angled Bento Video Wall (Zoomed Out 6x4)
 */
(function () {
    'use strict';

    const VIDEOS = [
        'assets/images/Video-10.mp4',
        'assets/images/Video-787.mp4',
        'assets/images/Video-734.mp4',
        'assets/images/Video-186.mp4',
        'assets/images/Video-558.mp4',
        'assets/images/Video-134.mp4',
        'assets/images/Video-46.mp4',
        'assets/images/Video-556.mp4',
        'assets/images/Video-286.mp4',
        'assets/images/Video-656.mp4',
        'assets/images/Video-269.mp4',
        'assets/images/Video-390.mp4',
        'assets/images/Video-706.mp4',
        'assets/images/Video-958.mp4',
        'assets/video/Video-807.mp4?v=807'
    ];

    const ACCENT_INDICES = new Set([2, 7, 11, 16, 21]);

    function makeVideoTile(src, isAccent) {
        const tile = document.createElement('div');
        tile.className = isAccent ? 'hero-wall-tile is-accent' : 'hero-wall-tile';
        const v = document.createElement('video');
        v.src = src;
        v.muted = true;
        v.loop = true;
        v.playsInline = true;
        v.autoplay = true;
        v.preload = 'auto';
        tile.appendChild(v);
        v.play().catch(() => {});
        return tile;
    }

    function init() {
        const heroBg = document.querySelector('.layer__dark .hero_bg') || document.querySelector('.hero_bg');
        const bgVideo = document.getElementById('hero-bg-video');
        if (!heroBg || !bgVideo) return;

        // Keep #hero-bg-video in DOM for app.bundle.js compatibility, but pause and hide it
        bgVideo.pause();
        bgVideo.style.setProperty('opacity', '0', 'important');
        bgVideo.style.display = 'none';

        const videoParent = bgVideo.parentElement || heroBg;
        const stage = document.createElement('div');
        stage.className = 'hero-preview-stage';

        const wall = document.createElement('div');
        wall.className = 'hero-bento-angled';

        const isMobile = window.innerWidth <= 768;
        const isTablet = window.innerWidth > 768 && window.innerWidth <= 991;
        const tileCount = isMobile ? 15 : isTablet ? 16 : 24;

        for (let i = 0; i < tileCount; i++) {
            const src = VIDEOS[i % VIDEOS.length];
            wall.appendChild(makeVideoTile(src, ACCENT_INDICES.has(i)));
        }

        const scrim = document.createElement('div');
        scrim.className = 'hero-preview-scrim';

        stage.appendChild(wall);
        stage.appendChild(scrim);
        videoParent.appendChild(stage);

        window.addEventListener('mousemove', (e) => {
            const mx = ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3);
            const my = ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3);
            wall.style.setProperty('--mx', mx);
            wall.style.setProperty('--my', my);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
