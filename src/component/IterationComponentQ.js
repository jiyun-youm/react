import {useState} from "react";
 

    function IterationComponentQ(){
        const arr = [
        {src : '/img/img1.png', title : '아이폰10', price: 1000},
        {src : '/img/img2.png', title : '아이폰11', price: 2000},
        {src : '/img/img3.png', title : '아이폰12', price: 3000},
        {src : '/img/img4.png', title : '아이폰13', price: 4000},
    ]

    const [list,setList]=useState(arr);
    const [result,setResult]=useState("");
    

    const newList=list.map((item,index)=><img key={index} src={item.src} onClick={()=>handleClick(item)}/>)
    
    

    const handleClick=(item)=>{
        
        setResult(item.src)

        
    }

    return(
        <>
        {/* public 폴더 아래값은 정적리소스 형태로 경로참조가 가능 */}
        <img src={result}/>
        <div >{newList}</div>
        </>
    )
}
export default IterationComponentQ;