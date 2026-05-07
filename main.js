const inputLength = document.querySelector('.length-input')
const inputValue = document.getElementById('length-value')

const includeUppercase = document.getElementById('include-uppercase')
const includeLowercase = document.getElementById('include-lowercase')
const includeNumbers = document.getElementById('include-numbers')
const includeSymbols = document.getElementById('include-symbols')

const generateBtn = document.querySelector('.generate-btn')
const passwordResult = document.getElementById('password-result-text')
const copyBtn = document.querySelector('.copy-btn')
const copyMessage = document.querySelector('.copy-btn__message')

const strengthText = document.querySelector('.strength-content-text')
const strengthIndicator = document.querySelectorAll('.strength-indicator-segment')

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

function shuffleString(str) {
  const arr = str.split('') // convert string → array

  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1)) // random index
      ;[arr[i], arr[j]] = [arr[j], arr[i]] // swap
  }

  return arr.join('') // array → string
}

function setStrengthIndicator(strength) {
  // reset classes
  strengthIndicator.forEach(segment => {
    segment.classList.remove('too-weak', 'weak', 'medium', 'strong')
  })

  // add new class based on strength
  switch (strength) {
    case 'error': // no option selected
      strengthText.textContent = ""
      break
    case 'TOO WEAK':
      strengthText.textContent = "TOO WEAK"
      strengthIndicator[0].classList.add('too-weak')
      break
    case 'WEAK':
      strengthText.textContent = "WEAK"
      for (let i = 0; i < 2; i++) {
        strengthIndicator[i].classList.add('weak')
      }
      break
    case 'MEDIUM':
      strengthText.textContent = "MEDIUM"
      for (let i = 0; i < 3; i++) {
        strengthIndicator[i].classList.add('medium')
      }
      break
    case 'STRONG':
      strengthText.textContent = "STRONG"
      for (let i = 0; i < 4; i++) {
        strengthIndicator[i].classList.add('strong')
      }
      break
  }
}

async function copyToClipboard() {
  const password = passwordResult.value
  if (password && !passwordResult.classList.contains('error')) {
    try {
      await navigator.clipboard.writeText(password)
      copyMessage.classList.add('clicked')
    } catch (err) {
      copyMessage.classList.remove('clicked')
      console.error('Failed to copy: ', err)
    }
  }
}

function getPasswordStrength(password) {
  let score = 0

  // length
  if (password.length >= 4) score++
  if (password.length >= 6) score++
  if (password.length >= 8) score++
  if (password.length >= 12) score++

  // character types
  if (/[a-z]/.test(password)) score++
  if (/[A-Z]/.test(password)) score++
  if (/[0-9]/.test(password)) score++
  if (/[!@#$%^&*()]/.test(password)) score += 3

  // classification
  if (score <= 2) {
    setStrengthIndicator('TOO WEAK')
    return
  }
  if (score <= 4) {
    setStrengthIndicator('WEAK')
    return
  }
  if (score <= 5) {
    setStrengthIndicator('MEDIUM')
    return
  }

  setStrengthIndicator('STRONG')
  return
}

function generatePassword() {
  passwordResult.classList.remove('error')
  copyMessage.classList.remove('clicked')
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
  let password = ''

  if (hasUppercase) {
    // guarantee at least one uppercase char
    password += uppercaseChars[Math.floor(Math.random() * uppercaseChars.length)]
    allChars += uppercaseChars
  }

  if (hasLowercase) {
    // guarantee at least one lowercase char
    password += lowercaseChars[Math.floor(Math.random() * lowercaseChars.length)]
    allChars += lowercaseChars
  }

  if (hasNumbers) {
    // guarantee at least one number char
    password += numberChars[Math.floor(Math.random() * numberChars.length)]
    allChars += numberChars
  }

  if (hasSymbols) {
    // guarantee at least one symbol char
    password += symbolChars[Math.floor(Math.random() * symbolChars.length)]
    allChars += symbolChars
  }

  if (allChars.length === 0) {
    passwordResult.value = 'Select at least one'
    passwordResult.classList.add('error')
    setStrengthIndicator('error')
    return
  }

  for (let i = password.length; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * allChars.length)
    password += allChars[randomIndex]
  }

  const passwordShuffled = shuffleString(password)
  passwordResult.value = passwordShuffled
  getPasswordStrength(passwordShuffled)
}

generateBtn.addEventListener('click', generatePassword)
copyBtn.addEventListener('click', copyToClipboard)