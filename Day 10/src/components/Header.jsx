
function Header(props) {
    return (
        <header className="header">
            <h1>{props.title}</h1>

            <nav>
                <a href="#home">Home</a>
                <a href="#about">About</a>
                <a href="#contact">Contact</a>
            </nav>
        </header>
    );
}

export default Header;
