const pairInput = document.getElementById('pairInput');
const addBtn = document.getElementById('addBtn');
const sortNameBtn = document.getElementById('sortNameBtn');
const sortValueBtn = document.getElementById('sortValueBtn');
const deleteBtn = document.getElementById('deleteBtn');
const pairList = document.getElementById('pairList');

let pairs = [];

function validatePair(input) {
    const regex = /^\s*([a-zA-Z0-9]+)\s*=\s*([a-zA-Z0-9]+)\s*$/;
    const match = input.match(regex);
    if (match) {
        return { name: match[1], value: match[2] };
    }
    return null;
}

function renderList() {
    pairList.innerHTML = '';
    pairs.forEach(pair => {
        const option = document.createElement('option');
        option.text = `${pair.name} = ${pair.value}`;
        pairList.add(option);
    });
}

addBtn.addEventListener('click', () => {
    const result = validatePair(pairInput.value);
    if (result) {
        pairs.push(result);
        renderList();
        pairInput.value = '';
    } else {
        alert('Invalid format! Use Name=Value with alphanumeric characters only.');
    }
});

sortNameBtn.addEventListener('click', () => {
    pairs.sort((a, b) => a.name.localeCompare(b.name));
    renderList();
});

sortValueBtn.addEventListener('click', () => {
    pairs.sort((a, b) => a.value.localeCompare(b.value));
    renderList();
});

deleteBtn.addEventListener('click', () => {
    const selectedIndexes = Array.from(pairList.selectedOptions).map(opt => opt.index);
    pairs = pairs.filter((_, i) => !selectedIndexes.includes(i));
    renderList();
});
