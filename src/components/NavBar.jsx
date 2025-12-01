//component for Navigation to different windows
import { Link, NavLink } from "react-router-dom";
import { useState } from "react";

function Navbar() {
    const [open, setOpen] = useState(false);
    return (
        <nav className="navbar">
            <a className="logo" href="/">Online Library</a>

            <button className="menu-btn" onClick={() => setOpen(!open)}>
                ☰
            </button>

            <div className={`nav-links ${open ? "active" : ""}`}>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/books">Browse Books</NavLink>
                <NavLink to="/add-book">Add Book</NavLink>
            </div>
        </nav>
    );
}
export default Navbar;