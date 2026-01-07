import { useState } from 'react';
import './Dashboard.css';

type TaskFormVlaues = {
    title:string,
    priority:string,
    date:string,
    comment?:string,
    completed:boolean,
};
type TaskError = Partial<Record< keyof TaskFormVlaues, string>>;

const initialTaskFormData :TaskFormVlaues = {
    title:'',
    priority:'',
    date:'',
    comment:'',
    completed:false,
};

function Dashboard (){

    const [isModal, setIsModal]= useState(false); // using for modal open and close
    const [taskFormData, setTaskFormData] = useState<TaskFormVlaues>(initialTaskFormData); // task form data 
    const [error, setError] = useState<TaskError>({}); // task form input erros
    const [taskList, setTaskList] = useState<TaskFormVlaues[]>([]); // updateing the task based on adding from modal
    const [editTask, setEditTask] = useState<number | null>(null); // editing the task with data existing. 
    const [filterType, setFilterType] = useState< "all" | "today" | "pending" | "completed">("all"); // filtering the task based on the date

    // validating the task form before submiting. 
    const validateTaskFormData = (formData:TaskFormVlaues) => {
        const newTaskErrors:TaskError = {};

        if(!formData.title){
            newTaskErrors.title = 'Title is required';
        }
        if(!formData.date){
            newTaskErrors.date = 'Date is required';
        }
        if(!formData.priority){
            newTaskErrors.priority = 'Priority is required';
        }

        return newTaskErrors;
    };

    // checking the input value updating. 
    const handleChange = (e:any)=>{
        const {name, value} = e.target;
        setTaskFormData((data)=>({
            ...data,
            [name]:value,
        }));
    };

    // submiting the task from from modal.
    const submitTaskForm = (e:any)=>{
        e.preventDefault();
        const validationTaskErrors = validateTaskFormData(taskFormData);
        setError(validationTaskErrors);

        if(Object.keys(validationTaskErrors).length === 0){
            // if task is editing this will goes.
            if(editTask !== null){
               const updateTaskList = [...taskList]; //updateing existing task
               updateTaskList[editTask] = taskFormData;
               setTaskList(updateTaskList);
               setEditTask(null); // exit edit mode
            }
            //if new task is adding this will go. 
            else{
                alert('A new task is added');
                console.log(taskFormData);
                setTaskList((data) =>[...data, taskFormData]); // adding new task to row.
            }

            setTaskFormData(initialTaskFormData);
            setIsModal(false);
            setError({});
        }
    }

    // using for closing the modal with removing the errors. 
    const closeModal = ()=>{
        setError({});
        setIsModal(false);
    }
    // editing the task function
    const handleEdit = (index:number) =>{
        const task = taskList[index];
        setTaskFormData(task);
        setEditTask(index);
        setIsModal(true);
    }
    // deleting the task 
    const deleteTask = (index:number)=>{
        const updated = taskList.filter((_val, ind)=>ind !== index);
        setTaskList(updated);
    }

    // filtering the tasks based on the dates. 
    const todayDate = new Date().toLocaleDateString("en-CA")
    const normalizeDate = (dateStr: string) => {
     return new Date(dateStr).toISOString().split("T")[0];
    };

    const filteredTask = taskList.filter((task)=>{
        const taskDate = normalizeDate(task.date);

        if(filterType == 'completed'){
            return task.completed === true;
        }
         // 2. REMOVE COMPLETED TASKS from all other filters
        if (task.completed) return false;

        if(filterType === 'today'){
            return   taskDate === todayDate;
        }
        if(filterType === 'pending'){
            return taskDate !== todayDate;
        }
        
        return true;
    });

    // task completed section
    const taskCompleted = (index:number) =>{
        const updatedTask = [...taskList];
        updatedTask[index].completed = !updatedTask[index].completed;
        setTaskList(updatedTask);
    }

    
    return (
      <>
        <div className="container dashboard">
          <div className="header">
            <div className="header_title">
              <h2>Todo App</h2>
            </div>
          </div>
          <div className="todo_body">
            <div className="todo_action_items">
              <button className="btn btn-info todo_action_button" onClick={()=>{setFilterType('all')}}>All</button>
              <button className="btn btn-info todo_action_button" onClick={()=>{setFilterType('today')}}>Today</button>
              <button className="btn btn-info todo_action_button" onClick={()=>{setFilterType('pending')}}> Pending </button>
              <button className="btn btn-info todo_action_button" onClick={()=>{setFilterType('completed')}} > Completed </button>
            </div>
            <div className="todo_action_list">
              <div className="container">
                <div className="action_list_heading">
                  <h3>Tasks</h3>
                  <button className="btn btn-warning add_action_button" onClick={()=>setIsModal(true)}>+ Add Task </button>
                </div>
                <div className="card action_list_body">
                    <div className="container">
                        {filteredTask.length === 0 && <p>No tasks yet.</p>}
                        {filteredTask.map((task, index)=>
                         <div key={index} className="card action_list_item row">
                                <div className="col-md-5 task_section">
                                <input type="checkbox" checked={task.completed} onChange={() => taskCompleted(index)} />
                                <h4 className='task_title_show'>{task.title}</h4>
                                </div>
                                <div className="col-md-5 task_priority_section">
                                <p>{task.priority}</p>
                                <p>{task.date}</p>
                                </div>
                             <div className="col-md-2 task_action_section">
                                {!task.completed && <p><button className="btn btn-warning" onClick={()=>handleEdit(index)}>Edit</button></p> }
                                <p><button className="btn btn-danger"onClick={()=>deleteTask(index)}>Delete</button></p>
                             </div>  
                        </div>)}
                    </div>
                </div>
              </div>
            </div>
          </div>

          {isModal && (
            <div className="add_task_modal">
                <div className="task_modal">
                <div className="modal_header">
                    <h4>{editTask !== null ? "Edit Task" : "Add Task"}</h4>
                    <button className="btn btn-dark" onClick={closeModal}>X</button>
                </div>
                <div className="modal_body">
                    <div className="add_task_form">
                        <form onSubmit={submitTaskForm} >
                            <div className="form_group">
                                <div className="input_group">
                                    <label> Task Title </label>
                                    <input type="text" name="title" placeholder='Add A Task Titile' value={taskFormData.title} onChange={handleChange} className="task_title" />
                                    {error.title && (<span style={{color:'red'}}>{error.title}</span>)}
                                </div>
                                <div className="input_group">
                                  <div className="row">
                                    <div className="col-md-6 task_priority">
                                      <label> Task Priority </label>
                                        <select className='task_title' name="priority" value={taskFormData.priority} onChange={handleChange}> 
                                          <option value="">Select Priority</option>
                                          <option value="High">High</option>
                                          <option value="medium">Medium</option>
                                          <option value="low">Low</option>
                                        </select>
                                        {error.priority && (<span style={{color:'red'}}>{error.priority}</span>)}
                                    </div>
                                    <div className="col-md-6 task_date">
                                      <label> Task Date </label>
                                        <input type="date" name='date' value={taskFormData.date} className="task_title"  onChange={handleChange}/>
                                        {error.date && (<span style={{color:'red'}}>{error.date}</span>)}
                                    </div>
                                  </div>
                                </div>
                                <div className="input_group">
                                     <label> Comments </label>
                                    <textarea name="comment" placeholder='Add any comments to your task' value={taskFormData.comment} onChange={handleChange} className="task_comment_area" />
                                </div>
                            </div>
                            <div className="button_group">
                                <button className="btn btn-secondary close_modal_btn" onClick={closeModal}>close</button>
                                <button className="btn btn-success task_submit_button" type='submit'>Submit Task</button>
                            </div>
                        </form>
                    </div>
                </div>
                </div>
            </div>
          )}
        </div>
      </>
    );

}

export default Dashboard;