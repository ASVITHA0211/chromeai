// ==========================================
// CHROMAI - AI COLOR PALETTE GENERATOR
// script.js
// ==========================================


// Current colors
let currentColors = [
    "#6C63FF",
    "#FF6584",
    "#43D9AD",
    "#F8F9FF",
    "#171717"
];


// Lock status for 5 colors
let lockedColors = [
    false,
    false,
    false,
    false,
    false
];


// Default selected mood and category
let selectedMood = "Calm";
let selectedCategory = "Portfolio";


// ==========================================
// COLOR PALETTES
// ==========================================

const palettes = {

    Calm: [
        [
            "#5B8DEF",
            "#8BB8F1",
            "#7BDFF2",
            "#F4F9FF",
            "#1F2937"
        ],
        [
            "#7C9EB2",
            "#B8D8D8",
            "#DCEAF0",
            "#F7FBFC",
            "#243B53"
        ],
        [
            "#6C8EAD",
            "#A8DADC",
            "#CDEAF5",
            "#F6FAFC",
            "#293241"
        ]
    ],


    Happy: [
        [
            "#FF9F1C",
            "#FFBF69",
            "#FFD166",
            "#FFF4D6",
            "#2D3142"
        ],
        [
            "#FF6B6B",
            "#FFD93D",
            "#6BCB77",
            "#FFF9E6",
            "#252525"
        ],
        [
            "#FF70A6",
            "#FF9770",
            "#FFD670",
            "#FFF8F0",
            "#2B2D42"
        ]
    ],


    Luxury: [
        [
            "#1A1A2E",
            "#6A0572",
            "#C06C84",
            "#F7F3F8",
            "#111111"
        ],
        [
            "#2B2D42",
            "#8D6E63",
            "#D4AF37",
            "#F8F5F2",
            "#1C1C1C"
        ],
        [
            "#0F0F0F",
            "#4A0E4E",
            "#C9A227",
            "#F5F2EB",
            "#171717"
        ]
    ],


    Energetic: [
        [
            "#FF3D00",
            "#FF6D00",
            "#FFD600",
            "#FFF3E0",
            "#212121"
        ],
        [
            "#E63946",
            "#F77F00",
            "#FCBF49",
            "#FFF8E7",
            "#1D1D1D"
        ],
        [
            "#FF0054",
            "#FF5400",
            "#FFBD00",
            "#FFF5E6",
            "#181818"
        ]
    ],


    Natural: [
        [
            "#386641",
            "#6A994E",
            "#A7C957",
            "#F2E8CF",
            "#283618"
        ],
        [
            "#2D6A4F",
            "#74C69D",
            "#B7E4C7",
            "#F8FFF9",
            "#1B4332"
        ],
        [
            "#606C38",
            "#A3B18A",
            "#DAD7CD",
            "#F7F5F0",
            "#344E41"
        ]
    ],


    Mysterious: [
        [
            "#240046",
            "#5A189A",
            "#9D4EDD",
            "#F3E8FF",
            "#10002B"
        ],
        [
            "#03045E",
            "#0077B6",
            "#7209B7",
            "#F8F7FF",
            "#111111"
        ],
        [
            "#1B1B3A",
            "#693668",
            "#A74482",
            "#F8F1F8",
            "#0D0D1A"
        ]
    ]

};


// ==========================================
// AI EXPLANATIONS
// ==========================================

const explanations = {

    Calm:
        "This palette uses soft and balanced colors to create a peaceful and trustworthy feeling. The cool tones are ideal for relaxing, travel, wellness and professional experiences.",

    Happy:
        "This palette combines bright and playful colors to create energy and positivity. It works well for creative products, entertainment and friendly user experiences.",

    Luxury:
        "The deep tones and elegant accents create a premium and sophisticated visual identity. This palette is suitable for fashion, beauty, high-end brands and exclusive experiences.",

    Energetic:
        "Bold and vibrant colors create excitement, movement and strong visual impact. This palette is ideal for campaigns, sports, entertainment and energetic brands.",

    Natural:
        "Earthy greens and soft neutral tones create a fresh and organic feeling. This palette works beautifully for sustainability, nature, food and wellness projects.",

    Mysterious:
        "Deep purples and dark tones create a futuristic and intriguing atmosphere. This palette is perfect for technology, gaming, entertainment and creative concepts."

};


// ==========================================
// MOOD SELECTION
// ==========================================

document.querySelectorAll("#moodButtons .option").forEach(button => {

    button.addEventListener("click", function () {

        // Remove active class from all buttons
        document
            .querySelectorAll("#moodButtons .option")
            .forEach(btn => btn.classList.remove("active"));

        // Add active class to selected button
        this.classList.add("active");

        // Store selected mood
        selectedMood = this.dataset.value;

    });

});


// ==========================================
// CATEGORY SELECTION
// ==========================================

document.querySelectorAll("#categoryButtons .option").forEach(button => {

    button.addEventListener("click", function () {

        // Remove active class
        document
            .querySelectorAll("#categoryButtons .option")
            .forEach(btn => btn.classList.remove("active"));

        // Add active class
        this.classList.add("active");

        // Store selected category
        selectedCategory = this.dataset.value;

    });

});


// ==========================================
// SET PROMPT
// ==========================================

function setPrompt(text) {

    const promptInput =
        document.getElementById("promptInput");

    promptInput.value = text;

    promptInput.focus();

}


// ==========================================
// GENERATE PALETTE
// ==========================================

function generatePalette() {

    // Get user prompt
    const prompt =
        document
            .getElementById("promptInput")
            .value
            .trim();


    // Get palettes based on selected mood
    const moodPalettes =
        palettes[selectedMood];


    // Generate random palette
    const randomIndex =
        Math.floor(
            Math.random() * moodPalettes.length
        );


    const newPalette =
        moodPalettes[randomIndex];


    // Update only unlocked colors
    for (let i = 0; i < currentColors.length; i++) {

        if (!lockedColors[i]) {

            currentColors[i] =
                newPalette[i];

        }

    }


    // Update colors on website
    updatePaletteUI();


    // Create explanation
    let explanation =
        explanations[selectedMood];


    // Add user prompt to explanation
    if (prompt !== "") {

        explanation =
            `Based on your idea "${prompt}" and the ${selectedMood.toLowerCase()} mood selected for your ${selectedCategory.toLowerCase()} design, ${explanation}`;

    }


    // Display explanation
    document.getElementById(
        "aiExplanation"
    ).textContent = explanation;


    // Show message
    showToast(
        "✨ New palette generated!"
    );

}


// ==========================================
// UPDATE PALETTE UI
// ==========================================

function updatePaletteUI() {

    // Update all 5 color cards
    for (let i = 0; i < currentColors.length; i++) {

        const colorPreview =
            document.getElementById(
                `colorPreview${i}`
            );


        const hexCode =
            document.getElementById(
                `hex${i}`
            );


        if (colorPreview) {

            colorPreview.style.background =
                currentColors[i];

        }


        if (hexCode) {

            hexCode.textContent =
                currentColors[i];

        }

    }


    // Update CSS variables for live preview

    document.documentElement.style.setProperty(
        "--primary",
        currentColors[0]
    );


    document.documentElement.style.setProperty(
        "--secondary",
        currentColors[1]
    );


    document.documentElement.style.setProperty(
        "--accent",
        currentColors[2]
    );


    document.documentElement.style.setProperty(
        "--background",
        currentColors[3]
    );


    document.documentElement.style.setProperty(
        "--text",
        currentColors[4]
    );

}


// ==========================================
// COPY HEX COLOR
// ==========================================

function copyColor(index) {

    const color =
        currentColors[index];


    navigator.clipboard
        .writeText(color)
        .then(() => {

            showToast(
                `${color} copied!`
            );

        })
        .catch(() => {

            showToast(
                "Unable to copy color"
            );

        });

}


// ==========================================
// LOCK / UNLOCK COLOR
// ==========================================

function toggleLock(index) {

    // Change lock status
    lockedColors[index] =
        !lockedColors[index];


    const lockButton =
        document.getElementById(
            `lock${index}`
        );


    if (lockedColors[index]) {

        lockButton.textContent = "🔒";

        showToast(
            "🔒 Color locked!"
        );

    } else {

        lockButton.textContent = "🔓";

        showToast(
            "🔓 Color unlocked!"
        );

    }

}


// ==========================================
// SAVE PALETTE
// ==========================================

function savePalette() {

    // Get already saved palettes
    let savedPalettes =
        JSON.parse(
            localStorage.getItem(
                "chromaiPalettes"
            )
        ) || [];


    // Create new palette object
    const newSavedPalette = {

        colors: [...currentColors],

        mood: selectedMood,

        category: selectedCategory,

        date:
            new Date()
                .toLocaleDateString()

    };


    // Add palette
    savedPalettes.push(
        newSavedPalette
    );


    // Save in browser
    localStorage.setItem(
        "chromaiPalettes",
        JSON.stringify(savedPalettes)
    );


    // Refresh saved palette section
    displaySavedPalettes();


    showToast(
        "♡ Palette saved successfully!"
    );

}


// ==========================================
// DISPLAY SAVED PALETTES
// ==========================================

function displaySavedPalettes() {

    const container =
        document.getElementById(
            "savedPalettes"
        );


    // Get saved palettes
    const savedPalettes =
        JSON.parse(
            localStorage.getItem(
                "chromaiPalettes"
            )
        ) || [];


    // If no palettes
    if (savedPalettes.length === 0) {

        container.innerHTML = `
            <p class="empty-message">
                No saved palettes yet.
                Generate and save your first palette!
            </p>
        `;

        return;

    }


    // Clear container
    container.innerHTML = "";


    // Create saved palette cards
    savedPalettes.forEach(
        (palette, index) => {

            const card =
                document.createElement("div");


            card.className =
                "saved-card";


            card.innerHTML = `

                <div class="saved-colors">

                    ${palette.colors.map(color => `

                        <div
                            class="saved-color"
                            style="background: ${color};"
                        ></div>

                    `).join("")}

                </div>


                <p style="
                    margin-top: 15px;
                    font-weight: 700;
                ">

                    ${palette.mood}
                    •
                    ${palette.category}

                </p>


                <button
                    onclick="loadSavedPalette(${index})"
                >

                    Use This Palette

                </button>

            `;


            container.appendChild(card);

        }

    );

}


// ==========================================
// LOAD SAVED PALETTE
// ==========================================

function loadSavedPalette(index) {

    const savedPalettes =
        JSON.parse(
            localStorage.getItem(
                "chromaiPalettes"
            )
        ) || [];


    // Load colors
    currentColors =
        [...savedPalettes[index].colors];


    // Update UI
    updatePaletteUI();


    // Scroll to palette section
    document
        .querySelector(".palette-section")
        .scrollIntoView({
            behavior: "smooth"
        });


    showToast(
        "Saved palette loaded!"
    );

}


// ==========================================
// DOWNLOAD PALETTE AS CSS
// ==========================================

function downloadCSS() {

    const cssContent = `

:root {
    --primary: ${currentColors[0]};
    --secondary: ${currentColors[1]};
    --accent: ${currentColors[2]};
    --background: ${currentColors[3]};
    --text: ${currentColors[4]};
}

`;


    // Create CSS file
    const blob =
        new Blob(
            [cssContent],
            {
                type: "text/css"
            }
        );


    const url =
        URL.createObjectURL(blob);


    // Create download link
    const link =
        document.createElement("a");


    link.href = url;


    link.download =
        "chromai-palette.css";


    // Download
    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);


    URL.revokeObjectURL(url);


    showToast(
        "Palette CSS downloaded!"
    );

}


// ==========================================
// NAVBAR SCROLL
// ==========================================

function scrollToGenerator() {

    document
        .getElementById("generator")
        .scrollIntoView({
            behavior: "smooth"
        });

}


// ==========================================
// TOAST MESSAGE
// ==========================================

function showToast(message) {

    const toast =
        document.getElementById("toast");


    toast.textContent =
        message;


    toast.classList.add("show");


    setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}


// ==========================================
// INITIAL PAGE LOAD
// ==========================================

// Show saved palettes
displaySavedPalettes();


// Set initial colors
updatePaletteUI();