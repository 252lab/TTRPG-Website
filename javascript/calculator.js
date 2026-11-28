// setting up calculator object and keys variables
const calculator = document.querySelector('.calculator')
const keys = calculator.querySelector('.calculator__keys')

// getting the current display of the calculator
const display = document.querySelector('.calculator__display')

// function used to return what is currently bing displayed on the calculator screen
const createResultString = (key, displayedNum, state) => {
  const keyType = getKeyType(key)

  // defining variables
  const keyContent = key.textContent
  const modValue = state.modValue
  const previousKeyType = state.previousKeyType

  // if a number keu has been pressed
  if (keyType === 'number') {
    // if the displayed number is 0, or an operator has been pressed,
    // replace current content on screen
    return displayedNum === '0' ||
      previousKeyType === 'operator' ||
      previousKeyType === 'calculate'
      ? keyContent
      : displayedNum + keyContent
  }

  // if action is decimal, user has pressed decimal key
  if (keyType === 'decimal') {

    // if the previous key was an operator
    // update content to default response
    if (previousKeyType === 'operator' || previousKeyType === 'calculate')
      return '0.'
  
    // if the key hasn't already been pressed add a decimal place
    if (!displayedNum.includes('.')) return displayedNum + '.'

    // otherwise just return the displayed number
    return displayedNum
  }


  // if key pressed is an operator
  if (keyType === 'operator') {
    // retriving entered inputs
    let firstValue = calculator.dataset.firstValue
    let operator = calculator.dataset.operator

    // second value always exists so only checking first value and operator
    // if previous key isnt an operator or calculate
    // calculate the new number
    // otherwise just display number
    return firstValue &&
      operator &&
      previousKeyType !== 'operator' &&
      previousKeyType !== 'calculate'
      ? calculate(firstValue, operator, displayedNum)
      : displayedNum
  }

  // if action is clear, return 0 to display
  if (keyType === 'clear') return 0

  // if action is calculate, calculate the sum
  if (keyType === 'calculate') {
    // saving first input
    let firstValue = calculator.dataset.firstValue

    // saving operator entered
    const operator = calculator.dataset.operator

    // calculating the equation if there is a first number
    if (firstValue) {
      return previousKeyType === 'calculate'
        ? calculate(displayedNum, operator, modValue)
        : calculate(firstValue, operator, displayedNum)
    } else {
      // otherwise just display the number
      return displayedNum
    }
  }
}

// getting the type of key pressed
const getKeyType = key => {
  const { action } = key.dataset
  if (!action) return 'number'
  if (
    action === 'add' ||
    action === 'subtract' ||
    action === 'multiply' ||
    action === 'divide'
  )
    return 'operator'

  // for everything else return action
  return action
}

// updating the state of the calculator
const updateCalculatorState = (
  key,
  calculator,
  calculatedValue,
  displayedNum,
) => {

  // getting the required variables
  const keyType = getKeyType(key)
  const action = key.dataset.action
  const { firstValue, operator, previousKeyType } = calculator.dataset
  calculator.dataset.previousKeyType = keyType

  // removing the depressed effect from the key
  Array.from(key.parentNode.children).forEach(k =>
    k.classList.remove('is-depressed')
  )

  // if an operator key has been pressed
  if (keyType === 'operator') {

    // depressing the key
    key.classList.add('is-depressed')

    // updating what key has been pressed
    calculator.dataset.operator = key.dataset.action

    // setting the first value entered
    calculator.dataset.firstValue =
      firstValue &&
      operator &&
      previousKeyType !== 'operator' &&
      previousKeyType !== 'calculate'
        ? (calculator.dataset.firstValue = calculatedValue)
        : (calculator.dataset.firstValue = displayedNum)
  }

  // if the clear key has been pressed
  if (keyType === 'clear') {

    // if the action taken is clear
    if (action === 'clear') {

      // if the key label is AC reset all variables
      if (key.textContent === 'AC') {
        calculator.dataset.firstValue = ''
        calculator.dataset.modValue = ''
        calculator.dataset.operator = ''
        calculator.dataset.previousKeyType = ''
      } else {

        // otherwise set the key label to AC
        key.textContent = 'AC'
      }
    }

    // if an action taken isn't clear
    if (action !== 'clear') {

      // set the clear button label to CE
      const clearButton = calculator.querySelector('[data-action=clear]')
      clearButton.textContent = 'CE'
    }
  }

  // if the calculate key has been pressed
  // update the mod value
  if (keyType === 'calculate') {
    calculator.dataset.modValue =
      firstValue && previousKeyType === 'calculate' ? modValue : displayedNum
  }
}

// performing calculation and return calculated value
const calculate = (n1, operator, n2) => {
  // converting string values to floats
  const firstNum = parseFloat(n1)
  const secondNum = parseFloat(n2)

  if (operator === 'add') return firstNum + secondNum

  if (operator === 'subtract') return firstNum - secondNum

  if (operator === 'multiply') return firstNum * secondNum

  if (operator === 'divide') return firstNum / secondNum
}

// adding event listener to calculator keys
keys.addEventListener(
  'click',
  e => {
    if (!e.target.matches('button')) return

    const key = e.target
    const displayedNum = display.textContent

    // creating the string of the calculator results
    const resultString = createResultString(
      key,
      displayedNum,
      calculator.dataset
    )

    // displaying the content on the calculator screen
    display.textContent = resultString

    // updating the state of the calculator
    updateCalculatorState(key, calculator, resultString, displayedNum)
  }
)
