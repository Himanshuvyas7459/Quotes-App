let button = document.querySelector("button");
let h1 = document.querySelector("h1");
let p = document.querySelector("p");
let share = document.querySelector("#shr")
const fetchQuotes = async()=>{
    const response= await fetch(`https://dummyjson.com/quotes/random`);
    const data = await response.json();
       h1.innerText=data.quote;
       p.innerText=data.author;
}
share.addEventListener('click', () => {
      // Check if the Web Share API is supported
      if (navigator.share) {
        navigator.share({
          title: document.title,
          text: 'Check out this website!',
          url: window.location.href
        })
        .then(() => console.log('Successfully shared'))
        .catch((error) => console.error('Error sharing:', error));
      } else {
        alert('Web Share API is not supported in your browser.');
      }
    });
button.addEventListener("click",fetchQuotes);
fetchQuotes();
setInterval(()=>{
    fetchQuotes();
},10000);













// https://dummyjson.com/quotes/random
// let button = document.querySelector("button")
// let h1 = document.querySelector("h1")
// let p = document.querySelector("p")
// const fetchQuotes = async()=>{
//     const response= await fetch(`https://dummyjson.com/quotes/random`)
//     const data = await response.json()
//        h1.innerText=data.quote
//        p.innerText=data.author
// }
// button.addEventListener("click",fetchQuotes)