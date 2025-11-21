import React from 'react'
import { NavLink } from 'react-router-dom';

const Header = () => {
  return (
    <header className='bg-[orange] flex items-center justify-between px-5 py-2'>
      <div>
        <h1>Logoo</h1>
      </div>
      <div>
        <ul className='flex items-center gap-5'>
            <li><NavLink className={({isActive}) => (isActive ? "text-red-500" : "")} to="/home">Home</NavLink></li>
            <li><NavLink className={({isActive}) => (isActive ? "text-red-500" : "")} to="/about">About</NavLink></li>
            <li><NavLink className={({isActive}) => (isActive ? "text-red-500" : "")} to="/contact">Contact</NavLink></li>
            <li><NavLink className={({isActive}) => (isActive ? "text-red-500" : "")} to="/blog">Blog</NavLink></li>
            <li><NavLink className={({isActive}) => (isActive ? "text-red-500" : "")} to="/info">Info</NavLink></li>
        </ul>
      </div>
      <div>
        <button className='rounded-[9px] px-3 py-1.5 bg-black hover:bg-[gray] text-white cursor-pointer'>Sign up</button>
      </div>
    </header>
  );
}

export default Header