let tasks = []
let input_task = document.getElementById('input_task')
let button_task = document.getElementById('button_task')
let div_task = document.getElementById('task')

function createTask() {
    let task = {
        id: Math.random(),
        text: input_task.value,
        statusEdit: false,
        completed: false
    }

    tasks.push(task)

    let taskDiv = document.createElement('div')
    taskDiv.classList.add('task-item')
    div_task.append(taskDiv)

    let contentMode = document.createElement('div')
    contentMode.classList.add('task-content')
    taskDiv.append(contentMode)

    let taskText = document.createElement('p')
    taskText.innerText = task.text
    taskText.classList.toggle('completed', task.completed)
    contentMode.append(taskText)

    let checkbox = document.createElement('input')
    checkbox.type = 'checkbox'
    checkbox.checked = task.completed
    checkbox.addEventListener('change', () => {
        task.completed = checkbox.checked
        taskText.classList.toggle('completed', task.completed)
        updateCounts()
    })
    contentMode.append(checkbox)

    createDeleteButton(contentMode, taskDiv, task.id)
    createEditButton(contentMode, taskDiv, task)

    updateCounts()
}

function addTaskText() {
    createTask()
    input_task.value = ''
    console.log(tasks)
}

function createDeleteButton(contentMode, task, id) {
    let deleteButton = document.createElement('button')
    deleteButton.classList.add('button_task')
    deleteButton.innerText = 'Delete'
    contentMode.append(deleteButton)

    deleteButton.addEventListener('click', () => {
        deleteTask(task, id)
        updateCounts()
    })
}

function deleteTask(task, id) {
    task.remove()
    tasks = tasks.filter(item => item.id !== id)
}

function createEditButton(contentMode, taskDiv, task) {
    let editButton = document.createElement('button')
    editButton.classList.add('button_task')
    editButton.innerText = 'edit'
    contentMode.append(editButton)

    editButton.addEventListener('click', () => {
        if (task.statusEdit == false) {
            contentMode.style.display = 'none'
            createEditWindow(contentMode, taskDiv, task)
            task.statusEdit = true
            console.log(tasks)
        }
    })
}

function createEditWindow(contentMode, taskDiv, task) {
    let editMode = document.createElement('div')
    editMode.classList.add('task-content')
    taskDiv.append(editMode)

    let editInput = document.createElement('input')
    editInput.classList.add('input_task')
    editInput.value = task.text
    editMode.append(editInput)

    createSaveButton(editMode, contentMode, task, editInput)
    createCancelButton(contentMode, editMode, task)
}

function createSaveButton(editMode, contentMode, task, editInput) {
    let saveButton = document.createElement('button')
    saveButton.classList.add('button_task')
    saveButton.innerText = 'save'
    editMode.append(saveButton)

    saveButton.addEventListener('click', () => {
        cancelSaveMode(editMode, contentMode, task, editInput)
    })
}

function createCancelButton(contentMode, editMode, task) {
    let cancelButton = document.createElement('button')
    cancelButton.classList.add('button_task')
    cancelButton.innerText = 'cancel'
    editMode.append(cancelButton)

    cancelButton.addEventListener('click', () => {
        cancelEditMode(contentMode, editMode, task)
        task.statusEdit = false
    })

}

function cancelEditMode(contentMode, editMode, task) {
    contentMode.style.display = ''
    editMode.remove()
    task.statusEdit = false
}

function cancelSaveMode(editMode, contentMode, task, editInput) {
    task.text = editInput.value.trim()
    let taskText = contentMode.querySelector('p')

    if (taskText) {
        taskText.innerText = task.text
    }

    contentMode.style.display = ''
    editMode.remove()
    task.statusEdit = false   
}


button_task.addEventListener('click', addTaskText)

function updateCounts() {
    document.getElementById('completed_count').innerText = tasks.filter(t => t.completed).length
    document.getElementById('uncompleted_count').innerText = tasks.filter(t => !t.completed).length
}



