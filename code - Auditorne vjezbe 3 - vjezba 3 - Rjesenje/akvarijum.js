const aquarium = document.getElementById("aquarium");
const fishSelect = document.getElementById("fishSelect");
const decorSelect = document.getElementById("decorSelect");
const addFishBtn = document.getElementById("addFishBtn");
const addDecorBtn = document.getElementById("addDecorBtn");

function createTankItem(emoji, name, type, zone = "") {
    const item = document.createElement("div");
    item.className = `tank-item ${type}`;
    item.dataset.emoji = emoji;
    item.dataset.name = name;
    item.dataset.type = type;
    item.dataset.zone = zone;
    item.title = zone ? `${name} (Zona: ${zone})` : name;
    item.textContent = emoji;

    item.style.left = Math.floor(Math.random() * (aquarium.clientWidth - 90) + 20) + "px";
    if (type === "decor") {
        item.style.top = (aquarium.clientHeight - 105) + "px";
    } else {
        item.style.top = Math.floor(Math.random() * (aquarium.clientHeight - 160) + 30) + "px";
    }

    aquarium.appendChild(item);
}

addFishBtn.addEventListener("click", () => {
    const [emoji, name, zone] = fishSelect.value.split("|");
    createTankItem(emoji, name, "fish", zone);
});

addDecorBtn.addEventListener("click", () => {
    const [emoji, name] = decorSelect.value.split("|");
    createTankItem(emoji, name, "decor");
});