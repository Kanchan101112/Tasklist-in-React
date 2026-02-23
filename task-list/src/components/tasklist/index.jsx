import {useState} from 'react';
import styles from "./tasklist.module.css";
import TaskItem from "./taskItem";

const TaskList = (props) => {
  const {title} = props;

  let [input, setInput] = useState(""); 
  const [tasks, setTasks] = useState([{task:"Wake up",id:"1245"},
     {task:"Breakfast", id:"5676"},
      {task:"Work", id:"5779"}, 
      {task:"Rest", id:"49087"}, 
      {task:"Play", id:"4878"}, 
      {task:"Sleep", id:"9877"}]);

      const total = tasks.length;
      const onInput=(e)=>{
        const {value} = e.target;
        setInput(value);
      }

      const onAdd = ()=>{
        let id = parseInt(Math.random()*1000);
        setTasks([{id, task: input}, ...tasks]);
        //creating a new state array, copying older tasks and adding new task with id
        setInput("");
      }
  return (
    <>
  
      <div className={styles.list_container}>
        <h2 className={styles.list_title}>{title}</h2>
        <input value={input} placeholder="Enter a task...." onChange ={onInput} />
        <button onClick = {onAdd}>Add Task</button>
        <h3 className={styles.list_total}>Total tasks {total}</h3>
        {total > 0 && (
          <ul className={styles.task_list}>
            {tasks.map((item) => (
              <TaskItem
              id={item.id}
              setTasks={setTasks} 
              task={item.task}
               key={item.id} />
            ))}
          </ul>
        )}
        {total === 0 && <h4>No task available</h4>}
      </div>
    </>
  );
};
export default TaskList;
