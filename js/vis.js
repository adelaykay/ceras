const scenes = {
    livingroom: {
        title: "Living room",
        image: "images/livingroom/livingroom_default.webp",
        items: [
            ["green_check", "Classic green", "Soft green · polished"],
            ["brown_granite", "Brown granite", "Warm brown · stone look"],
            ["black_granite", "Black granite", "Deep charcoal · stone look"],
            ["stripewood", "Stripewood", "Natural wood · linear grain"],
            ["blue_granite", "Blue granite", "Cool blue · stone look"]
        ]
    },
    kitchen: {
        title: "Kitchen",
        image: "images/kitchen/kitchen_default.webp",
        items: [
            ["green_check", "Classic green", "Soft green · polished"],
            ["brown_granite", "Brown granite", "Warm brown · stone look"],
            ["black_granite", "Black granite", "Deep charcoal · stone look"],
            ["stripewood", "Stripewood", "Natural wood · linear grain"],
            ["blue_granite", "Blue granite", "Cool blue · stone look"],
            ["gray_granite", "Grey granite", "Quiet grey · stone look"]
        ]
    },
    onwall: {
        title: "Feature wall",
        image: "images/onwall/onwall_default.webp",
        items: [
            ["amadeus_white", "Amadeus white", "Bright white · marble look"],
            ["black_granite", "Black granite", "Deep charcoal · stone look"],
            ["blue_fantasy", "Blue fantasy", "Blue · expressive veining"],
            ["blue_granite", "Blue granite", "Cool blue · stone look"],
            ["brown_granite", "Brown granite", "Warm brown · stone look"],
            ["bruno_pelle", "Bruno pelle", "Warm neutral · textured"],
            ["caravaggio", "Caravaggio", "Light stone · marble look"],
            ["fusion_chiaro", "Fusion chiaro", "Soft cream · stone look"],
            ["green_check", "Classic green", "Soft green · polished"],
            ["stripewood", "Stripewood", "Natural wood · linear grain"]
        ]
    }
};

const intro = document.querySelector("#intro");
const workspace = document.querySelector("#workspace");
const productList = document.querySelector("#product-list");
const roomImage = document.querySelector("#room-image");
const roomPreview = document.querySelector("#room-preview");
const sceneTitle = document.querySelector("#scene-title");
const currentProduct = document.querySelector("#current-product");
let activeScene = "livingroom";

function selectProduct(key, name, button) {
    const scene = scenes[activeScene];
    productList.querySelectorAll(".product-option").forEach((option) => {
        option.classList.remove("selected");
        option.setAttribute("aria-pressed", "false");
    });
    button.classList.add("selected");
    button.setAttribute("aria-pressed", "true");
    currentProduct.textContent = name;

    if (activeScene === "onwall") {
        roomImage.src = scene.image;
        roomPreview.style.setProperty("--tile-pattern", `url("images/onwall/${key}.webp")`);
        roomPreview.classList.add("wall-preview");
    } else {
        roomPreview.classList.remove("wall-preview");
        roomImage.src = `images/${activeScene}/${activeScene}_${key}.webp`;
    }
    roomImage.alt = `${scene.title} preview with ${name} tiles`;
}

function openScene(key) {
    const scene = scenes[key];
    if (!scene) return;
    activeScene = key;
    intro.hidden = true;
    workspace.hidden = false;
    sceneTitle.textContent = scene.title;
    roomPreview.classList.toggle("wall-preview", key === "onwall");
    roomPreview.style.setProperty("--tile-pattern", 'url("images/onwall/stripewood.webp")');
    roomImage.src = scene.image;
    roomImage.alt = `${scene.title} tile preview`;
    productList.replaceChildren();
    document.querySelector("#product-count").textContent = `${scene.items.length} finishes`;

    scene.items.forEach(([keyName, name, detail], index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = `product-option${index === 0 ? " selected" : ""}`;
        button.setAttribute("role", "listitem");
        button.setAttribute("aria-pressed", index === 0 ? "true" : "false");
        const imagePath = `images/${key}/${keyName}.webp`;
        button.innerHTML = `<img src="${imagePath}" alt="" loading="lazy"><span class="product-meta"><strong>${name}</strong><small>${detail}</small></span><span class="selection-mark" aria-hidden="true">✓</span>`;
        button.addEventListener("click", () => selectProduct(keyName, name, button));
        productList.append(button);
        if (index === 0) selectProduct(keyName, name, button);
    });
}

document.querySelectorAll("[data-scene]").forEach((button) => {
    button.addEventListener("click", () => openScene(button.dataset.scene));
});
document.querySelector("#back-button").addEventListener("click", () => {
    workspace.hidden = true;
    intro.hidden = false;
});
