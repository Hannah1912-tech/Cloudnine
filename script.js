function getAffirmation() {
    const mood = document.getElementById("moodSelect").value;
    const result = document.getElementById("result");

    const affirmations = {
        happy: [
            "Your happiness brings color to the world.",
            "Keep smiling. You are contagious ✨"
        ],
        sad: [
            "It’s okay to rest. Brighter days are coming.",
            "You are stronger than you think 🤍"
        ],
        motivation: [
            "You’ve got this. One small step at a time!",
            "Dream big. Work hard. Stay kind 💪"
        ]
    };

    if (mood && affirmations[mood]) {
        const list = affirmations[mood];
        const random = Math.floor(Math.random() * list.length);
        result.innerText = list[random];
    } else {
        result.innerText = "Select a mood first!";
    }
}
