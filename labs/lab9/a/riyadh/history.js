const events = [
    "1744: Diriyah becomes capital of the first Saudi state.",
    "1932: Saudi Arabia is founded; Riyadh is declared the capital.",
    "1970s–1990s: Rapid urban development and oil wealth expansion.",
    "2000s: Skyscrapers reshape the skyline (Kingdom Tower!).",
    "2020: Riyadh Season kicks off with global entertainment."
];

let index = 0;
document.addEventListener("DOMContentLoaded", ()=> {
    document.getElementById("historyEvent").innerText = events[index];
});

function next() {
    index = (index + 1) % events.length;
    document.getElementById("historyEvent").innerText = events[index];
}

function prev() {
    index = (index - 1 + events.length) % events.length;
    document.getElementById("historyEvent").innerText = events[index];
}
