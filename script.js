console.log("script.js loaded successfully.");

document.addEventListener('DOMContentLoaded', () => {
    console.log("DOM fully loaded and parsed. Initializing script...");

    try {
        // --- Element Initialization ---
        const startOverlay = document.getElementById('startOverlay');
        const pages = {
            memories: document.getElementById('memoriesPage'),
            quiz: document.getElementById('quizPage'),
            countdown: document.getElementById('countdownPage')
        };
        const birthdaySong = document.getElementById('birthdaySong');
        const favSong = document.getElementById('favSong');

        console.log("Overlay element found:", startOverlay);
        console.log("Page elements found:", pages);
        console.log("Audio elements found:", { birthdaySong, favSong });

        // --- Critical Path Checks ---
        if (!startOverlay) {
            console.error("CRITICAL: Start overlay not found!");
            return;
        }
        if (Object.values(pages).some(p => !p)) {
            console.error("CRITICAL: One or more page elements are missing! Check the HTML IDs.");
            return;
        }

        // --- Event Listeners ---
        startOverlay.addEventListener('click', () => {
            console.log("Start overlay clicked. Starting experience.");
            if (birthdaySong) {
                birthdaySong.play().catch(e => console.error("Birthday song failed to play:", e));
            }
            startOverlay.classList.add('hidden');
        }, { once: true });
        
        document.querySelectorAll('button[onclick]').forEach(button => {
            console.log(`Attaching listener to button: ${button.textContent.trim()}`);
        });

        // --- Initial Population ---
        populateTimeline();
        populateQuiz();
        startCountdown();

        console.log("Initialization complete. Waiting for user interaction.");

    } catch (error) {
        console.error("An error occurred during initialization:", error);
    }
});

function changePage(pageId) {
    console.log(`changePage CALLED with pageId: '${pageId}'`);
    try {
        const activePage = document.querySelector('.page.active');
        if (activePage) {
            console.log(`Removing 'active' class from #${activePage.id}`);
            activePage.classList.remove('active');
        } else {
            console.warn("Could not find a page with class 'active' to remove.");
        }

        const newPage = document.getElementById(pageId);
        if (newPage) {
            console.log(`Adding 'active' class to #${newPage.id}`);
            newPage.classList.add('active');
        } else {
            console.error(`Failed to find page with ID: #${pageId}`);
        }
    } catch (error) {
        console.error(`Error inside changePage('${pageId}'):`, error);
    }
}



// --- Page 2: Memories ---
const timelineData = [
    { date: "07-12-2022", title: "Our First Conversation", description: "The beginning that changed everything. From a simple message to a whole world of love." },
    { date: "08-12-2022", title: "Our First Meeting", description: "The moment everything turned from virtual to real and tangible. I can't forget it." },
    { date: "29-11-2023", title: "Your First Birthday with Me", description: "A whole year of love! The best memory and the most beautiful celebration of your day." },
    { date: "17-10-2024", title: "First Visit to Your University", description: "Pride and a smile, the day I saw the world you are building and witnessed your achievements." },
    { date: "29-11-2025", title: "Your Birthday Today! 🎂", description: "A new year of happiness and adventures. Every year, you are my joy and support." },
    { date: "06-06-2026", title: "Our Engagement", description: "The day we promised each other a beautiful future." },
    { date: "30-11-2030", title: "Our Wedding Day", description: "The most beautiful day of my life, the beginning of a new chapter of eternal love." }
];
function populateTimeline() {
    console.log("Populating timeline...");
    const timelineContainer = document.getElementById('timeline');
    if (!timelineContainer) {
        console.error("Timeline container not found.");
        return;
    }
    timelineData.forEach(item => {
        const timelineItem = document.createElement('div');
        timelineItem.className = 'mb-8 relative';
        timelineItem.innerHTML = `
            <div class="absolute w-4 h-4 bg-pink-500 rounded-full left-[-20px] top-2 border-4 border-white"></div>
            <p class="text-sm text-pink-500 ml-4">${item.date}</p>
            <h4 class="text-xl lg:text-2xl font-bold text-pink-800">${item.title}</h4>
            <p class="text-gray-700 lg:text-lg">${item.description}</p>
        `;
        timelineContainer.appendChild(timelineItem);
    });
}

// --- Album Popup ---
const galleries = {
    1: {
        images: ["pictures/gallery_album/1.jpg", "pictures/main_album/1-1.jpg", "pictures/main_album/1-2.jpg", "pictures/main_album/1-3.jpg"],
        gridCols: 'grid-cols-2'
    },
    2: {
        images: ["pictures/gallery_album/2.jpg", "pictures/main_album/2-1.jpg", "pictures/main_album/2-2.jpg", "pictures/main_album/2-3.jpg"],
        gridCols: 'grid-cols-2'
    },
    3: {
        images: ["pictures/gallery_album/3.jpg", "pictures/main_album/3-1.jpg", "pictures/main_album/3-2.jpg", "pictures/main_album/3-3.jpg"],
        gridCols: 'grid-cols-2'
    },
    4: {
        images: ["pictures/gallery_album/4.jpg", "pictures/main_album/4-1.JPG", "pictures/main_album/4-2.JPG", "pictures/main_album/4-3.JPG"],
        gridCols: 'grid-cols-2'
    }
};

window.openAlbumPopup = function(albumId) {
    console.log(`openAlbumPopup called for album ${albumId}.`);
    const popup = document.getElementById('albumPopup');
    const galleryContainer = document.getElementById('galleryGrid');
    const album = galleries[albumId];

    if (popup && galleryContainer && album) {
        // Clear previous images
        galleryContainer.innerHTML = '';

        // Update grid columns
        galleryContainer.className = `grid ${album.gridCols} gap-2 sm:gap-4 flex-grow overflow-y-auto`;

        // Populate with new images
        if (album.images.length > 0) {
            album.images.forEach(src => {
                const img = document.createElement('img');
                img.src = src;
                img.className = 'w-full object-cover rounded shadow-md aspect-square gallery-image cursor-pointer';
                img.onclick = (event) => {
                    event.stopPropagation();
                    openFullImage(src);
                };
                galleryContainer.appendChild(img);
            });
        } else {
            galleryContainer.innerHTML = '<p class="text-center text-gray-500 col-span-full">There are no photos in this album yet.</p>';
        }

        popup.classList.remove('hidden');
        popup.classList.add('flex'); // Use flex for centering
    }
}

window.openFullImage = function(src) {
    const fullImagePopup = document.getElementById('fullImagePopup');
    const fullImage = document.getElementById('fullImage');
    if (fullImagePopup && fullImage) {
        fullImage.src = src;
        fullImagePopup.classList.remove('hidden');
        fullImagePopup.classList.add('flex');
    }
}

window.closeFullImage = function() {
    const fullImagePopup = document.getElementById('fullImagePopup');
    if (fullImagePopup) {
        fullImagePopup.classList.add('hidden');
        fullImagePopup.classList.remove('flex');
    }
}

window.closeAlbumPopup = function() {
    console.log("closeAlbumPopup called.");
    const popup = document.getElementById('albumPopup');
    if (popup) {
        popup.classList.add('hidden');
        popup.classList.remove('flex');
    }
}

// --- Page 3: Quiz ---
const quizData = [
    { question: "What is my favorite color ?", id: "q1" },
    { question: "What is my favorite car ?", id: "q2" },
    { question: "What is my dream travel destination?", id: "q3" },
    { question: "What is my favorite movie ?", id: "q4" },
    { question: "What is my favorite meal ?", id: "q5" }
];

function populateQuiz() {
    console.log("Populating quiz...");
    const quizForm = document.getElementById('quizForm');
    if(!quizForm) {
        console.error("Quiz form not found.");
        return;
    }
    quizData.forEach(q => {
        const questionElement = document.createElement('div');
        questionElement.innerHTML = `
            <label for="${q.id}" class="block text-lg lg:text-xl text-left font-semibold text-gray-700 mb-1">${q.question}</label>
            <input type="text" id="${q.id}" name="${q.id}" oninput="checkFormCompletion()" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-yellow-500 focus:border-yellow-500">
        `;
        quizForm.appendChild(questionElement);
    });
}

window.checkFormCompletion = function() {
    const inputs = quizData.map(q => document.getElementById(q.id).value);
    const allFilled = inputs.every(input => input.trim() !== '');
    document.getElementById('submitQuiz').disabled = !allFilled;
}

window.showQuizResult = function() {
    console.log("showQuizResult called.");
    document.getElementById('quizResult').classList.remove('hidden');
    document.getElementById('submitQuiz').classList.add('hidden');
}

// --- Page 4: Countdown ---
function startCountdown() {
    console.log("Starting countdown.");
    const countdownDate = new Date('November 29, 2025 12:00:00').getTime();

    const interval = setInterval(() => {
        const now = new Date().getTime();
        const distance = countdownDate - now;

        if (document.getElementById('days')) {
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            document.getElementById('days').innerText = String(days).padStart(2, '0');
            document.getElementById('hours').innerText = String(hours).padStart(2, '0');
            document.getElementById('minutes').innerText = String(minutes).padStart(2, '0');
            document.getElementById('seconds').innerText = String(seconds).padStart(2, '0');
        }

        if (distance < 0) {
            clearInterval(interval);
            console.log("Countdown finished.");
            const timer = document.getElementById('countdownTimer');
            const surprise = document.getElementById('finalSurprise');
            if(timer) timer.classList.add('hidden');
            if(surprise) surprise.classList.remove('hidden');
        }
    }, 1000);
}
