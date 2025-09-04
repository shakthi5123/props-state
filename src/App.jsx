
// props are like funcitons arguments in components - they are read only passed to components 
// function arguments are the actual values return x, y => 5 + 10 this numbers are arguments 
// Project: Greeting Card

function Greeting ( {name}) {
    return <h1>Hello, {name}!</h1>
}

export default function App(){
    return (
        <div>
            <Greeting name = "shakthivel" />
            <Greeting name = "Mukesh Kannan" /> 
        </div>
    )
}

Challenge 
function Profile ({ name , age , city }) {
  return (
    <div>
      <h1>Name :{name}</h1>
      <p>Age: {age}</p>
      <p>City: {city}</p>
    </div>
  )
}

export default function App(){
  return (
      <div>
        <Profile name = "shaktivel" age = {21} city = "Mumbai" />
      </div>
  )
}

// Basics of State 
// State is mutable data inside a component. which is managed with useState hook

import { useState } from "react"

function Counter() {
  const [count , setCount] = useState(0)

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>
    </div>
  )
}

export default Counter;


// Props + State Together (Use props to configure components, state to manage changes.)
// Instead of writing (props) and then accessing props.label, the code uses JavaScript's destructuring syntax ({ label }) to extract the label property from the props object directly in the function's parameter list. This makes the code cleaner and more concise. 

import { useState} from "react"


function LikeButton({ label }) {
  const [liked , setLiked] = useState(false)

  return (
    <button onClick={() => setLiked(!liked)}>
      {label} {liked ? "❤️" : "🤍"}
    </button>
  )
}

export default LikeButton;

// Lists with Props(Render components dynamically using .map().)

function TodoItem({task}){
  return <li>{task}</li>
}

function TodoList({tasks}){
  return (
    <ul>
      {tasks.map((task, i) => {
        return <TodoItem key={i} task={task} />
      })}
    </ul>
  )
}

export default function App(){
  return <TodoList tasks={["Learn React", "Build Projects", "Get a Job"]} />
} 