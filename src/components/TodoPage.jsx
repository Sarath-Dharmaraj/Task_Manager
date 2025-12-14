import React from 'react';
import { IoEllipsisVerticalSharp, IoCloseSharp } from "react-icons/io5";

import { useState, useEffect,useRef } from 'react';
import { readContent, deleteContent, updateContent } from '../utili/crud';


const TodoPage = ({taskList, setTaskList, priority, setPriority, dueDate, setDueDate, status, setStatus, sort, setSort}) => {

    const [isMenu, setMenu] = useState(false) // to set menu on and doff
    const [isId, setId] = useState(0)
    const [draggedTask, setDraggedTask] = useState(null);



    const taskRefs = useRef([]); //useRef to position of card for task menu

    //func to calculate and set offset
    const handleMenuClick = (index, id) => {
        setId(id)
        setMenu(!isMenu)
    };

    const handleDrop = (newStatus) => {
        if (!draggedTask) return;
        const updatedList = updateContent(draggedTask.id, { status: newStatus });
        setTaskList(updatedList);
        setDraggedTask(null);
    };

    const getDueStatus = (dueDate) => {
        const today = new Date();
        const taskDate = new Date(dueDate);

        // normalize to midnight
        today.setHours(0,0,0,0);
        taskDate.setHours(0,0,0,0);

        if (taskDate.getTime() === today.getTime()) return "today";

        // week range
        const weekStart = new Date(today);
        weekStart.setDate(today.getDate() - today.getDay()); // Sunday
        const weekEnd = new Date(weekStart);
        weekEnd.setDate(weekStart.getDate() + 6); // Saturday
        if (taskDate >= weekStart && taskDate <= weekEnd) return "thisWeek";
        if (taskDate < today) return "overdue";
        return "future";
    };

    const deleteTask = (id) => {
        deleteContent(id)
        setId(0)
        setTaskList(readContent)
        setMenu(!isMenu)
    }

    useEffect(() => {
        let filtered = readContent();

        if (priority) {
            filtered = filtered.filter((e) => e.priority === priority);
        }

        if (status) {
            filtered = filtered.filter((e) => e.status === status);
        }

        if (dueDate) {
            filtered = filtered.filter((e) => getDueStatus(e.dueDate) === dueDate);
        }

        if (sort === "newest") {
        filtered.sort((a, b) => b.createdAt - a.createdAt);
        } else if (sort === "oldest") {
        filtered.sort((a, b) => a.createdAt - b.createdAt);
        } else if (sort === "closest") {
        const now = new Date();
        filtered.sort((a, b) => {
            const diffA = Math.abs(new Date(a.dueDate) - now);
            const diffB = Math.abs(new Date(b.dueDate) - now);
            return diffA - diffB;
        });
        }

        setTaskList(filtered);
        }, [priority, status, dueDate, sort, taskList, setTaskList]);
    
        const moveTo = (value) => {
            updateContent(isId, {status: value})
            setTaskList(readContent())
            setMenu(!isMenu)
        }
    return (
        <div>
            <div className=' relative max-w-screen'>
                <div className='flex flex-col md:flex-row gap-5 items-center mx-5 my-5'>

                    {/* column - 1 - To Do */}
                    <div className='flex-1 flex flex-col items-center gap-3 mb-5 rounded-2xl bg-gray-200 w-full' onDragOver={(e) => e.preventDefault()} onDrop={() => handleDrop('todo')}>
                        {/* column -1 header */}
                        <div className='py-2 text-emerald-400 font-bold text-lg border-b border-black w-full text-center'>To-do</div>
                        {/* container to load todo-status tasks */}
                        <div className='w-full '>
                            {   
                                taskList.filter((e) => (e.status === 'todo')).map((e,index) => {
                                    const dueStatus = getDueStatus(e.dueDate)
                                    return ( 
                                            <div key={e.id} ref={(el) => (taskRefs.current[index] = el)} draggable onDragStart={() => setDraggedTask(e)} className={`flex flex-col items-center mx-1 my-3 border rounded-xl bg-gray-100`}> 
                                            <div className={`flex items-center justify-between rounded-t-xl w-full px-8 pt-3`}>
                                                <div className={`border px-3 rounded-xl text-sm ${e.priority === "high" ? "bg-red-500 text-red-100" : e.priority === "medium" ? "bg-yellow-400 text-yellow-900" : "bg-blue-500 text-blue-100"}`} >{e.priority} priority</div>
                                                <div className='hover:scale-110 transition-transform duration-200' onClick={() => handleMenuClick(index, e.id)}> { isMenu ? <span><IoCloseSharp className='text-red-600'/></span> : <IoEllipsisVerticalSharp />} </div>
                                            </div>
                                            <div className='flex flex-col py-2 px-8 gap-1 w-full'>
                                                <div><span className='font-bold text-3xl'>{e.title}</span></div>
                                                <div className={`text-sm px-3 border-b`}>{e.description}</div>
                                            </div>
                                            
                                            <div className={`flex items-center justify-between w-full px-8 py-2 rounded-b-xl`}>
                                                <div className='border px-2 rounded-xl text-xs'>{ dueStatus === "overdue" ? <span className='text-red-400'>Overdue</span> : <span className='text-gray-700'>{e.dueDate}</span>}</div>
                                            </div>
                                        </div>
                                    )
                                })
                            }
                        </div>
                    </div>

                    {/* column - 2 - in Progress */}
                    <div className='flex-1 flex flex-col items-center gap-3 mb-5 rounded-2xl bg-gray-200 w-full' onDragOver={(e) => e.preventDefault()} onDrop={() => handleDrop('inProgress')}>
                        {/* column -2 header */}
                        <div className='py-2 text-emerald-400 font-bold text-lg border-b border-black w-full text-center'>In Progress</div>
                        {/* container to load in progress-status tasks */}
                        <div className='w-full '>
                            {   
                                taskList.filter((e) => (e.status === 'inProgress')).map((e,index) => {
                                    const dueStatus = getDueStatus(e.dueDate)
                                    return ( 
                                            <div key={e.id} ref={(el) => (taskRefs.current[index] = el)} draggable onDragStart={() => setDraggedTask(e)} className={`flex flex-col items-center mx-1 my-3 border rounded-xl bg-gray-100`}> 
                                            <div className={`flex items-center justify-between rounded-t-xl w-full px-8 pt-3`}>
                                                <div className={`border px-3 rounded-xl text-sm ${e.priority === "high" ? "bg-red-500 text-red-100" : e.priority === "medium" ? "bg-yellow-400 text-yellow-900" : "bg-blue-500 text-blue-100"}`} >{e.priority} priority</div>
                                                <div className='hover:scale-110 transition-transform duration-200' onClick={() => handleMenuClick(index, e.id)}> { isMenu ? <span><IoCloseSharp className='text-red-600'/></span> : <IoEllipsisVerticalSharp />} </div>
                                            </div>
                                            <div className='flex flex-col py-2 px-8 gap-1 w-full'>
                                                <div><span className='font-bold text-3xl'>{e.title}</span></div>
                                                <div className={`text-sm px-3 border-b`}>{e.description}</div>
                                            </div>
                                            
                                            <div className={`flex items-center justify-between w-full px-8 py-2 rounded-b-xl`}>
                                                <div className='border px-2 rounded-xl text-xs'>{ dueStatus === "overdue" ? <span className='text-red-400'>Overdue</span> : <span className='text-gray-700'>{e.dueDate}</span>}</div>
                                            </div>
                                        </div>
                                    )
                                })
                            }
                        </div>
                    </div>

                    {/* column - 3 - completed */}
                    <div className='flex-1 flex flex-col items-center gap-3 mb-5 rounded-2xl bg-gray-200 w-full' onDragOver={(e) => e.preventDefault()} onDrop={() => handleDrop('completed')}>
                        {/* column -3 header */}
                        <div className='py-2 text-emerald-400 font-bold text-lg border-b border-black w-full text-center'>Completed</div>
                        {/* container to load completed-status tasks */}
                        <div className='w-full '>
                            {   
                                taskList.filter((e) => (e.status === 'completed')).map((e,index) => {
                                    return ( 
                                            <div key={e.id} ref={(el) => (taskRefs.current[index] = el)} draggable onDragStart={() => setDraggedTask(e)} className={`flex flex-col items-center mx-1 my-3 border rounded-xl bg-gray-100`}> 
                                            <div className={`flex items-center justify-between rounded-t-xl w-full px-8 pt-3`}>
                                                <div className={`border px-3 rounded-xl text-sm ${e.priority === "high" ? "bg-red-500 text-red-100" : e.priority === "medium" ? "bg-yellow-400 text-yellow-900" : "bg-blue-500 text-blue-100"}`} >{e.priority} priority</div>
                                                <div className='hover:scale-110 transition-transform duration-200' onClick={() => handleMenuClick(index, e.id)}> { isMenu ? <span><IoCloseSharp className='text-red-600'/></span> : <IoEllipsisVerticalSharp />} </div>
                                            </div>
                                            <div className='flex flex-col py-2 px-8 gap-1 w-full'>
                                                <div><span className='font-bold text-3xl'>{e.title}</span></div>
                                                <div className={`text-sm px-3 border-b`}>{e.description}</div>
                                            </div>
                                            
                                            <div className={`flex items-center justify-between w-full px-8 py-2 rounded-b-xl`}>
                                                <div className='border px-2 rounded-xl text-xs'><span className='text-green-400'>Completed</span></div>
                                            </div>
                                        </div>
                                    )
                                })
                            }
                        </div>
                    </div>
                </div>
            </div>
            {isMenu && (
                <div className="absolute inset-0 h-fit flex flex-col items-center w-fit px-0 text-gray-400 bg-gray-800 border border-gray-700 cursor-pointer" >
                    <span className="border-b border-gray-700 w-full text-center">Edit</span>
                    <label className="border-b border-gray-700 w-full text-center">Move to</label>
                    <div className="flex flex-col w-full">
                        <span className="pl-4 bg-gray-500 w-full border-b border-gray-700 text-black" onClick={() => moveTo('todo')}> To Do <input type="radio" name="move" value="todo" className="appearance-none"/></span>
                        <span className="pl-4 bg-gray-500 w-full border-b border-gray-700 text-black" onClick={() => moveTo('inProgress')}> In Progress <input type="radio" name="move" value="inProgress" className="appearance-none" /></span>
                        <span className="pl-4 bg-gray-500 w-full border-b border-gray-700 text-black" onClick={() => moveTo('completed')}> Completed <input type="radio" name="move" value="complete" className="appearance-none" /> </span>
                    </div>
                    <span className='text-red-400 bg-red-200 w-full text-center' onClick={(e) => deleteTask(isId)}>Delete</span>
                </div>
            )}

            </div>
    );
}

export default TodoPage;
