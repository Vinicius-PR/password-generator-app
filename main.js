const input = document.querySelector('.length-input')
const inputValue = document.getElementById('length-value')

function updateSlider() {
  const min = input.min || 0
  const max = input.max || 100
  const value = input.value
  inputValue.textContent = value

  const percentage = ((value - min) / (max - min)) * 100

  input.style.background = `linear-gradient(
    to right,
    var(--green-200) 0%,
    var(--green-200) ${percentage}%,
    var(--grey-850) ${percentage}%,
    var(--grey-850) 100%
  )`
}
// run once on load
updateSlider()

input.addEventListener('input', updateSlider)
