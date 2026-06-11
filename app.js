// ===== NETFLIX CLONE APP =====

// DOM Ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});

const App = {
    init() {
        this.setupNavbar();
        this.setupMobileMenu();
        this.setupSearch();
        this.checkAuth();
        this.renderPage();
    },

    // Determine current page and render
    renderPage() {
        const page = this.getCurrentPage();
        switch (page) {
            case 'index':
            case '':
                this.renderHome();
                break;
            case 'tvshows':
                this.renderTVShows();
                break;
            case 'movies':
                this.renderMovies();
                break;
            case 'mylist':
                this.renderMyList();
                break;
            case 'details':
                this.renderDetails();
                break;
            case 'search':
                this.renderSearchResults();
                break;
            case 'login':
                this.renderLogin();
                break;
        }
    },

    getCurrentPage() {
        const path = window.location.pathname.split('/').pop().replace('.html', '');
        return path || 'index';
    },

    // ===== NAVBAR =====
    setupNavbar() {
        const navbar = document.querySelector('.navbar');
        if (!navbar) return;

        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // Update auth button
        this.updateAuthButton();
    },

    setupMobileMenu() {
        const toggle = document.querySelector('.mobile-toggle');
        const navLinks = document.querySelector('.nav-links');
        if (!toggle || !navLinks) return;

        toggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            toggle.classList.toggle('active');
        });
    },

    setupSearch() {
        const searchIcon = document.querySelector('.search-icon');
        const searchBar = document.querySelector('.search-bar');
        if (!searchIcon || !searchBar) return;

        searchIcon.addEventListener('click', () => {
            searchBar.classList.toggle('active');
            if (searchBar.classList.contains('active')) {
                searchBar.querySelector('input').focus();
            }
        });

        const searchInput = searchBar.querySelector('input');
        if (searchInput) {
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' && searchInput.value.trim()) {
                    window.location.href = `search.html?q=${encodeURIComponent(searchInput.value.trim())}`;
                }
            });
        }
    },

    checkAuth() {
        const page = this.getCurrentPage();
        const protectedPages = ['mylist'];
        if (protectedPages.includes(page) && !UserData.isLoggedIn()) {
            window.location.href = 'login.html';
        }
    },

    updateAuthButton() {
        const authBtn = document.querySelector('.auth-btn');
        if (!authBtn) return;

        if (UserData.isLoggedIn()) {
            const user = UserData.getUser();
            authBtn.innerHTML = `<img src="${user.avatar}" alt="Profile" class="profile-img">`;
            authBtn.onclick = () => {
                if (confirm('Sign out?')) {
                    UserData.logout();
                    window.location.href = 'index.html';
                }
            };
        } else {
            authBtn.innerHTML = 'Sign In';
            authBtn.href = 'login.html';
        }
    },

    // ===== HOME PAGE =====
    renderHome() {
        this.renderHero();
        this.renderRow('trending-row', 'Trending Now', MovieDB.getTrending());
        this.renderRow('popular-row', 'Popular on Netflix', MovieDB.getTopRated());
        this.renderRow('new-row', 'New Releases', MovieDB.getNewReleases());
        this.renderRow('action-row', 'Action & Adventure', MovieDB.getByGenre('Action'));
        this.renderRow('scifi-row', 'Sci-Fi & Fantasy', MovieDB.getByGenre('Sci-Fi'));
        this.renderTopTen();
        this.renderContinueWatching();
    },

    renderHero() {
        const heroContainer = document.querySelector('.hero-content');
        if (!heroContainer) return;

        const featured = MovieDB.getTrending()[Math.floor(Math.random() * MovieDB.getTrending().length)];
        const heroBackground = document.querySelector('.hero-background img');
        if (heroBackground) heroBackground.src = featured.backdrop;

        heroContainer.innerHTML = `
            <span class="hero-badge"><span class="badge-n">N</span> ${featured.type === 'series' ? 'SERIES' : 'FILM'}</span>
            <h1 class="hero-title">${featured.title}</h1>
            <p class="hero-description">${featured.description}</p>
            <div class="hero-buttons">
                <button class="btn btn-play" onclick="App.playMovie(${featured.id})">
                    <i class="fas fa-play"></i> Play
                </button>
                <button class="btn btn-info" onclick="App.showDetails(${featured.id})">
                    <i class="fas fa-info-circle"></i> More Info
                </button>
            </div>
        `;
    },

    renderRow(containerId, title, movies) {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = `
            <h2 class="row-title">${title}</h2>
            <div class="row-cards">
                ${movies.map(movie => this.createCard(movie)).join('')}
            </div>
        `;
    },

    renderTopTen() {
        const container = document.getElementById('top-ten-row');
        if (!container) return;

        const topTen = MovieDB.getTopTen();
        container.innerHTML = `
            <h2 class="row-title">Top 10 in Your Country Today</h2>
            <div class="row-cards top-ten">
                ${topTen.map(movie => `
                    <div class="card top-ten-card" onclick="App.showDetails(${movie.id})">
                        <span class="top-ten-number">${movie.topTen}</span>
                        <img src="${movie.poster}" alt="${movie.title}" loading="lazy">
                    </div>
                `).join('')}
            </div>
        `;
    },

    renderContinueWatching() {
        const container = document.getElementById('continue-row');
        if (!container) return;

        const history = UserData.getHistory();
        if (history.length === 0) {
            container.style.display = 'none';
            return;
        }

        const movies = history.map(h => {
            const movie = MovieDB.getById(h.id);
            return movie ? { ...movie, progress: h.progress } : null;
        }).filter(Boolean);

        container.innerHTML = `
            <h2 class="row-title">Continue Watching</h2>
            <div class="row-cards">
                ${movies.map(movie => `
                    <div class="card continue-card" onclick="App.showDetails(${movie.id})">
                        <img src="${movie.image}" alt="${movie.title}" loading="lazy">
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${movie.progress}%"></div>
                        </div>
                        <div class="card-overlay">
                            <div class="card-info">
                                <p class="card-title">${movie.title}</p>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    },

    createCard(movie) {
        const inList = UserData.isInMyList(movie.id);
        return `
            <div class="card" data-id="${movie.id}">
                <img src="${movie.image}" alt="${movie.title}" loading="lazy">
                <div class="card-overlay">
                    <div class="card-info">
                        <div class="card-buttons">
                            <button class="card-btn play-btn" onclick="App.playMovie(${movie.id})" title="Play">
                                <i class="fas fa-play"></i>
                            </button>
                            <button class="card-btn list-btn ${inList ? 'in-list' : ''}" onclick="App.toggleMyList(event, ${movie.id})" title="${inList ? 'Remove from List' : 'Add to List'}">
                                <i class="fas ${inList ? 'fa-check' : 'fa-plus'}"></i>
                            </button>
                            <button class="card-btn" onclick="App.rateMovie(${movie.id})" title="Rate">
                                <i class="fas fa-thumbs-up"></i>
                            </button>
                            <button class="card-btn info-btn" onclick="App.showDetails(${movie.id})" title="More Info">
                                <i class="fas fa-chevron-down"></i>
                            </button>
                        </div>
                        <p class="card-title">${movie.title}</p>
                        <div class="card-meta-row">
                            <span class="card-match">${Math.floor(85 + Math.random() * 14)}% Match</span>
                            <span class="card-maturity">${movie.maturity}</span>
                            <span class="card-duration">${movie.duration}</span>
                        </div>
                        <div class="card-genres">${movie.genre.slice(0, 3).join(' • ')}</div>
                    </div>
                </div>
            </div>
        `;
    },

    // ===== TV SHOWS PAGE =====
    renderTVShows() {
        const container = document.getElementById('content-grid');
        if (!container) return;

        const shows = MovieDB.getByType('series');
        this.renderFilteredContent(container, shows, 'TV Shows');
    },

    // ===== MOVIES PAGE =====
    renderMovies() {
        const container = document.getElementById('content-grid');
        if (!container) return;

        const movies = MovieDB.getByType('movie');
        this.renderFilteredContent(container, movies, 'Movies');
    },

    renderFilteredContent(container, items, title) {
        // Genre filter
        const genreFilter = document.getElementById('genre-filter');
        if (genreFilter) {
            genreFilter.innerHTML = `
                <option value="all">All Genres</option>
                ${MovieDB.genres.map(g => `<option value="${g}">${g}</option>`).join('')}
            `;
            genreFilter.addEventListener('change', () => {
                const genre = genreFilter.value;
                const filtered = genre === 'all' ? items : items.filter(m => m.genre.includes(genre));
                this.renderGrid(container, filtered);
            });
        }

        this.renderGrid(container, items);
    },

    renderGrid(container, items) {
        container.innerHTML = items.map(movie => this.createCard(movie)).join('');
    },

    // ===== MY LIST PAGE =====
    renderMyList() {
        const container = document.getElementById('mylist-grid');
        if (!container) return;

        const listIds = UserData.getMyList();
        if (listIds.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-plus-circle"></i>
                    <h3>Your list is empty</h3>
                    <p>Add movies and TV shows to your list to watch them later.</p>
                    <a href="index.html" class="btn btn-play">Browse Content</a>
                </div>
            `;
            return;
        }

        const movies = listIds.map(id => MovieDB.getById(id)).filter(Boolean);
        container.innerHTML = movies.map(movie => this.createCard(movie)).join('');
    },

    // ===== DETAILS PAGE =====
    renderDetails() {
        const params = new URLSearchParams(window.location.search);
        const id = params.get('id');
        if (!id) { window.location.href = 'index.html'; return; }

        const movie = MovieDB.getById(id);
        if (!movie) { window.location.href = 'index.html'; return; }

        // Add to history
        UserData.addToHistory(movie.id, Math.floor(Math.random() * 60));

        const container = document.getElementById('details-container');
        if (!container) return;

        const inList = UserData.isInMyList(movie.id);
        const userRating = UserData.getMovieRating(movie.id);
        const similar = MovieDB.getSimilar(movie.id);

        container.innerHTML = `
            <div class="details-hero" style="background-image: url('${movie.backdrop}')">
                <div class="details-overlay"></div>
                <div class="details-hero-content">
                    <h1>${movie.title}</h1>
                    <div class="details-actions">
                        <button class="btn btn-play" onclick="App.playMovie(${movie.id})">
                            <i class="fas fa-play"></i> Play
                        </button>
                        <button class="btn-circle ${inList ? 'in-list' : ''}" onclick="App.toggleMyList(event, ${movie.id})" id="detail-list-btn">
                            <i class="fas ${inList ? 'fa-check' : 'fa-plus'}"></i>
                        </button>
                        <button class="btn-circle ${userRating === 'like' ? 'rated' : ''}" onclick="App.rateMovie(${movie.id})">
                            <i class="fas fa-thumbs-up"></i>
                        </button>
                    </div>
                </div>
            </div>
            <div class="details-body">
                <div class="details-main">
                    <div class="details-meta">
                        <span class="match-score">${Math.floor(85 + Math.random() * 14)}% Match</span>
                        <span class="year">${movie.year}</span>
                        <span class="maturity-badge">${movie.maturity}</span>
                        <span class="duration">${movie.type === 'series' ? movie.seasons + ' Season' + (movie.seasons > 1 ? 's' : '') : movie.duration}</span>
                        <span class="quality-badge">HD</span>
                    </div>
                    <p class="details-description">${movie.description}</p>
                </div>
                <div class="details-sidebar">
                    <p><span class="label">Cast:</span> ${movie.cast.join(', ')}</p>
                    <p><span class="label">Genres:</span> ${movie.genre.join(', ')}</p>
                    <p><span class="label">Rating:</span> ${movie.rating}/10</p>
                    ${movie.type === 'series' ? `<p><span class="label">Episodes:</span> ${movie.episodes}</p>` : ''}
                </div>
            </div>
            <div class="details-similar">
                <h2>More Like This</h2>
                <div class="similar-grid">
                    ${similar.map(m => `
                        <div class="similar-card" onclick="window.location.href='details.html?id=${m.id}'">
                            <img src="${m.image}" alt="${m.title}" loading="lazy">
                            <div class="similar-info">
                                <div class="similar-meta">
                                    <span class="match-score">${Math.floor(80 + Math.random() * 18)}% Match</span>
                                    <span class="maturity-badge">${m.maturity}</span>
                                </div>
                                <p class="similar-title">${m.title}</p>
                                <p class="similar-desc">${m.description.substring(0, 100)}...</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },

    // ===== SEARCH PAGE =====
    renderSearchResults() {
        const params = new URLSearchParams(window.location.search);
        const query = params.get('q') || '';
        const container = document.getElementById('search-results');
        const searchInput = document.getElementById('search-page-input');

        if (searchInput) {
            searchInput.value = query;
            searchInput.addEventListener('input', debounce((e) => {
                const results = MovieDB.search(e.target.value);
                this.displaySearchResults(container, results, e.target.value);
            }, 300));
        }

        if (query) {
            const results = MovieDB.search(query);
            this.displaySearchResults(container, results, query);
        }
    },

    displaySearchResults(container, results, query) {
        if (!container) return;

        if (results.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-search"></i>
                    <h3>No results found for "${query}"</h3>
                    <p>Try different keywords or browse our categories.</p>
                </div>
            `;
            return;
        }

        container.innerHTML = `
            <p class="results-count">${results.length} result${results.length !== 1 ? 's' : ''} for "${query}"</p>
            <div class="search-grid">
                ${results.map(movie => this.createCard(movie)).join('')}
            </div>
        `;
    },

    // ===== LOGIN PAGE =====
    renderLogin() {
        const form = document.getElementById('login-form');
        if (!form) return;

        if (UserData.isLoggedIn()) {
            window.location.href = 'index.html';
            return;
        }

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            if (email && password) {
                UserData.login(email, password);
                const redirect = new URLSearchParams(window.location.search).get('redirect') || 'index.html';
                window.location.href = redirect;
            }
        });
    },

    // ===== ACTIONS =====
    playMovie(id) {
        UserData.addToHistory(id, Math.floor(Math.random() * 80));
        const movie = MovieDB.getById(id);
        this.showNotification(`Now playing: ${movie.title}`);
    },

    showDetails(id) {
        window.location.href = `details.html?id=${id}`;
    },

    toggleMyList(event, id) {
        event.stopPropagation();
        const inList = UserData.isInMyList(id);

        if (inList) {
            UserData.removeFromMyList(id);
            this.showNotification('Removed from My List');
        } else {
            UserData.addToMyList(id);
            this.showNotification('Added to My List');
        }

        // Update UI
        const btn = event.currentTarget;
        btn.classList.toggle('in-list');
        const icon = btn.querySelector('i');
        icon.className = inList ? 'fas fa-plus' : 'fas fa-check';

        // Re-render my list page if on it
        if (this.getCurrentPage() === 'mylist') {
            this.renderMyList();
        }
    },

    rateMovie(id) {
        const current = UserData.getMovieRating(id);
        const newRating = current === 'like' ? null : 'like';
        UserData.rateMovie(id, newRating);
        const movie = MovieDB.getById(id);
        this.showNotification(newRating ? `You liked ${movie.title}` : 'Rating removed');
    },

    // ===== MODAL =====
    showModal(id) {
        const movie = MovieDB.getById(id);
        if (!movie) return;

        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content">
                <button class="modal-close" onclick="App.closeModal()"><i class="fas fa-times"></i></button>
                <div class="modal-hero" style="background-image: url('${movie.backdrop}')">
                    <div class="modal-hero-overlay"></div>
                    <div class="modal-hero-content">
                        <h2>${movie.title}</h2>
                        <div class="modal-buttons">
                            <button class="btn btn-play" onclick="App.playMovie(${movie.id})"><i class="fas fa-play"></i> Play</button>
                            <button class="btn-circle" onclick="App.toggleMyList(event, ${movie.id})"><i class="fas ${UserData.isInMyList(movie.id) ? 'fa-check' : 'fa-plus'}"></i></button>
                        </div>
                    </div>
                </div>
                <div class="modal-body">
                    <div class="modal-meta">
                        <span class="match-score">${Math.floor(85 + Math.random() * 14)}% Match</span>
                        <span>${movie.year}</span>
                        <span class="maturity-badge">${movie.maturity}</span>
                        <span>${movie.duration}</span>
                    </div>
                    <p>${movie.description}</p>
                    <p class="modal-cast"><strong>Cast:</strong> ${movie.cast.join(', ')}</p>
                    <p class="modal-genres"><strong>Genres:</strong> ${movie.genre.join(', ')}</p>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';
        setTimeout(() => modal.classList.add('active'), 10);
    },

    closeModal() {
        const modal = document.querySelector('.modal-overlay');
        if (modal) {
            modal.classList.remove('active');
            setTimeout(() => {
                modal.remove();
                document.body.style.overflow = '';
            }, 300);
        }
    },

    // ===== NOTIFICATIONS =====
    showNotification(message) {
        const existing = document.querySelector('.notification');
        if (existing) existing.remove();

        const notif = document.createElement('div');
        notif.className = 'notification';
        notif.textContent = message;
        document.body.appendChild(notif);

        setTimeout(() => notif.classList.add('show'), 10);
        setTimeout(() => {
            notif.classList.remove('show');
            setTimeout(() => notif.remove(), 300);
        }, 3000);
    }
};

// ===== UTILITY FUNCTIONS =====
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}
