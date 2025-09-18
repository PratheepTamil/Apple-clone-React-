function Navbar(){
    return(
        <nav className="navbar">
           <ul className="navbar-ul">
            <p><ion-icon name="logo-apple"></ion-icon></p>
            <li><a href="#">Store</a></li>
            <li><a href="#">Mac</a></li>
            <li><a href="#">ipad</a></li>
            <li><a href="#">iphone</a></li>
            <li><a href="#">Watch</a></li>
            <li><a href="#">Airpods</a></li>
            <li><a href="#">TV&Home</a></li>
            <li><a href="#">Entertainment</a></li>
            <li><a href="#">Accessories</a></li>
            <li><a href="#">Support</a></li>
            <p><ion-icon name="search-outline"></ion-icon></p>
            <p><ion-icon name="bag-outline"></ion-icon></p>
           </ul>
        </nav>
    );
}


export default Navbar