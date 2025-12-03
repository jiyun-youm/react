import { useState } from "react";

function MyState() {
    //state는 컴포넌트에서 상태를 관리하는 변수입니다
    //함수형 컴포넌트에서 useState라는 훅으로 관리합니다
    //useState는 배열을 반환-[현재 state, set메서드]
    let [msg, setMsg]=useState('초기값');
    const handleMsg=()=>{
        //msg="값을 변경함" //에러!! //state는 직접 변경 불가
        setMsg("값을 변경함"); //set메서드로 변경해야함
    }
    
    let[color, setColor]=useState('black');
    // const handleColor=()=>{
    //     setColor("red");
    // }

    let[count, setCount]=useState(0);

    return (
        <>
            msg: {msg}<br/>
            메시지 변경: <button type="button" onClick={handleMsg}>메시지 변경</button>
            <button type="button" onClick={()=>setMsg("hello world")}>인사하기</button>
            <br/><h3 style={{color:color}}>{msg}</h3><br/>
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

export default MyState;