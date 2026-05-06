let players = {
    open: [],
    middle: [],
    setter: [],
    libero: [],
    opposite: []
};

function updateMiddleLabel() {
    const count = document.getElementById('middleCountPerTeam').value;
    document.getElementById('middleLabel').innerText = `Middle Blockers (${count} per team)`;
}

function addPlayer(role) {
    const input = document.getElementById(`${role}Input`);
    const name = input.value.trim();
    if (name) {
        players[role].push(name);
        input.value = "";
        renderPlayers();
    }
}

document.querySelectorAll('input[type="text"]').forEach(input => {
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const role = e.target.id.replace('Input', '');
            addPlayer(role);
        }
    });
});

function removePlayer(role, index) {
    players[role].splice(index, 1);
    renderPlayers();
}

function renderPlayers() {
    for (let role in players) {
        const listDiv = document.getElementById(`${role}List`);
        listDiv.innerHTML = players[role].map((name, index) => `
            <div class="player-chip">
                ${name} <span onclick="removePlayer('${role}', ${index})">×</span>
            </div>
        `).join('');
    }
}

document.getElementById('shuffleBtn').addEventListener('click', function() {
    let numTeams = parseInt(document.getElementById('teamCount').value);
    let middleCountNeeded = parseInt(document.getElementById('middleCountPerTeam').value);
    let errorMessages = [];

    const requirements = [
        { key: 'open', label: 'Open Spikers', count: numTeams * 2 },
        { key: 'middle', label: 'Middle Blockers', count: numTeams * middleCountNeeded },
        { key: 'setter', label: 'Setters', count: numTeams },
        { key: 'libero', label: 'Liberos', count: numTeams },
        { key: 'opposite', label: 'Opposite Hitters', count: numTeams }
    ];

    requirements.forEach(req => {
        let currentCount = players[req.key].length;
        if (currentCount < req.count) {
            errorMessages.push(`Add ${req.count - currentCount} more ${req.label}`);
        }
    });

    if (errorMessages.length > 0) {
        alert("Cannot generate teams. Please:\n\n• " + errorMessages.join('\n• '));
        return; 
    }

    let pool = {
        open: [...players.open].sort(() => Math.random() - 0.5),
        middle: [...players.middle].sort(() => Math.random() - 0.5),
        setter: [...players.setter].sort(() => Math.random() - 0.5),
        libero: [...players.libero].sort(() => Math.random() - 0.5),
        opposite: [...players.opposite].sort(() => Math.random() - 0.5)
    };

    let teams = [];
    for (let i = 0; i < numTeams; i++) {
        let teamMiddles = [];
        for(let m = 0; m < middleCountNeeded; m++) {
            teamMiddles.push(pool.middle.pop());
        }

        teams.push({
            name: `TEAM ${i + 1}`,
            open: [pool.open.pop(), pool.open.pop()],
            middle: teamMiddles.join(' & '),
            setter: pool.setter.pop(),
            libero: pool.libero.pop(),
            opposite: pool.opposite.pop()
        });
    }
    displayResults(teams);
});

function displayResults(teams) {
    const res = document.getElementById('results');
    res.innerHTML = `<div class="results-grid"></div>`;
    const grid = res.querySelector('.results-grid');

    teams.forEach(t => {
        grid.innerHTML += `
            <div class="team-card">
                <div class="team-header">${t.name}</div>
                <div class="role-row"><span class="role-label">Open Spikers</span> <span class="player-name">${t.open.join(' & ')}</span></div>
                <div class="role-row"><span class="role-label">Middle</span> <span class="player-name">${t.middle}</span></div>
                <div class="role-row"><span class="role-label">Setter</span> <span class="player-name">${t.setter}</span></div>
                <div class="role-row"><span class="role-label">Libero</span> <span class="player-name">${t.libero}</span></div>
                <div class="role-row"><span class="role-label">Opposite</span> <span class="player-name">${t.opposite}</span></div>
            </div>`;
    });
}