import './App.css'
import Navbar from '../components/Navbar'
import { useState, useRef, useEffect } from 'react'
import { v4 as uuidv4 } from "uuid";
import { Edit2, Trash2, PlusCircle, CheckSquare, Square, ListTodo } from 'lucide-react'

function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished, setShowFinished] = useState(false)
  const inputRef = useRef(null)

  const SaveToLS = (newTodos) => {
    localStorage.setItem("todos", JSON.stringify(newTodos))
  }

  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if (todoString) {
      let todos = JSON.parse(todoString)
      setTodos(todos)
    }
  }, [])

  const HandleEdit = (e, id) => {
    let t = todos.find(i => i.id === id)
    setTodo(t.todo)
    let newTodos = todos.filter(item => item.id !== id);
    setTodos(newTodos)
    setTimeout(() => { inputRef.current.focus() }, 0)
    SaveToLS(newTodos);
  }

  const HandleDelete = (e, id) => {
    if (confirm("Are you sure you want to delete this task?")) {
      let newTodos = todos.filter(item => item.id !== id);
      setTodos(newTodos)
      SaveToLS(newTodos);
    }
  }

  const HandleAdd = () => {
    if (todo.trim().length === 0) return;
    const newTodos = [...todos, { id: uuidv4(), todo: todo.trim(), isCompleted: false }]
    setTodos(newTodos)
    SaveToLS(newTodos)
    setTodo("")
  }

  const HandleChange = (e) => {
    setTodo(e.target.value)
  }

  const HandleCheckbox = (id) => {
    let index = todos.findIndex(item => item.id === id)
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos)
    SaveToLS(newTodos);
  }

  const visibleTodos = todos.filter(item =>
    showFinished ? true : !item.isCompleted
  )

  return (
    <div className="min-h-screen bg-violet-50 font-sans text-gray-800">
      <Navbar />
      <div className="container mx-auto my-8 md:my-12 p-6 md:p-10 bg-white rounded-2xl shadow-xl w-11/12 md:w-3/4 lg:w-1/2 border border-violet-100">

        {/* Add Todo Section */}
        <div className="addTodo mb-8">
          <h2 className='font-extrabold text-2xl text-violet-800 mb-4 flex items-center gap-2'>
            <ListTodo className="text-fuchsia-500" />
            Add a New Task
          </h2>

          <div className="flex flex-col md:flex-row gap-3">
            <input
              ref={inputRef}
              type="text"
              placeholder="What needs to be done?"
              onChange={HandleChange}
              onKeyDown={(e) => { if (e.key === "Enter" && todo.trim().length >= 2) { HandleAdd() } }}
              value={todo}
              className='flex-1 p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all shadow-sm'
            />
            <button
              onClick={HandleAdd}
              disabled={todo.trim().length < 2}
              className='bg-violet-600 disabled:bg-violet-400 text-white font-semibold flex justify-center items-center gap-2 hover:bg-violet-700 hover:shadow-lg transition-all duration-300 active:scale-95 p-3 rounded-lg cursor-pointer disabled:cursor-not-allowed w-full md:w-auto'
            >
              <PlusCircle size={20} />
              Save Task
            </button>
          </div>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent my-6"></div>

        {/* Filters and Todos Section */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-extrabold text-2xl text-violet-800">Your Tasks</h2>
          <label className='flex items-center gap-2 cursor-pointer group bg-violet-100 px-3 py-1.5 rounded-full hover:bg-violet-200 transition-colors'>
            <input
              type="checkbox"
              checked={showFinished}
              onChange={() => setShowFinished(!showFinished)}
              className='accent-violet-600 w-4 h-4 cursor-pointer'
            />
            <span className='font-medium text-sm text-violet-800 group-hover:text-violet-900'>
              Show Completed
            </span>
          </label>
        </div>

        <div className="todos space-y-3">
          {visibleTodos.length === 0 && (
            <div className='flex flex-col items-center justify-center p-8 text-center bg-gray-50 rounded-xl border border-dashed border-gray-300'>
              <CheckSquare size={48} className="text-gray-300 mb-3" />
              <p className='font-medium text-gray-500 text-lg'>
                {todos.length === 0 ? "You have no tasks yet. Add one above!" : "No tasks to display."}
              </p>
            </div>
          )}

          {visibleTodos.map(item => (
            <div
              key={item.id}
              className={`todo flex flex-col md:flex-row justify-between items-start md:items-center p-4 rounded-xl transition-all duration-300 border ${item.isCompleted ? 'bg-green-50 border-green-100' : 'bg-white border-gray-100 shadow-sm hover:shadow-md'}`}
            >
              <div className='flex items-start md:items-center gap-4 w-full md:w-3/4 mb-3 md:mb-0'>
                <button
                  onClick={() => HandleCheckbox(item.id)}
                  className="mt-1 md:mt-0 flex-shrink-0 focus:outline-none transition-transform hover:scale-110 active:scale-95"
                >
                  {item.isCompleted ? (
                    <CheckSquare size={24} className="text-green-500" />
                  ) : (
                    <Square size={24} className="text-gray-400 hover:text-violet-500" />
                  )}
                </button>
                <div className={`text-lg transition-all duration-300 break-words w-full ${item.isCompleted ? "line-through text-gray-400" : "text-gray-700 font-medium"}`}>
                  {item.todo}
                </div>
              </div>

              <div className="buttons flex items-center gap-2 self-end md:self-auto">
                <button
                  onClick={(e) => { HandleEdit(e, item.id) }}
                  className='text-blue-500 bg-blue-50 hover:bg-blue-500 hover:text-white p-2 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-300'
                  title="Edit task"
                >
                  <Edit2 size={18} />
                </button>
                <button
                  onClick={(e) => { HandleDelete(e, item.id) }}
                  className='text-red-500 bg-red-50 hover:bg-red-500 hover:text-white p-2 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-300'
                  title="Delete task"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center pb-8 pt-4 text-gray-400 text-sm">
        <p>Stay organized and productive with TodoJat</p>
      </footer>
    </div>
  )
}

export default App