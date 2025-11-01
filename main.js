const ul = document.querySelector("ul");
const contextMenu = document.querySelector(".context-menu");
const overlay = document.querySelector(".overlay");
const renameInput = document.querySelector(".rename-input");
const saveRenameBtn = document.querySelector(".save");

let selectedItem = null;

ul.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;

  if (e.target.classList.contains("down")) {
    const nextElement = li.nextElementSibling;
    if (nextElement) ul.insertBefore(nextElement, li);
    return;
  }

  if (e.target.classList.contains("up")) {
    const prevElement = li.previousElementSibling;
    if (prevElement) ul.insertBefore(li, prevElement);
    return;
  }

  e.stopPropagation();
  removeSelected();
  hideContextMenu();
  li.classList.add("selected");
  selectedItem = li;

  document.addEventListener("click", removeSelected);
});

ul.addEventListener("contextmenu", (e) => {
  e.preventDefault();
  removeSelected();
  hideContextMenu();
  const li = e.target.closest("li");
  if (!li) return;

  li.classList.add("selected");
  selectedItem = li;

  Object.assign(contextMenu.style, {
    display: "block",
    top: `${e.clientY}px`,
    left: `${e.clientX}px`,
  });

  document.addEventListener("click", hideContextMenu);
});

contextMenu.addEventListener("click", (e) => {
  const option = e.target.closest("li");

  if (option.classList.contains("rename")) handleRenameForm(selectedItem);
  if (option.classList.contains("delete")) selectedItem.remove();

  hideContextMenu();
});

function handleDuplicate(e, item) {
  if (e.altKey && e.shiftKey) {
    if (e.key === "ArrowDown") {
      const itemClone = item.cloneNode(true);
      itemClone.classList.add("clone-effect");
      itemClone.classList.remove("selected");
      const nextElement = item.nextElementSibling;
      if (nextElement) {
        ul.insertBefore(itemClone, nextElement);
      } else {
        ul.append(itemClone);
      }
    }
    if (e.key === "ArrowUp") {
      const itemClone = item.cloneNode(true);
      itemClone.classList.remove("selected");
      ul.insertBefore(itemClone, item);
    }
  }
}

function handleRenameForm(item) {
  overlay.style.display = "flex";
  renameInput.value = item.childNodes[0].textContent.trim();
  renameInput.focus();

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) {
      closeOverlay();
    }
  });
}

function removeSelected() {
  const selectedItem = document.querySelector(".selected");
  if (selectedItem) selectedItem.classList.remove("selected");
}

function hideContextMenu() {
  contextMenu.style.display = "none";
}

function closeOverlay() {
  overlay.style.display = "none";
}

saveRenameBtn.addEventListener("click", () => {
  if (!selectedItem) return;
  const newName = renameInput.value.trim();
  if (newName) {
    selectedItem.childNodes[0].textContent = newName + " ";
  }
  closeOverlay();
});

document.addEventListener("keyup", (e) => {
  if (!selectedItem) return;
  handleDuplicate(e, selectedItem);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (contextMenu.style.display === "block") {
      hideContextMenu();
    }

    if (overlay.style.display === "flex") {
      closeOverlay();
    }

    removeSelected();
  }
});
