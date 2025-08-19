// Referencias
const saveBtn = document.getElementById('save-note-btn');
const noteText = document.getElementById('note-text');
const notesContainer = document.getElementById('notes-container');
const snackbar = document.getElementById('snackbar');
const addNoteForm = document.getElementById('add-note-form');
const noteTitle = document.getElementById('note-title');

let deferredPrompt;
const installBtn = document.getElementById('install-btn');

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.style.display = 'block';
});

installBtn.addEventListener('click', async () => {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      installBtn.style.display = 'none';
    }
    deferredPrompt = null;
  }
});

/// Mostrar el formulario al hacer clic en el botón flotante
saveBtn.addEventListener('click', (event) => {
  event.stopPropagation();
  addNoteForm.style.display = 'block';
  noteTitle.value = "";
  noteText.value = "";
  noteTitle.focus();
});

// Evita que el clic dentro del formulario lo cierre
addNoteForm.addEventListener('click', (event) => {
  event.stopPropagation(); // <-- Agrega esto
});


// Guardar nota desde el formulario
addNoteForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = noteTitle.value.trim();
  const text = noteText.value.trim();
  if (title !== "" && text !== "") {
    addNoteCard({ title, text });
    saveNote({ title, text });
    noteTitle.value = "";
    noteText.value = "";
    addNoteForm.style.display = 'none';

    snackbar.MaterialSnackbar.showSnackbar({
      message: '✅ Nota guardada correctamente'
    });
  }
});

// Cargar notas desde localStorage
document.addEventListener("DOMContentLoaded", () => {
  const notes = JSON.parse(localStorage.getItem("notes")) || [];
  notes.forEach(note => addNoteCard(note));
});

// Función para añadir tarjeta
function addNoteCard(note) {
  const card = document.createElement("div");
  card.className = "mdl-card mdl-shadow--2dp";
  card.style.cssText = "width:100%; margin-bottom:16px;";

  const titleDiv = document.createElement("div");
  titleDiv.className = "mdl-card__title";
  titleDiv.innerHTML = `<h2 class="mdl-card__title-text">${note.title}</h2>`;

  const body = document.createElement("div");
  body.className = "mdl-card__supporting-text";
  body.textContent = note.text;

  card.appendChild(titleDiv);
  card.appendChild(body);
  notesContainer.appendChild(card);
}

// Guardar nota en localStorage
function saveNote(note) {
  const notes = JSON.parse(localStorage.getItem("notes")) || [];
  notes.push(note);
  localStorage.setItem("notes", JSON.stringify(notes));
}

// Registro del Service Worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('service-worker.js')
    .then(() => console.log("Service Worker registrado"))
    .catch(err => console.error("Error SW:", err));
}

// Cerrar el formulario si se hace clic fuera de él
document.addEventListener('click', function(event) {
  if (
    addNoteForm.style.display === 'block' &&
    !addNoteForm.contains(event.target) &&
    event.target !== saveBtn
  ) {
    addNoteForm.style.display = 'none';
  }
});