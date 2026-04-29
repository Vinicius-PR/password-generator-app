const inputLength = document.querySelector('.length-input')
const inputValue = document.getElementById('length-value')

const includeUppercase = document.getElementById('include-uppercase')
const includeLowercase = document.getElementById('include-lowercase')
const includeNumbers = document.getElementById('include-numbers')
const includeSymbols = document.getElementById('include-symbols')

const generateBtn = document.querySelector('.generate-btn')
const passwordResult = document.getElementById('password-result')

function updateSlider() {
  const min = inputLength.min || 0
  const max = inputLength.max || 100
  const value = inputLength.value
  inputValue.textContent = value

  const percentage = ((value - min) / (max - min)) * 100

  inputLength.style.background = `linear-gradient(
    to right,
    var(--green-200) 0%,
    var(--green-200) ${percentage}%,
    var(--grey-850) ${percentage}%,
    var(--grey-850) 100%
  )`
}
// run once on load
updateSlider()

inputLength.addEventListener('input', updateSlider)

function generatePassword() {
  const length = parseInt(inputLength.value)
  const hasUppercase = includeUppercase.checked
  const hasLowercase = includeLowercase.checked
  const hasNumbers = includeNumbers.checked
  const hasSymbols = includeSymbols.checked

  const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz'
  const numberChars = '0123456789'
  const symbolChars = '!@#$%^&*()'

  let allChars = ''
  if (hasUppercase) allChars += uppercaseChars
  if (hasLowercase) allChars += lowercaseChars
  if (hasNumbers) allChars += numberChars
  if (hasSymbols) allChars += symbolChars

  if (allChars.length === 0) {
    passwordResult.value = 'Please select at least one character type.'
    return
  }

  let password = ''

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * allChars.length)
    password += allChars[randomIndex]
  }

  passwordResult.value = password


}

generateBtn.addEventListener('click', generatePassword)