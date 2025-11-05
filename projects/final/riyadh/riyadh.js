function suggestByMood() {
    let mood = document.getElementById("mood").value;
    let suggestion = "";


    if (mood === "adventurous") {
        suggestion = " Hike at the Edge of the World!";
    } else if (mood === "chill") {
        suggestion = "Relax at a café in Diplomatic Quarter.";
    } else if (mood === "hungry") {
        suggestion = "Try Kabsah at a local spot.";
    } else if (mood === "social") {
        suggestion = "Go to Boulevard world!";
    } else if (mood === "curious") {
        suggestion = "Explore the National Museum of Saudi Arabia.";
    } else if (mood === "lazy") {
        suggestion = "Chill at home with mint tea.";
    } else {
        suggestion = "Pick a mood to get a suggestion!";
    }


    document.getElementById("moodResult").innerText = suggestion;
}


