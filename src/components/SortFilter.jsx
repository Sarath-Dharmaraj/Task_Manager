import React from 'react';
import { useState, useEffect ,useRef } from 'react';
import { IoMenu, IoCloseSharp } from "react-icons/io5";

const SortFilter = ({ priority, setPriority, dueDate, setDueDate, status, setStatus, sort, setSort }) => {

    const [isMenu, setisMenu] = useState(false) //to turn the menu on and off for mobile

    const topRef = useRef(null) //use ref to find top offset for menu for mobile
    const [top_Offset, settop_Offset] = useState(0) // to find the top offset for menu for mobile

    const menuHandler = () => {
        setisMenu(!isMenu)
    }

    useEffect(() => {
        if (topRef.current) {
            settop_Offset(topRef.current.offsetHeight);
        }
    }, []);

    return (
        <div>
            <div className='relative h-full py-5 bg-white/80'>
                <div className='mx-4 md:mx-5 lg:mx-14'>
                    {/* container 1 sorting and filter */}
                    <div className="w-full flex gap-3 items-center justify-between" ref={topRef}>
                        <span className="text-emerald-400 md:text-left text-2xl md:text-2xl lg:text-4xl font-bold underline md:no-underline">Board View</span>

                        {/* Filters + Sorting */}
                        <div className="hidden md:flex flex-col md:text-xs lg:text-md xl:text-xl gap-3 flex-row items-center justify-end">
                            {/* Filters */}
                            <div className="flex gap-2">
                                <select value={priority} onChange={(e) => setPriority(e.target.value)} className="bg-emerald-50 border border-emerald-500 text-emerald-800 rounded-3xl px-2 py-1 focus:outline-none focus:scale-105 transition-transform duration-200">
                                    <option value="">Priority - none</option>
                                    <option value="low">Low</option>
                                    <option value="medium">Medium</option>
                                    <option value="high">High</option>
                                </select>

                                <select value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="bg-emerald-50 border border-emerald-500 text-emerald-800 rounded-3xl px-2 py-1 focus:outline-none focus:scale-105 transition-transform duration-200">
                                    <option value="">Due Date - none</option>
                                    <option value="today">Today</option>
                                    <option value="thisWeek">This Week</option>
                                    <option value="overDue">OverDue</option>
                                </select>

                                <select value={status} onChange={(e) => setStatus(e.target.value)} className="bg-emerald-50 border border-emerald-500 text-emerald-800 rounded-3xl px-2 py-1 focus:outline-none focus:scale-105 transition-transform duration-200">
                                    <option value="">Status - none</option>
                                    <option value="todo">To Do</option>
                                    <option value="inProgress">In Progress</option>
                                    <option value="completed">Completed</option>
                                </select>
                            </div>
                            
                            <p className='font-light hidden md:flex'>|</p>
                            {/* Sorting */}
                            <div className="flex justify-end ml-4">
                                <select value={sort} onChange={(e) => setSort(e.target.value)} className="bg-emerald-50 border border-emerald-500 text-emerald-800 rounded-3xl px-2 py-1 h-8 focus:outline-none focus:scale-105 transition-transform duration-200">
                                    <option value="newest">Newest</option>
                                    <option value="oldest">Oldest</option>
                                    <option value="closest">Closest Due Date</option>
                                    <option value="">Sort By - none</option>
                                </select>
                            </div>
                        </div>
                        <div className='md:hidden' onClick={() => menuHandler()}>{isMenu ? <IoCloseSharp className='text-3xl text-red-800' /> : <IoMenu className='text-3xl' /> }</div>
                    </div>

                </div>

                {/* menu bar to sort and filter for mobile */}
                {
                    isMenu && (
                        <div style={{top: top_Offset}}className='absolute left-0 w-full z-50 flex flex-col bg-white my-3'>
                            <label htmlFor="priority" className='bg-black/90 font-semibold text-emerald-400 p-2'>Priority:</label>
                                <div className='flex flex-col text-emerald-600 px-8 bg-black/80'>
                                    <span>Low: <input type="radio" name="priority" value="low" checked={priority === 'low'} onChange={(e) => setPriority(e.target.value)} /></span>
                                    <span>Medium: <input type="radio" name="priority" value="medium" checked={priority === 'medium'} onChange={(e) => setPriority(e.target.value)} /></span>
                                    <span>High: <input type="radio" name="priority" value="high" checked={priority === 'high'} onChange={(e) => setPriority(e.target.value)} /></span>
                                    <span>None: <input type="radio" name="priority" value="" checked={priority === ''} onChange={(e) => setPriority(e.target.value)} /></span>
                                </div>
                            <label htmlFor="dueDate" className='bg-black/90 font-semibold text-emerald-400 p-2'>Due Date:</label>
                                <div className='flex flex-col text-emerald-600 px-8 bg-black/80'>
                                    <span>Today: <input type="radio" name="dueDate" value="today" checked={dueDate === 'today'} onChange={(e) => setDueDate(e.target.value)} /></span>
                                    <span>This Week: <input type="radio" name="dueDate" value="thisWeek" checked={dueDate === 'thisWeek'} onChange={(e) => setDueDate(e.target.value)} /></span>
                                    <span>Over Due: <input type="radio" name="dueDate" value="overDue" checked={dueDate === 'overDue'} onChange={(e) => setDueDate(e.target.value)} /></span>
                                    <span>None: <input type="radio" name="dueDate" value="" checked={dueDate === ''} onChange={(e) => setDueDate(e.target.value)} /></span>
                                </div>
                            <label htmlFor="status" className='bg-black/90 font-semibold text-emerald-400 p-2'>Status:</label>
                                <div className='flex flex-col text-emerald-600 px-8 bg-black/80'>
                                    <span>ToDo: <input type="radio" name="status" value="todo" checked={status === 'todo'} onChange={(e) => setStatus(e.target.value)} /></span>
                                    <span>In Progress: <input type="radio" name="status" value="inProgress" checked={status === 'inProgress'} onChange={(e) => setStatus(e.target.value)} /></span>
                                    <span>Completed: <input type="radio" name="status" value="completed" checked={status === 'completed'} onChange={(e) => setStatus(e.target.value)} /></span>
                                    <span>None: <input type="radio" name="status" value="" checked={status === ''} onChange={(e) => setStatus(e.target.value)} /></span>
                                </div>
                            <label htmlFor="sort" className='bg-black/90 font-semibold text-emerald-400 p-2'>Sort by:</label>
                                <div className='flex flex-col text-emerald-600 px-8 bg-black/80'>
                                    <span>Newest: <input type="radio" name="sort" value="newest" checked={sort === 'newest'} onChange={(e) => setSort(e.target.value)} /></span>
                                    <span>Oldest: <input type="radio" name="sort" value="oldest" checked={sort === 'oldest'} onChange={(e) => setSort(e.target.value)} /></span>
                                    <span>Closest Due: <input type="radio" name="sort" value="closest" checked={sort === 'closest'} onChange={(e) => setSort(e.target.value)}/></span>
                                    <span>None: <input type="radio" name="sort" value="" checked={sort === ''} onChange={(e) => setSort(e.target.value)} /></span>
                                </div>
                        </div>
                    )
                }
            </div>
        </div>
    );
}

export default SortFilter;
