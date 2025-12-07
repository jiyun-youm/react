const HookQ=()=>{
    const idRef=useRef(null);
    const pwRef=useRef(null);

    const[data, setData]=useState({id:'', pw:''});
    useEffect(()=>{
        idRef.current.focus();
    },[]);

    const handleClick=()=>{
        if(idRef.current.value===''){
            idRef.current.focus();
        } else if(pwRef.current.value===''){
            pwRef.current.focus();
        } else{
            alert(`${data.id},${data.pw}`)
        }
    }

    const handleChange=(e)=>{
        setData({...data,[e.target.name]:e.target.value})
    }
    return(
        <div>
            <input type="text" name="id" onChange={handleChange} placeholder="아이디" ref={idRef}/><br/>
            <input type="password" name="pw" onChange={handleChange} placeholder="비밀번호" ref={pwRef} />
            <button type="button" onClick={handleClick}>로그인</button>

        </div>
    )
}