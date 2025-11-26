import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const BoardEdit = () => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const nav = useNavigate();

    const editfinish = () => {
        console.log(window.localStorage.getItem('user_id'))
        axios.post('http://localhost:3000/boards', {
            title : title,
            content : content,
            board_num : 1,
            user_id : window.localStorage.getItem('user_id')
        })
        .then((res)=>{
            console.log(res)
            if(res.data == 1){
                alert('저장됨!')
                nav('/board')
            }
            else{
                alert('실패')
            }
             
        })
        .catch((err)=>{
            console.error(err)
            alert('실패함')
        })
    }

  return (
    <div>
        <h1>블로그 게시물 작성</h1>
        제목 : <input onChange={(e)=>setTitle(e.target.value)}/>
        <br />
        <br />
        <textarea cols={30} rows={5} onChange={(e)=>setContent(e.target.value)}/>
        <br />
        <button onClick={editfinish}>작성완료</button>
    </div>
  )
}

export default BoardEdit