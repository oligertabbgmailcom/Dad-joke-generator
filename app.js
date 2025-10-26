// hämta  joke och joke button
//anropa function 
//skapa en variabel som formaterar json format 
// hämtar en joke från en API som json format med hjälp av variabeln som vi har skapat 
// ändra textinnehållet  i joke elementet till den hämtade joken
// skapa en event listener på joke button som anropar funktionen när knappen klickas

const jokeElement = document.getElementById('joke');
const jokeBtn = document.getElementById('jokeBtn');

generateJoke();

function generateJoke() {
    const config = {
        headers: {
            Accept: 'application/json'
        },
    };
    fetch('https://icanhazdadjoke.com/', config)
        .then((res) => res.json())
        .then((data) => {
            jokeElement.innerHTML = data.joke;
        });
}

jokeBtn.addEventListener('click', generateJoke);
