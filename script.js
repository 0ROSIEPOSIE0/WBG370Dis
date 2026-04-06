$(document).ready(function () {
    let score = 0;
    let timeLeft = 10;
    let maxScore = 20; // Progress bar fills at 20 clicks

    let timer = setInterval(function () {
        timeLeft--;
        $("#timer").text("Time Left: " + timeLeft);

        if (timeLeft <= 0) {
            clearInterval(timer);
            $("#score-btn").prop("disabled", true).text("Game Over");
        }
    }, 1000);

    $("#score-btn").click(function () {
        score++;
        $("#score-display").text("Score: " + score);

        // Update progress bar
        let progress = (score / maxScore) * 100;
        if (progress > 100) progress = 100;
        $("#progress-bar").css("width", progress + "%");
    });
});
