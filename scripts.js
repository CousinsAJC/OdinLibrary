const myLibrary = [];
let length = myLibrary.length

const mainDiv = document.getElementById("bookList")
const divId = document.getElementById("idColumn");
const divTitle = document.getElementById("titleColumn");
const divAuthor = document.getElementById("authorColumn");  
const divPages = document.getElementById("pagesColumn");
const divRead = document.getElementById("readColumn");
const divRemove = document.getElementById("removeColumn");
const newBookButton = document.getElementById('newBook');
const newBookDiv = document.getElementById('newBookDiv');


function Book(id, title, author, pageCount, read){
    if (!new.target){
        throw Error("You must use the 'new' operator to call the constructor.");
    }
    this.id = id;
    this.title = title;
    this.author = author;
    this.pages = pageCount;
    this.read = read;
}

Book.prototype.toggleRead = function() {

}

function addBookToLibrary(title, author, pageCount, read) {
    let id = crypto.randomUUID();
    myLibrary.push(new Book(id, title, author, pageCount, read));
    length = myLibrary.length;
    console.log(myLibrary[length - 1])
    displayBook();
}

function addElement(index){
    let newRow = document.createElement("div");
    newRow.className = "bookRow";
    newRow.id = `${index['id']}`;


    let newDiv = document.createElement("div");
    newDiv.className = 'bookId';
    newDiv.textContent = `${index['id']}`;
    newDiv.classList.add("cell");
    newDiv.dataset = `data-id = "${index['id']}`;
    newRow.append(newDiv);


    newDiv = document.createElement("div");
    newDiv.className = "bookTitle";
    newDiv.textContent = `${index['title']}`;
    newDiv.classList.add("cell");
    newDiv.dataset = `data-id = "${index['id']}`;
    newRow.append(newDiv);
    
    newDiv = document.createElement("div");
    newDiv.className = "bookAuthor";
    newDiv.textContent = `${index['author']}`;
    newDiv.classList.add("cell");
    newDiv.dataset = `data-id = "${index['id']}`;
    newRow.append(newDiv);

    newDiv = document.createElement("div");
    newDiv.className = "bookPages";
    newDiv.textContent = `${index['pages']}`;
    newDiv.classList.add("cell");
    newDiv.dataset = `data-id = "${index['id']}`
    newRow.append(newDiv);

    newDiv = document.createElement("div");
    newDiv.className = "bookRead";
    newDiv.classList.add("cell");
    newDiv.dataset = `data-id = "${index['id']}`;
    if (index.read == true){
        newDiv.textContent = `Have read`;
    } else {
        newDiv.textContent = `Haven't read`;
    }
    const editButton = document.createElement("button");
    editButton.textContent = "Toggle Read Status";
    editButton.addEventListener('click', (e) =>{
        let thisId = newRow.id;
        length = myLibrary.length;
        let readElement = newRow.querySelector('.bookRead');
        for (i=0;i<length;i++){
            if (myLibrary[i]['id'] == thisId){
                if(myLibrary[i]['read'] == true){
                    myLibrary[i]['read'] = false;
                    readElement.textContent = `Haven't read`;
                    readElement.append(editButton);
                } else{
                    myLibrary[i]['read'] = true;
                    readElement.textContent = 'Have read';
                    readElement.append(editButton);
                }
            }
        }
    })
    newDiv.append(editButton);
    newRow.append(newDiv);

    newDiv = document.createElement("div");
    newDiv.className = "bookRemove cell"
    newDiv.dataset = `data-id = "${index['id']}`;
    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.className = "removeButton";
    removeButton.addEventListener('click', function(e){
        let thisId = newRow.id;
        length=myLibrary.length;
        for (i=0;i<length;i++){
            if (myLibrary[i]['id'] == thisId){
                myLibrary.splice(i, 1);
                break;
            }
        }
        mainDiv.removeChild(newRow);
        length = myLibrary.length;
        console.log(length);
    });
    newDiv.append(removeButton);
    newRow.append(newDiv);
    mainDiv.append(newRow);
}



function displayBook() {
    addElement(myLibrary[length-1])
}


    
function showForm(){
    let formInput = document.createElement("form");
    formInput.classList.add("inputForm");
    const titleInput = document.createElement("input")
    const titleLabel = document.createElement("label");
    titleLabel.textContent = "Title";
    const authorInput = document.createElement("input");
    const authorLabel = document.createElement("label");
    authorLabel.textContent = "Author";
    const pagesInput = document.createElement("input");
    const pagesLabel = document.createElement("label");
    pagesLabel.textContent = "Pages";
    const readInput = document.createElement("input");
    readInput.type = "checkbox";
    const readLabel = document.createElement("label");
    readLabel.textContent = "Has Read?";
    const submitButton = document.createElement("button");
    submitButton.textContent = "Submit";
    submitButton.type = "button";

    

    formInput.append(titleLabel, titleInput, authorLabel, authorInput, pagesLabel, pagesInput, readLabel, readInput, submitButton);
    newBookDiv.append(formInput);

    titleInput.focus();

    submitButton.addEventListener('click', function(e) {
        
        addBookToLibrary(titleInput.value, authorInput.value, pagesInput.value, readInput.checked);
        removeElement(formInput);
    });
}

function removeElement(thisElement){
    if (thisElement) {
        thisElement.remove();
        newBookButton.focus();
    }
}

newBookButton.addEventListener('click', showForm);

newBookButton.focus();