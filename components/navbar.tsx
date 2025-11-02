'use client'

import { Menu, Search, Bell, CircleArrowDown, CircleArrowUp, TextAlignJustify } from 'lucide-react';
import { useState } from 'react';
import Notifications from './notifications';

const Navbar = () => {
  const [active, setActive] = useState<Boolean>(false);
  const [menuOpen, setMenuOpen] = useState<Boolean>(false); // State to track if the menu is open

  return (
    <div className='flex justify-between items-center bg-white py-2 relative'>
      <div className='font-bold text-lg lg:px-24 m-auto max-md:px-4'>
        <span className='text-[#4880FF]'>Dash</span>
        <span className='text-black'>Stack</span>
      </div>
      
      <div className='lg:flex-1 max-md:flex-1'>
        <div className='flex items-center justify-start gap-4 mr-4'>
          <div className='relative w-full'>
            <Search size={34} className='absolute top-1/2 -translate-y-1/2 pl-4 cursor-pointer' />
            <input type="text" placeholder='Search' className='py-1 max-md:w-full xl:pr-40 pr-0 text-24 placeholder:text-gray-400 pl-12 rounded-2xl outline-none border border-gray-200 text-white'/>
          </div>
          <Menu className='cursor-pointer max-md:hidden text-gray-500' />
          <TextAlignJustify 
            onClick={() => setMenuOpen(!menuOpen)} // Toggle the menu open state
            className='hidden max-md:block cursor-pointer text-gray-500' 
          />
        </div>
      </div>

      {/* Desktop View */}
      <div className='flex gap-4 max-md:hidden'>
        <div className='flex items-center'>
          <Bell className='text-gray-500' />
        </div>
        <div className='flex gap-4 items-center'>
          <img src="lang.png" alt="britch language" className='rounded-2xl cursor-pointer w-10 h-12' />
          <select className='text-gray-500 *:text-black' name="language" id="language">
            <option value="english">English</option>
            <option value="france">France</option>
            <option value="spain">Spain</option>
          </select>
        </div>
        <div className='flex relative gap-4 items-center pr-4'>
          <img src="face.jpg" alt="face" className='rounded-full cursor-pointer object-cover w-14 h-14' />
          <div className='flex flex-col'>
            <p className='font-bold text-sm text-black'>Moni Ray</p>
            <p className='opacity-30 text-black '>Active</p>
          </div>
          {
            active === false 
            ? <CircleArrowDown onClick={() => setActive(!active)} className='cursor-pointer hover:animate-bounce'/>
            : <CircleArrowUp onClick={() => setActive(!active)} className='cursor-pointer hover:animate-bounce'/>
          }
          {
            active === true &&
            <div className='absolute right-25 top-15 w-60'>
              <Notifications />
            </div>
          }
        </div>
      </div>

      {/* Mobile View - Toggle Menu */}
      {
        menuOpen && (
          <div className='flex md:hidden flex-col items-end gap-4 max-md:absolute max-md:top-14 max-md:p-4 rounded-2xl max-md:right-10 bg-white'>
            <div className='flex items-center'>
              <Bell className='text-gray-500' />
            </div>
            <div className='flex gap-4 items-center'>
              <img src="lang.png" alt="britch language" className='rounded-2xl cursor-pointer w-10 h-12' />
              <select className='text-gray-500 *:text-black' name="language" id="language">
                <option value="english">English</option>
                <option value="france">France</option>
                <option value="spain">Spain</option>
              </select>
            </div>
            <div className='flex gap-4 items-center'>
              <img src="face.jpg" alt="face" className='rounded-full cursor-pointer object-cover w-14 h-14' />
              <div className='flex flex-col'>
                <p className='font-bold text-sm text-black'>Moni Ray</p>
                <p className='opacity-30 text-black '>Active</p>
              </div>
            </div>
            {
                active === false 
                ? <CircleArrowDown onClick={() => setActive(!active)} className='cursor-pointer hover:animate-bounce'/>
                : <CircleArrowUp onClick={() => setActive(!active)} className='cursor-pointer hover:animate-bounce'/>
            }
            {
                active === true &&
                <div className='absolute right-25 top-15 w-60 z-10'>
                <Notifications />
                </div>
            }
          </div>
        )
      }
    </div>
  );
}

export default Navbar;
