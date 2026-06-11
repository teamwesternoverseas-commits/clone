// ===== NETFLIX CLONE DATABASE =====
const MovieDB = {
    movies: [
        {
            id: 1,
            title: "Stranger Things",
            description: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl.",
            genre: ["Sci-Fi", "Horror", "Drama"],
            year: 2016,
            rating: 8.7,
            duration: "50m per ep",
            type: "series",
            seasons: 4,
            episodes: 34,
            cast: ["Millie Bobby Brown", "Finn Wolfhard", "Winona Ryder", "David Harbour"],
            maturity: "TV-14",
            image: "https://picsum.photos/seed/stranger/400/225",
            poster: "https://picsum.photos/seed/stranger/300/450",
            backdrop: "https://picsum.photos/seed/strangerbg/1920/1080",
            trending: true,
            topTen: 1
        },
        {
            id: 2,
            title: "The Witcher",
            description: "Geralt of Rivia, a solitary monster hunter, struggles to find his place in a world where people often prove more wicked than beasts.",
            genre: ["Fantasy", "Action", "Adventure"],
            year: 2019,
            rating: 8.2,
            duration: "60m per ep",
            type: "series",
            seasons: 3,
            episodes: 24,
            cast: ["Henry Cavill", "Anya Chalotra", "Freya Allan"],
            maturity: "TV-MA",
            image: "https://picsum.photos/seed/witcher/400/225",
            poster: "https://picsum.photos/seed/witcher/300/450",
            backdrop: "https://picsum.photos/seed/witcherbg/1920/1080",
            trending: true,
            topTen: 3
        },
        {
            id: 3,
            title: "Inception",
            description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
            genre: ["Sci-Fi", "Action", "Thriller"],
            year: 2010,
            rating: 8.8,
            duration: "2h 28m",
            type: "movie",
            cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page", "Tom Hardy"],
            maturity: "PG-13",
            image: "https://picsum.photos/seed/inception/400/225",
            poster: "https://picsum.photos/seed/inception/300/450",
            backdrop: "https://picsum.photos/seed/inceptionbg/1920/1080",
            trending: true,
            topTen: 2
        },
        {
            id: 4,
            title: "Breaking Bad",
            description: "A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine to secure his family's future.",
            genre: ["Crime", "Drama", "Thriller"],
            year: 2008,
            rating: 9.5,
            duration: "49m per ep",
            type: "series",
            seasons: 5,
            episodes: 62,
            cast: ["Bryan Cranston", "Aaron Paul", "Anna Gunn", "Dean Norris"],
            maturity: "TV-MA",
            image: "https://picsum.photos/seed/breaking/400/225",
            poster: "https://picsum.photos/seed/breaking/300/450",
            backdrop: "https://picsum.photos/seed/breakingbg/1920/1080",
            trending: false,
            topTen: 4
        },
        {
            id: 5,
            title: "Interstellar",
            description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival as Earth becomes uninhabitable.",
            genre: ["Sci-Fi", "Adventure", "Drama"],
            year: 2014,
            rating: 8.6,
            duration: "2h 49m",
            type: "movie",
            cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain", "Michael Caine"],
            maturity: "PG-13",
            image: "https://picsum.photos/seed/interstellar/400/225",
            poster: "https://picsum.photos/seed/interstellar/300/450",
            backdrop: "https://picsum.photos/seed/interstellarbg/1920/1080",
            trending: true,
            topTen: 5
        },
        {
            id: 6,
            title: "Money Heist",
            description: "An unusual group of robbers attempt to carry out the most perfect robbery in Spanish history - stealing 2.4 billion euros from the Royal Mint of Spain.",
            genre: ["Crime", "Thriller", "Drama"],
            year: 2017,
            rating: 8.3,
            duration: "45m per ep",
            type: "series",
            seasons: 5,
            episodes: 41,
            cast: ["Álvaro Morte", "Úrsula Corberó", "Itziar Ituño"],
            maturity: "TV-MA",
            image: "https://picsum.photos/seed/heist/400/225",
            poster: "https://picsum.photos/seed/heist/300/450",
            backdrop: "https://picsum.photos/seed/heistbg/1920/1080",
            trending: true,
            topTen: 6
        },
        {
            id: 7,
            title: "The Dark Knight",
            description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests.",
            genre: ["Action", "Crime", "Drama"],
            year: 2008,
            rating: 9.0,
            duration: "2h 32m",
            type: "movie",
            cast: ["Christian Bale", "Heath Ledger", "Aaron Eckhart", "Gary Oldman"],
            maturity: "PG-13",
            image: "https://picsum.photos/seed/darkknight/400/225",
            poster: "https://picsum.photos/seed/darkknight/300/450",
            backdrop: "https://picsum.photos/seed/darkknightbg/1920/1080",
            trending: false,
            topTen: 7
        },
        {
            id: 8,
            title: "Squid Game",
            description: "Hundreds of cash-strapped players accept a strange invitation to compete in children's games for a tempting prize, but the stakes are deadly.",
            genre: ["Thriller", "Drama", "Action"],
            year: 2021,
            rating: 8.0,
            duration: "55m per ep",
            type: "series",
            seasons: 2,
            episodes: 16,
            cast: ["Lee Jung-jae", "Park Hae-soo", "Wi Ha-joon"],
            maturity: "TV-MA",
            image: "https://picsum.photos/seed/squid/400/225",
            poster: "https://picsum.photos/seed/squid/300/450",
            backdrop: "https://picsum.photos/seed/squidbg/1920/1080",
            trending: true,
            topTen: 8
        },
        {
            id: 9,
            title: "Dune",
            description: "A noble family becomes embroiled in a war for control over the galaxy's most valuable asset while its heir becomes troubled by visions of a dark future.",
            genre: ["Sci-Fi", "Adventure", "Drama"],
            year: 2021,
            rating: 8.0,
            duration: "2h 35m",
            type: "movie",
            cast: ["Timothée Chalamet", "Rebecca Ferguson", "Zendaya", "Oscar Isaac"],
            maturity: "PG-13",
            image: "https://picsum.photos/seed/dune/400/225",
            poster: "https://picsum.photos/seed/dune/300/450",
            backdrop: "https://picsum.photos/seed/dunebg/1920/1080",
            trending: true,
            topTen: 9
        },
        {
            id: 10,
            title: "Wednesday",
            description: "Follows Wednesday Addams' years as a student at Nevermore Academy, where she attempts to master her emerging psychic ability.",
            genre: ["Comedy", "Fantasy", "Mystery"],
            year: 2022,
            rating: 8.1,
            duration: "45m per ep",
            type: "series",
            seasons: 1,
            episodes: 8,
            cast: ["Jenna Ortega", "Gwendoline Christie", "Riki Lindhome"],
            maturity: "TV-14",
            image: "https://picsum.photos/seed/wednesday/400/225",
            poster: "https://picsum.photos/seed/wednesday/300/450",
            backdrop: "https://picsum.photos/seed/wednesdaybg/1920/1080",
            trending: true,
            topTen: 10
        },
        {
            id: 11,
            title: "The Shawshank Redemption",
            description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
            genre: ["Drama"],
            year: 1994,
            rating: 9.3,
            duration: "2h 22m",
            type: "movie",
            cast: ["Tim Robbins", "Morgan Freeman", "Bob Gunton"],
            maturity: "R",
            image: "https://picsum.photos/seed/shawshank/400/225",
            poster: "https://picsum.photos/seed/shawshank/300/450",
            backdrop: "https://picsum.photos/seed/shawshankbg/1920/1080",
            trending: false,
            topTen: null
        },
        {
            id: 12,
            title: "Peaky Blinders",
            description: "A gangster family epic set in 1900s England, centering on a gang who sew razor blades in the peaks of their caps.",
            genre: ["Crime", "Drama"],
            year: 2013,
            rating: 8.8,
            duration: "60m per ep",
            type: "series",
            seasons: 6,
            episodes: 36,
            cast: ["Cillian Murphy", "Paul Anderson", "Helen McCrory"],
            maturity: "TV-MA",
            image: "https://picsum.photos/seed/peaky/400/225",
            poster: "https://picsum.photos/seed/peaky/300/450",
            backdrop: "https://picsum.photos/seed/peakybg/1920/1080",
            trending: false,
            topTen: null
        },
        {
            id: 13,
            title: "Oppenheimer",
            description: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.",
            genre: ["Drama", "History", "Thriller"],
            year: 2023,
            rating: 8.4,
            duration: "3h 0m",
            type: "movie",
            cast: ["Cillian Murphy", "Emily Blunt", "Matt Damon", "Robert Downey Jr."],
            maturity: "R",
            image: "https://picsum.photos/seed/oppenheimer/400/225",
            poster: "https://picsum.photos/seed/oppenheimer/300/450",
            backdrop: "https://picsum.photos/seed/oppenheimerbg/1920/1080",
            trending: true,
            topTen: null
        },
        {
            id: 14,
            title: "The Crown",
            description: "Follows the political rivalries and romance of Queen Elizabeth II's reign and the events that shaped the second half of the twentieth century.",
            genre: ["Drama", "History"],
            year: 2016,
            rating: 8.6,
            duration: "58m per ep",
            type: "series",
            seasons: 6,
            episodes: 60,
            cast: ["Claire Foy", "Olivia Colman", "Imelda Staunton"],
            maturity: "TV-MA",
            image: "https://picsum.photos/seed/crown/400/225",
            poster: "https://picsum.photos/seed/crown/300/450",
            backdrop: "https://picsum.photos/seed/crownbg/1920/1080",
            trending: false,
            topTen: null
        },
        {
            id: 15,
            title: "Parasite",
            description: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
            genre: ["Thriller", "Drama", "Comedy"],
            year: 2019,
            rating: 8.5,
            duration: "2h 12m",
            type: "movie",
            cast: ["Song Kang-ho", "Lee Sun-kyun", "Cho Yeo-jeong", "Choi Woo-shik"],
            maturity: "R",
            image: "https://picsum.photos/seed/parasite/400/225",
            poster: "https://picsum.photos/seed/parasite/300/450",
            backdrop: "https://picsum.photos/seed/parasitebg/1920/1080",
            trending: false,
            topTen: null
        },
        {
            id: 16,
            title: "Dark",
            description: "A family saga with a supernatural twist, set in a German town where the disappearance of two young children exposes relationships among four families.",
            genre: ["Sci-Fi", "Thriller", "Mystery"],
            year: 2017,
            rating: 8.8,
            duration: "52m per ep",
            type: "series",
            seasons: 3,
            episodes: 26,
            cast: ["Louis Hofmann", "Oliver Masucci", "Jördis Triebel"],
            maturity: "TV-MA",
            image: "https://picsum.photos/seed/dark/400/225",
            poster: "https://picsum.photos/seed/dark/300/450",
            backdrop: "https://picsum.photos/seed/darkbg/1920/1080",
            trending: false,
            topTen: null
        },
        {
            id: 17,
            title: "The Matrix",
            description: "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
            genre: ["Sci-Fi", "Action"],
            year: 1999,
            rating: 8.7,
            duration: "2h 16m",
            type: "movie",
            cast: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss"],
            maturity: "R",
            image: "https://picsum.photos/seed/matrix/400/225",
            poster: "https://picsum.photos/seed/matrix/300/450",
            backdrop: "https://picsum.photos/seed/matrixbg/1920/1080",
            trending: false,
            topTen: null
        },
        {
            id: 18,
            title: "Narcos",
            description: "A chronicled look at the criminal exploits of Colombian drug lord Pablo Escobar, as well as the many other drug kingpins who plagued the country.",
            genre: ["Crime", "Drama", "Thriller"],
            year: 2015,
            rating: 8.8,
            duration: "49m per ep",
            type: "series",
            seasons: 3,
            episodes: 30,
            cast: ["Wagner Moura", "Boyd Holbrook", "Pedro Pascal"],
            maturity: "TV-MA",
            image: "https://picsum.photos/seed/narcos/400/225",
            poster: "https://picsum.photos/seed/narcos/300/450",
            backdrop: "https://picsum.photos/seed/narcosbg/1920/1080",
            trending: false,
            topTen: null
        },
        {
            id: 19,
            title: "Spider-Man: No Way Home",
            description: "With Spider-Man's identity now revealed, Peter asks Doctor Strange for help. When a spell goes wrong, dangerous foes from other worlds appear.",
            genre: ["Action", "Adventure", "Fantasy"],
            year: 2021,
            rating: 8.2,
            duration: "2h 28m",
            type: "movie",
            cast: ["Tom Holland", "Zendaya", "Benedict Cumberbatch", "Tobey Maguire"],
            maturity: "PG-13",
            image: "https://picsum.photos/seed/spiderman/400/225",
            poster: "https://picsum.photos/seed/spiderman/300/450",
            backdrop: "https://picsum.photos/seed/spidermanbg/1920/1080",
            trending: true,
            topTen: null
        },
        {
            id: 20,
            title: "Ozark",
            description: "A financial adviser drags his family from Chicago to the Missouri Ozarks, where he must launder money to appease a drug boss.",
            genre: ["Crime", "Drama", "Thriller"],
            year: 2017,
            rating: 8.5,
            duration: "60m per ep",
            type: "series",
            seasons: 4,
            episodes: 44,
            cast: ["Jason Bateman", "Laura Linney", "Julia Garner"],
            maturity: "TV-MA",
            image: "https://picsum.photos/seed/ozark/400/225",
            poster: "https://picsum.photos/seed/ozark/300/450",
            backdrop: "https://picsum.photos/seed/ozarkbg/1920/1080",
            trending: false,
            topTen: null
        },
        {
            id: 21,
            title: "Avatar: The Way of Water",
            description: "Jake Sully lives with his newfound family formed on the extrasolar moon Pandora. When a familiar threat returns, Jake must work with Neytiri to protect their home.",
            genre: ["Sci-Fi", "Action", "Adventure"],
            year: 2022,
            rating: 7.6,
            duration: "3h 12m",
            type: "movie",
            cast: ["Sam Worthington", "Zoe Saldana", "Sigourney Weaver"],
            maturity: "PG-13",
            image: "https://picsum.photos/seed/avatar2/400/225",
            poster: "https://picsum.photos/seed/avatar2/300/450",
            backdrop: "https://picsum.photos/seed/avatar2bg/1920/1080",
            trending: true,
            topTen: null
        },
        {
            id: 22,
            title: "The Queen's Gambit",
            description: "Orphaned at the tender age of nine, prodigious introvert Beth Harmon discovers and masters the game of chess in 1960s USA.",
            genre: ["Drama"],
            year: 2020,
            rating: 8.6,
            duration: "55m per ep",
            type: "series",
            seasons: 1,
            episodes: 7,
            cast: ["Anya Taylor-Joy", "Bill Camp", "Thomas Brodie-Sangster"],
            maturity: "TV-MA",
            image: "https://picsum.photos/seed/queens/400/225",
            poster: "https://picsum.photos/seed/queens/300/450",
            backdrop: "https://picsum.photos/seed/queensbg/1920/1080",
            trending: false,
            topTen: null
        },
        {
            id: 23,
            title: "John Wick: Chapter 4",
            description: "John Wick uncovers a path to defeating The High Table. But before he can earn his freedom, Wick must face off against a new enemy.",
            genre: ["Action", "Crime", "Thriller"],
            year: 2023,
            rating: 7.7,
            duration: "2h 49m",
            type: "movie",
            cast: ["Keanu Reeves", "Donnie Yen", "Bill Skarsgård", "Ian McShane"],
            maturity: "R",
            image: "https://picsum.photos/seed/johnwick4/400/225",
            poster: "https://picsum.photos/seed/johnwick4/300/450",
            backdrop: "https://picsum.photos/seed/johnwick4bg/1920/1080",
            trending: true,
            topTen: null
        },
        {
            id: 24,
            title: "Black Mirror",
            description: "An anthology series exploring a twisted, high-tech multiverse where humanity's greatest innovations and darkest instincts collide.",
            genre: ["Sci-Fi", "Thriller", "Drama"],
            year: 2011,
            rating: 8.8,
            duration: "50m per ep",
            type: "series",
            seasons: 6,
            episodes: 27,
            cast: ["Daniel Kaluuya", "Bryce Dallas Howard", "Jon Hamm"],
            maturity: "TV-MA",
            image: "https://picsum.photos/seed/blackmirror/400/225",
            poster: "https://picsum.photos/seed/blackmirror/300/450",
            backdrop: "https://picsum.photos/seed/blackmirrorbg/1920/1080",
            trending: false,
            topTen: null
        },
        {
            id: 25,
            title: "Everything Everywhere All at Once",
            description: "An aging Chinese immigrant is swept up in an insane adventure where she alone can save the world by exploring other universes.",
            genre: ["Action", "Adventure", "Comedy"],
            year: 2022,
            rating: 7.8,
            duration: "2h 19m",
            type: "movie",
            cast: ["Michelle Yeoh", "Stephanie Hsu", "Ke Huy Quan", "Jamie Lee Curtis"],
            maturity: "R",
            image: "https://picsum.photos/seed/everything/400/225",
            poster: "https://picsum.photos/seed/everything/300/450",
            backdrop: "https://picsum.photos/seed/everythingbg/1920/1080",
            trending: false,
            topTen: null
        },
        {
            id: 26,
            title: "The Last of Us",
            description: "After a global pandemic destroys civilization, a hardened survivor takes charge of a 14-year-old girl who may be humanity's last hope.",
            genre: ["Drama", "Action", "Adventure"],
            year: 2023,
            rating: 8.8,
            duration: "55m per ep",
            type: "series",
            seasons: 2,
            episodes: 16,
            cast: ["Pedro Pascal", "Bella Ramsey", "Anna Torv"],
            maturity: "TV-MA",
            image: "https://picsum.photos/seed/lastofus/400/225",
            poster: "https://picsum.photos/seed/lastofus/300/450",
            backdrop: "https://picsum.photos/seed/lastofusbg/1920/1080",
            trending: true,
            topTen: null
        },
        {
            id: 27,
            title: "Gladiator",
            description: "A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery.",
            genre: ["Action", "Adventure", "Drama"],
            year: 2000,
            rating: 8.5,
            duration: "2h 35m",
            type: "movie",
            cast: ["Russell Crowe", "Joaquin Phoenix", "Connie Nielsen"],
            maturity: "R",
            image: "https://picsum.photos/seed/gladiator/400/225",
            poster: "https://picsum.photos/seed/gladiator/300/450",
            backdrop: "https://picsum.photos/seed/gladiatorbg/1920/1080",
            trending: false,
            topTen: null
        },
        {
            id: 28,
            title: "Arcane",
            description: "Set in utopian Piltover and the oppressed underground of Zaun, the story follows the origins of two iconic League champions and the power that will tear them apart.",
            genre: ["Animation", "Action", "Adventure"],
            year: 2021,
            rating: 9.0,
            duration: "40m per ep",
            type: "series",
            seasons: 2,
            episodes: 18,
            cast: ["Hailee Steinfeld", "Ella Purnell", "Kevin Alejandro"],
            maturity: "TV-14",
            image: "https://picsum.photos/seed/arcane/400/225",
            poster: "https://picsum.photos/seed/arcane/300/450",
            backdrop: "https://picsum.photos/seed/arcanebg/1920/1080",
            trending: true,
            topTen: null
        },
        {
            id: 29,
            title: "Fight Club",
            description: "An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into much more.",
            genre: ["Drama", "Thriller"],
            year: 1999,
            rating: 8.8,
            duration: "2h 19m",
            type: "movie",
            cast: ["Brad Pitt", "Edward Norton", "Helena Bonham Carter"],
            maturity: "R",
            image: "https://picsum.photos/seed/fightclub/400/225",
            poster: "https://picsum.photos/seed/fightclub/300/450",
            backdrop: "https://picsum.photos/seed/fightclubbg/1920/1080",
            trending: false,
            topTen: null
        },
        {
            id: 30,
            title: "Succession",
            description: "The Roy family is known for controlling the biggest media and entertainment company in the world. However, their world changes when their father steps down.",
            genre: ["Drama"],
            year: 2018,
            rating: 8.8,
            duration: "60m per ep",
            type: "series",
            seasons: 4,
            episodes: 39,
            cast: ["Jeremy Strong", "Sarah Snook", "Kieran Culkin", "Brian Cox"],
            maturity: "TV-MA",
            image: "https://picsum.photos/seed/succession/400/225",
            poster: "https://picsum.photos/seed/succession/300/450",
            backdrop: "https://picsum.photos/seed/successionbg/1920/1080",
            trending: false,
            topTen: null
        },
        {
            id: 31,
            title: "Top Gun: Maverick",
            description: "After thirty years of service, Pete Mitchell is where he belongs, pushing the envelope as a courageous test pilot and dodging advancement in rank.",
            genre: ["Action", "Drama"],
            year: 2022,
            rating: 8.2,
            duration: "2h 10m",
            type: "movie",
            cast: ["Tom Cruise", "Miles Teller", "Jennifer Connelly", "Jon Hamm"],
            maturity: "PG-13",
            image: "https://picsum.photos/seed/topgun/400/225",
            poster: "https://picsum.photos/seed/topgun/300/450",
            backdrop: "https://picsum.photos/seed/topgunbg/1920/1080",
            trending: true,
            topTen: null
        },
        {
            id: 32,
            title: "House of the Dragon",
            description: "The story of the Targaryen civil war that took place about 200 years before events portrayed in Game of Thrones.",
            genre: ["Fantasy", "Drama", "Action"],
            year: 2022,
            rating: 8.4,
            duration: "60m per ep",
            type: "series",
            seasons: 2,
            episodes: 18,
            cast: ["Paddy Considine", "Matt Smith", "Emma D'Arcy"],
            maturity: "TV-MA",
            image: "https://picsum.photos/seed/hotd/400/225",
            poster: "https://picsum.photos/seed/hotd/300/450",
            backdrop: "https://picsum.photos/seed/hotdbg/1920/1080",
            trending: true,
            topTen: null
        }
    ],

    genres: ["Action", "Adventure", "Animation", "Comedy", "Crime", "Drama", "Fantasy", "History", "Horror", "Mystery", "Sci-Fi", "Thriller"],

    // Query functions
    getAll() {
        return this.movies;
    },

    getById(id) {
        return this.movies.find(m => m.id === parseInt(id));
    },

    getByType(type) {
        return this.movies.filter(m => m.type === type);
    },

    getByGenre(genre) {
        return this.movies.filter(m => m.genre.includes(genre));
    },

    getTrending() {
        return this.movies.filter(m => m.trending);
    },

    getTopTen() {
        return this.movies.filter(m => m.topTen !== null).sort((a, b) => a.topTen - b.topTen);
    },

    getTopRated() {
        return [...this.movies].sort((a, b) => b.rating - a.rating).slice(0, 10);
    },

    getNewReleases() {
        return [...this.movies].sort((a, b) => b.year - a.year).slice(0, 10);
    },

    search(query) {
        const q = query.toLowerCase();
        return this.movies.filter(m =>
            m.title.toLowerCase().includes(q) ||
            m.description.toLowerCase().includes(q) ||
            m.genre.some(g => g.toLowerCase().includes(q)) ||
            m.cast.some(c => c.toLowerCase().includes(q))
        );
    },

    getRandom(count = 6) {
        const shuffled = [...this.movies].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, count);
    },

    getSimilar(id) {
        const movie = this.getById(id);
        if (!movie) return [];
        return this.movies.filter(m =>
            m.id !== movie.id && m.genre.some(g => movie.genre.includes(g))
        ).slice(0, 6);
    }
};

// ===== USER DATA MANAGEMENT =====
const UserData = {
    getUser() {
        return JSON.parse(localStorage.getItem('netflix_user')) || null;
    },

    login(email, password) {
        const user = { email, name: email.split('@')[0], avatar: 'https://i.pravatar.cc/32?img=3', loggedIn: true };
        localStorage.setItem('netflix_user', JSON.stringify(user));
        return user;
    },

    logout() {
        localStorage.removeItem('netflix_user');
    },

    isLoggedIn() {
        const user = this.getUser();
        return user && user.loggedIn;
    },

    // My List
    getMyList() {
        return JSON.parse(localStorage.getItem('netflix_mylist')) || [];
    },

    addToMyList(movieId) {
        const list = this.getMyList();
        if (!list.includes(movieId)) {
            list.push(movieId);
            localStorage.setItem('netflix_mylist', JSON.stringify(list));
        }
        return list;
    },

    removeFromMyList(movieId) {
        let list = this.getMyList();
        list = list.filter(id => id !== movieId);
        localStorage.setItem('netflix_mylist', JSON.stringify(list));
        return list;
    },

    isInMyList(movieId) {
        return this.getMyList().includes(movieId);
    },

    // Watch History
    getHistory() {
        return JSON.parse(localStorage.getItem('netflix_history')) || [];
    },

    addToHistory(movieId, progress = 0) {
        let history = this.getHistory();
        history = history.filter(h => h.id !== movieId);
        history.unshift({ id: movieId, progress, timestamp: Date.now() });
        if (history.length > 20) history = history.slice(0, 20);
        localStorage.setItem('netflix_history', JSON.stringify(history));
        return history;
    },

    // Ratings
    getRatings() {
        return JSON.parse(localStorage.getItem('netflix_ratings')) || {};
    },

    rateMovie(movieId, rating) {
        const ratings = this.getRatings();
        ratings[movieId] = rating;
        localStorage.setItem('netflix_ratings', JSON.stringify(ratings));
        return ratings;
    },

    getMovieRating(movieId) {
        return this.getRatings()[movieId] || null;
    }
};
