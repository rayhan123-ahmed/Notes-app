// select all the elements
const noteText = document.querySelector("#noteText");
const addBtn = document.querySelector("#addBtn");
const notesContainer = document.querySelector("#notesContainer");

// Load notes from localStorage
let notes = JSON.parse(localStorage.getItem("notes")) || [];

//  track editing index
let editingIndex = null

// showNotes function

function showNotes() {
  notesContainer.innerHTML = "";

  notes.forEach((note, index) => {
    const div = document.createElement("div");
    div.classList.add("note");

    div.innerHTML = `
    <p>${note}</p>
    <div class="btn">
    <button class="delete" onclick="deleteNote(${index})"><i class="fa-solid fa-xmark"></i></button>
    <button class="edit" onclick="editNote(${index})"><i class="fa-solid fa-pen"></i></button>
    
    </div>
    `;
    notesContainer.appendChild(div);
  });
}

// add note
addBtn.addEventListener("click", () => {
  if (noteText.value.trim() === "") return;

  if (editingIndex !== null) {
     notes[editingIndex] = noteText.value;
     editingIndex = null;
     addBtn.textContent = 'add note'
  } else {
     notes.push(noteText.value);
  }

  localStorage.setItem("notes", JSON.stringify(notes));

  noteText.value = "";
  showNotes();
});

// deleteNote Function
function deleteNote(index) {
  notes.splice(index, 1);
  localStorage.setItem("notes", JSON.stringify(notes));
  showNotes();
}
// editNote Funtion
function editNote(index) {
    noteText.value = notes[index];
    editingIndex = index
    addBtn.textContent = "Update Note";
}

// onLoad
showNotes();
