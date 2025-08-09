document.addEventListener("DOMContentLoaded", function(){
    const newsContainer = document.getElementById("news-container");

    fetch("news.json")
        .then(response => response.json())
        .then(data => {
            data.forEach(noticia => {
                const div = document.createElement("div");
                div.classList.add("alert", "alert-info");
                div.textContent = `${noticia.titulo} - ${noticia.fecha}`;
                newsContainer.appendChild(div);
            });
        });

    document.getElementById("contact-form").addEventListener("submit", function(e){
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if(name.length < 3){
            alert("El nombre debe tener al menos 3 caracteres.");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailRegex.test(email)){
            alert("Por favor, ingresa un correo válido.");
            return;
        }

        if(message.length < 10){
            alert("El mensaje debe tener al menos 10 caracteres.");
            return;
        }

        alert("Mensaje enviado correctamente!");
        this.reset();
    });
});

