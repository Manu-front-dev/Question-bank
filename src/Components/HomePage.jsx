import React from 'react'
import { useNavigate } from 'react-router-dom'

const HomePage = () => {

  let navigate = useNavigate()

  let handleQuiz = () => {
    navigate('/display')
  }

  return (
    <div>
      <section className="home">

        <div className="hero">
          <h1>Welcome to Quiz Master</h1>

          <p>
            Test your knowledge, challenge your mind, and learn something new every day.
            Explore quizzes from various categories and track your performance instantly.
          </p>

          <button onClick={handleQuiz}>
            Start Quiz
          </button>
        </div>

        <div className="features">

          <h2>Why Choose Quiz Master?</h2>

          <div className="feature-cards">

            <div className="card">
              <h3>🧠 Multiple Categories</h3>
              <p>
                Choose from HTML, CSS, JavaScript, React, and many more topics.
              </p>
            </div>

            <div className="card">
              <h3>⚡ Instant Results</h3>
              <p>
                Get immediate feedback and test your understanding quickly.
              </p>
            </div>

            <div className="card">
              <h3>📊 Track Progress</h3>
              <p>
                Monitor your performance and improve your learning journey.
              </p>
            </div>

            <div className="card">
              <h3>🏆 Fun Learning</h3>
              <p>
                Learn through interactive quizzes and challenge yourself daily.
              </p>
            </div>

          </div>

        </div>

        <div className="about">

          <h2>About Quiz Master</h2>

          <p>
            Quiz Master is an interactive platform designed to help users
            strengthen their knowledge through engaging quizzes.
            Whether you are a beginner or an experienced learner,
            our quizzes make learning simple, effective, and enjoyable.
          </p>

        </div>

      </section>
    </div>
  )
}

export default HomePage