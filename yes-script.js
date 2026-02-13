let musicPlaying = false

window.addEventListener('load', () => {
    // Fade in effect
    document.body.style.opacity = '0'
    setTimeout(() => {
        document.body.style.transition = 'opacity 1s ease'
        document.body.style.opacity = '1'
    }, 100)
    
    // Launch confetti after fade
    setTimeout(() => {
        launchConfetti()
    }, 500)

    // Autoplay music (works since user clicked Yes to get here)
    const music = document.getElementById('bg-music')
    music.volume = 0.3
    music.play().then(() => {
        musicPlaying = true
        document.getElementById('music-toggle').textContent = '🔊'
    }).catch(() => {
        // Fallback for some browsers
        document.addEventListener('click', () => {
            music.play()
            musicPlaying = true
            document.getElementById('music-toggle').textContent = '🔊'
        }, { once: true })
    })
})

function launchConfetti() {
    const colors = ['#ff69b4', '#ff1493', '#ff85a2', '#ffb3c1', '#ff0000', '#ff6347', '#fff', '#ffdf00', '#ffd700']
    const duration = 8000
    const end = Date.now() + duration

    // Massive initial burst
    confetti({
        particleCount: 200,
        spread: 120,
        origin: { x: 0.5, y: 0.4 },
        colors,
        startVelocity: 45,
        ticks: 200,
        gravity: 1.2
    })

    // Extra celebration burst
    setTimeout(() => {
        confetti({
            particleCount: 100,
            spread: 100,
            origin: { x: 0.5, y: 0.3 },
            colors,
            shapes: ['circle', 'square'],
            startVelocity: 40
        })
    }, 400)

    // Continuous side cannons with hearts
    const interval = setInterval(() => {
        if (Date.now() > end) {
            clearInterval(interval)
            // Final heart explosion
            confetti({
                particleCount: 80,
                spread: 360,
                origin: { x: 0.5, y: 0.5 },
                colors: ['#ff1493', '#ff69b4', '#ff85a2'],
                shapes: ['circle'],
                startVelocity: 25,
                ticks: 150
            })
            return
        }

        // Left cannon
        confetti({
            particleCount: 50,
            angle: 60,
            spread: 60,
            origin: { x: 0, y: 0.6 },
            colors,
            startVelocity: 35
        })

        // Right cannon
        confetti({
            particleCount: 50,
            angle: 120,
            spread: 60,
            origin: { x: 1, y: 0.6 },
            colors,
            startVelocity: 35
        })

        // Random top burst
        if (Math.random() > 0.6) {
            confetti({
                particleCount: 30,
                spread: 80,
                origin: { x: Math.random(), y: 0.3 },
                colors: ['#ff1493', '#ff69b4', '#ffd700'],
                shapes: ['circle']
            })
        }
    }, 350)

    // Floating hearts effect
    createFloatingHearts()
}

function createFloatingHearts() {
    const heartEmojis = ['💕', '💖', '💗', '💝', '❤️', '💓']
    const container = document.body
    
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const heart = document.createElement('div')
            heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)]
            heart.style.position = 'fixed'
            heart.style.fontSize = `${Math.random() * 30 + 20}px`
            heart.style.left = `${Math.random() * 100}%`
            heart.style.bottom = '-50px'
            heart.style.opacity = '0.8'
            heart.style.pointerEvents = 'none'
            heart.style.zIndex = '9999'
            heart.style.animation = `floatUpHeart ${3 + Math.random() * 2}s ease-out forwards`
            
            container.appendChild(heart)
            
            setTimeout(() => heart.remove(), 5000)
        }, i * 200)
    }
}

function toggleMusic() {
    const music = document.getElementById('bg-music')
    if (musicPlaying) {
        music.pause()
        musicPlaying = false
        document.getElementById('music-toggle').textContent = '🔇'
    } else {
        music.play()
        musicPlaying = true
        document.getElementById('music-toggle').textContent = '🔊'
    }
}

// Add floating heart animation
const style = document.createElement('style')
style.textContent = `
    @keyframes floatUpHeart {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0.8;
        }
        50% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
`
document.head.appendChild(style)