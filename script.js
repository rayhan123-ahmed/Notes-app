
// select all the elements
const noteText = document.querySelector("#noteText");
const addBtn = document.querySelector("#addBtn");
const notesContainer = document.querySelector("#notesContainer");

// Load notes from localStorage
let notes = JSON.parse(localStorage.getItem('notes')) || []

// showNotes function

function showNotes() {
    notesContainer.innerHTML = ''
    
    notes.forEach((note,index)=>{
    const div = document.createElement("div");
    div.classList.add("note");
    
    div.innerHTML = `
    <p>${note}</p>
    <button class="delete" onclick="deleteNote(${index})"><i class="fa-solid fa-xmark"></i></button>
  
    `;
    notesContainer.appendChild(div)
    })


}

// add note
addBtn.addEventListener('click',()=>{
    if(noteText.value.trim() === '') return
    notes.push(noteText.value);

    localStorage.setItem('notes',JSON.stringify(notes));

    noteText.value=''
    showNotes()
})

// deleteNote Function
function deleteNote(index) {
    notes.splice(index,1);
    localStorage.setItem("notes", JSON.stringify(notes));
      showNotes();
}

// onLoad 
  showNotes();
