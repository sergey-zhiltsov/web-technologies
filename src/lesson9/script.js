// Основа: https://github.com/tgulegacy/web-technologies-2024/tree/lesson9
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

function init() {
    // name — название, hasChildren — есть ли вложения, items — дочерние элементы.
    const data = {
        name: 'Каталог товаров',
        hasChildren: true,
        items: [
            {
                name: 'Мойки',
                hasChildren: true,
                items: [
                    {
                        name: 'Ulgran',
                        hasChildren: true,
                        items: [
                            { name: 'Smth', hasChildren: false, items: [] },
                            { name: 'Smth', hasChildren: false, items: [] }
                        ]
                    },
                    { name: 'Vigro Mramor', hasChildren: false, items: [] },
                    {
                        name: 'Handmade',
                        hasChildren: true,
                        items: [
                            { name: 'Smth', hasChildren: false, items: [] },
                            { name: 'Smth', hasChildren: false, items: [] }
                        ]
                    },
                    { name: 'Vigro Glass', hasChildren: false, items: [] }
                ]
            },
            {
                name: 'Фильтры',
                hasChildren: true,
                items: [
                    {
                        name: 'Ulgran',
                        hasChildren: true,
                        items: [
                            { name: 'Smth', hasChildren: false, items: [] },
                            { name: 'Smth', hasChildren: false, items: [] }
                        ]
                    },
                    { name: 'Vigro Mramor', hasChildren: false, items: [] }
                ]
            }
        ]
    };

    const items = new ListItems(document.getElementById('list-items'), data);
    items.render();
    items.init();

    function ListItems(el, data) {
        this.el = el;
        this.data = data;

        this.init = function () {
            // Один обработчик на весь каталог. Клик всплывает от нажатого элемента.
            this.el.addEventListener('click', event => {
                const button = event.target.closest('[data-open]');
                if (!button) return;

                const parent = button.closest('[data-parent]');
                this.toggleItems(parent);
            });
        };

        this.render = function () {
            this.el.insertAdjacentHTML('beforeend', this.renderParent(this.data));
        };

        this.renderParent = function (data) {
            let children = '';

            for (const item of data.items) {
                if (item.hasChildren) {
                    // Рекурсия: строим вложенный раздел тем же методом.
                    children += this.renderParent(item);
                } else {
                    // Конечный элемент: дальше спускаться не нужно.
                    children += this.renderChildren(item);
                }
            }

            return `
                <div class="list-item list-item_open" data-parent>
                    <button class="list-item__inner" type="button" data-open aria-expanded="true">
                        <img class="list-item__arrow" src="img/chevron-down.png" alt="">
                        <img class="list-item__folder" src="img/folder.png" alt="">
                        <span>${data.name}</span>
                    </button>
                    <div class="list-item__items">${children}</div>
                </div>
            `;
        };

        this.renderChildren = function (data) {
            return `
                <div class="list-item">
                    <div class="list-item__inner">
                        <img class="list-item__folder" src="img/folder.png" alt="">
                        <span>${data.name}</span>
                    </div>
                </div>
            `;
        };

        this.toggleItems = function (parent) {
            const isOpen = parent.classList.toggle('list-item_open');
            parent.querySelector('[data-open]').setAttribute('aria-expanded', String(isOpen));
        };
    }
}
