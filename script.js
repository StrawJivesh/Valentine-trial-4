const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const mainContainer = document.getElementById('main-container');
const successScreen = document.getElementById('success-screen');
let noClickCount = 0;
let yesScale = 1;

noBtn.addEventListener('click', () => {
    noClickCount++;
    
    // Make Yes button bigger and jump
    yesScale += 0.5;
    yesBtn.style.transform = `scale(${yesScale})`;
    yesBtn.classList.add('jumping');

    // Move No button to random position
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;

    // Hide No button after 5 clicks
    if (noClickCount >= 5) {
        noBtn.style.display = 'none';
    }
});

yesBtn.addEventListener('click', () => {
    mainContainer.style.display = 'none';
    successScreen.style.display = 'block';
    document.getElementById('val-video').play();
});

// Randomize photo placement
const photos = ['photo1.jpg', 'photo2.jpg', 'photo3.jpg', 'photo4.jpg', 'photo5.jpg', 'photo5.jpg', 'photo6.jpg', 'photo7.jpg', 'photo8.jpg', 'photo9.jpg', 'photo10.jpg', 'photo11.jpg', 'photo12.jpg', 'photo13.jpg']; // Add your links
photos.forEach(src => {
    const img = document.createElement('img');
    img.src = src;
    img.className = 'random-photo';
    
    let attempts = 0;
    let placed = false;

    // Try up to 50 times to find a spot that isn't taken
    while (!placed && attempts < 50) {
        
        // 1. Pick a spot closer to the center (Range: 20% to 70%)
        // This avoids the extreme edges (0-20% and 80-100%)
        const randomX = Math.random() * 50 + 20; 
        const randomY = Math.random() * 50 + 20; 

        // 2. Check if this spot overlaps with any existing photo
        let overlap = false;
        for (const pos of placedPositions) {
            // Calculate distance between this new spot and the existing one
            // We assume a photo takes up about 15% of width/height
            if (Math.abs(randomX - pos.x) < 15 && Math.abs(randomY - pos.y) < 15) {
                overlap = true;
                break;
            }
        }

        // 3. If no overlap, place it!
        if (!overlap) {
            img.style.left = randomX + 'vw';
            img.style.top = randomY + 'vh';
            document.getElementById('photo-gallery').appendChild(img);
            
            // Save this spot so the next photo knows to avoid it
            placedPositions.push({x: randomX, y: randomY});
            placed = true;
        }
        
        attempts++;
    }
});