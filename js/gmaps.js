const showroomAddress = "1 Olagunsoye Oyinlola Crescent, Ikoyi, Lagos, Nigeria";
const mapFrame = document.querySelector("#map-canvas");
const addressInput = document.querySelector("#address");
const directionsForm = document.querySelector("#directions-form");
const directionsLink = document.querySelector("#directions-link");

function updateDirections(address = "") {
    const origin = address.trim();
    const destination = encodeURIComponent(showroomAddress);
    const mapQuery = encodeURIComponent(showroomAddress);

    mapFrame.src = `https://www.google.com/maps?q=${mapQuery}&output=embed`;
    directionsLink.href = origin
        ? `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${destination}&travelmode=driving`
        : `https://www.google.com/maps/dir/?api=1&destination=${destination}&travelmode=driving`;
    directionsLink.textContent = origin ? "Get directions from this address" : "Open showroom directions";
}

directionsForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const address = addressInput.value.trim();
    if (!address) {
        addressInput.focus();
        addressInput.setCustomValidity("Enter your starting address to get directions.");
        addressInput.reportValidity();
        return;
    }

    addressInput.setCustomValidity("");
    updateDirections(address);
});

addressInput?.addEventListener("input", () => addressInput.setCustomValidity(""));
updateDirections();
