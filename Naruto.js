
const container = document.getElementById("container")

fetch("https://dattebayo-api.onrender.com/characters?limit=100")
  .then((res) => res.json())
  .then((data) => {
    console.log(data)

    data.characters.forEach((character) => {
      container.innerHTML += `
        <div class="box">
          <img src="${character.images[0]}" alt="${character.name}">
          <p>${character.name}</p>
          <p>Clã: ${character.personal.clan || "Não informado"}</p>
          <p>Vila: ${character.personal.affiliation || "Não informada"}</p>
        </div>
      `
    })
  })




















