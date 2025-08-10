class Book {
    private id: number;
    title: string;
    author: string;
    year: number;

    constructor(id: number, title: string, author: string, year: number) {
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
    books: Book[] = [];
    addBook(book: Book) {
        this.books.push(book);
    }

    updateBookById(id: number, title: string, author: string, year: number) {
        for (let book of this.books) {
            if (book.getId() === id) {
                book.title = title;
                book.author = author;
                book.year = year;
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
myLibrary.updateBookById(2, "Lão Hạc (Bản mới)", "Nam Cao", 1945);

myLibrary.printBooks();
