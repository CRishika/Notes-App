let notes = JSON.parse(localStorage.getItem("notes")) || [];

displayNotes();

function showNoteBox(){
document.getElementById("noteArea").style.display="block";
}

function addNote(){

let title=document.getElementById("noteTitle").value.trim();
let text=document.getElementById("noteInput").value.trim();
let color=document.getElementById("noteColor").value;

if(title==="" && text===""){
alert("Please write something");
return;
}

let note={
title:title,
text:text,
color:color
};

notes.push(note);

localStorage.setItem("notes",JSON.stringify(notes));

document.getElementById("noteTitle").value="";
document.getElementById("noteInput").value="";

displayNotes();
}

function displayNotes(){

let container=document.getElementById("notesContainer");

container.innerHTML="";

notes.forEach((note,index)=>{

let noteDiv=document.createElement("div");

noteDiv.className="note";
noteDiv.style.background=note.color;

noteDiv.innerHTML=`
<input value="${note.title}" onclick="focusText(${index})" onchange="updateTitle(${index},this.value)">
<textarea id="text${index}" onchange="updateText(${index},this.value)">${note.text}</textarea>

<br>

<button onclick="deleteNote(${index})">Delete</button>
`;

container.appendChild(noteDiv);

});
}

function focusText(index){
document.getElementById("text"+index).focus();
}

function updateTitle(index,value){

notes[index].title=value;

localStorage.setItem("notes",JSON.stringify(notes));
}

function updateText(index,value){

notes[index].text=value;

localStorage.setItem("notes",JSON.stringify(notes));
}

function deleteNote(index){

notes.splice(index,1);

localStorage.setItem("notes",JSON.stringify(notes));

displayNotes();
}