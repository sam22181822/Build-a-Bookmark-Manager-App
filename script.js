// Get DOM elements
const mainSection = document.getElementById('main-section');
const formSection = document.getElementById('form-section');
const bookmarkListSection = document.getElementById('bookmark-list-section');
const addBookmarkBtn = document.getElementById('add-bookmark-button');
const closeFormBtn = document.getElementById('close-form-button');
const addBookmarkFormBtn = document.getElementById('add-bookmark-button-form');
const viewCategoryBtn = document.getElementById('view-category-button');
const closeListBtn = document.getElementById('close-list-button');
const deleteBookmarkBtn = document.getElementById('delete-bookmark-button');
const categoryDropdown = document.getElementById('category-dropdown');
const categoryNameElements = document.querySelectorAll('.category-name');
const nameInput = document.getElementById('name');
const urlInput = document.getElementById('url');
const categoryList = document.getElementById('category-list');

// Get bookmarks from localStorage
const getBookmarks = () => {
  try {
    const bookmarks = JSON.parse(localStorage.getItem('bookmarks'));
    if (Array.isArray(bookmarks) && bookmarks.every(item => 
      typeof item === 'object' && 
      item !== null && 
      'name' in item && 
      'category' in item && 
      'url' in item
    )) {
      return bookmarks;
    }
    return [];
  } catch {
    return [];
  }
};

// Save bookmarks to localStorage
const saveBookmarks = (bookmarks) => {
  localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
};

// Toggle form visibility
const displayOrCloseForm = () => {
  mainSection.classList.toggle('hidden');
  formSection.classList.toggle('hidden');
};

// Toggle category list visibility
const displayOrHideCategory = () => {
  mainSection.classList.toggle('hidden');
  bookmarkListSection.classList.toggle('hidden');
};

// Update category name display
const updateCategoryName = () => {
  const selectedCategory = categoryDropdown.value;
  categoryNameElements.forEach(el => {
    el.textContent = selectedCategory;
  });
};

// Display bookmarks for selected category
const displayCategoryBookmarks = () => {
  const selectedCategory = categoryDropdown.value;
  const bookmarks = getBookmarks();
  const filteredBookmarks = bookmarks.filter(b => b.category === selectedCategory);
  
  // Clear the category list first to prevent duplicates
  categoryList.innerHTML = '';
  
  if (filteredBookmarks.length === 0) {
    const noBookmarksPara = document.createElement('p');
    noBookmarksPara.textContent = 'No Bookmarks Found';
    categoryList.appendChild(noBookmarksPara);
    return;
  }
  
  // Create a container for each bookmark
  filteredBookmarks.forEach((bookmark, index) => {
    // Create radio button
    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.id = bookmark.name;
    radio.value = bookmark.name;
    radio.name = 'bookmark';
    
    // Create label
    const label = document.createElement('label');
    label.htmlFor = bookmark.name;
    
    // Create anchor
    const anchor = document.createElement('a');
    anchor.textContent = bookmark.name;
    anchor.href = bookmark.url;
    anchor.target = '_blank';
    
    // Assemble elements
    label.appendChild(anchor);
    
    // Add to category list
    categoryList.appendChild(radio);
    categoryList.appendChild(label);
    
    // Add a line break or space for better readability (optional)
    categoryList.appendChild(document.createElement('br'));
  });
};

// Add bookmark
const addBookmark = () => {
  const name = nameInput.value.trim();
  const category = categoryDropdown.value;
  const url = urlInput.value.trim();
  
  if (!name || !url) {
    alert('Please fill in all fields');
    return;
  }
  
  const bookmarks = getBookmarks();
  
  // Check for duplicate bookmark
  const exists = bookmarks.some(b => b.name === name && b.category === category);
  if (exists) {
    alert('A bookmark with this name already exists in this category');
    return;
  }
  
  bookmarks.push({ name, category, url });
  saveBookmarks(bookmarks);
  
  nameInput.value = '';
  urlInput.value = '';
  displayOrCloseForm();
};

// Delete selected bookmark
const deleteBookmark = () => {
  const selectedRadio = document.querySelector('input[name="bookmark"]:checked');
  if (!selectedRadio) {
    alert('Please select a bookmark to delete');
    return;
  }
  
  const bookmarkName = selectedRadio.value;
  const selectedCategory = categoryDropdown.value;
  
  // Get current bookmarks
  let bookmarks = getBookmarks();
  
  // Filter out the selected bookmark
  bookmarks = bookmarks.filter(b => !(b.name === bookmarkName && b.category === selectedCategory));
  
  // Save updated bookmarks
  saveBookmarks(bookmarks);
  
  // Update the displayed list
  displayCategoryBookmarks();
};

// Event Listeners
addBookmarkBtn.addEventListener('click', () => {
  updateCategoryName();
  displayOrCloseForm();
});

closeFormBtn.addEventListener('click', displayOrCloseForm);

addBookmarkFormBtn.addEventListener('click', addBookmark);

viewCategoryBtn.addEventListener('click', () => {
  updateCategoryName();
  displayOrHideCategory();
  displayCategoryBookmarks();
});

closeListBtn.addEventListener('click', () => {
  // Hide bookmark list section and show main section
  displayOrHideCategory();
  // Clear the category list to prevent duplicates when opening next time
  categoryList.innerHTML = '';
});

deleteBookmarkBtn.addEventListener('click', deleteBookmark);