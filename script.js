
const gridContainer = document.querySelector("#grid");

// the menu container
const menuContainer = document.createElement("div");
menuContainer.id = "menuContainer";
menuContainer.style.display = "none"; 
menuContainer.style.position = "absolute"; 
divPlayPage.appendChild(menuContainer); 

//Tile types
const TILE_TYPES = {
    EMPTY: "8",
    BRIDGE: "1",
    BRIDGE_LEFT_TO_RIGHT: "3",
    MOUNTAIN_DOWN_TO_LEFT: "2",
    MOUNTAIN_DOWN_TO_RIGHT: "4",
    MOUNTAIN_UP_TO_RIGHT: "5",
    MOUNTAIN_UP_TO_LEFT: "6",
    LAKE: "0"
};


// maps
const easyGrids = [
    [
        ["8", "2", "8", "8", "0"],
        ["8", "8", "8", "1", "0"],
        ["1", "8", "6", "8", "8"],
        ["8", "8", "8", "0", "8"],
        ["8", "8", "5", "8", "8"]
    ],
    [
        ["0", "8", "3", "8", "8"],
        ["8", "6", "8", "8", "6"],
        ["1", "0", "5", "8", "8"],
        ["8", "8", "8", "0", "8"],
        ["8", "8", "8", "8", "8"]
    ],
    [
        ["8", "8", "3", "8", "8"],
        ["8", "8", "8", "8", "1"],
        ["8", "6", "1", "8", "8"],
        ["8", "0", "8", "8", "8"],
        ["8", "3", "8", "8", "6"]
    ],
    [
        ["8", "8", "8", "3", "8"],
        ["8", "8", "8", "8", "8"],
        ["1", "8", "2", "8", "2"],
        ["8", "8", "8", "8", "8"],
        ["8", "8", "0", "5", "8"]
    ],
    [
        ["8", "8", "3", "8", "8"],
        ["8", "4", "8", "8", "8"],
        ["1", "8", "8", "5", "8"],
        ["8", "8", "1", "0", "8"],
        ["8", "6", "8", "8", "8"]
    ]
];

const hardGrids = [
    [
        ["8", "2", "0", "0", "8", "3", "8"],
        ["1", "8", "8", "8", "8", "8", "8"],
        ["8", "8", "1", "8", "8", "8", "8"],
        ["8", "8", "8", "5", "8", "8", "8"],
        ["5", "8", "2", "8", "3", "8", "0"],
        ["8", "8", "8", "8", "8", "8", "8"],
        ["8", "8", "8", "3", "8", "8", "8"]
    ],
    
    [
        ["8", "8", "0", "8", "8", "8", "8"],
        ["1", "8", "3", "8", "8", "6", "8"],
        ["8", "8", "3", "8", "8", "8", "1"],
        ["4", "8", "8", "8", "8", "8", "8"],
        ["8", "0", "8", "2", "8", "8", "8"],
        ["8", "4", "8", "8", "8", "8", "8"],
        ["8", "8", "0", "8", "8", "8", "8"]
    ],
    
    [
        ["8", "8", "3", "8", "8", "8", "8"],
        ["8", "8", "8", "8", "8", "8", "1"],
        ["0", "8", "5", "8", "8", "8", "8"],
        ["8", "8", "8", "8", "8", "8", "8"],
        ["8", "0", "5", "8", "3", "8", "8"],
        ["1", "8", "8", "8", "8", "2", "8"],
        ["8", "8", "0", "5", "8", "8", "8"]
    ],
    
    [
        ["8", "8", "8", "8", "8", "8", "8"],
        ["8", "8", "8", "1", "8", "6", "8"],
        ["8", "8", "5", "8", "8", "8", "8"],
        ["8", "3", "8", "0", "8", "3", "8"],
        ["8", "8", "6", "8", "2", "8", "8"],
        ["1", "8", "8", "8", "8", "5", "8"],
        ["8", "8", "8", "8", "8", "8", "8"]
    ],

    [
        ["8", "8", "8", "8", "8", "8", "8"],
        ["8", "8", "8", "8", "8", "4", "8"],
        ["8", "3", "3", "8", "2", "8", "8"],
        ["8", "8", "8", "8", "8", "8", "8"],
        ["8", "8", "4", "8", "0", "8", "8"],
        ["8", "6", "8", "1", "8", "8", "8"],
        ["8", "8", "8", "8", "8", "8", "8"]
    ]
];


const railwayOptions = [
    { display: "Straight Horizontal", value: "RailwayStraightHorizontal", image: "tiles/railway_horizontal.png" },
    { display: "Straight Vertical", value: "RailwayStraightVertical", image: "tiles/railway_vertical.png" },
    { display: "Curve Top Left", value: "RailwayCurvedTopLeft", image: "tiles/railway_curve_top_left.png" },
    { display: "Curve Top Right", value: "RailwayCurvedTopRight", image: "tiles/railway_curve_top_right.png" },
    { display: "Curve Bottom Left", value: "RailwayCurvedBottomLeft", image: "tiles/railway_curve_bottom_left.png" },
    { display: "Curve Bottom Right", value: "RailwayCurvedBottomRight", image: "tiles/railway_curve_bottom_right.png" },
    { display: "Horizontal Rail on Bridge", value: "RailwayHorizontalOnBridge", image: "tiles/railway_horizontal_b.png" },
    { display: "Vertical Rail on Bridge", value: "RailwayVerticalOnBridge", image: "tiles/railway_vertical_b.png" },
    { display: "Curve Top Left On Mountain", value: "RailwayCurvedTopLeftOnMountain", image: "tiles/railway_top_to_left_m.png" },
    { display: "Curve Top Right On Mountain", value: "RailwayCurvedTopRightOnMountain", image: "tiles/railway_top_to_right_m.png" },
    { display: "Curve Bottom Left On Mountain", value: "RailwayCurvedBottomLeftOnMountain", image: "tiles/railway_bottom_to_left_m.png" },
    { display: "Curve Bottom Right On Mountain", value: "RailwayCurvedBottomRightOnMountain", image: "tiles/railway_bottom_to_right_m.png" }
];


let currentContainer = gridContainer;
let currentGrid;

// railway neighbour 

const ALLOWED_RAILWAY_TYPES = {
    top: ["RailwayStraightVertical", "RailwayCurvedBottomLeft", "RailwayCurvedBottomRight", "RailwayVerticalOnBridge", "RailwayCurvedBottomLeftOnMountain", "RailwayCurvedBottomRightOnMountain"],
    bottom: ["RailwayStraightVertical", "RailwayCurvedTopLeft", "RailwayCurvedTopRight", "RailwayVerticalOnBridge", "RailwayCurvedTopLeftOnMountain", "RailwayCurvedTopRightOnMountain"],
    right: ["RailwayStraightHorizontal", "RailwayCurvedTopLeft", "RailwayCurvedBottomLeft", "RailwayHorizontalOnBridge", "RailwayCurvedTopLeftOnMountain", "RailwayCurvedBottomLeftOnMountain"],
    left: ["RailwayStraightHorizontal", "RailwayCurvedTopRight", "RailwayCurvedBottomRight", "RailwayHorizontalOnBridge", "RailwayCurvedTopRightOnMountain", "RailwayCurvedBottomRightOnMountain"]
};

const ALLOWED_CELL_TYPES = {
    top: ["8", "1", "2", "4"],
    bottom: ["8", "1", "5", "6"],
    right: ["8", "3", "2", "6"],
    left: ["8", "3", "4", "5"]
};


// railway type classe
class RailwayType {
    constructor() {
        this.allowedRailwayTypes = {};
        this.allowedCellTypes = {};
        this.allowedCellTypesThisRailwayCanBePut = [];
    }

    verifyPlacement(i, j) {
        const directions = Object.keys(this.allowedRailwayTypes);

        // check if the railway to be put is put on the correct cell using the "allowedCellTypesThisRailwayCanBePut" of each class
        if (this.allowedCellTypesThisRailwayCanBePut.includes(document.getElementById(`${i}${j}`).dataset.original)) {
            // all good, go ahead with neighbour verification
        } else {
            console.error(`ERROR: the cell is not appropriate for the specified railway to be put. Original cell type: `, document.getElementById(`${i}${j}`).dataset.original, "\nAllowed cell type: ",this.allowedCellTypesThisRailwayCanBePut );
            highlightError(document.getElementById(`${i}${j}`));
            return false;
        }

        for (const direction of directions) {
            const neighbor = getNeighbor(i, j, direction);

            // If no neighbor exists in the given direction
            if (!neighbor) {
                console.warn(`Warning: No ${direction} neighbor for cell at (${i}, ${j}). Expected failure.`);
                highlightError(document.getElementById(`${i}${j}`));
                return false;
            }

            const neighborType = neighbor.dataset.type || 'cell';
            const allowedRailwayTypes = this.allowedRailwayTypes[direction];
            const allowedCellTypes = this.allowedCellTypes[direction];

            // Verifying railway neighbor types
            if (neighborType === 'railway') {
                if (!allowedRailwayTypes.includes(neighbor.dataset.railwayType)) {
                    console.error(`Error: ${direction} neighbor railway type "${neighbor.dataset.railwayType}" is not allowed.`);
                    highlightError(document.getElementById(`${i}${j}`));
                    return false;
                }
            } else {
                // Verifying cell neighbor types
                if (!allowedCellTypes.includes(neighbor.dataset.original)) {
                    console.error(`Error: ${direction} neighbor cell type "${neighbor.dataset.original}" is not allowed.`);
                    highlightError(document.getElementById(`${i}${j}`));
                    return false;
                }
            }
        }

        return true;
    }
}


// railway type classes ALLOWED_CELL_TYPES 

class RailwayCurvedTopLeft extends RailwayType {
    constructor() {
        super();
        this.allowedRailwayTypes = {
            top: ALLOWED_RAILWAY_TYPES.top,
            left: ALLOWED_RAILWAY_TYPES.left
        };

        this.allowedCellTypes = {
            top: ALLOWED_CELL_TYPES.top,
            left: ALLOWED_CELL_TYPES.left
        };

        this.allowedCellTypesThisRailwayCanBePut = ["8"]
    }
}

class RailwayStraightHorizontal extends RailwayType {
    constructor() {
        super();
        this.allowedRailwayTypes = {
            left: ALLOWED_RAILWAY_TYPES.left,
            right: ALLOWED_RAILWAY_TYPES.right
        };

        this.allowedCellTypes = {
            left: ALLOWED_CELL_TYPES.left,
            right: ALLOWED_CELL_TYPES.right
        };

        this.allowedCellTypesThisRailwayCanBePut = ["8"]
    }
}

class RailwayStraightVertical extends RailwayType {
    constructor() {
        super();
        this.allowedRailwayTypes = {
            top: ALLOWED_RAILWAY_TYPES.top,
            bottom: ALLOWED_RAILWAY_TYPES.bottom
        };

        this.allowedCellTypes = {
            top: ALLOWED_CELL_TYPES.top,
            bottom: ALLOWED_CELL_TYPES.bottom
        };

        this.allowedCellTypesThisRailwayCanBePut = ["8"]

    }
}

class RailwayCurvedTopRight extends RailwayType {
    constructor() {
        super();
        this.allowedRailwayTypes = {
            top: ALLOWED_RAILWAY_TYPES.top,
            right: ALLOWED_RAILWAY_TYPES.right
        };

        this.allowedCellTypes = {
            top: ALLOWED_CELL_TYPES.top,
            right: ALLOWED_CELL_TYPES.right
        };
        this.allowedCellTypesThisRailwayCanBePut = ["8"]

    }
}

class RailwayCurvedBottomLeft extends RailwayType {
    constructor() {
        super();
        this.allowedRailwayTypes = {
            bottom: ALLOWED_RAILWAY_TYPES.bottom,
            left: ALLOWED_RAILWAY_TYPES.left
        };

        this.allowedCellTypes = {
            bottom: ALLOWED_CELL_TYPES.bottom,
            left: ALLOWED_CELL_TYPES.left
        };
        this.allowedCellTypesThisRailwayCanBePut = ["8"]

    }
}

class RailwayCurvedBottomRight extends RailwayType {
    constructor() {
        super();
        this.allowedRailwayTypes = {
            bottom: ALLOWED_RAILWAY_TYPES.bottom,
            right: ALLOWED_RAILWAY_TYPES.right
        };

        this.allowedCellTypes = {
            bottom: ALLOWED_CELL_TYPES.bottom,
            right: ALLOWED_CELL_TYPES.right
        };
        this.allowedCellTypesThisRailwayCanBePut = ["8"]

    }
}

class RailwayHorizontalOnBridge extends RailwayType {
    constructor() {
        super();
        this.allowedRailwayTypes = {
            left: ALLOWED_RAILWAY_TYPES.left,
            right: ALLOWED_RAILWAY_TYPES.right
        };

        this.allowedCellTypes = {
            left: ALLOWED_CELL_TYPES.left, 
            right: ALLOWED_CELL_TYPES.right
        };
        this.allowedCellTypesThisRailwayCanBePut = ["3"]
    }
}

class RailwayVerticalOnBridge extends RailwayType {
    constructor() {
        super();
        this.allowedRailwayTypes = {
            top: ALLOWED_RAILWAY_TYPES.top,
            bottom: ALLOWED_RAILWAY_TYPES.bottom
        };

        this.allowedCellTypes = {
            top: ALLOWED_CELL_TYPES.top,    
            bottom: ALLOWED_CELL_TYPES.bottom
        };
        this.allowedCellTypesThisRailwayCanBePut = ["1"]

    }
}

class RailwayCurvedTopLeftOnMountain extends RailwayType {
    constructor() {
        super();
        this.allowedRailwayTypes = {
            top: ALLOWED_RAILWAY_TYPES.top,
            left: ALLOWED_RAILWAY_TYPES.left
        };

        this.allowedCellTypes = {
            top: ALLOWED_CELL_TYPES.top,
            left: ALLOWED_CELL_TYPES.left
        };
        this.allowedCellTypesThisRailwayCanBePut = ["6"]

    }
}

class RailwayCurvedTopRightOnMountain extends RailwayType {
    constructor() {
        super();
        this.allowedRailwayTypes = {
            top: ALLOWED_RAILWAY_TYPES.top,
            right: ALLOWED_RAILWAY_TYPES.right
        };

        this.allowedCellTypes = {
            top: ALLOWED_CELL_TYPES.top,
            right: ALLOWED_CELL_TYPES.right
        };
        this.allowedCellTypesThisRailwayCanBePut = ["5"]

    }
}

class RailwayCurvedBottomLeftOnMountain extends RailwayType {
    constructor() {
        super();
        this.allowedRailwayTypes = {
            bottom: ALLOWED_RAILWAY_TYPES.bottom,
            left: ALLOWED_RAILWAY_TYPES.left
        };

        this.allowedCellTypes = {
            bottom: ALLOWED_CELL_TYPES.bottom,
            left: ALLOWED_CELL_TYPES.left
        };
        this.allowedCellTypesThisRailwayCanBePut = ["2"]

    }
}

class RailwayCurvedBottomRightOnMountain extends RailwayType {
    constructor() {
        super();
        this.allowedRailwayTypes = {
            bottom: ALLOWED_RAILWAY_TYPES.bottom,
            right: ALLOWED_RAILWAY_TYPES.right
        };

        this.allowedCellTypes = {
            bottom: ALLOWED_CELL_TYPES.bottom,
            right: ALLOWED_CELL_TYPES.right
        };
        this.allowedCellTypesThisRailwayCanBePut = ["4"]

    }
}

// helper functions

function getNeighbor(i, j, direction) {
    switch (direction) {
        case "top":
            return i > 0 ? document.getElementById(`${i - 1}${j}`) : null;
        case "bottom":
            return i < currentGrid.length - 1 ? document.getElementById(`${i + 1}${j}`) : null;
        case "left":
            return j > 0 ? document.getElementById(`${i}${j - 1}`) : null;
        case "right":
            return j < currentGrid[0].length - 1 ? document.getElementById(`${i}${j + 1}`) : null;
        default:
            return null;
    }
}

function highlightError(cell) {
    cell.style.border = "2px solid red";
}

// placing and resetting 

function placeRailway(i, j, type) {
    let railway;
    let imageToPut;

    switch (type) {
        case "RailwayStraightHorizontal":
            railway = new RailwayStraightHorizontal();
            imageToPut = 'tiles/railway_horizontal.png';
            break;
        case "RailwayStraightVertical":
            railway = new RailwayStraightVertical();
            imageToPut = 'tiles/railway_vertical.png';
            break;
        case "RailwayCurvedTopLeft":
            railway = new RailwayCurvedTopLeft();
            imageToPut = 'tiles/railway_curve_top_left.png';
            break;
        case "RailwayCurvedTopRight":
            railway = new RailwayCurvedTopRight();
            imageToPut = 'tiles/railway_curve_top_right.png';
            break;
        case "RailwayCurvedBottomLeft":
            railway = new RailwayCurvedBottomLeft();
            imageToPut = 'tiles/railway_curve_bottom_left.png';
            break;
        case "RailwayCurvedBottomRight":
            railway = new RailwayCurvedBottomRight();
            imageToPut = 'tiles/railway_curve_bottom_right.png';
            break;
        case "RailwayHorizontalOnBridge":
            railway = new RailwayHorizontalOnBridge();
            imageToPut = 'tiles/railway_horizontal_b.png';
            break;
        case "RailwayVerticalOnBridge":
            railway = new RailwayVerticalOnBridge();
            imageToPut = 'tiles/railway_vertical_b.png';
            break;
        case "RailwayCurvedTopLeftOnMountain":
            railway = new RailwayCurvedTopLeftOnMountain();
            imageToPut = 'tiles/railway_top_to_left_m.png';
            break;
        case "RailwayCurvedTopRightOnMountain":
            railway = new RailwayCurvedTopRightOnMountain();
            imageToPut = 'tiles/railway_top_to_right_m.png';
            break;
        case "RailwayCurvedBottomLeftOnMountain":
            railway = new RailwayCurvedBottomLeftOnMountain();
            imageToPut = 'tiles/railway_bottom_to_left_m.png';
            break;
        case "RailwayCurvedBottomRightOnMountain":
            railway = new RailwayCurvedBottomRightOnMountain();
            imageToPut = 'tiles/railway_bottom_to_right_m.png';
            break;
        default:
            console.error("Invalid railway type:", type);
            return;
    }

    const cell = document.getElementById(`${i}${j}`);
    cell.dataset.type = "railway";
    cell.dataset.railwayType = type;

    cell.style.backgroundImage = `url('${imageToPut}')`;

    if (railway.verifyPlacement(i, j)) {
        cell.style.border = "";
    } else {
        highlightError(cell);
    }
}


// Game Logic Functions

function showMenu(i, j, cell) {
    menuContainer.style.display = "flex";
    menuContainer.style.position = "absolute";
    menuContainer.style.left = `${cell.offsetLeft + cell.offsetWidth}px`;
    menuContainer.style.top = `${cell.offsetTop}px`;

    menuContainer.innerHTML = "<h3>Select Railway Type</h3>";

    railwayOptions.forEach(option => {
        const button = document.createElement("button");
        button.className = "menu-button";
        
        const img = document.createElement("img");
        img.src = option.image;
        img.alt = option.display;
        img.style.width = "50px";
        img.style.height = "50px";
        img.style.marginRight = "2px"; 
        
        button.appendChild(img);
        button.appendChild(document.createTextNode(option.display));

        button.addEventListener("click", () => {
            placeRailway(i, j, option.value);
            cell.dataset.touched = "1";
            hideMenu();
            reVerifyBoard();
        });

        menuContainer.appendChild(button);
    });

    const resetButton = document.createElement("button");
    resetButton.className = "menu-button reset-button";
    resetButton.innerText = "Reset to Original";
    resetButton.addEventListener("click", () => {
        resetToOriginal(i, j);
        hideMenu();
    });
    menuContainer.appendChild(resetButton);

    const closeButton = document.createElement("button");
    closeButton.className = "menu-button close-button";
    closeButton.innerText = "Close";
    closeButton.addEventListener("click", hideMenu);
    menuContainer.appendChild(closeButton);
}


function renderBoard() {
    currentContainer.innerHTML = "";

    currentContainer.style.gridTemplateRows = `repeat(${currentGrid.length}, 1fr)`;
    currentContainer.style.gridTemplateColumns = `repeat(${currentGrid[0].length}, 1fr)`;

    for (let i = 0; i < currentGrid.length; i++) {
        const row = document.createElement("div");
        row.className = "row";

        for (let j = 0; j < currentGrid[i].length; j++) {
            const column = document.createElement("div");
            column.className = "cell";
            column.id = `${i}${j}`;
            column.dataset.touched = "0";

            setCellBackground(column, currentGrid[i][j]);
            row.appendChild(column);

            column.addEventListener("click", (event) => {
                event.stopPropagation();
                showMenu(i, j, column);
            });
        }
        currentContainer.appendChild(row);
    }
}

function reVerifyBoard() {
    document.querySelectorAll(".cell").forEach(cell => cell.style.border = "");

    
    for (let x = 0; x < currentGrid.length; x++) {
        for (let y = 0; y < currentGrid[x].length; y++) {
            const cell = document.getElementById(`${x}${y}`);
            // check if railway placed
            if (cell.dataset.type === "railway") {
                const railwayType = cell.dataset.railwayType;

                const railwayInstance = createRailwayInstance(railwayType);
                if (!railwayInstance) {
                    console.error("Invalid railway type:", railwayType);
                    continue;
                }

                // re-verify 
                if (railwayInstance.verifyPlacement(x, y)) {
                    cell.style.border = ""; 
                } else {
                    highlightError(cell); 
                }
            }
        }
    }
    // Check win 
    winCheck();
}

function createRailwayInstance(railwayType) {
    switch (railwayType) {
        case "RailwayStraightHorizontal":
            return new RailwayStraightHorizontal();
        case "RailwayStraightVertical":
            return new RailwayStraightVertical();
        case "RailwayCurvedTopLeft":
            return new RailwayCurvedTopLeft();
        case "RailwayCurvedTopRight":
            return new RailwayCurvedTopRight();
        case "RailwayCurvedBottomLeft":
            return new RailwayCurvedBottomLeft();
        case "RailwayCurvedBottomRight":
            return new RailwayCurvedBottomRight();
        case "RailwayHorizontalOnBridge":
            return new RailwayHorizontalOnBridge();
        case "RailwayVerticalOnBridge":
            return new RailwayVerticalOnBridge();
        case "RailwayCurvedTopLeftOnMountain":
            return new RailwayCurvedTopLeftOnMountain();
        case "RailwayCurvedTopRightOnMountain":
            return new RailwayCurvedTopRightOnMountain();
        case "RailwayCurvedBottomLeftOnMountain":
            return new RailwayCurvedBottomLeftOnMountain();
        case "RailwayCurvedBottomRightOnMountain":
            return new RailwayCurvedBottomRightOnMountain();
        default:
            return null;
    }
}



function setCellBackground(cell, type) {
    switch (type) {
        case TILE_TYPES.EMPTY:
            cell.style.backgroundImage = "url('tiles/empty.png')";
            cell.dataset.original = "8";
            break;
        case TILE_TYPES.LAKE:
            cell.style.backgroundImage = "url('tiles/oasis.png')";
            cell.dataset.original = "0";
            break;
        case TILE_TYPES.BRIDGE:
            cell.style.backgroundImage = "url('tiles/bridge.png')";
            cell.dataset.original = "1";
            break;
        case TILE_TYPES.MOUNTAIN_DOWN_TO_LEFT:
            cell.style.backgroundImage = "url('tiles/mountain_down_to_left.png')";
            cell.dataset.original = "2";
            break;
        case TILE_TYPES.BRIDGE_LEFT_TO_RIGHT:
            cell.style.backgroundImage = "url('tiles/bridge_left_to_right.png')";
            cell.dataset.original = "3";
            break;
        case TILE_TYPES.MOUNTAIN_DOWN_TO_RIGHT:
            cell.style.backgroundImage = "url('tiles/mountain_down_to_right.png')";
            cell.dataset.original = "4";
            break;
        case TILE_TYPES.MOUNTAIN_UP_TO_LEFT:
            cell.style.backgroundImage = "url('tiles/mountain_up_to_left.png')";
            cell.dataset.original = "6";
            break;
        case TILE_TYPES.MOUNTAIN_UP_TO_RIGHT:
            cell.style.backgroundImage = "url('tiles/mountain_up_to_right.png')";
            cell.dataset.original = "5";
            break;
    }
}

function resetToOriginal(i, j) {
    const cell = document.getElementById(`${i}${j}`);
    cell.dataset.touched = "0";
    const originalType = currentGrid[i][j];
    setCellBackground(cell, originalType);
    cell.style.border = "";
    cell.dataset.type = "cell";
}

function hideMenu() {
    menuContainer.style.display = "none";
}

function loadPlayPage() {
    divPlayPage.style.display = "flex"; 
    renderBoard();
    play();
    startTimer(); 
}

function play() {
    document.addEventListener("click", hideMenu);
}

let elapsedTime = 0; 
let timerInterval; 

function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    
    elapsedTime = 0;
    
    timerInterval = setInterval(() => {
        elapsedTime++;
        displayTime();
    }, 1000);
}

function displayTime() {
    const minutes = Math.floor(elapsedTime / 60);
    const seconds = elapsedTime % 60;
    h3Time.textContent = `Time: ${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

    // Stoping the timer
function stopTimer() {
    clearInterval(timerInterval);
}
// level tracking 
let currentLevel; 
let selectedDifficulty = "easy"; 
const completedLevels = new Set(); 

// random next level
function getNextLevel() {
    const levels = [1, 2, 3, 4, 5];
    const remainingLevels = levels.filter(level => !completedLevels.has(level));

    if (remainingLevels.length === 0) {
        console.log("All levels completed!");
        return null; 
    }

    const randomLevel = remainingLevels[Math.floor(Math.random() * remainingLevels.length)];
    completedLevels.add(randomLevel); // marking the level as complete
    console.log("Next selected level:", randomLevel);
    return randomLevel;
}

currentLevel = getNextLevel();

// load the selected level grid
function loadLevel() {
    const levelGrids = selectedDifficulty === "easy" ? easyGrids : hardGrids;
    currentGrid = levelGrids[currentLevel - 1];
    renderBoard();
    startTimer();
}

//winCheck 
function winCheck() {
    console.log("Starting winCheck...");

    const cells = document.querySelectorAll('.cell');
    const levelGrids = selectedDifficulty === "easy" ? easyGrids : hardGrids;
    let isPuzzleComplete = true;

    cells.forEach(cell => {
        const cellId = cell.id;
        const isLakeCell = cell.dataset.original === "0";
        const isTouched = cell.dataset.touched === "1";
        const hasRedBorder = cell.style.border === "2px solid red";

        if (isLakeCell) {
            if (isTouched) {
                console.log(`Error: Lake cell ${cellId} is incorrectly touched.`);
                isPuzzleComplete = false;
            }
        } else if (!isTouched || hasRedBorder) {
            console.log(`Error: Cell ${cellId} is either not touched or has incorrect placement.`);
            isPuzzleComplete = false;
        }
    });

    if (isPuzzleComplete) {
        console.log("All cells correctly placed and touched. Stopping timer and updating win message.");
        stopTimer();
        h1WinMessage.innerText = "Congratulations! You've completed the puzzle correctly!";

        // Checking if there are more levels 
        const nextLevel = getNextLevel();
        if (nextLevel !== null) {
            setTimeout(() => {
                if (confirm("You completed this map! Would you like to move on to the next map?")) {
                    currentLevel = nextLevel;
                    loadLevel();
                    h1WinMessage.innerText = ""; 
                } else {
                    console.log("User chose not to proceed to the next level.");
                }
            }, 500); 
        } else {
            setTimeout(() => {
                alert("Congratulations! You've completed all levels!");
                h1WinMessage.innerText = "Game Complete!";
            }, 500);
        }
    } else {
        h1WinMessage.innerText = ""; 
    }
}

// Event Listeners

document.addEventListener("DOMContentLoaded", () => {
    const startScreen = document.getElementById("startScreen");
    const playPage = document.getElementById("divPlayPage");
    const buttonStartGame = document.getElementById("buttonStartGame");
    const playerNameField = document.getElementById("playerName");
    const mapChoiceField = document.getElementById("mapChoice");
    const h2PlayerName = document.getElementById("h2PlayerName");
    const h3Difficulty = document.getElementById("h3Difficulty");

    // Select elements
const buttonGameRules = document.querySelector("#buttonGameRules");
const rulesScreen = document.querySelector("#rulesScreen");
const backToMenu = document.querySelector("#backToMenu");

// Show rules screen when "Game Rules" button is clicked
buttonGameRules.addEventListener("click", () => {
    startScreen.style.display = "none";
    rulesScreen.style.display = "flex";
});

// Hide rules screen and go back to menu when "Back to Menu" is clicked
backToMenu.addEventListener("click", () => {
    rulesScreen.style.display = "none";
    startScreen.style.display = "flex";
});


    buttonStartGame.addEventListener("click", () => {
        const playerName = playerNameField.value.trim();
        selectedDifficulty = mapChoiceField.value;
        currentLevel = getNextLevel(); // Starting random level

        if (playerName) {
            h2PlayerName.textContent = playerName;
            h3Difficulty.textContent = `Difficulty: ${selectedDifficulty.charAt(0).toUpperCase() + selectedDifficulty.slice(1)}, Level: ${currentLevel}`;
            startScreen.style.display = "none";
            playPage.style.display = "flex";
            loadLevel(); 
        } else {
            alert("Please enter your name to start the game.");
        }        
    });
});
