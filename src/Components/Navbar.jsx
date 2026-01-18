import React from 'react';
import { Link, NavLink } from 'react-router-dom';

const Navbar = () => {
    return (
        <div className='my-10 flex gap-4 items-center justify-center'>
            <Link to="/" className='btn btn-neutral'>HOme</Link>
            <Link to="/coffe" className='btn btn-neutral'>ADD Coffe</Link>
            <NavLink to={'/signup'} className='btn btn-neutral'>Sign Up</NavLink>
            <NavLink to="/users" className="btn btn-neutral">Users</NavLink>
            <NavLink className="btn btn-neutral" to={'/signin'}>Sign In</NavLink>
        </div>
    );
};

export default Navbar;