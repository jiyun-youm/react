import {useState} from "react";

const EventComponentQ2= ()=>{
    const [inputData, setInputData]=useState({data:'', secret:''})

    const handleChange=(e)=>{
        setInputData({...inputData, ["data"]: e.target.value})
    }
    const handleClick=(e)=>{
        const result=inputData.data.charAt(0)+inputData.data.length;
        setInputData((prev)=>({...prev, secret:result}))
    }
    
    return (
        <>
        <h3>인풋데이터 핸들링 실습</h3>
        <input type='text' onChange={handleChange} value={inputData.str}/>
        <button type='button' onClick={handleClick}>추가하기</button>
        <h3>결과</h3>
        <p>
        {inputData.secret}
        </p>
        </>
    )
}

export default EventComponentQ2;