const generateBtn = document.getElementById("generate-btn");
const paletteContainer = document.querySelector(".palette-container");

// Generate palette on button click
generateBtn.addEventListener("click", generatePalette);

// Copy to clipboard when clicking icon or color
paletteContainer.addEventListener("click", function (e) {
  if (e.target.classList.contains("copy-btn")) {
    const hexValue = e.target.previousElementSibling.textContent.trim();
    copyToClipboard(hexValue, e.target);
  } else if (e.target.classList.contains("color")) {
    const hexValue = e.target.nextElementSibling.querySelector(".hex-value").textContent.trim();
    copyToClipboard(hexValue, e.target.nextElementSibling.querySelector(".copy-btn"));
  }
});

function copyToClipboard(hexValue, copyBtn) {
  navigator.clipboard.writeText(hexValue).then(() => {
    copyBtn.classList.remove("far", "fa-copy");
    copyBtn.classList.add("fas", "fa-check");
    copyBtn.style.color = "#48bb78";

    setTimeout(() => {
      copyBtn.classList.remove("fas", "fa-check");
      copyBtn.classList.add("far", "fa-copy");
      copyBtn.style.color = "";
    }, 1500);
  });
}

function generatePalette() {
  const colors = [];
  for (let i = 0; i < 5; i++) {
    colors.push(generateRandomColor());
  }
  updatePaletteDisplay(colors);
}

function generateRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

function updatePaletteDisplay(colors) {
  const colorBoxes = document.querySelectorAll(".color-box");
  colorBoxes.forEach((box, index) => {
    const color = colors[index];
    const colorDiv = box.querySelector(".color");
    const hexValue = box.querySelector(".hex-value");

    colorDiv.style.backgroundColor = color;
    hexValue.textContent = color;
  });
}

// Generate initial palette
generatePalette();
