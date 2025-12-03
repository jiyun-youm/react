import {useState} from "react";

function EventComponentQ(){
    let[food,setFood]=useState("메뉴를 선택하세요!!!");

    const handleChange=(e)=>{
        setFood(e.target.value);
    }
    return(
        <>
            <h3>셀렉트 태그 핸들링(실습)</h3>
            <select onChange={handleChange}>
                <option>피자</option>
                <option>떡볶이</option>
                <option>햄버거</option>
            </select>
            <h3>결과</h3>
            {food}
        </>
    )
}

export default EventComponentQ;