const properties = [
    {id:1, isRes: true, title: "Студия в центре города", price: 35, desc:"Поблизости находятся 3 станции метро. Вся инфраструктура в шаговой доступности", img: "https://img.dmclk.ru/c960x640q80/vitrina/owner/0f/d4/0fd4eb9ee4124c1ea99fa90bc3394a8b.jpg", rooms:1, residential:true},
    {id:2, isRes: false, title: "Студия на окраине города", price: 15, desc:"До метро 10 минут на автобусе. Поблизости магазины и школа", img: "https://avatars.mds.yandex.net/get-realty-offers/12719313/cb6da208-992c-487d-8700-a467cf1297b1/app_large", rooms: 2, residential: false},
    {id:3, isRes: true, title: "Двухкомнатная в центре города", price: 55, desc:"Поблизости находятся 5 станций метро. Вся инфраструктура в шаговой доступности. Цена снижена из-за необходимости срочной продажи", img: "https://img.dmclk.ru/c960x640q80/vitrina/44/7e/447e6104b5da917e398325d3b1794c6ba184041a.jpg", rooms: 5, residential: false},
    {id:4, isRes: false, title: "Однокомнатная", price: 25, desc:"Поблизости находятся станция Алтуфьево. Неблагополучный район", img: "https://static.bn.ru/s/640x480/images/photo/2024_02/feed-image-7956001_sb.jpg", rooms: 4, residential: true},
    {id:5, isRes: true, title: "Нежилое помещение", price: 85, desc:"Идеально подойдёт для гипермаркета. Помещение занимает весь первый этаж", img: "https://27.img.avito.st/image/1/1.dmGg87a62ojaWhSAwOYjZHtQ3IIenNJGHFDYjgBS2A.1j9MIB6ofKJNoDh0bG9YPJxvOVwh571dJbNHD8hS-uc", rooms: 2, residential: true},
];

const container = document.getElementById('property-container');
const minInput = document.getElementById('min-price');
const maxInput = document.getElementById('max-price');
const applyBtn = document.getElementById('apply-filter');
const leftCheck = document.getElementById('residential');
const rightCheck = document.getElementById('commercial');

//работа с компонентами модального окна
const modalOverlay = document.getElementById('modal-overlay');
const close_btn = document.getElementById('modal-close');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalPrice = document.getElementById('modal-price');
const modalType = document.getElementById('modal-type'); 
const modalDesc = document.getElementById('modal-desc');
const fav_btn = document.getElementById('modal-btn');

// console.log(container, minInput, maxInput, applyBtn);
applyBtn.addEventListener('click', start);

renderProperties(properties);

function start()
{
    const minVal = parseInt(minInput.value);
    const maxVal = parseInt(maxInput.value)

    const isRes = leftCheck.checked;
    const isCom = rightCheck.checked;
    // console.log(isRes, isCom);

    const filtred = properties.filter(item => {
        const price = item.price >= minVal && item.price<= maxVal;

        let type = false;
        if (item.isRes && isRes){
            type = true;
        }

           if (!item.isRes && isCom){
            type = true;
        }

         return price && type;
         //item проходит фильтрацию только если price и type имеют значения true
    });

    renderProperties(filtred);
}

function renderProperties(properties)
{
    container.innerHTML = '';

    properties.forEach(item => {
        const card = document.createElement('article');
        card.className = 'card';

        card.innerHTML = `
            <img src="${item.img}" alt="${item.img}">
            <div class="card-content">
            <div class="card-title">${item.title}</div>
            <div class="card-price"> <strong>${item.price}</strong> </div>
            <div class="card-type"> <strong>${item.isRes ? 'Жилое' : 'Коммерческое'}</strong> </div>
            <div class="card-desc">${item.desc}</div>
            <div class="card-actions">
                <button class="btn-more data-id="${item.id}">Подробнее</button>
                <button class="btn-fav">♡</button>
            </div>
    </div>
        `;

        container.appendChild(card);
    });
}