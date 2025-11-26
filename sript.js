// ========== PASUL 1: Selectam elementele ==========
// ========== PASUL 2: Event Listeners ==========
// ========== PASUL 3: Random + Afisare rezultat ==========
// ========== PASUL 4: Animatia de rotire ==========

window.addEventListener('DOMContentLoaded', function() {
    
    // Selectam elementele din HTML
    let flip3d = document.querySelector('#container3d');
    let result = document.querySelector('#result');
    let button = document.querySelector('#play');

    // Variabila pentru a tine minte rotatia curenta
    let currentRotation = 0;

    console.log('=== TEST 1: Elementele selectate ===');
    console.log('✓ Toate elementele au fost gasite!');

    // ========== Functia flipCoin ==========
    function flipCoin() {
        // Generam 0 sau 1
        let number = Math.floor(Math.random() * 2);
        console.log('=== Flip! Numar:', number, '===');
        
        // Stergem rezultatul anterior
        result.textContent = '';
        
        // Adaugam 180 grade la rotatie
        currentRotation += 180;
        
        // IMPORTANT: Folosim BACKTICKS ` ` pentru template string!
        flip3d.style.transform = `rotateY(${currentRotation}deg)`;
        
        console.log('Rotatie aplicata:', currentRotation, 'grade');
        
        // Afisam rezultatul DUPA ce animatia se termina (600ms)
        setTimeout(function() {
            if (number === 0) {
                result.textContent = 'Head';
            } else {
                result.textContent = 'Tail';
            }
            console.log('Rezultat afisat!');
        }, 600);
    }

    // Adaugam event listeners
    flip3d.addEventListener('click', flipCoin);
    button.addEventListener('click', flipCoin);

    console.log('✓ Event listeners adaugati');

});