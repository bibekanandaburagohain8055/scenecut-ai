const screenButtons = document.querySelectorAll("[data-screen-target]");
const screens = document.querySelectorAll("[data-screen]");
const navItems = document.querySelectorAll(".nav-item");
const tabs = document.querySelectorAll(".screen-tab");
const commandChips = document.querySelectorAll(".command-chip");
const sceneCards = document.querySelectorAll(".scene-card");
const decisions = document.querySelectorAll(".decision");
const stylePills = document.querySelectorAll(".style-pill");
const exportChips = document.querySelectorAll(".export-chip");
const selectRows = document.querySelectorAll(".select-row");
const transcriptLines = document.querySelectorAll(".transcript-line");

function setActive(group, target) {
  if (!target) return;
  group.forEach((item) => item.classList.remove("active"));
  target.classList.add("active");
}

function activateScreen(screenName) {
  screens.forEach((screen) => {
    screen.classList.toggle("active", screen.dataset.screen === screenName);
  });

  navItems.forEach((item) => {
    item.classList.toggle("active", item.dataset.screenTarget === screenName);
  });

  tabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.screenTarget === screenName);
  });
}

screenButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activateScreen(button.dataset.screenTarget);
  });
});

commandChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    setActive(commandChips, chip);

    const command = chip.dataset.command;
    transcriptLines.forEach((line) => line.classList.remove("marker"));
    decisions.forEach((decision) => decision.classList.remove("active"));

    if (command === "scene 3") {
      transcriptLines[1]?.classList.add("marker");
      decisions[0]?.classList.add("active");
    } else if (command === "cut") {
      transcriptLines[3]?.classList.add("marker");
      decisions[1]?.classList.add("active");
    } else if (command === "retake") {
      transcriptLines[3]?.classList.add("marker");
      decisions[1]?.classList.add("active");
      setActive(sceneCards, document.querySelector('[data-scene-card="3"]'));
    } else if (command === "highlight") {
      transcriptLines[1]?.classList.add("marker");
      decisions[2]?.classList.add("active");
      setActive(sceneCards, document.querySelector('[data-scene-card="3"]'));
    }
  });
});

sceneCards.forEach((card) => {
  card.addEventListener("click", () => {
    setActive(sceneCards, card);
  });
});

stylePills.forEach((pill) => {
  pill.addEventListener("click", () => setActive(stylePills, pill));
});

exportChips.forEach((chip) => {
  chip.addEventListener("click", () => setActive(exportChips, chip));
});

selectRows.forEach((row) => {
  row.addEventListener("click", () => {
    row.classList.toggle("active");
  });
});
