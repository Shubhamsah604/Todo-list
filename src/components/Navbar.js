import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom';


const Navbar = (props) => {
    let location = useLocation();
    const navigate = useNavigate();
    const handleLogout = () => {
        localStorage.removeItem("token");
        props.showAlert("Logout Sucessfully", "success");
        navigate("/login")
    }
    return (
        <div>
            <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
                <div className="container-fluid">
                    <a className="navbar-brand" href="/">Navbar</a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <a className={`nav-link ${location.pathname === "/home" ? "active" : ""}`} aria-current="page" href="/home">Home</a>
                            </li>
                            <li className="nav-item">
                                <a className={`nav-link ${location.pathname === "/about" ? "active" : ""}`} href="/about">About</a>
                            </li>
                        </ul>
                        {!localStorage.getItem('token') ? <form className="d-flex" role="search">
                            <a className="btn btn-primary mx-1" href='/Login' role="button">Login</a>
                            <a className="btn btn-primary mx-1" href='/Signup' role="button">signup</a>
                        </form> : <button className='btn btn-primary' onClick={handleLogout}>Logout</button>}
                    </div>
                </div>
            </nav>
        </div>
    )
}

export default Navbar
