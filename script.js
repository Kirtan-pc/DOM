// DOM Manipulation Tasks

// Task 1: Change Paragraph Text
const changeTextBtn = document.getElementById('changeTextBtn');
const dynamicParagraph = document.getElementById('dynamicParagraph');

let textChanged = false;

changeTextBtn.addEventListener('click', function() {
    if (!textChanged) {
        dynamicParagraph.textContent = 'The text has been changed! Click again to change it back.';
        changeTextBtn.textContent = 'Reset Text';
        textChanged = true;
    } else {
        dynamicParagraph.textContent = 'This is the original text. Click the button to change me!';
        changeTextBtn.textContent = 'Change Text';
        textChanged = false;
    }
});

// Task 2 & 3: Dynamic List Management
const addItemBtn = document.getElementById('addItemBtn');
const removeItemBtn = document.getElementById('removeItemBtn');
const itemInput = document.getElementById('itemInput');
const dynamicList = document.getElementById('dynamicList');

let itemCount = 2; // Starting with 2 initial items

// Add Item to List
addItemBtn.addEventListener('click', function() {
    const itemText = itemInput.value.trim();

    if (itemText === '') {
        alert('Please enter an item name!');
        return;
    }

    // Create new list item
    const newItem = document.createElement('li');
    newItem.textContent = itemText;
    
    // Add to list
    dynamicList.appendChild(newItem);

    // Clear input field
    itemInput.value = '';
    itemInput.focus();

    itemCount++;
});

// Remove Last Item
removeItemBtn.addEventListener('click', function() {
    const listItems = dynamicList.getElementsByTagName('li');

    if (listItems.length === 0) {
        alert('The list is empty! Nothing to remove.');
        return;
    }

    // Remove the last item
    listItems[listItems.length - 1].remove();
    itemCount--;
});

// Allow adding items by pressing Enter key
itemInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addItemBtn.click();
    }
});