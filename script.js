// check book in local storage
const STORAGE_KEY = 'BOOKSHELF';
const storedData = localStorage.getItem('BOOKSHELF');
const books = (storedData) ? JSON.parse(storedData) : [];
renderBooks();

// function to generate book id
function generateBookId() {
    return new Date().getTime();
}

// function for adding book to local storage
function addBook() {
    // form data
    const bookTitle = document.getElementById('inputBookTitle').value;
    const bookAuthor = document.getElementById('inputBookAuthor').value;
    const bookYear = document.getElementById('inputBookYear').value;
    const bookIsComplete = document.getElementById('inputBookIsComplete').checked;
    
    const book = {
        id: generateBookId(),
        title: bookTitle,
        author: bookAuthor,
        year: bookYear,
        isComplete: bookIsComplete,
    };

    books.push(book);
    renderBooks();
    saveBooks();
}

// function for card book element
function createBookElement(book) {
    const actionLabel = book.isComplete ? 'Belum selesai dibaca' : 'Selesai dibaca';
    const actionClass = book.isComplete ? 'btn-warning' : 'btn-success';
    
    return `
        <div class="card mb-3 book-item shadow-sm">
            <div class="card-body">
                <h5 class="card-title fw-bold">${book.title}</h5>
                <p class="card-text text-muted mb-3">
                    <small>Penulis: ${book.author} | Tahun: ${book.year}</small>
                </p>
                
                <div class="d-flex gap-2">
                    <button class="btn btn-sm ${actionClass}" onclick="toggleBookStatus(${book.id})">
                        ${actionLabel}
                    </button>
                    
                    <button class="btn btn-sm btn-danger" onclick="deleteBook(${book.id})">
                        Hapus
                    </button>
                </div>
            </div>
        </div>
    `;
}

// function for rendering books
function renderBooks() {
    const incompleteBooksList = document.getElementById('incompleteBookshelfList');
    const completeBooksList = document.getElementById('completeBookshelfList');

    incompleteBooksList.innerHTML = '';
    completeBooksList.innerHTML = '';

    for(let book of books) {
        const bookElement = createBookElement(book);
        if(book.isComplete) {
            completeBooksList.innerHTML += bookElement;
        } else {
            incompleteBooksList.innerHTML += bookElement;
        }
    }
}

// event for form
document.querySelector('#inputBook').addEventListener('submit', (e) => {
    e.preventDefault();
    addBook();
    e.target.reset();
})

// function for toggle book status
function toggleBookStatus(bookId) {
    for(let book of books) {
        if(book.id === bookId) {
            book.isComplete = !book.isComplete;
            renderBooks();
            saveBooks();
            break;
        }
    }
}

// function for delete book
function deleteBook(bookId) {
    for(let book of books) {
        if(book.id === bookId) {
            books.splice(books.indexOf(book), 1);
            renderBooks();
            saveBooks();
            break;
        }
    }
}

// function for save book to local storage
function saveBooks() {
    const parsed = JSON.stringify(books);
    localStorage.setItem(STORAGE_KEY, parsed);
}