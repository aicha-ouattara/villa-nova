const container = document.getElementById("detail");

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const API_URL = `https://api.openagenda.com/v2/agendas/1282232/events/${id}?key=8237e878fae74aef898311042c6da235`;

async function fetchDetail() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();
    console.log(data);

    const event = data.event || data;
    displayDetail(event);

  } catch (err) {
    console.error(err);
    container.innerText = "Erreur";
  }
}

function displayDetail(event) {
  const imageUrl = event.image ? event.image.base + event.image.filename : null;

  container.innerHTML = `
    ${imageUrl ? `<img class="detail__image" src="${imageUrl}" alt="${event.title.fr}">` : ""}
    <h1 class="detail__title">${event.title.fr}</h1>
    <p class="detail__date">${event.dateRange?.fr || ""}</p>
    <p class="detail__meta"><strong>Lieu :</strong> ${event.location?.name || "Inconnu"} — ${event.location?.city || ""}</p>
    <p class="detail__meta"><strong>Adresse :</strong> ${event.location?.address || ""}</p>
    <p class="detail__desc">${event.description?.fr || "Pas de description"}</p>
  `;
}

fetchDetail();
