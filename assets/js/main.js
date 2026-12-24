document.addEventListener('DOMContentLoaded', () => {
    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    // ==========================================
    // Interactive Media Queue Switching (Cinema & YouTube Player)
    // ==========================================
    const queueItems = document.querySelectorAll('.queue-item');
    const mainThumb = document.getElementById('mainVideoThumb');
    const playOverlay = document.getElementById('playOverlay');
    const ytPlayer = document.getElementById('ytPlayer');

    function playVideo(videoId) {
        if (!ytPlayer || !videoId) return;

        ytPlayer.src = `https://www.youtube.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;

        if (mainThumb) mainThumb.style.display = 'none';
        if (playOverlay) playOverlay.style.display = 'none';
        ytPlayer.style.display = 'block';
    }

    function activateQueueItem(item) {
        queueItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        playVideo(item.getAttribute('data-video-id'));
    }

    queueItems.forEach(item => {
        item.addEventListener('click', () => activateQueueItem(item));
        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                activateQueueItem(item);
            }
        });
    });

    if (playOverlay) {
        const triggerActive = () => {
            const activeItem = document.querySelector('.queue-item.active');
            if (activeItem) {
                playVideo(activeItem.getAttribute('data-video-id'));
            }
        };
        playOverlay.addEventListener('click', triggerActive);
        playOverlay.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                triggerActive();
            }
        });
    }

    // ==========================================
    // Dynamic Technical Library Loading & Search
    // ==========================================
    let articles = [];
    const libraryGrid = document.getElementById('libraryGrid');
    const searchInput = document.getElementById('searchInput');
    const filterChips = document.querySelectorAll('#filterChips .chip');

    if (libraryGrid) {
        fetch('articles.json')
            .then(res => res.json())
            .then(data => {
                articles = data;
                renderArticles('all', '');
            })
            .catch(err => {
                console.error('Error loading technical library index:', err);
                libraryGrid.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; color: var(--neon-purple); font-family: var(--font-display);">Error loading library. Please refresh the page.</p>`;
            });

        if (searchInput) {
            searchInput.addEventListener('input', () => {
                const activeChip = document.querySelector('#filterChips .chip.active');
                const category = activeChip ? activeChip.getAttribute('data-category') : 'all';
                renderArticles(category, searchInput.value);
            });
        }

        filterChips.forEach(chip => {
            chip.addEventListener('click', () => {
                filterChips.forEach(c => c.classList.remove('active'));
                chip.classList.add('active');
                const category = chip.getAttribute('data-category');
                renderArticles(category, searchInput ? searchInput.value : '');
            });
        });
    }

    function renderArticles(category, searchString) {
        if (!libraryGrid) return;

        const searchLower = searchString.toLowerCase().trim();
        const searchTerms = searchLower.split(/\s+/).filter(Boolean);

        const filtered = articles.filter(art => {
            const matchesCategory = (category === 'all' || art.category === category);
            const tags = Array.isArray(art.tags) ? art.tags : [];

            const matchesSearch = searchTerms.length === 0 || searchTerms.every(term =>
                art.title.toLowerCase().includes(term) ||
                art.excerpt.toLowerCase().includes(term) ||
                art.category.toLowerCase().includes(term) ||
                tags.some(tag => tag.toLowerCase().includes(term))
            );

            return matchesCategory && matchesSearch;
        });

        if (filtered.length === 0) {
            libraryGrid.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; color: var(--text-muted); font-family: var(--font-display); padding: 60px 0;">No articles match your query.</p>`;
            return;
        }

        libraryGrid.innerHTML = filtered.map((art, idx) => {
            const url = escapeHtml(art.url);
            const image = escapeHtml(art.image);
            const title = escapeHtml(art.title);
            const publishDate = escapeHtml(art.publishDate);
            const readTime = escapeHtml(art.readTime);
            const excerpt = escapeHtml(art.excerpt);
            const cat = escapeHtml(art.category);

            return `
                <a href="${url}" style="text-decoration: none; color: inherit; opacity: 0; transform: translateY(15px); animation: fadeInUp 0.4s ease forwards ${idx * 0.04}s;">
                    <div class="article-card">
                        <img class="article-image" src="${image}" alt="${title}" loading="lazy" decoding="async">
                        <div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 8px; display: flex; justify-content: space-between;">
                            <span>📅 ${publishDate}</span>
                            <span>⏱️ ${readTime}</span>
                        </div>
                        <h3 style="margin-bottom: 8px; font-family: var(--font-display); font-size: 1.15rem; line-height: 1.4; color: var(--text-main);">${title}</h3>
                        <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 16px; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; line-height: 1.5;">
                            ${excerpt}
                        </p>
                        <div class="article-meta">
                            <span class="badge" style="background: rgba(34, 211, 238, 0.1); color: var(--neon-cyan); border: 1px solid rgba(34, 211, 238, 0.2); font-size: 0.75rem; text-transform: uppercase;">${cat}</span>
                            <span style="font-size: 0.8rem; color: var(--neon-purple); font-weight: 700; font-family: var(--font-display); display: flex; align-items: center; gap: 4px;">
                                Read &rarr;
                            </span>
                        </div>
                    </div>
                </a>
            `;
        }).join('');
    }
});
