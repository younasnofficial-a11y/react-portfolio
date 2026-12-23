import "./Hero.css";
import Button from "../Button/Button";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1>Hi, I'm Younas Khan</h1>
        <h2>Frontend Developer</h2>

        <p>
          I am learning web development and building websites using HTML, CSS,
          JavaScript and React.
        </p>
        <Button text="About Me" link="#about" />
      </div>
    </section>
  );
}

export default Hero;
