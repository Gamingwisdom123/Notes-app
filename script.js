//Save elements as variable
let title = document.getElementById("title");
let content = document.getElementById("content");
let save = document.getElementById("save");
let notes = document.getElementById("notes");

// Array to store all notes
let notesArray = [];

save.onclick = function () {
//removing space-return as empty function
    if (title.value.trim() === "" || content.value.trim() === "") {
        return;
    }

    // Create note object
    let noteObj = {
        title: title.value.trim(),
        content: content.value.trim()
    };

    // Push object into array
    notesArray.push(noteObj);

    console.log(notesArray); // Check the array

    let note = document.createElement("div");
    note.className = "note-card";

    note.innerHTML = `
        <h3>${noteObj.title}</h3>
        <p style="display: none;">${noteObj.content}</p>
    `;

    let noteContent = note.querySelector("p");

    // Single click = show/hide the content
    note.onclick = function () {
            noteContent.style.display = "none" ? "block" : "none";
    };

    // Double click = delete the note
    note.ondblclick = function () {
        // Remove from array as well
        let index = notesArray.findIndex(
            n => n.title === noteObj.title && n.content === noteObj.content
        );

        if (index !== -1) {
            notesArray.splice(index, 1);
        }

        note.remove();       
        console.log(notesArray);
    };

    notes.appendChild(note);

    title.value = "";
    content.value = "";
};
