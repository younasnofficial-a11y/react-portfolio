
import './Services.css'

function Services() {
  return (
    <section className="services" id="services">
      <h2>My Services</h2>

      <div className="services-container">

        <div className="service-card">
          <h3>Web Development</h3>
          <p>I create simple and responsive websites using HTML, CSS and React.</p>
        </div>

        <div className="service-card">
          <h3>Frontend Design</h3>
          <p>I design clean and user-friendly website layouts.</p>
        </div>

        <div className="service-card">
          <h3>Responsive Design</h3>
          <p>I make websites that work on mobile, tablet and desktop.</p>
        </div>

      </div>
    </section>
  )
}

export default Services
