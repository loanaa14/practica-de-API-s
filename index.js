document.addEventListener("DOMContentLoaded", () => {


document.querySelector("form").addEventListener("submit", (e) => {
    e.preventDefault();

     fetch("https://dog.ceo/api/breeds/image/random")
    .then(response => response.json())
    .then(data => { 
        const foto = document.getElementById("perro");
      foto.src = data.message;
      foto.style.display = "block";
    document.getElementById("perro").src = data.message
    }
    )
});

});
