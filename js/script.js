const container = document.getElementById("events");

const API_URL = "https://api.openagenda.com/v2/agendas/1282232/events?key=8237e878fae74aef898311042c6da235&relative%5B0%5D=current&relative%5B1%5D=upcoming";

async function fetchEvents() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();
    console.log(data);
    displayEvents(data.events);
  } catch (err) {
    console.error(err);
    container.innerText = "Erreur de chargement";
  }
}

function displayEvents(events) {
  container.innerHTML = "";

  events.forEach(event => {
    const card = document.createElement("article");
    card.classList.add("card");
    card.setAttribute("tabindex", "0");

    const imageUrl = event.image ? event.image.base + event.image.filename : null;

    card.innerHTML = `
      ${imageUrl ? `<img class="card__image" src="${imageUrl}" alt="${event.title.fr}">` : ""}
      <div class="card__body">
        <h2 class="card__title">${event.title.fr}</h2>
        <p class="card__date">${event.dateRange?.fr || ""}</p>
        <p class="card__location">${event.location?.name || "Lieu inconnu"} — ${event.location?.city || ""}</p>
      </div>
    `;

    card.addEventListener("click", () => {
      window.location.href = `pages/event-detail.html?id=${event.uid}`;
    });

    card.addEventListener("keypress", (e) => {
      if (e.key === "Enter") card.click();
    });

    container.appendChild(card);
  });
}

fetchEvents();
