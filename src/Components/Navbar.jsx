import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../Styles/Navbar.css";


function Navbar() {
const [open, setOpen] = useState(false);


return (
<nav className="navbar dark-nav">
<div className="nav-logo">I Win Enterprises</div>


<div className="hamburger" onClick={() => setOpen(!open)}>
<span className={open ? "bar active" : "bar"}></span>
<span className={open ? "bar active" : "bar"}></span>
<span className={open ? "bar active" : "bar"}></span>
</div>


<ul className={open ? "nav-links open" : "nav-links"}>
<li><Link to="/" onClick={() => setOpen(false)}>Home</Link></li>
<li><Link to="/services" onClick={() => setOpen(false)}>Services</Link></li>
<li><Link to="/about" onClick={() => setOpen(false)}>About</Link></li>
<li><Link to="/contact" onClick={() => setOpen(false)}>Contact</Link></li>
</ul>
</nav>
);
}


export default Navbar;