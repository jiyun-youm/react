import { useState } from "react";


function MyStateQ(){

        let[color, setColor]=useState('black');
    
        let[count, setCount]=useState(0);

    return (
        <>
            <button type="button" style={{color:"red"}} onClick={()=>{setColor("red")}}>붉은색</button>
            <button type="button" style={{color:"blue"}} onClick={()=>{setColor("blue")}}>푸른색</button>
            <button type="button" style={{color:"yellow"}} onClick={()=>{setColor("yellow")}}>노란색</button>
            <br/><hr/>
            실습(MyStateQ)<br/>
            카운트: {count}<br/>
            {/* <button type="button" onClick={()=>{setCount(count+1)}}>증가</button> */}
            <button onClick={()=>setCount((prev)=> prev+1)}>증가</button>
            <button type="button" onClick={()=>{setCount(count-1)}}>감소</button>
            <button type="button" onClick={()=>{setCount(0)}}>초기화</button>
        </>
    )
}

export default MyStateQ;