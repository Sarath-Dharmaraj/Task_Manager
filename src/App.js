import React from 'react';
import Header from './components/Header';
import SortFilter from './components/SortFilter';
import AddTask from './components/AddTask';
import TodoPage from './components/TodoPage';

import { useState,useEffect } from 'react';
import { readContent } from './utili/crud';

function App() {

   const [taskList, setTaskList] = useState([]) //store the backend data when windom loaded

  const [isAddTask, setAddTask] = useState(false) //used to active add task

  const [isPriority, setPriority] = useState('')
  const [isDueDate, setDueDate] = useState('')
  const [isStatus, setStatus] = useState('')
  const [isSort, setSort] = useState('')
  
  // toggle function to activate add task menu
  const toggleAddTask = () => {
    setAddTask(!isAddTask)
  }

  useEffect(() => {
    setTaskList(readContent())
  },[])


  return (
    <div className="App ">
      <Header toggleAddTask={toggleAddTask} />
      <SortFilter
        priority={isPriority}
        setPriority={setPriority}
        dueDate={isDueDate}
        setDueDate={setDueDate}
        status={isStatus}
        setStatus={setStatus}
        sort={isSort}
        setSort={setSort}
        />
      <TodoPage 
        taskList={taskList} 
        setTaskList={setTaskList}
        priority={isPriority}
        setPriority={setPriority}
        dueDate={isDueDate}
        setDueDate={setDueDate}
        status={isStatus}
        setStatus={setStatus}
        sort={isSort}
        setSort={setSort}/>
      {isAddTask && <AddTask toggleAddTask={toggleAddTask} taskList={taskList} setTaskList={setTaskList}/>}
    </div>
  );
}

export default App;