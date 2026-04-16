// Smart Cinema Sync - Core Logic

const movies = [
    { id: 1, title: "Housefull 6", screen: 1, startTime: "10:00 AM", endTime: "12:45 PM", duration: 165 },
    { id: 2, title: "The Dark Knight", screen: 4, startTime: "11:15 AM", endTime: "2:00 PM", duration: 165 },
    { id: 3, title: "Oppenheimer", screen: 2, startTime: "09:30 AM", endTime: "12:30 PM", duration: 180 }
];

function updateTime() {
    const now = new Date();
    document.getElementById('current-time').textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function calculateProgress(startTimeStr, durationMinutes) {
    const now = new Date();
    const [time, modifier] = startTimeStr.split(' ');
    let [hours, minutes] = time.split(':');
    
    if (hours === '12') hours = '00';
    if (modifier === 'PM') hours = parseInt(hours, 10) + 12;
    
    const startTime = new Date();
    startTime.setHours(hours, minutes, 0);
    
    const elapsedMinutes = (now - startTime) / (1000 * 60);
    const progress = Math.min(Math.max((elapsedMinutes / durationMinutes) * 100, 0), 100);
    return progress;
}

function updateMovieProgress() {
    const movieList = document.getElementById('movie-list');
    movieList.innerHTML = '';
    
    movies.forEach(movie => {
        const progress = calculateProgress(movie.startTime, movie.duration);
        const statusText = progress >= 100 ? "Completed" : (progress <= 0 ? `Starts @ ${movie.startTime}` : `In Progress (${Math.round(progress)}%)`);
        
        const html = `
            <div class="movie-status">
                <div class="movie-header">
                    <span>${movie.title} - Screen ${movie.screen}</span>
                    <span class="text-muted">${statusText}</span>
                </div>
                <div class="progress-bar-container">
                    <div class="progress-bar-fill" style="width: ${progress}%;"></div>
                </div>
            </div>
        `;
        movieList.insertAdjacentHTML('beforeend', html);
    });
}

function simulateWaitTimes() {
    const facilities = [
        { id: 'food', label: 'Food Court' },
        { id: 'wash-m', label: 'Washroom (M)' },
        { id: 'wash-f', label: 'Washroom (F)' },
        { id: 'ticket', label: 'Ticket Counter' }
    ];

    facilities.forEach(facility => {
        // Randomly fluctuate wait times
        const baseWait = facility.id === 'food' ? 15 : 5;
        const fluctuation = Math.floor(Math.random() * 5) - 2;
        const currentWait = Math.max(0, baseWait + fluctuation);
        
        const waitEl = document.getElementById(`${facility.id}-wait`);
        const statusEl = document.getElementById(`${facility.id}-status`);
        
        if (waitEl && statusEl) {
            waitEl.textContent = `${currentWait}m`;
            
            if (currentWait < 5) {
                statusEl.className = 'status-badge status-low';
                statusEl.textContent = 'Low';
            } else if (currentWait < 15) {
                statusEl.className = 'status-badge status-med';
                statusEl.textContent = 'Moderate';
            } else {
                statusEl.className = 'status-badge status-high';
                statusEl.textContent = 'High';
            }
        }
    });

    // Smart Alert logic
    const foodWait = parseInt(document.getElementById('food-wait').textContent);
    const alertEl = document.getElementById('smart-alert');
    if (foodWait > 15) {
        alertEl.textContent = "Food court is currently busy. We recommend waiting 10 minutes for shorter queues.";
    } else {
        alertEl.textContent = "Great time to visit the food court! Wait times are currently under 15 minutes.";
    }
}

// Theme Toggle Logic
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const themeIcon = document.getElementById('theme-icon');

themeToggle.addEventListener('click', () => {
    const isLight = body.getAttribute('data-theme') === 'light';
    const newTheme = isLight ? 'dark' : 'light';
    body.setAttribute('data-theme', newTheme);
    
    // Update Icon
    themeIcon.setAttribute('data-lucide', isLight ? 'sun' : 'moon');
    lucide.createIcons();
});

// Initial Calls
updateTime();
updateMovieProgress();
simulateWaitTimes();

// Intervals
setInterval(updateTime, 1000);
setInterval(updateMovieProgress, 60000); // Update progress every minute
setInterval(simulateWaitTimes, 5000);   // Fluctuate wait times every 5 seconds for demo
