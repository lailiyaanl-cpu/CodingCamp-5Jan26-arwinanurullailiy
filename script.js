// Mengambil elemen-elemen dari DOM
const todoForm = document.querySelector('form');
const todoInput = document.querySelector('input[type="text"]');
const dateInput = document.querySelector('input[type="date"]');
const todoList = document.querySelector('ul');

// Array untuk menyimpan tugas
let todos = [];

// Menambahkan tugas
todoForm.addEventListener('submit', function (e) {
    e.preventDefault(); // Mencegah form submit secara default

    const todoText = todoInput.value.trim();
    const dueDate = dateInput.value;

    if (todoText !== '' && dueDate !== '') {
        const newTodo = {
            text: todoText,
            date: dueDate
        };
        todos.push(newTodo); // Menambahkan tugas ke array
        todoInput.value = ''; // Reset input text
        dateInput.value = ''; // Reset input date
        renderTodos(); // Render ulang daftar tugas
    } else {
        alert("Tugas dan tanggal tidak boleh kosong!"); // Menampilkan alert jika input kosong
    }
});

// Menghapus tugas
function deleteTodo(index) {
    todos.splice(index, 1); // Menghapus tugas dari array berdasarkan index
    renderTodos(); // Render ulang daftar tugas
}

// Menampilkan tugas
function renderTodos() {
    todoList.innerHTML = ''; // Menghapus daftar tugas yang ada

    todos.forEach((todo, index) => {
        const li = document.createElement('li'); // Membuat elemen list baru
        li.innerHTML = `
            <span>${todo.text} - ${todo.date}</span>
            <button onclick="deleteTodo(${index})">Hapus</button>
        `;
        todoList.appendChild(li); // Menambahkan elemen list ke dalam <ul>
    });
}