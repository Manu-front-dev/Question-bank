import axios from 'axios'
import React, { useState } from 'react'

const AddQa = () => {
  let [formdata, setformdata] = useState({catagory : "", question: "", answer: "" })
  let handleinput = (e) => {
    let key = e.target.name
    let val = e.target.value
    // console.log(key,val);
    setformdata({
      ...formdata,
      [key]: val
    })
  }

  let handleclick = async (e) => {
    e.preventDefault()
    // console.log(formdata);

    // fetch('http://localhost:4000/quiz'),{
    // method : 'POST',
    // headers : {'content-type' : 'application/json'},
    // body : JSON.stringify(formdata)}

    await axios.post('http://localhost:4000/quiz' , formdata)

    setformdata({catagory : "", question: "", answer: "" })
  }

  return (
    <div className='add-qa'>
      <h1>Add Question and Answer</h1>
      <div className="formbox">
        <form onSubmit={handleclick}>
          <select required name='catagory' value={formdata.catagory} onChange={handleinput}>
            <option value="">---------select catagory--------</option>
            <option value="HTML">HTML</option>
            <option value="CSS" >CSS</option>
            <option value="JS">JS</option>
          </select>
          <input type='text'
            placeholder='Enter Your Question'
            onChange={handleinput}
            name='question'
            required
          />
          <input type="text"
            placeholder='Enter Your Answer'
            onChange={handleinput}
            name='answer'
            required
          />
          <button>
            Add Q/A
          </button>
        </form>
      </div>
    </div>
  )
}

export default AddQa
