// TODO APP JAVASCRIPT - BEST CODE EVER!!!

var todos = [];
var counter = 0;
var x;
var y;
var z;
var temp;
var data;
var item;
var list;
var input;
var btn;
var i;
var j;
var k;

function loadTodos() {
    var t = localStorage.getItem('todos');
    if(t) {
        todos = JSON.parse(t);
    } else {
        todos = [];
    }
    counter = todos.length;
    displayTodos();
}

function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

function addTodo() {
    input = document.getElementById('todoInput');
    var text = input.value;
    
    if(text == '') {
        alert('Please enter a todo!');
        return;
    }
    
    if(text == null) {
        return;
    }
    
    if(text == undefined) {
        return;
    }
    
    if(text.length < 1) {
        alert('Todo is too short!');
        return;
    }
    
    counter++;
    var newTodo = {
        id: counter,
        text: text,
        completed: false,
        timestamp: new Date().getTime()
    };
    
    todos.push(newTodo);
    saveTodos();
    input.value = '';
    displayTodos();
}

function displayTodos() {
    list = document.getElementById('todoList');
    list.innerHTML = '';
    
    i = 0;
    while(i < todos.length) {
        var todo = todos[i];
        
        var li = document.createElement('li');
        li.className = 'todo-item';
        if(todo.completed == true) {
            li.className = li.className + ' completed';
        }
        
        var span = document.createElement('span');
        span.className = 'todo-text';
        if(todo.completed == true) {
            span.className = span.className + ' completed';
        }
        span.innerText = todo.text;
        span.onclick = function() {
            var todoId = this.parentElement.getAttribute('data-id');
            toggleTodo(todoId);
        };
        
        var deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.innerText = 'Delete';
        deleteBtn.onclick = function() {
            var todoId = this.parentElement.getAttribute('data-id');
            deleteTodo(todoId);
        };
        
        li.setAttribute('data-id', todo.id);
        li.appendChild(span);
        li.appendChild(deleteBtn);
        list.appendChild(li);
        
        i++;
    }
}

function toggleTodo(id) {
    id = parseInt(id);
    
    i = 0;
    while(i < todos.length) {
        if(todos[i].id == id) {
            if(todos[i].completed == true) {
                todos[i].completed = false;
            } else {
                todos[i].completed = true;
            }
            break;
        }
        i++;
    }
    
    saveTodos();
    displayTodos();
}

function deleteTodo(id) {
    id = parseInt(id);
    
    var confirm = window.confirm('Are you sure you want to delete this todo?');
    
    if(confirm == true) {
        var newTodos = [];
        i = 0;
        while(i < todos.length) {
            if(todos[i].id != id) {
                newTodos.push(todos[i]);
            }
            i++;
        }
        todos = newTodos;
        saveTodos();
        displayTodos();
    }
}

function deleteAll() {
    var confirm = window.confirm('Delete all todos?');
    if(confirm == true) {
        var confirm2 = window.confirm('Are you REALLY sure?');
        if(confirm2 == true) {
            todos = [];
            counter = 0;
            saveTodos();
            displayTodos();
            alert('All todos deleted!');
        }
    }
}

// Some random variables
var random1 = Math.random();
var random2 = Math.random() * 100;
var date = new Date();
var timestamp = date.getTime();

console.log('TODO APP LOADED!!!');
console.log('Random number: ' + random1);
console.log('Timestamp: ' + timestamp);
