// function generate (start , end) {
//     for (let i = start ; i <= end ; i++) {
//         console.log(i);
//         if (i === 15) {
//             return`interrupted at ${i}`;
//         }
    
//     }

// }
// generate(10,20);
// console.log(`------------------`);

// function sayHello(username= "unknown" , age = "unknown") {
//     //age = age || "unknown";
//     return `Hello ${username} your age is ${age}`;

// }
// console.log(sayHello("Osama",20));


// function showInfo (us= "unknown",ag= "unknown",rt= 0, show = "yes",...sk) {
//     document.write(`<div>`);
//     document.write(` Hello, ${us} `);
//     document.write(`<P> Your Age Is ${ag} </P>`);
//     document.write(`<P> Your Rate Is $${rt} </P>`);
//     if (show === "yes") {
//        // console.log(' show  skills');
//        if (sk.length > 0) {
//          document.write(`<P> Your Skills Is: ${sk.join(" | ")} </P>`);   
//     }else {
//         document.write(`<P> You Have No Skills </P>`);
//     }
//     } else {
//         //console.log('dont show  skills');
//         document.write(`<P> Skills Is Hidden </P>`);
//     }

//     document.write(`</div>`);



// }
// showInfo("Osama", 38, 20, "yes", "HTML", "CSS", "JavaScript");

// function showDetails(a, b, c) {
//   let name;
//   let age;
//   let active;

//   // check first argument
//   if (typeof a === "string") {
//     name = a;
//   } else if (typeof a === "number") {
//     age = a;
//   } else {
//     active = a;
//   }

//   // check second argument
//   if (typeof b === "string") {
//     name = b;
//   } else if (typeof b === "number") {
//     age = b;
//   } else {
//     active = b;
//   }

//   // check third argument
//   if (typeof c === "string") {
//     name = c;
//   } else if (typeof c === "number") {
//     age = c;
//   } else {
//     active = c;
//   }

//   console.log("Name: " + name);
//   console.log("Age: " + age);
//   console.log("Active: " + active);
// }
// showDetails("Omar", 21, true);
// showDetails(true, "Ali", 25);
// showDetails(30, false, "Sara");

// console.log(`------------------`);
// document.getElementById("show").onclick = function () {
//     console.log("Button Clicked");
// }

// let print = (num1,num2) => num1 + num2;
// print(100, 200);

//  1: createBook Function 
// 
// Get today's date Extract current year
function createBook(id, title, author, category = "General", year = new Date().getFullYear(),shelf="A1",floor=1) {
    return {
        id: id,
        title: title,
        author: author,
        category: category,
        year: year,
        // Nested object for location
        location: {
            shelf: shelf,
            floor: floor
        }
    };
}
//example:
const book1 = createBook(1, "JavaScript Basics", "Yacoub" , "Programming", 2010, "B2", 2  );

console.log(book1);
console.log(book1.location.shelf); // Accessing nested property 

// 2: Global Library Array + addBooks()
// Use REST PARAMETERS (...books) to accept any number of books at once
// 

const library = [];  // Global array to store all books

function addBooks(...books) {
    // "books" is now an array of everything passed in 

    for (let i = 0; i < books.length; i++) {
        library.push(books[i]);
    }
}//example:
let b1 = {id:1, title:"JS" ,author:"Yacoub", category:"Programming", year:2010};
let b2 = {id:2, title:"HTML", author:"Ahmed", category:"Web Development", year:2016};
let b3 = {id:3, title:"CSS", author:"Mohamed", category:"Web Development", year:2012};

addBooks(b1, b2, b3);
console.log(library);

// 3.Function randomPicker
// Accepts any number of arguments and returns one randomly selected argument
//... Use REST PARAMETERS to accept any number of arguments 
function randomPicker(...args) {
    let randomIndex = Math.floor(Math.random() * args.length);
    // Math.random() generates a random decimal between 0 (inclusive) and 1 (exclusive)
    //Rounds down to integer. 
    return args[randomIndex];
}

// Example
console.log(randomPicker("Book A", "Book B", "Book C"));
console.log(randomPicker(10, 20, 30, 40));
console.log(randomPicker(true, false, "Hello"));


// 4.Create an anonymous function stored in a variable
//  `logBook` that prints book info in a formatted way.
// Anonymous function stored in variable using const
//book 
const logBook = function (book) {
    console.log(
        "ID: " + book.id +
        " | Title: " + book.title +
        " | Author: " + book.author +
        " | Category: " + book.category +
        " | Year: " + book.year
    );
};

// Example
const book6 = {
    id: 6,
    title: "JavaScript Basics",
    author: "Yacoub",
    category: "Programming",
    year: 2010
};
addBooks(book6);
logBook(book6);

//5. Create a nested function generator `counter()` 
// that returns another function which increments a counter.
//  Use this to generate book IDs.
function counter() {
    let count = 50; // Starting ID (can be any number)

    return function () {
// This inner function has access to the "count" variable
        count++;// Increment the counter
        return count;// Return the current count (ID)
    };// The outer function returns the inner function,
    //  which can be called to get new IDs
}

const generateId = counter();
// Create an instance of the counter function to generate IDs

let bookx = { id: generateId() }; // 51
let booky = { id: generateId() }; // 52
let bookz = { id: generateId() }; // 53
console.log(bookx.id); // 51
console.log(booky.id);  // 52
console.log(bookz.id);  //  53   

//6. Create an arrow function `getBookById` 
// that returns a book by its id.

// Arrow function to get book by id
// This function takes an ID as an argument 
// and searches the "library" array for a book with that ID.
//  If found, it returns the book object; 
// otherwise, it returns "Book Not Found".
const getBookById = (id) => {
    return library.find(function(book) {
        return book.id === id;
    });
};

// Example
console.log(getBookById(2));

console.log(getBookById(250)); // Book Not Found


//8. Use lexical scope inside a function `libraryStats()`.
// Function using lexical scope
//Inner function can access variables from outer function.

function libraryStats() {
    let totalBooks = library.length;

    function showStats() {
        console.log("Total Books: " + totalBooks);
    }

    showStats();
}

// Example
libraryStats();
//9. arrow function that returns all books older than 10 years.
// Arrow function: books older than 10 years


const book5 = {
    id: 5,
    title: "Basics",
    author: "Hasan",
    category: "language",
    year: 2011
};
//use filter method to get books older than 10 years
addBooks(book5);
console.log( `library ${library.length} books` );
const getOldBooks = () => {
    let currentYear = new Date().getFullYear();

    return library.filter(function(book) {
        return currentYear - book.year > 10;
    });
};
// Example
console.log(getOldBooks());

// Example
console.log(getOldBooks());// Returns an array of books older than 10 years

//10. Function using map to get all book titles
//akes all books from library and returns only their titles.
// library = array of book objects
//.map() = goes through each item
//function(book) = runs for each book
//Map builds new array of just the titles and returns it.

function getTitles() {
    return library.map(function (book) {
        return book.title;
    });
}
// Example
console.log(getTitles());
// 11.Function using filter
// function searches inside the library and returns only
//  the books that belong to a specific category.
function filterByCategory(category) {
    return library.filter(function (book) {
        return book.category === category;
    });
}

// Example
console.log(filterByCategory("Web Development"));
//12. countBooksByAuthor() using reduce
//.reduce () -> reduce the elements of an array to a single value 
// (object in this case)
//It counts how many books each author has and returns an object like this:
//reduce takes an array and returns one single value

//array.reduce(function(result, item) {
    // do something with result and item
  //  return result;
//}, startingValue);
function countBooksByAuthor() {
    return library.reduce(function (result, book) {
        //result = object we are building up
        //book = current book being processed
        //book is each item in the library array, 
        // one at a time
        if (result[book.author]) {
            result[book.author]++;
        } else {
            result[book.author] = 1;
        }

        return result;

    }, {});
}
console.log(countBooksByAuthor());

//13. Function using forEach to print all book info
// forEach goes through each item in the library and runs a function for each book
function printAllBooks() {
    library.forEach(function (book) {
        //book is each item in the library array, one at a time
        //logBook is the function we created earlier to print book info
        logBook(book);
    }); 
}

// Example
printAllBooks();    
// 14. searchBooks(keyword)
// function takes a keyword and returns all books where the title or author includes that keyword.
//Searches every book in library by title OR author
//  and returns matches


function searchBooks(keyword) {
    //use filter 
    let result = [];
    let lowerKeyword = keyword.toLowerCase();
    // toLowerCase() -> makes everything small letters
    library.forEach(function (book) {
// includes() -> checks if word is INSIDE a string

        if (book.title.toLowerCase().includes(lowerKeyword) ||
         book.author.toLowerCase().includes(lowerKeyword)) {
            result.push(book);
        }
    });
    return result;
}
//example
console.log(searchBooks("js"));
//16.Dot Notation vs Bracket Notation
console.log(`------------------`);
let book = createBook(40, "JavaScript", "Marwan", "Programming", 2020, "B2", 2);
// Accessing properties using dot notation
console.log(book.title); // Output: JavaScript
console.log(book.author); // Output: Marwan
console.log(book.location.floor); // Accessing nested property using dot notation
// Accessing properties using bracket notation
console.log(`------------------`);
console.log(book["title"]); // Output: JavaScript
console.log(book["author"]); // Output: Marwan
console.log(book["location"]["floor"]); // Accessing nested property using bracket notation

//17.Create a constructor function `Book()` using `new` and `this`
//
function Book(id, title, author, category = "General", year = new Date().getFullYear(), shelf = "A1", floor = 1) {
    this.id       = id;
    this.title    = title;
    this.author   = author;
    this.category = category;
    this.year     = year;
    this.location = {
        shelf: shelf,
        floor: floor
    };
}

// Create books using `new`
let book12 = new Book(12, "JavaScript", "Ali", "Programming", 2020, "B3", 2);
let book13 = new Book(13, "HTML 5", "Sara", "Web", 2019, "A1", 1);
    
console.log(book12);
console.log(book13);

console.log(`------------------`);

//18. Object.create() — Library Manager Object
// Object.create() creates a new object
//  with the specified prototype object and properties.

//BASE OBJECT with shared methods
const LibraryManager = {
    greet: function() {
        console.log("Welcome to the Library!");
    },  
    totalBooks: function() {
        console.log("Total Books: " + library.length);
    }

};
// create a new object that inherits from LibraryManager
const myLibrary = Object.create(LibraryManager);
myLibrary.name = "City Library";// Adding a property to the new object
myLibrary.city = "Jerusalem";
console.log(myLibrary.name); // Output: City Library
console.log(myLibrary.city);
//myLibrary can use methods from LibraryManager
myLibrary.greet();
myLibrary.totalBooks();

//19 Object.assign()

const defaultSettings = {
    theme:"light",
    language:"English",
    booksPerPage: 10,
    showCovers: true,
    con : function() {       
         console.log("This is a method in defaultSettings");
    }   
};

const userSettings = {
    theme:       "dark",   // overrides default
    language:    "Arabic"  // overrides default
};
//const anyobj = Object.create(defaultSettings);

// Merge: start with {}, copy defaultSettings, then userSettings on top
const finalSettings = Object.assign({}, defaultSettings);
console.log( 'result',defaultSettings.con);
// Add all books to library
addBooks(book1, book12, book13, book);
// Final output
console.log("===== ALL BOOKS =====");
printAllBooks();

console.log("===== SEARCH =====");
console.log(searchBooks("js"));

console.log("===== FILTER =====");
console.log(filterByCategory("Programming"));

console.log("===== TITLES =====");
console.log(getTitles());

console.log("===== COUNT BY AUTHOR =====");
console.log(countBooksByAuthor());

console.log("===== OLD BOOKS =====");
console.log(getOldBooks());

console.log("===== SETTINGS =====");
console.log(finalSettings);
