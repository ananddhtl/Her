const gifStages = [
    "https://media.tenor.com/EBV7OT7ACfwAAAAj/u-u-qua-qua-u-quaa.gif",    // 0 normal
    "https://media1.tenor.com/m/uDugCXK4vI4AAAAd/chiikawa-hachiware.gif",  // 1 confused
    "https://media.tenor.com/f_rkpJbH1s8AAAAj/somsom1012.gif",             // 2 pleading
    "https://media.tenor.com/OGY9zdREsVAAAAAj/somsom1012.gif",             // 3 sad
    "https://media1.tenor.com/m/WGfra-Y_Ke0AAAAd/chiikawa-sad.gif",       // 4 sadder
    "https://media.tenor.com/CivArbX7NzQAAAAj/somsom1012.gif",             // 5 devastated
    "https://media.tenor.com/5_tv1HquZlcAAAAj/chiikawa.gif",               // 6 very devastated
    "https://media1.tenor.com/m/uDugCXK4vI4AAAAC/chiikawa-hachiware.gif"  // 7 crying runaway
]

const noMessages = [
    "No",
    "Are you sure? 🥺",
    "Really? But... 💔",
    "Think about all our memories... 🥹",
    "You're breaking my heart... 😢",
    "Please don't do this... 💔",
    "I promise I'll make you happy... 🥺",
    "One more chance? 😭",
    "You can't catch me now! 😜"
]

const yesTeasePokes = [
    "hmm... try the 'No' button first, I dare you 😏",
    "what happens if you say no? aren't you curious? 👀",
    "go ahead, click 'No'... let's see what happens 😈",
    "the 'No' button looks lonely... give it a try 💫"
]

let yesTeasedCount = 0
let noClickCount = 0
let runawayEnabled = false
let musicPlaying = true

const catGif = document.getElementById('cat-gif')
const yesBtn = document.getElementById('yes-btn')
const noBtn = document.getElementById('no-btn')
const music = document.getElementById('bg-music')

// Add entrance animation
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0'
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.8s ease'
        document.body.style.opacity = '1'
    }, 100)
})

// Enhanced autoplay with fallback
music.muted = true
music.volume = 0.3
music.play().then(() => {
    music.muted = false
}).catch(() => {
    // Fallback: unmute on first interaction
    const unmute = () => {
        music.muted = false
        music.play().catch(() => {})
        document.removeEventListener('click', unmute)
        document.removeEventListener('touchstart', unmute)
    }
    document.addEventListener('click', unmute, { once: true })
    document.addEventListener('touchstart', unmute, { once: true })
})

function toggleMusic() {
    if (musicPlaying) {
        music.pause()
        musicPlaying = false
        document.getElementById('music-toggle').textContent = '🔇'
    } else {
        music.muted = false
        music.play()
        musicPlaying = true
        document.getElementById('music-toggle').textContent = '🔊'
    }
}

function handleYesClick() {
    if (!runawayEnabled) {
        // Tease her to try No first
        const msg = yesTeasePokes[Math.min(yesTeasedCount, yesTeasePokes.length - 1)]
        yesTeasedCount++
        showTeaseMessage(msg)
        
        // Add a little shake to the Yes button
        yesBtn.style.animation = 'shake 0.5s ease'
        setTimeout(() => {
            yesBtn.style.animation = ''
        }, 500)
        return
    }
    
    // Add celebration before redirect
    yesBtn.style.transform = 'scale(1.2)'
    yesBtn.innerHTML = '<span class="btn-text">Yes! 💖💖💖</span>'
    
    setTimeout(() => {
        window.location.href = 'yes.html'
    }, 800)
}

function showTeaseMessage(msg) {
    let toast = document.getElementById('tease-toast')
    toast.textContent = msg
    toast.classList.add('show')
    clearTimeout(toast._timer)
    toast._timer = setTimeout(() => toast.classList.remove('show'), 3000)
}

function handleNoClick() {
    noClickCount++

    // Add shake effect to No button
    noBtn.style.animation = 'shake 0.3s ease'
    setTimeout(() => {
        noBtn.style.animation = ''
    }, 300)

    // Cycle through guilt-trip messages
    const msgIndex = Math.min(noClickCount, noMessages.length - 1)
    noBtn.innerHTML = `<span class="btn-text">${noMessages[msgIndex]}</span>`

    // Grow the Yes button bigger each time with enhanced effect
    const currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize)
    yesBtn.style.fontSize = `${currentSize * 1.4}px`
    const padY = Math.min(22 + noClickCount * 6, 70)
    const padX = Math.min(55 + noClickCount * 12, 140)
    yesBtn.style.padding = `${padY}px ${padX}px`
    
    // Add glow effect to Yes button as it grows
    const glowIntensity = Math.min(0.3 + (noClickCount * 0.1), 0.8)
    yesBtn.style.boxShadow = `
        0 ${8 + noClickCount * 2}px ${25 + noClickCount * 5}px rgba(76, 175, 80, ${0.5 + glowIntensity}),
        0 0 ${20 + noClickCount * 5}px rgba(76, 175, 80, ${0.3 + glowIntensity})
    `

    // Shrink No button to contrast
    if (noClickCount >= 2) {
        const noSize = parseFloat(window.getComputedStyle(noBtn).fontSize)
        noBtn.style.fontSize = `${Math.max(noSize * 0.85, 11)}px`
        const noPadY = Math.max(14 - noClickCount, 8)
        const noPadX = Math.max(32 - noClickCount * 2, 18)
        noBtn.style.padding = `${noPadY}px ${noPadX}px`
    }

    // Swap cat GIF through stages
    const gifIndex = Math.min(noClickCount, gifStages.length - 1)
    swapGif(gifStages[gifIndex])

    // Runaway starts at click 5
    if (noClickCount >= 5 && !runawayEnabled) {
        enableRunaway()
        runawayEnabled = true
        
        // Show special message
        setTimeout(() => {
            showTeaseMessage("Fine! Try to catch the 'No' button now! 😤")
        }, 300)
    }
}

function swapGif(src) {
    catGif.style.opacity = '0'
    catGif.style.transform = 'scale(0.9)'
    setTimeout(() => {
        catGif.src = src
        catGif.style.opacity = '1'
        catGif.style.transform = 'scale(1)'
    }, 250)
}

function enableRunaway() {
    noBtn.addEventListener('mouseover', runAway)
    noBtn.addEventListener('touchstart', runAway, { passive: true })
}

function runAway(e) {
    if (e.type === 'touchstart') {
        e.preventDefault()
    }
    
    // Get current scroll position
    const scrollY = window.scrollY || window.pageYOffset
    
    // Calculate safe boundaries with more margin
    const margin = 50
    const btnW = noBtn.offsetWidth
    const btnH = noBtn.offsetHeight
    
    // Use window dimensions for horizontal, but consider scroll for vertical
    const maxX = window.innerWidth - btnW - margin
    const maxY = document.documentElement.scrollHeight - btnH - margin
    
    // Generate random position within safe bounds
    const randomX = Math.random() * (maxX - margin) + margin
    // Keep button in visible viewport vertically
    const viewportHeight = window.innerHeight
    const minY = scrollY + margin
    const visibleMaxY = scrollY + viewportHeight - btnH - margin
    const randomY = Math.random() * (visibleMaxY - minY) + minY

    noBtn.style.position = 'fixed'
    noBtn.style.left = `${randomX}px`
    noBtn.style.top = `${randomY - scrollY}px` // Adjust for scroll position
    noBtn.style.zIndex = '50'
    noBtn.style.transition = 'all 0.3s ease'
}

// Add shake animation dynamically
const style = document.createElement('style')
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px) rotate(-5deg); }
        75% { transform: translateX(10px) rotate(5deg); }
    }
`
document.head.appendChild(style)