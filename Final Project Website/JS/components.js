//This is a global header
const header = document.getElementById("site-header");
if (header) {
    header.innerHTML =`
    <header class = "site-header">
    <div class = "container nav-container">
    <a href="index.html" class="logo">
    RUBIK'S<span>WORLD</span>
    </a>
    <nav class="main-navigation">
    <ul>
    <li><a href= "index.html">Home</a></li>
    <li><a href="about.html">About</a></li>
    <li><a href="shop.html">Shop</a></li>
    <li><a href="contact.html">Contact</a></li>
    </ul>
    </nav>
    </div>
    </header>
    `;
}
//This is global footer
const footer = document.getElementById("site-footer");
if (footer) {
    footer.innerHTML =`
    <footer class="site-footer">
    <div class="container footer-container">
    <div>
    <h2>RUBIK'S WORLD</h2>
    <p>&copy; 2026 Rubik'World. All Rights Reserved.</p>
    </div>
    </div>
    </footer>
    `;
}