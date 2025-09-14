document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('card-container');
    
    const infoBox = document.getElementById('info-box');
    const infoCardCell = document.getElementById('info-card');
    const infoDateCell = document.getElementById('info-date');
    const infoTimeCell = document.getElementById('info-time');

    const ranks = ['ace', 'king', 'queen', 'jack', '10', '9', '8', '7', '6', '5', '4', '3', '2'];
    const suits = ['spades', 'hearts', 'diamonds', 'clubs'];
    const cardOrder = [];

    ranks.forEach(rank => {
        suits.forEach(suit => {
            let filename = '';
            if (rank === 'king' || rank === 'queen' || rank === 'jack') {
                filename = `${rank}_of_${suit}2.png`;
            } else {
                filename = `${rank}_of_${suit}.png`;
            }
            cardOrder.push(filename);
        });
    });

    cardOrder.push('red_joker.png');
    cardOrder.push('black_joker.png');

    let highestZ = 1;

    cardOrder.forEach((cardName, index) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.style.backgroundImage = `url('cards/${cardName}')`;
        card.dataset.cardName = cardName;

        card.style.left = `${20 + index * 0.5}px`;
        card.style.top = `${20 + index * 0.5}px`;
        card.style.zIndex = index;
        container.appendChild(card);
        
        makeDraggable(card);
    });
    
    highestZ = cardOrder.length;

    document.addEventListener('keydown', (e) => {
        if (e.key === 'F7') {
            e.preventDefault(); 
            infoBox.classList.toggle('visible');
        }
    });

    function makeDraggable(element) {
        let isDragging = false;
        let offsetX, offsetY;

        element.addEventListener('mousedown', (e) => {
            e.preventDefault();
            isDragging = true;
            element.classList.add('dragging');
            
            highestZ++;
            element.style.zIndex = highestZ;

            offsetX = e.clientX - element.offsetLeft;
            offsetY = e.clientY - element.offsetTop;

            const now = new Date();
            let friendlyName = element.dataset.cardName
                .replace('.png', '')      
                .replace(/_/g, ' ')    
                .replace('2', '');        
            
            infoCardCell.textContent = friendlyName;
            infoDateCell.textContent = now.toLocaleDateString();
            infoTimeCell.textContent = now.toLocaleTimeString();

            document.addEventListener('mousemove', onMouseMove);
            document.addEventListener('mouseup', onMouseUp);
        });

        function onMouseMove(e) {
            if (!isDragging) return;
            let newX = e.clientX - offsetX;
            let newY = e.clientY - offsetY;

            element.style.left = `${newX}px`;
            element.style.top = `${newY}px`;
        }

        function onMouseUp() {
            isDragging = false;
            element.classList.remove('dragging');
            document.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseup', onMouseUp);
        }
    }
});