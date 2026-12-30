const calculatorForm = document.querySelector("#tile-calculator-form");
const calculateButton = document.querySelector("#calc");
const estimatePanel = document.querySelector(".solution");
const errorMessage = document.querySelector("#calc-error");
const tileCountsBody = document.querySelector("#tile-counts");
const inputIds = ["lengthInFeet", "lengthInInches", "widthInFeet", "widthInInches"];
const tileSizes = [
    { label: "12 × 12 in", width: 12, height: 12 },
    { label: "12 × 24 in", width: 12, height: 24 },
    { label: "18 × 18 in", width: 18, height: 18 },
    { label: "24 × 24 in", width: 24, height: 24 }
];

function measure(feetId, inchesId) {
    const feet = Number(document.querySelector(`#${feetId}`).value || 0);
    const inches = Number(document.querySelector(`#${inchesId}`).value || 0);
    return feet + inches / 12;
}

function calculate() {
    errorMessage.textContent = "";
    const values = inputIds.map((id) => Number(document.querySelector(`#${id}`).value || 0));
    if (values.some((value) => !Number.isFinite(value) || value < 0)) {
        errorMessage.textContent = "Use zero or a positive number for each measurement.";
        return;
    }
    if (values[1] >= 12 || values[3] >= 12) {
        errorMessage.textContent = "Enter inches as a number from 0 up to, but not including, 12.";
        return;
    }

    const length = measure("lengthInFeet", "lengthInInches");
    const width = measure("widthInFeet", "widthInInches");
    if (length <= 0 || width <= 0) {
        errorMessage.textContent = "Enter a length and width greater than zero.";
        return;
    }

    const area = length * width;
    const extra = area * 0.1;
    const coveredArea = area + extra;
    document.querySelector("#sqft").value = area.toFixed(2);
    document.querySelector("#xtra").value = extra.toFixed(2);
    document.querySelector("#totalsqft").value = coveredArea.toFixed(2);

    tileCountsBody.replaceChildren(...tileSizes.map((size) => {
        const row = document.createElement("tr");
        const label = document.createElement("td");
        const count = document.createElement("td");
        label.textContent = size.label;
        count.textContent = Math.ceil(coveredArea * 144 / (size.width * size.height)).toLocaleString();
        row.append(label, count);
        return row;
    }));
    estimatePanel.style.display = "block";
}

function resetCalculator() {
    estimatePanel.style.display = "none";
    errorMessage.textContent = "";
    tileCountsBody.innerHTML = "<tr><td>12 × 12 in</td><td>—</td></tr>";
}

calculateButton?.addEventListener("click", calculate);
calculatorForm?.addEventListener("reset", () => window.setTimeout(resetCalculator));
