const aquarium = document.getElementById("aquarium");
const fishSelect = document.getElementById("fishSelect");
const decorSelect = document.getElementById("decorSelect");
const addFishBtn = document.getElementById("addFishBtn");
const addDecorBtn = document.getElementById("addDecorBtn");
const waterColor = document.getElementById("waterColor");
const clearTankBtn = document.getElementById("clearTankBtn");

function makeDraggable(el) {
    let offsetX = 0, offsetY = 0, dragging = false;

    el.addEventListener("mousedown", (e) => {
        if (e.target.classList.contains("remove-btn")) return;
        dragging = true;
        offsetX = e.clientX - el.offsetLeft;
        offsetY = e.clientY - el.offsetTop;
        el.style.zIndex = 50;
    });

    document.addEventListener("mousemove", (e) => {
        if (!dragging) return;
        let x = e.clientX - offsetX;
        let y = e.clientY - offsetY;

        x = Math.max(0, Math.min(x, aquarium.clientWidth - el.offsetWidth));
        y = Math.max(0, Math.min(y, aquarium.clientHeight - el.offsetHeight));

        el.style.left = x + "px";
        el.style.top = y + "px";
    });

    document.addEventListener("mouseup", () => {
        if (dragging) {
            dragging = false;
            el.style.zIndex = 5;
        }
    });
}

function createTankItem(emoji, name, type, zone = "") {
    const item = document.createElement("div");
    item.className = `tank-item ${type}`;
    item.dataset.emoji = emoji;
    item.dataset.name = name;
    item.dataset.type = type;
    item.dataset.zone = zone;
    item.title = zone ? `${name} (Zona: ${zone})` : name;
    item.textContent = emoji;

    const delBtn = document.createElement("button");
    delBtn.className = "remove-btn";
    delBtn.textContent = "×";
    delBtn.addEventListener("click", () => item.remove());
    item.appendChild(delBtn);

    item.style.left = Math.floor(Math.random() * (aquarium.clientWidth - 90) + 20) + "px";
    if (type === "decor") {
        item.style.top = (aquarium.clientHeight - 105) + "px";
    } else {
        item.style.top = Math.floor(Math.random() * (aquarium.clientHeight - 160) + 30) + "px";
    }

    makeDraggable(item);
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

waterColor.addEventListener("input", () => {
    const hex = waterColor.value;
    aquarium.style.background = `linear-gradient(to bottom, ${hex}aa 0%, ${hex} 100%)`;
});

clearTankBtn.addEventListener("click", () => {
    aquarium.querySelectorAll(".tank-item").forEach((el) => el.remove());
});