"use strict";
class Book {
    constructor(id, title, author, year) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
    }
    getId() {
        return this.id;
    }
}
class Library {
    constructor() {
        this.books = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    updateBookById(id, title, author, year) {
        for (let book of this.books) {
            if (book.getId() === id) {
                book.title = title;
                book.author = author;
                book.year = year;
            }
        }
    }
    searchBookByTitle(title) {
        let found = false;
        for (let book of this.books) {
            if (book.title.toLowerCase().includes(title.toLowerCase())) {
                console.log(book.title, book.author, book.year);
                found = true;
            }
        }
    }
    printBooks() {
        for (let book of this.books) {
            console.log(book.title, book.author, book.year);
        }
    }
}
let myLibrary = new Library();
myLibrary.addBook(new Book(1, "Dế Mèn Phiêu Lưu Ký", "Tô Hoài", 1941));
myLibrary.addBook(new Book(2, "Lão Hạc", "Nam Cao", 1943));
myLibrary.addBook(new Book(3, "Tắt Đèn", "Ngô Tất Tố", 1939));
console.log("Kết quả tìm kiếm:");
myLibrary.searchBookByTitle("lão");
