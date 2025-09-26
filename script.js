document.addEventListener('DOMContentLoaded', () => {
    const matchesContainer = document.getElementById('matches-container');

    // Sample data for matches. In a real app, this would come from an API.
    const matchesData = [
        {
            league: 'Premier League',
            team1: 'Man United',
            team1Logo: 'https://via.placeholder.com/60/FF0000/FFFFFF?text=MU',
            team2: 'Liverpool',
            team2Logo: 'https://via.placeholder.com/60/00A36C/FFFFFF?text=LFC',
            time: '20:00',
            status: 'Not Started',
            watchLink: '#'
        },
        {
            league: 'La Liga',
            team1: 'Real Madrid',
            team1Logo: 'https://via.placeholder.com/60/FFFFFF/000000?text=RM',
            team2: 'Barcelona',
            team2Logo: 'https://via.placeholder.com/60/A50044/FFFFFF?text=FCB',
            score: '2 - 1',
            status: '75\'', // Represents 75th minute
            watchLink: '#'
        },
        {
            league: 'Champions League',
            team1: 'Bayern Munich',
            team1Logo: 'https://via.placeholder.com/60/DC143C/FFFFFF?text=BM',
            team2: 'PSG',
            team2Logo: 'https://via.placeholder.com/60/004171/FFFFFF?text=PSG',
            score: 'FT', // Represents Full Time
            status: 'Finished',
            watchLink: '#'
        },
        {
            league: 'Serie A',
            team1: 'AC Milan',
            team1Logo: 'https://via.placeholder.com/60/FB090B/FFFFFF?text=ACM',
            team2: 'Inter Milan',
            team2Logo: 'https://via.placeholder.com/60/010E80/FFFFFF?text=IM',
            time: '22:00',
            status: 'Not Started',
            watchLink: '#'
        }
    ];

    // Function to generate HTML for each match card
    function createMatchCard(match) {
        const scoreOrTime = match.score ? `<div class="match-score">${match.score}</div>` : `<div class="match-time">${match.time}</div>`;

        return `
            <div class="match-card">
                <div class="league">${match.league}</div>
                <div class="match-info">
                    <div class="team">
                        <img src="${match.team1Logo}" alt="${match.team1} Logo">
                        <span class="team-name">${match.team1}</span>
                    </div>
                    ${scoreOrTime}
                    <div class="team">
                        <img src="${match.team2Logo}" alt="${match.team2} Logo">
                        <span class="team-name">${match.team2}</span>
                    </div>
                </div>
                <div class="match-status">${match.status}</div>
                <a href="${match.watchLink}" class="watch-button">Watch Live</a>
            </div>
        `;
    }

    // Populate the container with match cards
    matchesData.forEach(match => {
        matchesContainer.innerHTML += createMatchCard(match);
    });