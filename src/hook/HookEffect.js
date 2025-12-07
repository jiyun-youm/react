function HookEffect(){
    const [name,setName]=useState('');
    const [age, setAge]=useState('');
    return(
        <>
        <input type="text" onChange={(e)=>setName(e.target.value)} value={name}/><br/>
        <input type="text" onChange={(e)=>setName(e.target.value)} value={age}/><br/>

        //mount된 이후에 실행됨
        {/* useEffect(()=>{ */}
             {/* console.log(`렌더링 완료: ${name}, ${age}`); */}
            
        {/* }) */}
        </>
    )
}

export default HookEffect;