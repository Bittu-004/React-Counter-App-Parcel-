import React, {useState} from "react";
import ReactDOM from "react-dom/client";

function Counter(){
    let [count, setCount] = useState(0);  //array return karta h

    function Incrementnumber()
    {
        count++;
        setCount(count);
        console.log(count);
    }

    function Decrementnumber()
    {
        count--;
        setCount(count)
        console.log(count);
    }

    function ResetCounter()
    {
        count = 0;
        setCount(count);
    }

    return(
    <div className="first">
        <h1>Count is: {count}</h1>
        <button onClick={Incrementnumber}>Increment</button>
        <button onClick={Decrementnumber}>Decrement</button>
        <button onClick={ResetCounter}>Reset</button>
    </div>
    )
}

ReactDOM.createRoot(document.getElementById('root')).render(<Counter/>)