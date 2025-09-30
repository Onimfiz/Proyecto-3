function createStars(rating) {
    let stars = '';
    for (let i = 0; i < Math.floor(rating); i++) {
        stars += '⭐';
    }
    return stars;
}

function createCoffeeCard(coffee) {
    const card = document.createElement('div');
    card.className = 'coffee-card';

    card.innerHTML = `
        <div style="position: relative;">
            <img src="${coffee.image}" alt="${coffee.name}" class="card-image">
            ${coffee.popular ? '<div class="popular-badge">Popular</div>' : ''}
        </div>
        <div class="card-content">
            <div class="card-header">
                <h3 class="card-title">${coffee.name}</h3>
                <div class="card-price">${coffee.price}</div>
            </div>
            <div class="card-rating">
                ${coffee.rating ? `
                    <span class="stars">${createStars(coffee.rating)}</span>
                    <span class="rating-text">${coffee.rating}</span>
                    <span class="votes">(${coffee.votes} votes)</span>
                ` : '<span class="no-ratings">✖️ No ratings</span>'}
                ${!coffee.available ? '<span class="sold-out">Sold out</span>' : ''}
            </div>
        </div>
    `;

    return card;
}

function loadCoffees() {
    const coffeeGrid = document.getElementById('coffeeGrid');

    try {

        //throw new Error("Hubo un error al traer los cafés");

        fetch('https://raw.githubusercontent.com/devchallenges-io/curriculum/refs/heads/main/4-frontend-libaries/challenges/group_1/data/simple-coffee-listing-data.json')
            .then(response => {
                if (!response.ok) {
                    throw new Error("Error en la respuesta del servidor");
                }
                return response.json();
            })
            .then(data => {
                data.forEach(coffee => {
                    const card = createCoffeeCard(coffee);
                    coffeeGrid.appendChild(card);
                });
            })
            .catch(error => {
                throw error;
            });

    } catch (error) {
        coffeeGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 40px;">
                <p style="color: #ED735D; font-size: 18px; margin-bottom: 10px;">⚠️ Error</p>
                <p style="color: #6F757C; font-size: 14px;">${error.message}</p>
            </div>
        `;
    }
}

document.addEventListener('DOMContentLoaded', loadCoffees);