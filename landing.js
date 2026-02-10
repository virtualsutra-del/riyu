let growthComplete = false;
let yesBtnSize = 1;

function growPlant() {
    const seed = document.getElementById('seed');
    const plant = document.getElementById('plant');
    const landingText = document.getElementById('landing-text');

    seed.classList.add('clicked');
    landingText.style.opacity = '0';

    // Growth stages
    setTimeout(() => {
        plant.style.height = '250px';

        // Add Leaves
        for (let i = 1; i <= 6; i++) {
            setTimeout(() => {
                const leaf = document.createElement('div');
                leaf.className = `leaf ${i % 2 === 0 ? 'leaf-right' : 'leaf-left'}`;
                leaf.style.bottom = (i * 40) + 'px';
                plant.appendChild(leaf);

                setTimeout(() => {
                    leaf.style.opacity = '1';
                    leaf.style.transform = leaf.classList.contains('leaf-right')
                        ? 'rotate(30deg) scale(1)'
                        : 'rotate(-30deg) scale(1)';
                }, 100);
            }, i * 400);
        }

        // Add Fruits
        setTimeout(() => {
            for (let i = 0; i < 3; i++) {
                setTimeout(() => {
                    const fruit = document.createElement('div');
                    fruit.className = 'fruit heartbeat';
                    fruit.style.bottom = (100 + i * 60) + 'px';
                    fruit.style.left = (i % 2 === 0 ? '-15px' : '5px');
                    fruit.onclick = openProposal;
                    plant.appendChild(fruit);

                    setTimeout(() => {
                        fruit.style.opacity = '1';
                        fruit.style.transform = 'scale(1)';
                    }, 100);
                }, i * 500);
            }
            growthComplete = true;
        }, 3000);

    }, 500);
}

function openProposal() {
    if (!growthComplete) return;
    document.getElementById('proposal-modal').style.display = 'flex';
}

function moveNo() {
    const noBtn = document.getElementById('no-btn');
    const yesBtn = document.getElementById('yes-btn');

    // Move No button Randomly
    const x = Math.random() * (window.innerWidth - 100) - window.innerWidth / 2;
    const y = Math.random() * (window.innerHeight - 100) - window.innerHeight / 2;

    noBtn.style.position = 'fixed';
    noBtn.style.left = `${Math.max(0, Math.min(window.innerWidth - 100, Math.random() * window.innerWidth))}px`;
    noBtn.style.top = `${Math.max(0, Math.min(window.innerHeight - 50, Math.random() * window.innerHeight))}px`;

    // Grow Yes button
    yesBtnSize += 0.2;
    yesBtn.style.transform = `scale(${yesBtnSize})`;
}

function handleYes() {
    document.getElementById('initial-buttons').style.display = 'none';
    document.getElementById('success-msg').style.display = 'block';
}

function goToGarden() {
    // Add a fade out transition or just navigate
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 1s ease';
    setTimeout(() => {
        window.location.href = 'garden.html';
    }, 1000);
}
