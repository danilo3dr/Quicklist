const new_item = document.getElementById('new_item');
const items_list = document.getElementById('items-list');

const btn_new_item = document.getElementById('btn_new_item');
const notification = document.getElementById('notification');


btn_new_item.addEventListener('click', () => {
    if (new_item.value) {
        const new_item_element = document.createElement('li');
        const item_id = `item${items_list.children.length + 1}`;
        new_item_element.innerHTML = `
            <input type="checkbox" id="${item_id}">
            <label for="${item_id}">${new_item.value}</label>
            <button class="delete-btn">
                <img src="assets/delete.svg" alt="">
            </button>
        `;
        items_list.appendChild(new_item_element);
        new_item.value = '';
    }

    else{
        console.log('Digite um item para adicionar a lista')
    }
})



items_list.addEventListener('click', (event) => {
    const button = event.target.closest('.delete-btn');
    if (button) {
        const item = button.closest('li');
        if (item) {
            item.remove();
            notification.style.display = 'flex';
        } else {
            console.error('Elemento <li> não encontrado.');
        }
    }
});


notification.addEventListener('click', (event) => {
    if (event.target.classList.contains('notification-btn')) {
        notification.style.display = 'none';
    }
})