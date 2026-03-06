let player = {
    name: "Player",
    chips: 200
}

let currentBet = 20  // Default bet amount
let cards = []
let sum = 0
let hasBlackJack = false
let isAlive = false
let message = ""
let messageEl = document.getElementById("message-el")
let sumEl = document.getElementById("sum-el")
let cardsEl = document.getElementById("cards-el")
let playerEl = document.getElementById("player-el")
let chipEl = document.getElementById("bet-el")
let dealerEl = document.getElementById("dealer-el")


playerEl.textContent = player.name + ": $" + player.chips
chipEl.textContent = "Current bet: $" + currentBet


function getRandomCard() {
    let randomNumber = Math.floor( Math.random()*13 ) + 1
    if (randomNumber > 10) {
        return 10
    } else if (randomNumber === 1) {
        return 11
    } else {
        return randomNumber
    }
}

function startGame() {
    if (player.chips < currentBet) {
        messageEl.textContent = "Not enough chips to play!"
        return
    }
    if (dealerEl) dealerEl.textContent = "Dealer Cards:"
    if (chipEl) chipEl.textContent = "Current bet: $" + currentBet

    // Place the bet as soon as a round starts.
    player.chips -= currentBet
    playerEl.textContent = player.name + ": $" + player.chips

    isAlive = true
    hasBlackJack = false
    let firstCard = getRandomCard()
    let secondCard = getRandomCard()
    cards = [firstCard, secondCard]
    sum = firstCard + secondCard
    renderGame()
}

function renderGame() {
    cardsEl.textContent = "Cards: "
    for (let i = 0; i < cards.length; i++) {
        cardsEl.textContent += cards[i] + " "
    }
    
    sumEl.textContent = "Sum: " + sum
    if (sum <= 20) {
        message = "Do you want to draw a new card?"
    } else if (sum === 21) {
        message = "You've got Blackjack!"
        hasBlackJack = true
        // Pay 2.5x the bet for blackjack
        player.chips += currentBet * 2.5
        playerEl.textContent = player.name + ": $" + player.chips
    } else {
        message = "You're out of the game!"
        isAlive = false
    }
    messageEl.textContent = message
}


function newCard() {
    if (dealerEl) dealerEl.textContent = "Dealer Cards:"

    if (isAlive === true && hasBlackJack === false) {
        let card = getRandomCard()
        sum += card
        cards.push(card)
        renderGame()
        return
    }

    // If round is over, use NEW CARD as a quick way to start the next hand.
    startGame()
}

function increaseBet() {
    if (currentBet + 10 <= player.chips) {
        currentBet += 10
        chipEl.textContent = "Current bet: $" + currentBet
    }
}

function decreaseBet() {
    if (currentBet - 10 >= 10) {
        currentBet -= 10
        chipEl.textContent = "Current bet: $" + currentBet
    }
}

// Change the player's name from the input box and update the UI
function changePlayerName() {
    const input = document.getElementById('player-name')
    if (!input) return
    const newName = input.value.trim()
    if (newName.length === 0) {
        // If empty, don't change name (or optionally reset to default)
        return
    }
    player.name = newName
    if (playerEl) playerEl.textContent = player.name + ": $" + player.chips
    // Optionally clear the input
    // input.value = ''
}

// Dealer draws cards until reaching 17 or higher
function holdCard() {
    if (!isAlive || hasBlackJack || sum > 21) return
    
    // Initialize dealer's hand
    let dealerCards = []
    let dealerSum = 0
    
    // Draw cards until dealer reaches 17 or higher
    while (dealerSum < 17) {
        let card = getRandomCard()
        dealerCards.push(card)
        dealerSum += card
        dealerEl.textContent = "Dealer Cards: " + dealerCards.join(" ")
    }
    
    // Determine winner
    isAlive = false
    if (dealerSum > 21) {
        message = "Dealer busted! You win!"
        // Win pays 1:1 plus original bet back.
        player.chips += currentBet * 2
    } else if (dealerSum > sum) {
        message = `Dealer wins with ${dealerSum}!`
    } else if (dealerSum < sum) {
        message = `You win with ${sum}!`
        // Win pays 1:1 plus original bet back.
        player.chips += currentBet * 2
    } else {
        message = "Push! It's a tie!"
        // Return the original bet on tie.
        player.chips += currentBet
    }
    
    // Update UI
    messageEl.textContent = message
    playerEl.textContent = player.name + ": $" + player.chips
    dealerEl.textContent = "Dealer Cards: " + dealerCards.join(" ") + " (Sum: " + dealerSum + ")"
}

function resetGame() {
    // Reset game state, keep player's chips intact
    cards = []
    sum = 0
    hasBlackJack = false
    isAlive = false
    message = "Want to play a round?"
    if (messageEl) messageEl.textContent = message
    if (cardsEl) cardsEl.textContent = "Cards:"
    if (sumEl) sumEl.textContent = "Sum:"
    // Reset bet display
    currentBet = 20
    if (chipEl) chipEl.textContent = "Current bet: $" + currentBet
    // Reset player's chips to default
    player.chips = 200
    if (playerEl) playerEl.textContent = player.name + ": $" + player.chips
}