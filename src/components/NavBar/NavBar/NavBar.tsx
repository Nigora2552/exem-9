import {NavLink} from "react-router-dom";

const NavBar = () => {
    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-light p-3 mb-5">
            <div className="container-fluid">
                <NavLink to='/'  className='text-decoration-none text-dark'>Finance Tracker</NavLink>
                <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
                    <ul className="navbar-nav">
                        <li className="nav-item me-3">
                            <NavLink to='/categories'  className='text-decoration-none text-dark'>Categories</NavLink>
                        </li>
                        <li className="nav-item ">
                            <NavLink to='/add' className='text-decoration-none text-dark'>Add</NavLink>
                        </li>

                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default NavBar;