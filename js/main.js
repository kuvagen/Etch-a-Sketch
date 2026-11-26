const container = document.querySelector(".container");

function createGrid(size) {
  const totalSquares = size * size;
  const flexBasis = (100 / size).toFixed(2);

  const templateSquare = document.createElement("div");
  templateSquare.classList.add("grid-square");
  templateSquare.style.flex = `0 0 ${flexBasis}%`;
  templateSquare.style.height = `${flexBasis}%`;

  for (let i = 0; i < totalSquares; i++) {
    container.appendChild(templateSquare.cloneNode());
  }
}

createGrid(16);
