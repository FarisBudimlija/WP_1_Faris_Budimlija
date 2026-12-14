const aquarium = document.getElementById("aquarium");
const fishSelect = document.getElementById("fishSelect");
const decorSelect = document.getElementById("decorSelect");
const addFishBtn = document.getElementById("addFishBtn");
const addDecorBtn = document.getElementById("addDecorBtn");
const waterColor = document.getElementById("waterColor");
const feedBtn = document.getElementById("feedBtn");
const sortZonesBtn = document.getElementById("sortZonesBtn");
const saveLocalBtn = document.getElementById("saveLocalBtn");
const clearTankBtn = document.getElementById("clearTankBtn");
const savePngBtn = document.getElementById("savePngBtn");
const savePdfBtn = document.getElementById("savePdfBtn");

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

function createTankItem(emoji, name, type, zone = "", left = null, top = null) {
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

    if (left && top) {
        item.style.left = left;
        item.style.top = top;
    } else {
        item.style.left = Math.floor(Math.random() * (aquarium.clientWidth - 90) + 20) + "px";
        if (type === "decor") {
            item.style.top = (aquarium.clientHeight - 105) + "px";
        } else {
            item.style.top = Math.floor(Math.random() * (aquarium.clientHeight - 160) + 30) + "px";
        }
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

sortZonesBtn.addEventListener("click", () => {
    const fishes = aquarium.querySelectorAll(".tank-item.fish");
    const h = aquarium.clientHeight;
    fishes.forEach((fish) => {
        const zone = fish.dataset.zone;
        if (zone === "povrsina") {
            fish.style.top = Math.floor(Math.random() * (h * 0.2) + 20) + "px";
        } else if (zone === "sredina") {
            fish.style.top = Math.floor(Math.random() * (h * 0.25) + h * 0.35) + "px";
        } else if (zone === "dno") {
            fish.style.top = Math.floor(h - 130 - Math.random() * 40) + "px";
        }
    });
});

feedBtn.addEventListener("click", () => {
    for (let i = 0; i < 6; i++) {
        const food = document.createElement("div");
        food.className = "food-pellet";
        food.textContent = "•";
        food.style.color = "#f39c12";
        food.style.left = Math.floor(Math.random() * (aquarium.clientWidth - 40) + 20) + "px";
        aquarium.appendChild(food);
        setTimeout(() => food.remove(), 4000);
    }
});

setInterval(() => {
    const bubble = document.createElement("div");
    bubble.className = "bubble";
    bubble.style.left = Math.floor(Math.random() * (aquarium.clientWidth - 30) + 15) + "px";
    aquarium.appendChild(bubble);
    setTimeout(() => bubble.remove(), 5000);
}, 900);

saveLocalBtn.addEventListener("click", () => {
    const items = [];
    aquarium.querySelectorAll(".tank-item").forEach((el) => {
        items.push({
            emoji: el.dataset.emoji,
            name: el.dataset.name,
            type: el.dataset.type,
            zone: el.dataset.zone,
            left: el.style.left,
            top: el.style.top
        });
    });
    localStorage.setItem("aquariumItems", JSON.stringify(items));
    localStorage.setItem("aquariumColor", waterColor.value);
    alert("Akvarijum je sačuvan!");
});

clearTankBtn.addEventListener("click", () => {
    aquarium.querySelectorAll(".tank-item").forEach((el) => el.remove());
    localStorage.removeItem("aquariumItems");
});

window.addEventListener("DOMContentLoaded", () => {
    const savedColor = localStorage.getItem("aquariumColor");
    if (savedColor) {
        waterColor.value = savedColor;
        aquarium.style.background = `linear-gradient(to bottom, ${savedColor}aa 0%, ${savedColor} 100%)`;
    }
    const savedItems = localStorage.getItem("aquariumItems");
    if (savedItems) {
        JSON.parse(savedItems).forEach((item) => {
            createTankItem(item.emoji, item.name, item.type, item.zone, item.left, item.top);
        });
    }
});

savePngBtn.addEventListener("click", () => {
    html2canvas(aquarium).then((canvas) => {
        const link = document.createElement("a");
        link.download = "moj_akvarijum.png";
        link.href = canvas.toDataURL("image/png");
        link.click();
    });
});

savePdfBtn.addEventListener("click", () => {
    html2canvas(aquarium).then((canvas) => {
        const imgData = canvas.toDataURL("image/png");
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF("landscape", "px", [canvas.width, canvas.height]);
        pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);
        pdf.save("moj_akvarijum.pdf");
    });
});
const emailBtn = document.getElementById("emailBtn");
const emailModal = document.getElementById("emailModal");
const emailInput = document.getElementById("emailInput");
const emailSendBtn = document.getElementById("emailSendBtn");
const emailCancelBtn = document.getElementById("emailCancelBtn");

emailBtn.addEventListener("click", () => {
    emailInput.value = "";
    emailModal.style.display = "block";
    emailInput.focus();
});

emailCancelBtn.addEventListener("click", () => {
    emailModal.style.display = "none";
});

emailSendBtn.addEventListener("click", () => {
    const email = emailInput.value.trim();
    if (!email || !email.includes("@")) {
        alert("Unesite ispravnu e-mail adresu.");
        return;
    }
    const subject = "Interaktivni Akvarijum";
    const body = "Pozdrav,\n\nŠaljem Vam sadržaj sa stranice Interaktivni Akvarijum.\n\nLijep pozdrav!";
    window.location.href = "mailto:" + encodeURIComponent(email) + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    emailModal.style.display = "none";
});