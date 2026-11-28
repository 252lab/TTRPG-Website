// functions used to generate the random numbers with the dice

window.onload = function () {
  // event listeners for html buttons
  document.getElementById('d4').addEventListener('click', d4Generator)
  document.getElementById('d6').addEventListener('click', d6Generator)
  document.getElementById('d8').addEventListener('click', d8Generator)
  document.getElementById('d101').addEventListener('click', d10GeneratorNormal)
  document.getElementById('d102').addEventListener('click', d10GeneratorSpecial)
  document.getElementById('d12').addEventListener('click', d12Generator)
  document.getElementById('d20').addEventListener('click', d20Generator)
  document.getElementById('d100').addEventListener('click', d100Generator)
}

// returns 1-4 inclusive
function d4Generator () {
  document.getElementById('result').innerHTML = Math.floor(
    Math.random() * 4 + 1
  )
}

// returns 1-6 inclusive
function d6Generator () {
  document.getElementById('result').innerHTML = Math.floor(
    Math.random() * 6 + 1
  )
}

// returns 1-8 inclusive
function d8Generator () {
  document.getElementById('result').innerHTML = Math.floor(
    Math.random() * 8 + 1
  )
}

// returns 1-10 inclusive
function d10GeneratorNormal () {
  document.getElementById('result').innerHTML = Math.floor(
    Math.random() * 10 + 1
  )
}

// returns 10, 20 etc. up until 100
function d10GeneratorSpecial () {
  document.getElementById('result').innerHTML =
    Math.floor(Math.random() * 10 + 1) * 10
}

// returns 1-12 inclusive
function d12Generator () {
  document.getElementById('result').innerHTML = Math.floor(
    Math.random() * 12 + 1
  )
}

// returns 1-20 inclusive
function d20Generator () {
  document.getElementById('result').innerHTML = Math.floor(
    Math.random() * 20 + 1
  )
}

// returns 1-100 inclusive
function d100Generator () {
  document.getElementById('result').innerHTML = Math.floor(
    Math.random() * 100 + 1
  )
}
