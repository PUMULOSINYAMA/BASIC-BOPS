// Basic Bops - The Ultimate White Girl Feels App
document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const songsContainer = document.getElementById('songs-container');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const totalTearsEl = document.getElementById('total-tears');
    const totalLattesEl = document.getElementById('total-lattes');
    
    // Load songs from JSON
    let songs = [];
    let currentFilter = 'all';
    
    // Fetch songs from JSON file
    fetch('songs.json')
        .then(response => response.json())
        .then(data => {
            songs = data;
            displaySongs(songs);
            updateStats();
        })
        .catch(error => {
            console.error('Error loading songs:', error);
            songsContainer.innerHTML = '<p class="error">Failed to load songs. Too many tears maybe?</p>';
        });
    
    // Display songs in the grid
    function displaySongs(songsToDisplay) {
        songsContainer.innerHTML = '';
        
        if (songsToDisplay.length === 0) {
            songsContainer.innerHTML = '<p class="no-songs">No bops found for this filter. Try not crying so hard?</p>';
            return;
        }
        
        songsToDisplay.forEach((song, index) => {
            const songCard = createSongCard(song, index + 1);
            songsContainer.appendChild(songCard);
        });
    }
    
    // Create individual song card
    function createSongCard(song, rank) {
        const card = document.createElement('div');
        card.className = 'song-card';
        card.dataset.tags = song.tags.join(' ');
        
        // Create tears indicator (tear emojis)
        let tearsIndicator = '';
        for (let i = 0; i < Math.min(song.tears, 10); i++) {
            tearsIndicator += '💧';
        }
        
        card.innerHTML = `
            <div class="song-header" style="background: linear-gradient(to right, ${song.color}, ${song.color}80)">
                <div class="song-rank">#${rank}</div>
                <h3 class="song-title">${song.title}</h3>
                <p class="song-artist">${song.artist}</p>
            </div>
            <div class="song-body">
                <div class="song-tags">
                    ${song.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
                <p class="song-desc">${song.description}</p>
                <div class="song-meta">
                    <div class="tears">
                        <i class="fas fa-tint"></i> ${tearsIndicator} (${song.tears}/10)
                    </div>
                    <div class="drink">
                        <i class="fas fa-mug-hot"></i> ${song.drink}
                    </div>
                </div>
                <p class="lyric">"${song.lyric}"</p>
            </div>
        `;
        
        // Add click effect
        card.addEventListener('click', function() {
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
            
            // Increment tears counter
            const currentTears = parseInt(totalTearsEl.textContent);
            totalTearsEl.textContent = currentTears + 1;
            
            // Play a subtle sound (optional - would need audio file)
            // new Audio('tear-drop.mp3').play();
        });
        
        return card;
    }
    
    // Filter songs by tag
    function filterSongs(filter) {
        currentFilter = filter;
        
        // Update active button
        filterButtons.forEach(btn => {
            if (btn.dataset.filter === filter) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
        
        // Filter songs
        let filteredSongs;
        if (filter === 'all') {
            filteredSongs = songs;
        } else {
            filteredSongs = songs.filter(song => 
                song.tags.includes(filter)
            );
        }
        
        displaySongs(filteredSongs);
    }
    
    // Add event listeners to filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.dataset.filter;
            filterSongs(filter);
        });
    });
    
    // Update stats (random fun numbers)
    function updateStats() {
        // Calculate total tears from all songs
        const totalTears = songs.reduce((sum, song) => sum + song.tears, 0);
        totalTearsEl.textContent = totalTears * 100; // Multiply for dramatic effect
        
        // Random latte count (because why not)
        totalLattesEl.textContent = Math.floor(totalTears * 3.7);
    }
    
    // Add some interactive fun
    document.addEventListener('click', function(e) {
        // Create a tear effect when clicking on certain elements
        if (e.target.classList.contains('stat') || 
            e.target.closest('.song-card') || 
            e.target.classList.contains('filter-btn')) {
            
            const tear = document.createElement('div');
            tear.innerHTML = '💧';
            tear.style.position = 'fixed';
            tear.style.fontSize = '24px';
            tear.style.left = `${e.clientX}px`;
            tear.style.top = `${e.clientY}px`;
            tear.style.zIndex = '9999';
            tear.style.pointerEvents = 'none';
            tear.style.animation = 'fall 1s linear forwards';
            
            document.body.appendChild(tear);
            
            // Remove tear after animation
            setTimeout(() => {
                document.body.removeChild(tear);
            }, 1000);
        }
    });
    
    // Add CSS for tear animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fall {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translateY(100px) rotate(20deg);
                opacity: 0;
            }
        }
        .error, .no-songs {
            text-align: center;
            padding: 40px;
            grid-column: 1 / -1;
            color: #666;
            font-size: 1.2rem;
        }
        .lyric {
            margin-top: 15px;
            font-style: italic;
            color: #777;
            border-left: 3px solid ${getComputedStyle(document.documentElement).getPropertyValue('--white-girl-pink')};
            padding-left: 15px;
            font-size: 0.9rem;
        }
    `;
    document.head.appendChild(style);
});