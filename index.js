function updateScore(team, increment) {
    let scoreEl = document.getElementById(team);
    scoreEl.textContent = parseInt(scoreEl.textContent) + increment;
}

function resetScores() {
    let homeScoreEl = document.getElementById("home-score");
    let guestScoreEl = document.getElementById("guest-score");
    homeScoreEl.textContent = 0;
    guestScoreEl.textContent = 0;
}