document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Element Selectors ---
    const symptomsGrid = document.getElementById('symptomsGrid');
    const allSymptomCards = Array.from(symptomsGrid.getElementsByClassName('symptom-card'));

    const symptomSearchInput = document.getElementById('symptomSearchInput');
    const searchResults = document.getElementById('searchResults');
    const allSymptoms = allSymptomCards.map(card => ({
        element: card,
        en: card.dataset.symptom.toLowerCase(),
        hi: card.dataset.symptomHindi.toLowerCase(),
        enOriginal: card.dataset.symptom,
        hiOriginal: card.dataset.symptomHindi
    }));

    // --- Open Chat Page Function ---
    const openChatPage = (symptom) => {
        // Navigate to the new chat page, passing the symptom as a URL parameter
        window.location.href = `chat.html?symptom=${encodeURIComponent(symptom)}`;
    };

    // Function to show search suggestions in a dropdown
    const showSearchSuggestions = () => {
        const searchTerm = symptomSearchInput.value.toLowerCase().trim();
        searchResults.innerHTML = '';

        if (searchTerm.length === 0) {
            searchResults.classList.remove('visible');
            filterSymptomCards(''); // Show all cards if search is cleared
            return;
        }

        const matchingSymptoms = allSymptoms.filter(symptom => 
            symptom.en.includes(searchTerm) || symptom.hi.includes(searchTerm)
        );

        if (matchingSymptoms.length > 0) {
            matchingSymptoms.forEach(symptom => {
                const item = document.createElement('div');
                item.classList.add('suggestion-item');
                item.innerHTML = `<span class="english-name">${symptom.enOriginal}</span><span class="hindi-name">${symptom.hiOriginal}</span>`;
                item.addEventListener('click', () => { // When a suggestion is clicked
                    symptomSearchInput.value = symptom.enOriginal;
                    searchResults.classList.remove('visible');
                    filterSymptomCards(symptom.en); // Filter grid to show only this card
                });
                searchResults.appendChild(item);
            });
            searchResults.classList.add('visible');
        } else {
            searchResults.classList.remove('visible');
        }

        // Also filter the main grid live
        filterSymptomCards(searchTerm);
    };

    // Function to filter the main symptom cards grid
    const filterSymptomCards = (searchTerm) => {
        allSymptoms.forEach(symptom => {
            const isMatch = searchTerm === '' || symptom.en.includes(searchTerm) || symptom.hi.includes(searchTerm);
            if (isMatch) {
                symptom.element.classList.remove('hidden');
            } else {
                symptom.element.classList.add('hidden');
            }
        });
    };

    // Hide dropdown when clicking outside
    document.addEventListener('click', (event) => {
        // Check if the click is outside the entire search container
        const searchContainer = symptomSearchInput.closest('.search-container');
        if (searchContainer && !searchContainer.contains(event.target)) {
            searchResults.classList.remove('visible');
        }
    });

    const handleFilterButtonClick = () => {
        filterSymptomCards(symptomSearchInput.value.toLowerCase().trim());
        searchResults.classList.remove('visible');
    };
    // --- Event Listeners ---
    
    // --- Symptom Card Click to Open Chat Page ---
    allSymptomCards.forEach(card => {
        card.addEventListener('click', () => {
            const symptomName = card.dataset.symptom;
            openChatPage(symptomName);
        });
    });

    // Search and filter event listeners
    symptomSearchInput.addEventListener('keyup', showSearchSuggestions);
    document.getElementById('symptomSearchBtn').addEventListener('click', handleFilterButtonClick);
    
    // NOTE: The speech recognition for the main page search bar and the old chat widget
    // has been removed. The new chat page (`chat.js`) has its own speech recognition logic.
});
