const $ = (selector) => document.querySelector(selector);

const $$ = (selector) => [
  ...document.querySelectorAll(selector)
];

// MAP NOTIFICATION
function showMapToast(message) {
  const toast = $("#mapToast");

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showMapToast.timer);

  showMapToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 1900);
}

// SIDEBAR NAVIGATION
$$(".nav-link").forEach(link => {
  link.addEventListener("click", () => {

    $$(".nav-link").forEach(item => {
      item.classList.remove("active");
    });

    link.classList.add("active");

    $("#sidebar").classList.remove("open");
  });
});

// MOBILE MENU
$("#menuToggle").addEventListener("click", () => {
  $("#sidebar").classList.toggle("open");
});

// MAP LAYERS
$$(".map-tab").forEach(tab => {

  tab.addEventListener("click", () => {

    $$(".map-tab").forEach(item => {
      item.classList.remove("active");
    });

    tab.classList.add("active");

    const layer = tab.dataset.layer;

    const messages = {
      zones: "Showing flood impact zones",
      shelters: "Shelter locations highlighted",
      hospitals: "Medical facilities highlighted",
      water: "Water-level layer selected (demo)"
    };

    showMapToast(messages[layer]);

    $$(".map-marker").forEach(marker => {

      if (layer === "zones") {
        marker.style.opacity = "1";
      }

      else if (layer === "shelters") {
        marker.style.opacity =
          marker.classList.contains("shelter") ? "1" : ".16";
      }

      else if (layer === "hospitals") {
        marker.style.opacity =
          marker.classList.contains("hospital") ? "1" : ".16";
      }

      else {
        marker.style.opacity = ".35";
      }

    });

    $(".zone-overlay").style.opacity =
      layer === "zones" ? ".9" :
      layer === "water" ? ".25" : ".12";

  });

});

// MAP ZOOM
let zoom = 1;

function updateZoom() {

  $(".map-image").style.transform =
    `scale(${zoom})`;

  $(".zone-overlay").style.transform =
    `scale(${zoom})`;

  showMapToast(`Map zoom: ${Math.round(zoom * 100)}%`);
}

$("#zoomIn").addEventListener("click", () => {

  zoom = Math.min(1.35, zoom + .1);

  updateZoom();

});

$("#zoomOut").addEventListener("click", () => {

  zoom = Math.max(1, zoom - .1);

  updateZoom();

});

$("#layersButton").addEventListener("click", () => {
  showMapToast("Choose a layer above the map");
});

// SAFETY CHECKLIST
const checklistInputs = $$(".check-items input");

function updateChecklist() {

  const completed = checklistInputs.filter(
    input => input.checked
  ).length;

  $("#checkProgress").textContent =
    `${completed} of ${checklistInputs.length} completed`;

  $("#progressBar").style.width =
    `${completed / checklistInputs.length * 100}%`;
}

checklistInputs.forEach(input => {

  input.addEventListener("change", updateChecklist);

});

// REPLAY ALERT MODAL
const modal = $("#replayModal");

$("#replayButton").addEventListener("click", () => {

  modal.classList.add("open");

  modal.setAttribute("aria-hidden", "false");

});

function closeModal() {

  modal.classList.remove("open");

  modal.setAttribute("aria-hidden", "true");

}

$("#closeModal").addEventListener("click", closeModal);

modal.addEventListener("click", event => {

  if (event.target === modal) {
    closeModal();
  }

});

document.addEventListener("keydown", event => {

  if (event.key === "Escape") {
    closeModal();
  }

});

// START ALERT REPLAY
let replayInterval = null;

$("#startReplay").addEventListener("click", () => {

  const status = $("#replayStatus");

  const steps = [

    "Step 1/3 · Simulated water-level alert issued.",

    "Step 2/3 · Demo Locality A highlighted as an affected zone.",

    "Step 3/3 · Residents are advised to follow official guidance."

  ];

  clearInterval(replayInterval);

  let index = 0;

  status.textContent = steps[index];

  replayInterval = setInterval(() => {

    index++;

    if (index < steps.length) {

      status.textContent = steps[index];

    } else {

      clearInterval(replayInterval);

      status.textContent =
        "Replay complete · This was simulated data.";

      showMapToast("Past alert replay completed");

    }

  }, 1500);

});

// LOCATION BUTTON
$("#locationButton").addEventListener("click", () => {

  showMapToast("Demo location: Bokaro, Jharkhand");

});

// DARK / LIGHT MODE
const themeToggle = $("#toggle");

function applyTheme(light) {

  document.body.classList.toggle("light-mode", light);

  themeToggle.checked = light;
}

themeToggle.addEventListener("change", () => {

  applyTheme(themeToggle.checked);

  try {
    localStorage.setItem(
      "floodguard-theme",
      themeToggle.checked ? "light" : "dark"
    );
  } catch (error) {
    // Storage can be blocked by the browser. The theme still works.
  }

});

try {
  applyTheme(localStorage.getItem("floodguard-theme") === "light");
} catch (error) {
  applyTheme(false);
}

// VOLUNTEER PANEL
const volunteerForm = $("#volunteerForm");
let volunteerCount = Number($("#volunteerCount").textContent) || 0;

volunteerForm.addEventListener("submit", event => {

  event.preventDefault();

  const name = $("#volunteerName").value.trim();
  const locality = $("#volunteerLocality").value.trim();
  const status = $("#volunteerStatus");

  if (!name || !locality) {
    status.textContent = "Please enter your name and locality.";
    return;
  }

  volunteerCount++;

  $("#volunteerCount").textContent = volunteerCount;
  $("#volunteerStat").textContent =
    String(volunteerCount).padStart(2, "0");

  status.textContent =
    `Thank you, ${name}! You are registered for ${locality} (demo).`;

  volunteerForm.reset();

});

// LAST UPDATED TIME
const now = new Date();

$("#lastUpdated").textContent =
  now.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit"
  }) +
  ", " +
  now.toLocaleDateString([], {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
