// Book data
const books = [
  { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", price: 12.99, category: "Classic", description: "A novel set in the Jazz Age about the enigmatic Jay Gatsby." },
  { id: 2, title: "1984", author: "George Orwell", price: 10.49, category: "Dystopian", description: "A chilling vision of a totalitarian future." },
  { id: 3, title: "To Kill a Mockingbird", author: "Harper Lee", price: 9.99, category: "Classic", description: "A story of racial injustice in the Deep South." },
  { id: 4, title: "Atomic Habits", author: "James Clear", price: 15.99, category: "Self-help", description: "A guide to building better habits and breaking bad ones." },
];

let cart = [];
let selectedBook = null;

// Render books
function renderBooks() {
  const list = document.getElementById("bookList");
  const search = document.getElementById("searchInput").value.toLowerCase();
  const filter = document.getElementById("filterSelect").value;
  list.innerHTML = "";

  books.forEach(book => {
    if ((filter === "All" || book.category === filter) &&
        (book.title.toLowerCase().includes(search) || book.author.toLowerCase().includes(search))) {
      list.innerHTML += `
        <div class="col-md-4 mb-4">
          <div class="card book-card h-100 shadow-sm">
            <div class="card-body d-flex flex-column justify-content-between">
              <div>
                <h5 class="card-title">${book.title}</h5>
                <p class="card-text text-muted">by ${book.author}</p>
                <p class="fw-bold text-success">$${book.price.toFixed(2)}</p>
              </div>
              <div class="d-flex gap-2">
                <button class="btn btn-outline-primary btn-sm" onclick="showBookDetails(${book.id})">Details</button>
                <button class="btn btn-primary btn-sm" onclick="addToCart(${book.id})">Add to Cart</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }
  });
}

// Render cart
function renderCart() {
  const cartList = document.getElementById("cartList");
  const emptyMsg = document.getElementById("emptyCartMsg");
  const cartSummary = document.getElementById("cartSummary");
  const cartTotal = document.getElementById("cartTotal");

  cartList.innerHTML = "";

  if (cart.length === 0) {
    emptyMsg.style.display = "block";
    cartSummary.classList.add("d-none");
    return;
  }

  emptyMsg.style.display = "none";
  cartSummary.classList.remove("d-none");

  let total = 0;
  cart.forEach((item, i) => {
    total += item.price;
    cartList.innerHTML += `
      <li class="list-group-item d-flex justify-content-between align-items-center">
        ${item.title} - $${item.price.toFixed(2)}
        <button class="btn btn-sm btn-danger" onclick="removeFromCart(${i})">Remove</button>
      </li>
    `;
  });

  cartTotal.innerText = `$${total.toFixed(2)}`;
}

// Add book to cart
function addToCart(id) {
  const book = books.find(b => b.id === id);
  cart.push(book);
  renderCart();
}

// Remove from cart
function removeFromCart(i) {
  cart.splice(i, 1);
  renderCart();
}

// Show book details
function showBookDetails(id) {
  selectedBook = books.find(b => b.id === id);
  document.getElementById("bookModalTitle").innerText = selectedBook.title;
  document.getElementById("bookModalAuthor").innerText = "by " + selectedBook.author;
  document.getElementById("bookModalDesc").innerText = selectedBook.description;
  document.getElementById("bookModalPrice").innerText = "$" + selectedBook.price.toFixed(2);
  const modal = new bootstrap.Modal(document.getElementById("bookModal"));
  modal.show();
}

// Add to cart from modal
document.getElementById("addToCartBtn").addEventListener("click", function () {
  if (selectedBook) addToCart(selectedBook.id);
  const modal = bootstrap.Modal.getInstance(document.getElementById("bookModal"));
  modal.hide();
});

// Checkout function
function checkout() {
  alert("📚 Bookstore: Thank you for your purchase! Your total is " + document.getElementById("cartTotal").innerText);
  cart = [];
  renderCart();
}


// Event listeners
document.getElementById("searchInput").addEventListener("input", renderBooks);
document.getElementById("filterSelect").addEventListener("change", renderBooks);

// Initial render
renderBooks();
renderCart();
