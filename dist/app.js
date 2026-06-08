"use strict";
const CATEGORIES = [
    "Художественная литература",
    "Наука и IT",
    "История",
    "Психология",
    "Биография"
];
let books = [];
let selectedCategory = CATEGORIES[0];
let editingBookId = null;
const categoriesListContainer = document.getElementById("categories-list");
const booksListContainer = document.getElementById("books-list");
const selectedCategoryTitle = document.getElementById("selected-category-title");
const bookForm = document.getElementById("book-form");
const bookIdInput = document.getElementById("book-id");
const bookTitleInput = document.getElementById("book-title");
const bookAuthorInput = document.getElementById("book-author");
const bookCategorySelect = document.getElementById("book-category");
const formTitle = document.getElementById("form-title");
const submitBtn = document.getElementById("submit-btn");
const cancelBtn = document.getElementById("cancel-btn");
function init() {
    initSelect();
    renderCategories();
    renderBooks();
    bookForm.addEventListener("submit", handleFormSubmit);
    cancelBtn.addEventListener("click", resetForm);
}
function initSelect() {
    bookCategorySelect.innerHTML = "";
    CATEGORIES.forEach(category => {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        bookCategorySelect.appendChild(option);
    });
}
function renderCategories() {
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
function renderBooks() {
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
function handleFormSubmit(event) {
    event.preventDefault();
    const title = bookTitleInput.value.trim();
    const author = bookAuthorInput.value.trim();
    const category = bookCategorySelect.value;
    if (!title || !author)
        return;
    if (editingBookId) {
        books = books.map(book => book.id === editingBookId ? { ...book, title, author, category } : book);
    }
    else {
        const newBook = {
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
function startEdit(book) {
    editingBookId = book.id;
    bookIdInput.value = book.id;
    bookTitleInput.value = book.title;
    bookAuthorInput.value = book.author;
    bookCategorySelect.value = book.category;
    formTitle.textContent = "Редактировать книгу";
    submitBtn.textContent = "Обновить";
    cancelBtn.style.display = "inline-block";
}
function resetForm() {
    editingBookId = null;
    bookForm.reset();
    bookIdInput.value = "";
    formTitle.textContent = "Добавить книгу";
    submitBtn.textContent = "Сохранить";
    cancelBtn.style.display = "none";
}
function deleteBook(id) {
    books = books.filter(book => book.id !== id);
    if (editingBookId === id) {
        resetForm();
    }
    renderBooks();
}
document.addEventListener("DOMContentLoaded", init);
