let main = document.querySelector('.main');

let searchInput = document.querySelector('input');
let priceSelect = document.querySelector('#price');
let categorySelect = document.querySelector('#category');

let products = [];

fetch('https://fakestoreapi.com/products')
    .then(response => response.json())
    .then(data => {
        products = data;
        renderProducts(products);
    });

function renderProducts(data) {
    main.innerHTML = '';

    data.forEach(element => {
        let div = document.createElement('div');
        div.classList.add('card');
        div.innerHTML = `
            <img class="img" src="${element.image}" alt="">
            <h3 class="title">${element.title}</h3>
            <p class="price">${element.price}$</p>
            <p class="description" style="display:none">${element.description}</p>    
            <p class="category">${element.category}</p>
            <button class="btn">More Info</button>
        `;

        main.appendChild(div);

        let btn = div.querySelector('.btn');
        let description = div.querySelector('.description');
        let title = div.querySelector('.title');
        let price = div.querySelector('.price');
        let img = div.querySelector('.img');
        let category = div.querySelector('.category');

        btn.addEventListener('click', () => {
            if (description.style.display === 'none') {
                description.style.display = 'block';
                div.style.width = '400px';
                div.style.height = '500px';
                category.style.display = 'none';
                title.style.display = 'none';
                price.style.display = 'none';
                img.style.display = 'none';
            } else {
                description.style.display = 'none';
                div.style.height = '400px';
                div.style.width = '300px';
                category.style.display = 'block';
                title.style.display = 'block';
                price.style.display = 'block';
                img.style.display = 'block';
            }
        });
    });
}

function filterProducts() {
    let searchValue = searchInput.value.toLowerCase().trim();
    let priceValue = priceSelect.value;
    let categoryValue = categorySelect.value;

    let result = [...products];

    if (searchValue !== '') {
        result = result.filter(item =>
            item.title.toLowerCase().includes(searchValue)
        );
    }

    if (priceValue === '0-100') {
        result = result.filter(item => item.price <= 100);
    }

    if (priceValue === '100+') {
        result = result.filter(item => item.price > 100);
    }

    if (categoryValue !== '') {
        result = result.filter(item =>
            item.category === categoryValue
        );
    }

    renderProducts(result);
}

searchInput.addEventListener('input', filterProducts);
priceSelect.addEventListener('change', filterProducts);
categorySelect.addEventListener('change', filterProducts);
