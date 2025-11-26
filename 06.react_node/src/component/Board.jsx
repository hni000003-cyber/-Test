import React, { useRef, useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'

const Board = () => {
  const [boardList, setBoardList] = useState([])
  const delInputRef = useRef()
  useEffect(()=>{
    axios.get('http://localhost:3000/boards')
    .then((res)=>{
      console.log(res)
      setBoardList(res.data)
    })
    .catch((err)=>{
      console.error(err)
    })
  },[])

const delList = ()=>{
  axios.get('http://localhost:3000/boards/delete?delNum='
    +delInputRef.current.value)
  .then((res)=>{
    if(res.data == 1){
      alert('삭제 성공')
      // 주소값에 따른 새로고침
      window.location.href='/board'
    }
    else{
      alert('삭제 실패')
    }
  })
}
  return (
    <div>
        <h1>Board Blog</h1>
        <table border='1px'>
          <thead>
            <tr>
                <td>게시물 번호</td>
                <td>제목</td>
                <td>내용</td>
                <td>작성자</td>
            </tr>
          </thead>
          <tbody>
            {boardList.map((item, index)=>(
              <tr key={index}>
                <td>{item.board_num}</td>
                <td>{item.title}</td>
                <td>{item.content}</td>
                <td>{item.user_id}</td>
              </tr>
              ))}
          </tbody>
        </table>
        <hr></hr>
        삭제할 번호 입력 : <input ref={delInputRef}/>
        <button onClick={delList}>삭제</button>
    </div>
  )
}

export default Board