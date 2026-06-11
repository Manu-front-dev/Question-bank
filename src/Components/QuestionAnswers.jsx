import axios from 'axios'
import React, { useEffect, useState } from 'react'
import ToggleQuestions from './ToggleQuestions'

const QuestionAnswers = () => {

  let [quiz, setquiz] = useState([])

  let fetchapi = async () => {
    let apiresp = await axios.get('/jsondata/questions.json')
    setquiz(apiresp.data.quiz)
    setcatagorydata(apiresp.data.quiz)
  }

  useEffect(() => {
    fetchapi()
  }, [])


  let [bool, setbool] = useState(true)
  let handletoggle = () => {
    setbool(!bool)
  }

  let filterbtnnames = ["ALL", 'HTML', "CSS", "JS"]
  let [catagorydata, setcatagorydata] = useState([])
  let handlebutton = (e) => {
    // todo : collecting button names for filter
    let btntxt = e.target.innerText

    // todo : filtering array element based on catagory
    let filteredarray = quiz.filter((elem) => {
      return (elem.catagory === btntxt)
    })

    if (btntxt === "ALL") {
      setcatagorydata(quiz)
    } else {
      setcatagorydata(filteredarray)
    }
  }


  let handledelete = async (id) => {
    await axios.delete(`http://localhost:4000/quiz/${id}`)
    fetchapi()
  }

  return (
    <div className='qabox'>
      <h1>Question And Answers</h1>
      <div className="filter-box">
        {/* <ul>
          <li><button onClick={handlebutton}>HTML</button></li>
          <li><button onClick={handlebutton}>CSS</button></li>
          <li><button onClick={handlebutton}>JS</button></li>
          </ul> */}

        <ul>
          {filterbtnnames.map((elem, index) => {
            return (
              <div key={index}>
                <ul>
                  <li>
                    <button onClick={handlebutton}>
                      {elem}
                    </button>
                  </li>
                </ul>
              </div>
            )
          })}
        </ul>
      </div>
      <div className='qa-container'>
        {catagorydata.map((obj, index) => {
          let { question, answer } = obj
          return (
            <div key={index}>
              <ToggleQuestions id={index} data={obj} count="11" />
              <button className='btn' onClick={() =>
                handledelete(obj.id)
              }>delete</button>
            </div>
          )
        })}
      </div>
    </div>
  )
}


export default QuestionAnswers
