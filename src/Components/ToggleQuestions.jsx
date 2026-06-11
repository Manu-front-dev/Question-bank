import React, { useState } from 'react'

const ToggleQuestions = ({ data ,id}) => {
    let { question, answer  } = data
    // let {data} = props


    let [bool, setbool] = useState(true)
    let handleclick = () => {
        setbool(!bool)
    }

    return (
        <div className='toggle'>
            <div className="toggle-container">
                <button onClick={handleclick}>
                    <div>{id+1} . {question}</div>
                    <div>{bool ? "" : answer}</div>
                </button>
            </div>
        </div>
    )
}

export default ToggleQuestions
