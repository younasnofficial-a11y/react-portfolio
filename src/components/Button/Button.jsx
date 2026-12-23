import './Button.css'

function Button({ text, link }) {
  return (
    <a href={link} className="custom-button">
      {text}
    </a>
  )
}

export default Button
