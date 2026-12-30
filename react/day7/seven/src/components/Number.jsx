import React, { useState } from 'react'

const Number = () => {
    const [numbers, setNumbers] = useState([
  10, 20, 30, 40, 50
]);
const [value,setValue]=useState(0)

const handeladd=()=>{
setNumbers(p=>[...p,9])
}

const handelupdate=()=>{
    setNumbers(p=>p.map((e,i)=> 
        i==0?"react":value
    ));
}

const handeldelete=()=>{
    setNumbers(p=>p.filter((_,i)=>i!==1));
}
  return (
    <div>
<button onClick={handeladd}>add</button>
<button onClick={handelupdate}>update</button>
<button onClick={handeldelete}>delete</button>
<button onClick={() => setValue(numbers.length)}>Count</button>
      <p>{numbers.map((total, i) =>
        <span key={i}>{total} </span>
      )}</p>
      <p>Count at last click: {value}</p>
    </div>
  )
}

export default Number