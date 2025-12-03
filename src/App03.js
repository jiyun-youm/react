import EventComponent from "./component/EventComponent";
import EventComponent2 from "./component/EventComponent2";
import EventComponentQ from "./component/EventComponentQ";
import EventComponentQ2 from "./component/EventComponentQ2";

function App(){

    return(
        <>
            <h3>리액트 이벤트</h3>
            <EventComponent/>
            <hr/>
            <h3>인풋태그 객체로 관리하기</h3>
            <EventComponent2/>
            <hr/>
            <h3>실습</h3>
            <EventComponentQ/>
            <hr/>
            <h3>실습2</h3>
            <EventComponentQ2/>
        </>
    )
}

export default App;