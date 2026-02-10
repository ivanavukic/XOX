let container = document.querySelector('.container')
let simbol = 'O'
let lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]]
let counter = 0
let player = 1
let skupPotBr = []
let red = null
let pobednik = false

let sum = []
let p1 = false
let p2 = false
let newGameBtn = document.getElementById('newGameBtn')

newGameBtn.addEventListener('click', startNewGame)

for (let i = 0; i < 9; i++) {sum[i] = 0; }

createGrid()

let allBoxes = document.querySelectorAll('.box')
allBoxes.forEach(box => box.addEventListener('click', flip))

function createGrid () {
  for (let i = 0; i < 9; i++) {
    let box = document.createElement('div')
    box.classList.add('box')
    box.setAttribute('data-index', i)
    box.sab = 0
    container.appendChild(box)
  } }

function checkLines () {
  lines.forEach(line => {
    if (allBoxes[line[0]].innerText === allBoxes[line[1]].innerText && allBoxes[line[0]].innerText === allBoxes[line[2]].innerText && allBoxes[line[0]].innerText != '') {
      allBoxes[line[0]].style.background = 'green'
      allBoxes[line[1]].style.background = 'green'
      allBoxes[line[2]].style.background = 'green'
      simbol = allBoxes[line[0]].innerText

      pobednik = true
      setTimeout(() => {
        alert('Pobednik je ' + simbol), 2000})
      stopGame()
    }
  })
}
function stopGame () {
  if (counter == 9 && !pobednik)   setTimeout(() => alert('Nereseno je. '), 200)

  allBoxes.forEach(box => box.removeEventListener('click', flip))
}
function flip () {
  let index = this.getAttribute('data-index')

  if (simbol === 'O') {simbol = 'X'; this.sab = 2; }else {
    simbol = 'O'
    this.sab = 3
  }
  this.innerText = simbol
  this.removeEventListener('click', flip)

  counter += 1

  if (counter === 1) {
    setTimeout(() => firstMove(this, index), 300)
  }else {
    playerTurn(player)
    checkLines()
  }

  if (counter === 9 && !pobednik) {
    setTimeout(() => alert('NERESENO!'), 600)
    return }
}

function playerTurn (player) {
  if (player == 1) {
    setTimeout(() => setujJedan(), 300)
    player = 2
  }else {
    flip()
    player = 1
  }
}
function firstMove (box, index) {
  if (index == 4) {
    setujJedan()
  }else {
    // Prvi potez nije 4, pa mi stavljamo u centar
    simbol = 'O'
    let zeljeni = document.querySelector('[data-index="4"]')

    zeljeni.innerText = simbol
    zeljeni.sab = 3
    zeljeni.removeEventListener('click', flip)
    player = 1
    counter += 1
  }
}

function setujJedan () {
  if (pobednik || counter == 9) return
  if (counter != 1) ponudjeniBrojevi()
  else {
    skupPotBr = [0, 2, 6, 8]
  }

  let rand = Math.floor(Math.random() * skupPotBr.length)

  simbol = 'O'
  let zeljeni = document.querySelector(`[data-index="${skupPotBr[rand]}"]`)
  zeljeni.innerText = simbol
  zeljeni.sab = 3
  checkLines()
  zeljeni.removeEventListener('click', flip)
  player = 1
  counter += 1
}

function ponudjeniBrojevi () {
  skupPotBr = []
  azurirajPotencijalni()

  if (!p1 && !p2) { for (let i = 0; i < 9; i++) {
      let slpolje = document.querySelector(`[data-index="${i}"]`)

      if (slpolje.innerHTML == '') {
        skupPotBr.push(i) // kandidati koje da postavim  usledecem koraku
      }
    }}
}

function azurirajPotencijalni () {
  p1 = false
  p2 = false
  let s1 = []
  let s2 = []
  red = null
  skupPotBr = []

  let j = 0
  for (let j = 0;j < lines.length;j++) {
    let a = document.querySelector(`.box[data-index="${lines[j][0]}"]`)
    let b = document.querySelector(`.box[data-index="${lines[j][1]}"]`)
    let c = document.querySelector(`.box[data-index="${lines[j][2]}"]`)

    sum[j] = Number(a.sab) + Number(b.sab) + Number(c.sab)

    if (sum[j] == 4) {
      p1 = true
      red = j
      s1.push(red)
    }else {
      if (sum[j] == 6) {
        p2 = true
        red = j
        s2.push(red)
      }
    }
  }

  if (s2.length > 0) {red = s2[0]}
  if (red != null) {
    skupPotBr = []
    for (let i = 0; i < 3; i++) {if (allBoxes[lines[red][i]].innerText == '') skupPotBr.push(allBoxes[lines[red][i]].getAttribute('data-index'))}
  }
}
function startNewGame () {
  window.location.reload()

  // Nesto fali, pa je bolje   window.location.reload()

  // simbol = 'O'
  // counter = 0
  // player = 1
  // skupPotBr = []
  // p1 = false
  // p2 = false

  // for (let i = 0; i < 9; i++) {
  //   box = allBoxes[i]
  //   // box.classList.add('box')
  //   box.style.background = 'brown'
  //   // box.setAttribute('data-index', i)
  //   box.innerText = ''
  //   box.addEventListener('click', flip)
  //   box.sab = 0
  //   sum[i] = 0
  // }

}
