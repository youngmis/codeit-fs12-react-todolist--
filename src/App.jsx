import './App.css'
import {useState, useEffect} from "react";


function App() {
const [newtitle,setNewTitle] = useState("");
const [todos, setTodos]=useState([]);

const getTodos = async () =>
{
const rawdata = await fetch("http://localhost:3000/todos");
const prettydata = await rawdata.json();
setTodos(prettydata);
};

useEffect(() => {getTodos()}, []);

const workingTodos= todos.filter(todo => !todo.completed);
const doneTodos= todos.filter(todo => todo.completed);

  return (
    <div style={{display:"flex", flexDirection:"column", gap:"10px"}}>
      <h1>Todo List</h1>

<form onSubmit={(e) => 
        {e.preventDefault();
          newtitle=="" ? alert("입력 값이 없습니다."): 
          setTodos([...todos, {id:todos.length, title:newtitle, completed:false, createdAt: new Date().toLocaleString()}]);
          setNewTitle("");
        }
        }>
  <input value={newtitle} onChange={(e) => setNewTitle(e.target.value)} placeholder='새로운 할 일 입력'/>
  <button type="submit" >
      추가
  </button>
</form>

      <h2>--- 🍏 할일 목록 🍏 ---</h2>
      <ul>
        {workingTodos.map((todo) =>
          (<li>
            <p>{todo.title}</p>
            <p>{todo.createdAt.toLocaleString()}</p>
            <button type="button" onClick={() => 
              {const toggletodo = todos.map((l) => l.id ==todo.id? {...l, completed: !l.completed}: l);
                setTodos(toggletodo);}
              }>완료</button>
            <button type="button" onClick={()=>{
              const deletetodo = todos.filter((l) => l.id!==todo.id);
              setTodos(deletetodo);
            }}>삭제</button>
          </li>)
        )}
      </ul>

      <h2>--- 🍎 완료 목록 🍎 ---</h2>
      <ul>
        {doneTodos.map((todo) =>
          (<li>
            <p>{todo.title}</p>
            <p>{todo.createdAt.toLocaleString()}</p>
            <button type="button" onClick={() => 
              {const toggletodo = todos.map((l) => l.id ==todo.id? {...l, completed: !l.completed}: l);
                setTodos(toggletodo);}
              }>취소</button>
            <button type="button" onClick={()=>{
              const deletetodo = todos.filter((l) => l.id!==todo.id);
              setTodos(deletetodo);
            }}>삭제</button>
          </li>)
        )}
      </ul>

    </div>
  )
}

export default App
