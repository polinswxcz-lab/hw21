
const peaks = [
    ['Говерла', 2061, 'Європа'],
    ['Еверест', 8849, 'Азія'],
    ['Кіліманджаро', 5895, 'Африка'],
    ['К2', 8611, 'Азія'],
    ['Монблан', 4806, 'Європа'],
    ['Канченджанга', 8586, 'Азія'],
    ['Лхоцзе', 8516, 'Азія'],
    ['Аконкагуа', 6961, 'Південна Америка'],
    ['Макалу', 8485, 'Азія'],
    ['Чо-Ойю', 8188, 'Азія'],
    ['Ельбрус', 5642, 'Європа'],
    ['Дхаулагірі', 8167, 'Азія'],
    ['Манаслу', 8163, 'Азія'],
    ['Деналі', 6190, 'Північна Америка'],
    ['Нанга-Парбат', 8126, 'Азія'],
    ['Аннапурна', 8091, 'Азія'],
    ['Гашербрум I', 8080, 'Азія'],
    ['Броуд-пік', 8051, 'Азія'],
    ['Гашербрум II', 8035, 'Азія'],
    ['Шишабангма', 8027, 'Азія']
];

const peaksContainer = document.getElementById('peaksContainer');
const pagination = document.getElementById('pagination');

const continentFilter = document.getElementById('continentFilter');
const sortSelect = document.getElementById('sortSelect');

const peaksPerPage = 6;

let currentPage = Number(localStorage.getItem('currentPage')) || 1;

let filteredPeaks = [...peaks];

let peaksChart = null;



function getPeaks() {
    let result = [...peaks];

    const continent = continentFilter.value;
    const sort = sortSelect.value;

    if (continent !== 'all') {
        result = result.filter(peak => peak[2] === continent);
    }

    if (sort === 'asc') {
        result.sort((a, b) => a[1] - b[1]);
    } else if (sort === 'desc') {
        result.sort((a, b) => b[1] - a[1]);
    }

    return result;
}



function renderPeaks() {
    const start = (currentPage - 1) * peaksPerPage;
    const currentPeaks = filteredPeaks.slice(start, start + peaksPerPage);

    peaksContainer.innerHTML = '';

    currentPeaks.forEach(peak => {
        const card = document.createElement('div');

        card.className = 'peak-card';

        card.innerHTML = `
            <h3>${peak[0]}</h3>
            <p class="height">${peak[1]} м</p>
            <p>частина світу: ${peak[2]}</p>
        `;

        peaksContainer.appendChild(card);
    });
}



function renderPagination() {
    const totalPages = Math.ceil(filteredPeaks.length / peaksPerPage);

    pagination.innerHTML = '';

    const prevButton = document.createElement('button');
    prevButton.textContent = 'назад';
    prevButton.disabled = currentPage === 1;
    prevButton.addEventListener('click', () => changePage(currentPage - 1));

    pagination.appendChild(prevButton);

    for (let i = 1; i <= totalPages; i++) {
        const button = document.createElement('button');

        button.textContent = i;

        if (i === currentPage) {
            button.classList.add('active');
        }

        button.addEventListener('click', () => changePage(i));

        pagination.appendChild(button);
    }

    const nextButton = document.createElement('button');
    nextButton.textContent = 'вперед';
    nextButton.disabled = currentPage === totalPages;
    nextButton.addEventListener('click', () => changePage(currentPage + 1));

    pagination.appendChild(nextButton);
}



function changePage(page) {
    const totalPages = Math.ceil(filteredPeaks.length / peaksPerPage);

    if (page < 1 || page > totalPages) {
        return;
    }

    currentPage = page;

    localStorage.setItem('currentPage', currentPage);

    update();
}



function updateChart(currentPeaks) {
    const labels = currentPeaks.map(peak => peak[0]);
    const heights = currentPeaks.map(peak => peak[1]);

    const ctx = document.getElementById('peaksChart');

    if (peaksChart) {
        peaksChart.destroy();
    }

    peaksChart = new Chart(ctx, {
        type: 'bar',

        data: {
            labels: labels,

            datasets: [{
                label: 'висота (м)',
                data: heights,
                backgroundColor: '#3b82f6',
                borderRadius: 6
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'висота в метрах'
                    }
                }
            }
        }
    });
}



function update() {
    filteredPeaks = getPeaks();

    const totalPages = Math.ceil(filteredPeaks.length / peaksPerPage);

    if (currentPage > totalPages) {
        currentPage = 1;
    }

    if (currentPage < 1) {
        currentPage = 1;
    }

    localStorage.setItem('currentPage', currentPage);

    renderPeaks();
    renderPagination();

    const start = (currentPage - 1) * peaksPerPage;
    const currentPeaks = filteredPeaks.slice(start, start + peaksPerPage);

    updateChart(currentPeaks);
}



continentFilter.addEventListener('change', () => {
    currentPage = 1;
    update();
});

sortSelect.addEventListener('change', () => {
    currentPage = 1;
    update();
});



update();
