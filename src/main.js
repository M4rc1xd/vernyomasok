async function loadSite() {
  const container = document.getElementById("app");
  
  try {
    const response = await fetch("/test.json");
    if (!response.ok) {
      container.textContent = "Nincs Json.";
      return;
    }
    
    const existing = await response.json();
    existing.forEach((entry) => {
      const entryDiv = document.createElement("div");
      entryDiv.textContent = `Név: ${entry.fullName}, Vérnyomás: ${entry.bloodPressure}`;
      container.appendChild(entryDiv);
    });
  } catch (error) {
    container.textContent = "Nincs Json.";
  }
}

document.addEventListener("DOMContentLoaded", loadSite);
