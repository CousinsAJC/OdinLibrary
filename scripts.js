const myLibrary = [];

function Book(id, title, author, pageCount, read){
    if (!new.target){
        throw Error("You must use the 'new' operator to call the constructor.")
    }
    this.id = id;
    this.title = title;
    this.author = author;
    this.pages = pageCount;
    this.read = read;
}

function addBookToLibrary(title, author, pageCount, read) {
    let id = crypto.randomUUID();
    myLibrary.push(new Book(id, title, author, pageCount, read));
}


function displayBooks() {

}

addBookToLibrary('WayOfKings', 'BrandonSanderson', 1500, true);

console.log(myLibrary[0]['title'], myLibrary[0]['author'])