
// ==========================================
//  BOOK DATABASE
// ==========================================

const books = [

    // ======================================
    // PERCY JACKSON AND THE OLYMPIANS
    // ======================================

    {
        id: 1,
        title: "The Lightning Thief",
        author: "Rick Riordan",
        year: 2005,
        number: 1,
        series: "Percy Jackson & the Olympians",
        collection: "percy",
        cover: "https://images.cdn3.buscalibre.com/fit-in/660x660/1a/14/1a145fc0c3f3ec6ff8e9e4d7220a6ef9.jpg",
        synopsis: "Percy Jackson discovers that he is a demigod, the son of Poseidon. After being accused of stealing Zeus's master lightning bolt, Percy embarks on a dangerous journey with Annabeth Chase and Grover Underwood to find the real thief and prevent a war among the gods."
    },

    {
        id: 2,
        title: "The Sea of Monsters",
        author: "Rick Riordan",
        year: 2006,
        number: 2,
        series: "Percy Jackson & the Olympians",
        collection: "percy",
        cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGHSMM99QmPy3fZ9dl-Ep56mMNai7DXD-zy9mDw1Iz5Y3li99xPxb1wxA&s=10",
        synopsis: "Percy and his friends travel into the dangerous Sea of Monsters to retrieve the Golden Fleece and save Camp Half-Blood from a growing threat."
    },

    {
        id: 3,
        title: "The Titan's Curse",
        author: "Rick Riordan",
        year: 2007,
        number: 3,
        series: "Percy Jackson & the Olympians",
        collection: "percy",
        cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsX1_KVTA82t1PKr3sAROFA-GNVaAIpUg1QLCT4lKJ-R_JIaWojVsMigid&s=10",
        synopsis: "Percy and his friends embark on a mission to rescue two powerful demigods. When Artemis goes missing, they face a dangerous prophecy and a mysterious enemy."
    },

    {
        id: 4,
        title: "The Battle of the Labyrinth",
        author: "Rick Riordan",
        year: 2008,
        number: 4,
        series: "Percy Jackson & the Olympians",
        collection: "percy",
        cover: "https://books.disney.com/content/uploads/2014/05/Battle-of-Labyrinth-New-TP.jpg",
        synopsis: "Percy discovers an entrance to the legendary Labyrinth. With Kronos's forces preparing to attack Camp Half-Blood, Percy and his friends must navigate the maze and stop the approaching threat."
    },

    {
        id: 5,
        title: "The Last Olympian",
        author: "Rick Riordan",
        year: 2009,
        number: 5,
        series: "Percy Jackson & the Olympians",
        collection: "percy",
        cover: "https://books.disney.com/content/uploads/2014/05/Last-Olympian-New-TP.jpg",
        synopsis: "The final battle against Kronos begins as Percy and his friends defend Manhattan and Mount Olympus. Percy must make difficult decisions that will determine the fate of the gods and the world."
    },


    // ======================================
    // HARRY POTTER
    // ======================================

    {
        id: 6,
        title: "Harry Potter and the Philosopher's Stone",
        author: "J.K. Rowling",
        year: 1997,
        number: 1,
        series: "Harry Potter",
        collection: "harry",
        cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQa3ImHzc-d6QAmIOhPs0OhobvlD2e3ZYxeQD6oTXmDMQ&s=10",
        synopsis: "Harry Potter discovers that he is a wizard and receives an invitation to attend Hogwarts School of Witchcraft and Wizardry. There, he makes friends, learns magic, and uncovers a mystery involving a powerful magical object."
    },

    {
        id: 7,
        title: "Harry Potter and the Chamber of Secrets",
        author: "J.K. Rowling",
        year: 1998,
        number: 2,
        series: "Harry Potter",
        collection: "harry",
        cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3MptGABIHmn8kBxqjhYQ5sNNH__yBOeHkUb_uV2GEC0HbpHcc3f_4pis&s=10",
        synopsis: "Harry returns to Hogwarts for his second year, only to discover that a mysterious force is threatening students. He must uncover the secrets of the Chamber of Secrets before more danger strikes."
    },

    {
        id: 8,
        title: "Harry Potter and the Prisoner of Azkaban",
        author: "J.K. Rowling",
        year: 1999,
        number: 3,
        series: "Harry Potter",
        collection: "harry",
        cover: "https://embed.cdn.pais.scholastic.com/v1/channels/sso/products/identifiers/isbn/9780439136358/primary/renditions/700",
        synopsis: "Harry learns that Sirius Black, an escaped prisoner, is searching for him. As he discovers more about his parents' past, Harry uncovers secrets that change what he knows about his family."
    },

    {
        id: 9,
        title: "Harry Potter and the Goblet of Fire",
        author: "J.K. Rowling",
        year: 2000,
        number: 4,
        series: "Harry Potter",
        collection: "harry",
        cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAT9BnvIQT2wybfusLFfi3o0jbVI8-yrFiTo9E_Ocr-A&s=10",
        synopsis: "Harry unexpectedly becomes a competitor in the dangerous Triwizard Tournament. As he faces challenging magical tasks, a much darker threat begins to emerge."
    },

    {
        id: 10,
        title: "Harry Potter and the Order of the Phoenix",
        author: "J.K. Rowling",
        year: 2003,
        number: 5,
        series: "Harry Potter",
        collection: "harry",
        cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtfcvat5a4_2OH-VvFb3rOh7tuZ6MlKsJtuynHYDtEvQ&s=10",
        synopsis: "Harry faces a difficult year at Hogwarts as the wizarding world refuses to believe that Voldemort has returned. He and his friends form a secret group to prepare for the challenges ahead."
    },

    {
        id: 11,
        title: "Harry Potter and the Half-Blood Prince",
        author: "J.K. Rowling",
        year: 2005,
        number: 6,
        series: "Harry Potter",
        collection: "harry",
        cover: "https://images.booksense.com/images/542/784/9780439784542.jpg",
        synopsis: "Harry learns more about Voldemort's past through lessons with Dumbledore. Meanwhile, an old textbook belonging to the mysterious Half-Blood Prince introduces Harry to unusual spells and secrets."
    },

    {
        id: 12,
        title: "Harry Potter and the Deathly Hallows",
        author: "J.K. Rowling",
        year: 2007,
        number: 7,
        series: "Harry Potter",
        collection: "harry",
        cover: "https://m.media-amazon.com/images/I/811t1pfIZXL._AC_UF1000,1000_QL80_.jpg",
        synopsis: "Harry, Ron, and Hermione leave Hogwarts to search for the remaining Horcruxes. Their journey leads to a final confrontation that will determine the future of the wizarding world."
    },


    // ======================================
    // THE HUNGER GAMES
    // ======================================

    {
        id: 13,
        title: "The Hunger Games",
        author: "Suzanne Collins",
        year: 2008,
        number: 1,
        series: "The Hunger Games",
        collection: "hunger",
        cover: "https://upload.wikimedia.org/wikipedia/en/d/dc/The_Hunger_Games.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
        synopsis: "In the nation of Panem, Katniss Everdeen volunteers to take her younger sister's place in the annual Hunger Games. Alongside Peeta Mellark, she enters a televised competition that tests her courage, resourcefulness, and determination."
    },

    {
        id: 14,
        title: "Catching Fire",
        author: "Suzanne Collins",
        year: 2009,
        number: 2,
        series: "The Hunger Games",
        collection: "hunger",
        cover: "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1586722941i/6148028.jpg",
        synopsis: "After surviving the Hunger Games, Katniss becomes a symbol of resistance throughout Panem. As unrest grows, she is forced back into the arena for a special edition of the competition."
    },

    {
        id: 15,
        title: "Mockingjay",
        author: "Suzanne Collins",
        year: 2010,
        number: 3,
        series: "The Hunger Games",
        collection: "hunger",
        cover: "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1586722918i/7260188.jpg",
        synopsis: "Katniss becomes the face of the rebellion against the Capitol. As the conflict spreads, she must navigate difficult decisions and discover what it means to fight for a better future."
    }

];


// ==========================================
// VARIABLES
// ==========================================

const bookGrid = document.getElementById("bookGrid");
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const bookFilter = document.getElementById("bookFilter");
const seriesFilter = document.getElementById("seriesFilter");

const resultsText = document.getElementById("resultsText");
const emptyMessage = document.getElementById("emptyMessage");

const bookModal = new bootstrap.Modal(
    document.getElementById("bookModal")
);

let selectedBook = null;
let favorites = [];


// ==========================================
//  DISPLAY BOOKS FUNCTION
// ==========================================

function displayBooks(bookList) {

    bookGrid.innerHTML = "";

    resultsText.textContent =
        `Showing ${bookList.length} book(s)`;

    emptyMessage.hidden = bookList.length !== 0;

    bookList.forEach(book => {

        const bookCard = document.createElement("div");
        bookCard.className = "book-card";

        // Actual book cover
        const coverImage = document.createElement("img");

        coverImage.src = book.cover;
        coverImage.alt = book.title + " book cover";
        coverImage.className = "book-cover";

        // Fallback if cover cannot load
        coverImage.onerror = function() {
            this.onerror = null;
            this.src = "https://placehold.co/300x450/172b3a/e6c477?text=Cover+Unavailable";
        };

        // Favorite indicator
        if (favorites.includes(book.id)) {

            const favoriteIcon = document.createElement("span");

            favoriteIcon.className = "favorite-indicator";
            favoriteIcon.textContent = "♥";

            bookCard.appendChild(favoriteIcon);

        }

        const bookTitle = document.createElement("h5");
        bookTitle.textContent = book.title;

        const bookInfo = document.createElement("p");

        bookInfo.textContent =
            `${book.series} · ${book.year}`;

        // CLICK EVENT
        bookCard.addEventListener("click", function() {

            showBookDetails(book.id);

        });

        // MOUSEOVER EVENT
        bookCard.addEventListener("mouseover", function() {

            bookCard.style.cursor = "pointer";

        });

        bookCard.appendChild(coverImage);
        bookCard.appendChild(bookTitle);
        bookCard.appendChild(bookInfo);

        bookGrid.appendChild(bookCard);

    });

}


// ==========================================
//  SHOW BOOK DETAILS FUNCTION
// ==========================================

function showBookDetails(bookId) {

    const book = books.find(item => item.id === bookId);

    if (!book) return;

    selectedBook = book;

    document.getElementById("modalTitle").textContent =
        book.title;

    document.getElementById("detailTitle").textContent =
        book.title;

    document.getElementById("detailAuthor").textContent =
        "Written by " + book.author;

    document.getElementById("detailYear").textContent =
        book.year;

    document.getElementById("detailSeries").textContent =
        book.series;

    document.getElementById("detailNumber").textContent =
        book.number;

    document.getElementById("detailSynopsis").textContent =
        book.synopsis;

    // Display actual cover in modal
    const modalCover = document.getElementById("modalCover");

    modalCover.onerror = function() {
        this.onerror = null;
        this.src = "https://placehold.co/300x450/172b3a/e6c477?text=Cover+Unavailable";
    };

    modalCover.src = book.cover;
    modalCover.alt = book.title + " book cover";

    updateFavoriteButton();

    bookModal.show();

}


// ==========================================
// FAVORITE FUNCTION
// ==========================================

function toggleFavorite(bookId) {

    if (favorites.includes(bookId)) {

        favorites = favorites.filter(id => id !== bookId);

    } else {

        favorites.push(bookId);

    }

    applyFilters();

    updateFavoriteButton();

}


// ==========================================
//  UPDATE FAVORITE BUTTON
// ==========================================

function updateFavoriteButton() {

    if (!selectedBook) return;

    const favoriteButton =
        document.getElementById("modalFavorite");

    if (favorites.includes(selectedBook.id)) {

        favoriteButton.textContent =
            "♥ Remove from Favorites";

    } else {

        favoriteButton.textContent =
            "♡ Add to Favorites";

    }

}


// ==========================================
// SEARCH FUNCTION
// ==========================================

function searchBooks() {

    applyFilters();

}


// ==========================================
//  FILTER FUNCTION
// ==========================================

function applyFilters() {

    const searchValue =
        searchInput.value.trim().toLowerCase();

    const selectedSeries = seriesFilter.value;
    const selectedFilter = bookFilter.value;

    const filteredBooks = books.filter(book => {

        const matchesSearch =
            book.title.toLowerCase().includes(searchValue) ||
            book.author.toLowerCase().includes(searchValue) ||
            book.series.toLowerCase().includes(searchValue);

        const matchesSeries =
            selectedSeries === "all" ||
            book.collection === selectedSeries;

        const matchesFavorite =
            selectedFilter === "all" ||
            favorites.includes(book.id);

        return matchesSearch &&
               matchesSeries &&
               matchesFavorite;

    });

    displayBooks(filteredBooks);

}


// ==========================================
//  SEARCH SUBMIT EVENT
// ==========================================

searchForm.addEventListener("submit", function(event) {

    event.preventDefault();

    searchBooks();

});


// ==========================================
//  SERIES FILTER CHANGE EVENT
// ==========================================

seriesFilter.addEventListener("change", function() {

    applyFilters();

});


// ==========================================
//  FAVORITE FILTER CHANGE EVENT
// ==========================================

bookFilter.addEventListener("change", function() {

    applyFilters();

});


// ==========================================
//  FAVORITE BUTTON CLICK EVENT
// ==========================================

document.getElementById("modalFavorite")
    .addEventListener("click", function() {

        if (selectedBook) {

            toggleFavorite(selectedBook.id);

        }

    });


// ==========================================
//  INITIALIZE APPLICATION
// ==========================================

displayBooks(books);
