import React from 'react';
import { useState,useEffect } from 'react';
import logo from '../assets/logo.png'
import avatar from '../assets/avatar.png'

const Header = ({toggleAddTask}) => {

    const [value, setValue] = useState('')
    const [mobibleToggle, setMobileToggle] = useState(false)

    const valueUpdate = (e) => {
        setValue(e.target.value)
    }

    const mobileSearchBar = () => {
        setMobileToggle(true)
    }

    useEffect(() => {
    if (mobibleToggle) {
      const el = document.getElementsByTagName("input");
      if (el && typeof el.focus === "function") {
        el.focus(); // cursor goes inside automatically
      }
    }
    }, [mobibleToggle]);


    const mobileToggleIcon = () => {
        setMobileToggle(false)
    }
    return (
            <div className='w-full bg-slate-100 border border-indigo-300 font-semibold'>
                <div className=' mx-2 md:mx-8 lg:mx-14 py-1'>
                    <div className='flex items-center justify-between space-x-2'>
                        {/* logo mount */}
                        <div className='flex items-center justify-start md:justify-between gap-1 text-xs md:text-md lg:text-lg md:gap-1 lg:gap-3 shrink'>
                            <img src={logo} alt="logo" className='h-7 md:h-10' />
                            <span className='font-[Open_Sans] text-slate-800 '>ToDo List</span>
                        </div>

                        <input type="text" placeholder='  search for task...' value={value} onChange={valueUpdate} className='bg-slate-50 p-2 h-8 md:w-56 lg:w-96 hidden md:flex items-center rounded-3xl border border-slate-300 text-indigo-600 hover:scale-103 transition-transform duration-200 focus:scale-103 focus:outline-none focus:ring-1 focus:ring-emerald-300'/>

                        <div className='hidden sm:flex items-center justify-between gap-6 shrink'>
                            <p className='text-emerald-600 underline hover:no-underline hover:scale-105 transition-transform duration-200'>My Task</p>
                            <button onClick={toggleAddTask} className='bg-emerald-500 hover:bg-emerald-600 border border-emerald-800 text-white p-1 rounded-lg text-md'> <span className='text-xl'>+</span> Create Task</button>
                            <img className="w-10 h-10 rounded-full" src={avatar} alt="Rounded avatar"></img>
                        </div>

                        {/* mobile */}
                        <div className='flex items-center gap-1 md:hidden'>
                            <div> 
                                { mobibleToggle?
                                <input type="text" placeholder='search for task...' value={value} onChange={valueUpdate} onBlur={mobileToggleIcon} className='bg-slate-50 p-1 w-32 h-6 text-xs border text-center rounded-3xl border-slate-300 text-indigo-600 focus:outline-none focus:ring-2 focus:ring-emerald-500'/> :
                                <svg className="h-5 text-md text-emerald-500" onClick={mobileSearchBar} aria-hidden="true"  width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"/></svg>
                                }
                            </div>
                            <button onClick={toggleAddTask} className='bg-emerald-500 hover:bg-emerald-600 w-fit text-white p-1 rounded-lg text-xs shrink-none'  ><span className='text-sm'>+</span> Add</button>
                            <img src={avatar} alt="Rounded avatar" className='h-8 rounded-full md:hidden'></img>
                        </div>
                    </div>
                </div>
            </div>
    );
}

export default Header;
