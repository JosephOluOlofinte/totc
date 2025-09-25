// import React from 'react'
import { NavLink } from 'react-router-dom';
import logo from '../../assets/images/black-logo.png'
import profilePic from '../../assets/images/profile-pic.png';
import { MdKeyboardArrowDown } from 'react-icons/md';


const Header = () => {
  return (
    <header className='bg-white h-[90px]'>
      <div className='inner-container flex items-center justify-between'>
        <div className='h-[50px]'>
          <img src={logo} alt='' />
        </div>

        <nav className='flex gap-[60px] items-center'>
          <ul className='flex gap-[60px]'>
            <li>
              <NavLink to='/'>Home</NavLink>
            </li>
            <li>
              <NavLink to='/courses'>Courses</NavLink>
            </li>
            <li>
              <NavLink to='/careers'>Careers</NavLink>
            </li>
            <li>
              <NavLink to='/blog'>Blog</NavLink>
            </li>
            <li>
              <NavLink to='/about-us'>About us</NavLink>
            </li>
          </ul>
          <div className='flex  items-center'>
            <img src={profilePic} alt='' className='h-[50px] w-auto mr-4'/>
            <span className='text-black'>Lina</span>
            <MdKeyboardArrowDown className='size-8 text-black' />
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
