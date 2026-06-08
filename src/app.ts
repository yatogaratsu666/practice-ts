type BookCategory = "Художественная литература" | "Наука и IT" | "История" | "Психология" | "Биография";

const CATEGORIES: BookCategory[] = [
    "Художественная литература",
    "Наука и IT",
    "История",
    "Психология",
    "Биография"
];

interface Book {
    id: string;
    title: string;
    author: string;
    category: BookCategory;
}

let books: Book[] = [];
let selectedCategory: BookCategory = CATEGORIES[0];
let editingBookId: string | null = null;

const categoriesListContainer = document.getElementById("categories-list") as HTMLDivElement;
const booksListContainer = document.getElementById("books-list") as HTMLDivElement;
const selectedCategoryTitle = document.getElementById("selected-category-title") as HTMLSpanElement;
const bookForm = document.getElementById("book-form") as HTMLFormElement;
const bookIdInput = document.getElementById("book-id") as HTMLInputElement;
const bookTitleInput = document.getElementById("book-title") as HTMLInputElement;
const bookAuthorInput = document.getElementById("book-author") as HTMLInputElement;
const bookCategorySelect = document.getElementById("book-category") as HTMLSelectElement;
const formTitle = document.getElementById("form-title") as HTMLHeadingElement;
const submitBtn = document.getElementById("submit-btn") as HTMLButtonElement;
const cancelBtn = document.getElementById("cancel-btn") as HTMLButtonElement;

function init(): void {
    initSelect();
    renderCategories();
    renderBooks();
    
    bookForm.addEventListener("submit", handleFormSubmit);
    cancelBtn.addEventListener("click", resetForm);
}

function initSelect(): void {
    bookCategorySelect.innerHTML = "";
    CATEGORIES.forEach(category => {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        bookCategorySelect.appendChild(option);
    });
}

function renderCategories(): void {
    categoriesListContainer.innerHTML = "";
    CATEGORIES.forEach(category => {
        const div = document.createElement("div");
        div.className = "category-item";
        if (category === selectedCategory) {
            div.classList.add("active");
        }
        div.textContent = category;
        div.addEventListener("click", () => {
            selectedCategory = category;
            renderCategories();
            renderBooks();
        });
        categoriesListContainer.appendChild(div);
    });
}

function renderBooks(): void {
    booksListContainer.innerHTML = "";
    selectedCategoryTitle.textContent = selectedCategory;

    const filteredBooks = books.filter(book => book.category === selectedCategory);

    if (filteredBooks.length === 0) {
        const emptyDiv = document.createElement("div");
        emptyDiv.className = "empty-message";
        emptyDiv.textContent = "В этой категории пока нет книг.";
        booksListContainer.appendChild(emptyDiv);
        return;
    }

    filteredBooks.forEach(book => {
        const div = document.createElement("div");
        div.className = "book-item";

        const info = document.createElement("p");
        info.innerHTML = `<strong>${book.title}</strong> — ${book.author}`;
        div.appendChild(info);

        const editBtn = document.createElement("button");
        editBtn.textContent = "Редактировать";
        editBtn.addEventListener("click", () => startEdit(book));
        div.appendChild(editBtn);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Удалить";
        deleteBtn.addEventListener("click", () => deleteBook(book.id));
        div.appendChild(deleteBtn);

        booksListContainer.appendChild(div);
    });
}

function handleFormSubmit(event: Event): void {
    event.preventDefault();

    const title = bookTitleInput.value.trim();
    const author = bookAuthorInput.value.trim();
    const category = bookCategorySelect.value as BookCategory;

    if (!title || !author) return;

    if (editingBookId) {
        books = books.map(book => 
            book.id === editingBookId ? { ...book, title, author, category } : book
        );
    } else {
        const newBook: Book = {
            id: Date.now().toString(),
            title,
            author,
            category
        };
        books.push(newBook);
    }

    resetForm();
    renderBooks();
    renderCategories();
}

function startEdit(book: Book): void {
    editingBookId = book.id;
    bookIdInput.value = book.id;
    bookTitleInput.value = book.title;
    bookAuthorInput.value = book.author;
    bookCategorySelect.value = book.category;

    formTitle.textContent = "Редактировать книгу";
    submitBtn.textContent = "Обновить";
    cancelBtn.style.display = "inline-block";
}

function resetForm(): void {
    editingBookId = null;
    bookForm.reset();
    bookIdInput.value = "";
    formTitle.textContent = "Добавить книгу";
    submitBtn.textContent = "Сохранить";
    cancelBtn.style.display = "none";
}

function deleteBook(id: string): void {
    books = books.filter(book => book.id !== id);
    if (editingBookId === id) {
        resetForm();
    }
    renderBooks();
}

document.addEventListener("DOMContentLoaded", init);
