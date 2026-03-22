// DOM Elements
const decreaseBtn = document.getElementById('decreaseBtn');
const increaseBtn = document.getElementById('increaseBtn');
const resetBtn = document.getElementById('resetBtn');
const counterLabel = document.getElementById('counter');
const incrementValueInput = document.getElementById('incrementValue');
const minLimitInput = document.getElementById('minLimit');
const maxLimitInput = document.getElementById('maxLimit');
const presetBtns = document.querySelectorAll('.presetBtn');
const darkModeToggle = document.getElementById('darkModeToggle');
const totalIncreasesSpan = document.getElementById('totalIncreases');
const totalDecreasesSpan = document.getElementById('totalDecreases');
const totalChangesSpan = document.getElementById('totalChanges');
const clearStatsBtn = document.getElementById('clearStatsBtn');

// State
let counter = 0;
let totalIncreases = 0;
let totalDecreases = 0;
let isDarkMode = false;

// Load data from localStorage
function loadFromStorage() {
    const savedCounter = localStorage.getItem('counter');
    const savedIncrement = localStorage.getItem('incrementValue');
    const savedMinLimit = localStorage.getItem('minLimit');
    const savedMaxLimit = localStorage.getItem('maxLimit');
    const savedIncreases = localStorage.getItem('totalIncreases');
    const savedDecreases = localStorage.getItem('totalDecreases');
    const savedDarkMode = localStorage.getItem('darkMode');

    if (savedCounter) counter = parseInt(savedCounter);
    if (savedIncrement) incrementValueInput.value = savedIncrement;
    if (savedMinLimit) minLimitInput.value = savedMinLimit;
    if (savedMaxLimit) maxLimitInput.value = savedMaxLimit;
    if (savedIncreases) totalIncreases = parseInt(savedIncreases);
    if (savedDecreases) totalDecreases = parseInt(savedDecreases);
    if (savedDarkMode === 'true') {
        isDarkMode = true;
        document.body.classList.add('darkMode');
        darkModeToggle.textContent = '☀️ Light Mode';
    }

    counterLabel.textContent = counter;
    updateStatistics();
}

// Save data to localStorage
function saveToStorage() {
    localStorage.setItem('counter', counter);
    localStorage.setItem('incrementValue', incrementValueInput.value);
    localStorage.setItem('minLimit', minLimitInput.value);
    localStorage.setItem('maxLimit', maxLimitInput.value);
    localStorage.setItem('totalIncreases', totalIncreases);
    localStorage.setItem('totalDecreases', totalDecreases);
    localStorage.setItem('darkMode', isDarkMode);
}

// Update button text to show current increment value
function updateButtonText() {
    const incrementValue = parseInt(incrementValueInput.value) || 1;
    increaseBtn.textContent = `Increase by ${incrementValue}`;
    decreaseBtn.textContent = `Decrease by ${incrementValue}`;
}

// Update statistics display
function updateStatistics() {
    totalIncreasesSpan.textContent = totalIncreases;
    totalDecreasesSpan.textContent = totalDecreases;
    totalChangesSpan.textContent = totalIncreases + totalDecreases;
}

// Check limits
function checkLimits() {
    const minLimit = minLimitInput.value ? parseInt(minLimitInput.value) : null;
    const maxLimit = maxLimitInput.value ? parseInt(maxLimitInput.value) : null;

    if (minLimit !== null && counter < minLimit) {
        counter = minLimit;
        counterLabel.textContent = counter;
        alert(`Minimum limit is ${minLimit}`);
    }
    if (maxLimit !== null && counter > maxLimit) {
        counter = maxLimit;
        counterLabel.textContent = counter;
        alert(`Maximum limit is ${maxLimit}`);
    }
}

// Animate counter update
function animateCounter() {
    counterLabel.classList.add('animate');
    setTimeout(() => counterLabel.classList.remove('animate'), 300);
}

increaseBtn.onclick = function() {
    const incrementValue = parseInt(incrementValueInput.value) || 1;
    counter += incrementValue;
    totalIncreases++;
    checkLimits();
    counterLabel.textContent = counter;
    animateCounter();
    saveToStorage();
    updateStatistics();
}

decreaseBtn.onclick = function() {
    const incrementValue = parseInt(incrementValueInput.value) || 1;
    counter -= incrementValue;
    totalDecreases++;
    checkLimits();
    counterLabel.textContent = counter;
    animateCounter();
    saveToStorage();
    updateStatistics();
}

resetBtn.onclick = function() {
    counter = 0;
    counterLabel.textContent = counter;
    animateCounter();
    saveToStorage();
}

// Preset buttons
presetBtns.forEach(btn => {
    btn.onclick = function() {
        const value = parseInt(btn.getAttribute('data-value'));
        counter += value;
        totalIncreases++;
        checkLimits();
        counterLabel.textContent = counter;
        animateCounter();
        saveToStorage();
        updateStatistics();
    }
});

// Update button text when increment value changes
incrementValueInput.addEventListener('change', updateButtonText);
incrementValueInput.addEventListener('input', updateButtonText);

// Keyboard support
document.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        increaseBtn.click();
    } else if (event.key === 'ArrowUp') {
        increaseBtn.click();
        event.preventDefault();
    } else if (event.key === 'ArrowDown') {
        decreaseBtn.click();
        event.preventDefault();
    }
});

// Dark mode toggle
darkModeToggle.onclick = function() {
    isDarkMode = !isDarkMode;
    document.body.classList.toggle('darkMode');
    darkModeToggle.textContent = isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode';
    saveToStorage();
}

// Clear statistics
clearStatsBtn.onclick = function() {
    if (confirm('Are you sure you want to clear statistics?')) {
        totalIncreases = 0;
        totalDecreases = 0;
        updateStatistics();
        saveToStorage();
    }
}

// Initialize
loadFromStorage();
updateButtonText();

