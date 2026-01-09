const API_BASE = "http://localhost:4000";

const steps = Array.from(document.querySelectorAll(".wizard__step"));
const panels = Array.from(document.querySelectorAll(".wizard__panel"));
const nextButton = document.querySelector("[data-action=next]");
const prevButton = document.querySelector("[data-action=prev]");
const calculateButton = document.querySelector("[data-action=calculate]");
const statusText = document.querySelector("[data-status]");
const historyList = document.querySelector("[data-history]");

let currentStep = 0;

const summary = {
  a: document.querySelector("[data-summary=a]"),
  b: document.querySelector("[data-summary=b]"),
  operation: document.querySelector("[data-summary=operation]"),
  result: document.querySelector("[data-summary=result]"),
};

const operationLabels = {
  add: "Addieren",
  subtract: "Subtrahieren",
  multiply: "Multiplizieren",
  divide: "Dividieren",
};

const getFormValues = () => {
  const valueA = Number(document.querySelector("input[name=valueA]").value);
  const valueB = Number(document.querySelector("input[name=valueB]").value);
  const operation = document.querySelector("input[name=operation]:checked").value;
  return { valueA, valueB, operation };
};

const updateSummary = () => {
  const { valueA, valueB, operation } = getFormValues();
  summary.a.textContent = valueA;
  summary.b.textContent = valueB;
  summary.operation.textContent = operationLabels[operation];
};

const updateHistory = (entries) => {
  historyList.innerHTML = "";
  if (!entries.length) {
    const empty = document.createElement("li");
    empty.textContent = "Noch keine gespeicherten Berechnungen.";
    historyList.append(empty);
    return;
  }

  entries.forEach((entry) => {
    const item = document.createElement("li");
    item.textContent = `${entry.a} ${entry.symbol} ${entry.b} = ${entry.result}`;
    historyList.append(item);
  });
};

const loadHistory = async () => {
  try {
    const response = await fetch(`${API_BASE}/api/history`);
    const data = await response.json();
    updateHistory(data.history);
  } catch (error) {
    updateHistory([]);
  }
};

const setStep = (step) => {
  currentStep = Math.max(0, Math.min(step, panels.length - 1));
  panels.forEach((panel, index) => {
    panel.hidden = index !== currentStep;
  });
  steps.forEach((button, index) => {
    button.toggleAttribute("aria-current", index === currentStep);
  });
  prevButton.disabled = currentStep === 0;
  nextButton.disabled = currentStep === panels.length - 1;

  if (currentStep === panels.length - 1) {
    updateSummary();
    loadHistory();
  }
};

nextButton.addEventListener("click", () => {
  setStep(currentStep + 1);
});

prevButton.addEventListener("click", () => {
  setStep(currentStep - 1);
});

steps.forEach((button) => {
  button.addEventListener("click", () => {
    setStep(Number(button.dataset.step));
  });
});

calculateButton.addEventListener("click", async () => {
  const { valueA, valueB, operation } = getFormValues();
  statusText.textContent = "Berechnung läuft...";
  statusText.classList.remove("error");

  try {
    const response = await fetch(`${API_BASE}/api/calculate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ a: valueA, b: valueB, operation }),
    });

    if (!response.ok) {
      throw new Error("Berechnung fehlgeschlagen");
    }

    const data = await response.json();
    summary.result.textContent = data.result;
    statusText.textContent = "Ergebnis gespeichert.";
    loadHistory();
  } catch (error) {
    statusText.textContent = "Fehler beim Berechnen oder Speichern.";
    statusText.classList.add("error");
  }
});

setStep(0);
