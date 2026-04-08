// select all the elements
const noteText = document.querySelector("#noteText");
const addBtn = document.querySelector("#addBtn");
const notesContainer = document.querySelector("#notesContainer");

// Load notes from localStorage
let notes = JSON.parse(localStorage.getItem("notes")) || [];

// show notes
function showNotes() {
    notesContainer.innerHTML = '';

    notes.forEach((note,index)=>{
        const div = document.createElement('div');
        div.classList.add('note');
        div.innerHTML = `
         <p>${note}</p>
         <button onclick="deleteNote(${index})">Delete</button>
        `;
        notesContainer.appendChild(div)
    })
}

// Add note
addBtn.addEventListener('click',()=>{
    if (noteText.value.trim() === '')  return
    
    notes.push(noteText.value);

    localStorage.setItem('notes',JSON.stringify(notes));

    noteText.value = ''
    showNotes();
})

// delete note
function deleteNote(index) {
    notes.splice(index,1);
    localStorage.setItem("notes", JSON.stringify(notes));
    showNotes();

}

// Initial load
showNotes()