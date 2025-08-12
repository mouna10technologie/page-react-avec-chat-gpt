import "./NavBar.css";

function NavBar() {
  return (
    <nav className="div_bar">
      <img
        src="https://logos-world.net/wp-content/uploads/2020/04/Nike-Logo-1978-present.jpg"
        alt="logo"
        width="130"
        height="130"
      />

      <ul>
        <li>
          <a href="#">Accueil</a>
        </li>
        <li>
          <a href="#">Nos produits</a>
        </li>
        <li>
          <a href="#">Nos magasins</a>
        </li>
        <li>
          <a href="#">Contact</a>
        </li>
      </ul>
    </nav>
  );
}

export default NavBar;
