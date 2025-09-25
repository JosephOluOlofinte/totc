import { NavLink } from "react-router-dom";
import logo from '../../assets/images/white-logo.png';


const GuestHeader = () => {
  return (
    <header className='h-[90px]'>
      <div className='inner-container flex items-center justify-between'>
        <div className='h-[50px]'>
          <img src={logo} alt='' />
        </div>

        <nav className='flex gap-[60px] items-center'>
          <ul className='flex gap-[60px] text-white'>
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
          <div className='flex items-center gap-[25px]'>
            <NavLink
              to='/auth/login'
              className='bg-white text-[#5b5b5b] px-[40px] py-[12px] rounded-[80px]'>
              Login
            </NavLink>
            <NavLink
              to='/auth/sign-up'
              className='bg-white/30 text-white px-[40px] py-[12px] rounded-[80px]'>
              Sign Up
            </NavLink>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default GuestHeader