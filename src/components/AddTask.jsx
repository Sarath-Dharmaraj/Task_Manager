import React from 'react';
import { readContent, writeContent } from '../utili/crud';
import { useState } from 'react';

const AddTask = ({toggleAddTask, setTaskList}) => {

  const [scale, setScale] = useState(1) //to add click animation for add task botton

  // useState to handle values of input and nessecary data
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("");
  const [dueDate, setDueDate] = useState("");

  const addingTask = () => {
      
      if (!localStorage.getItem('task_id')) {
        localStorage.setItem('task_id', 1); // fixed key name
      }

      const id = parseInt(localStorage.getItem('task_id'),10);

      const createdAt = Date.now()

      if (!title || !description || !priority || !dueDate) {
        alert("Please fill in all fields before adding the task.");
        return
      }

      const task = {	
        "id":	id,	
        "title":	title,	
        "description":	description,	
        "priority":	priority,	
        "status":	"todo",	
        "dueDate":	dueDate,	
        "createdAt":	createdAt
      }

      const taskList = readContent()
      const newTaskList = [...taskList, task]
      writeContent(newTaskList)

      localStorage.setItem('task_id', id+1)
      setTitle('')
      setDescription('')
      setPriority('')
      setDueDate('')
      
      setTaskList(readContent())
      toggleAddTask()

  }

  return (
    <div>
      {/* Fullscreen overlay */}
      <div className="absolute inset-0 bg-black/40 flex items-center justify-center backdrop-blur-sm">
        
        {/* Centered modal box */}
        <div className="bg-white rounded-xl shadow-xl shadow-white/20 p-6 grow mx-3 md:mx-0 md:flex-none">
          <div className="flex justify-between items-center mb-4">
            <div className="text-lg font-semibold text-emerald-700">Add Task</div>
            <div className="cursor-pointer text-gray-400 hover:text-red-500 hover:scale-125 transition-transform duration-200 font-bold text-2xl" onClick={toggleAddTask}>x</div>
          </div>
          
          {/* Modal content goes here */}
          <div>
            <div className='flex flex-col mb-1 md:mb-4'>
                <label htmlFor="title" className='text-gray-600'>Task title:</label>
                <input id='title' type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder='Enter Task Title' className='bg-gray-100 px-5 text-black/60 rounded-md text-lg border border-gray-300 md:w-96' />
            </div>
            <div className='flex flex-col mb-1 md:mb-4'>
                <label htmlFor="description" className='text-gray-600'>Description:</label>
                <textarea id="description" placeholder="type here..." value={description} onChange={(e) => setDescription(e.target.value)} className='bg-gray-100 px-5 text-black/60 rounded-md text-lg border border-gray-300 h-32 md:w-96'></textarea>
            </div>
            <div className='flex flex-col md:items-center md:flex-row gap-2 md:gap-5 mb-3 md:mb-8 md:w-96'>
                <div className='flex flex-1 flex-col'>
                    <label htmlFor="priority" className='text-gray-600 '>Priority:</label>
                    <select name="priority" id="priority" value={priority} onChange={(e) => setPriority(e.target.value)} className='w-fit appearance-none bg-gray-100 px-5 rounded-md text-lg text-black/60 border text-center border-gray-300 '>
                        <option value=''>--choose--</option>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                    </select>
                </div>
                <div className='flex flex-col'>
                    <label htmlFor="dueDate" className='text-gray-600'>Due Date:</label>
                    <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} id="dueDate" className='bg-gray-100 px-5 w-fit rounded-md text-lg text-black/60 border border-gray-300' />
                </div>
            </div>
            <div className='flex justify-end items-center'>
                <button type="button" onClick={addingTask} className='px-4 py-2 bg-emerald-500 rounded-xl border text-white border-black hover:bg-emerald-600 hover:scale-105 transition-transform duration-200 ' style={{ transform: `scale(${scale})` }} onMouseDown={() => setScale(0.90)} onMouseUp={() => setScale(1.05)} onMouseLeave={() => setScale(1)}>Add Task</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddTask;