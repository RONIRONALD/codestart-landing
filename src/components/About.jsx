import { useState } from 'react'

function About({ name, durationWeeks, schedule }) {
  const [showSchedule, setShowSchedule] = useState(false)

  function handleScheduleClick() {
    setShowSchedule((currentValue) => !currentValue)
  }

  return (
    <section id="about" className="py-5" aria-labelledby="about-title">
      <div className="container">
        <div className="row g-4 align-items-start">
          <div className="col-12 col-lg-6">
            <h2 id="about-title" className="fw-bold">
              About the programme
            </h2>
            <p>
              {name} runs for {durationWeeks} weeks. It is a practical
              programme for people who want to start a career in web
              development. Each week combines short explanations with guided lab
              work.
            </p>
            <p>
              Classes run in the evening and at weekends, so students and
              working people can attend. By the end, every participant has a
              portfolio website and a project on GitHub.
            </p>
            <button
              type="button"
              className="btn btn-outline-primary"
              aria-expanded={showSchedule}
              aria-controls="weekly-plan"
              onClick={handleScheduleClick}
            >
              {showSchedule ? 'Hide weekly plan' : 'Show weekly plan'}
            </button>
            {showSchedule && (
              <ol id="weekly-plan" className="list-group mt-3">
                {schedule.map((item) => (
                  <li className="list-group-item" key={item.week}>
                    <span className="fw-semibold">Week {item.week}:</span>{' '}
                    {item.topic}
                  </li>
                ))}
              </ol>
            )}
          </div>
          <div className="col-12 col-lg-6">
            <div className="card border-0 bg-light">
              <div className="card-body p-4">
                <h3 className="h5">Who is this programme for?</h3>
                <ul className="mb-0">
                  <li>Secondary school leavers interested in technology</li>
                  <li>University students who want practical skills</li>
                  <li>Professionals changing careers</li>
                  <li>Entrepreneurs who want to build their own websites</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About