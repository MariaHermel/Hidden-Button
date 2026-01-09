function createButtons() {
    const numberOfButtons = document.getElementById('numberOfButtons').value;
    const container = document.getElementById('buttonContainer');
    container.innerHTML = '';
    const minim = 2
    const maxim = 20
    if(numberOfButtons < minim || numberOfButtons > maxim){
        alert(`Please enter a number between ${minim} and ${maxim}.`);
        return;
    }

    const winnerIndex = Math.floor(Math.random() * numberOfButtons);

    for (let i = 0; i < numberOfButtons; i++) {
        let button = document.createElement('button');
        button.textContent = `Button ${i + 1}`;
        button.className = 'btn btn-primary';
        button.addEventListener('click', () => {
            button.disabled = true;
            if (i === winnerIndex) {
                alert('You clicked a winner!');
                button.classList.replace('btn-primary', 'btn-success');
            } else {
                alert('You clicked a loser!');
                button.classList.replace('btn-primary', 'btn-danger');  
            }
        })
        const col = document.createElement('div')
        col.className = 'col-3'
        col.appendChild(button)
        container.appendChild(col);
    }
}