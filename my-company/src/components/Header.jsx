import { Link, NavLink } from "react-router-dom";

function Header({ children }) {
    return (
        <header>
            <section className="hero">
                <NavLink to="/">My Company</NavLink>
            </section>
            <section className="navbar">
                {children}
            </section>
            <section className="auth-section">
                <Link href="#">Login</Link>
                <Link href="#">Register</Link>
            </section>
        </header>
    )
}

export default Header;