const taskForm = document.getElementById("task-form")

const tasks = []

taskForm.addEventListener('submit', (event) => {
    event.preventDefault()

    const newTask = {
        name: document.getElementById("name").value,
        category: document.getElementById("category").value,
        deadline: document.getElementById("deadline").value,
        status: document.getElementById("status").value
    }

    tasks.push(newTask)
    displayList()
    taskForm.reset()
})

function displayList () {
    const taskList = document.getElementById("task-list")

    taskList.innerHTML = ""

    tasks.forEach((item, index) => {
        const li = document.createElement('li')
        li.textContent = item.name + " | " + item.category + " | " + item.deadline + " | " + item.status + " "

        const deleteBtn = document.createElement('button')
        deleteBtn.textContent = 'Delete Task'

        deleteBtn.addEventListener('click', () => {
            tasks.splice(index, 1)
            displayList()
        })

        li.appendChild(deleteBtn)
        taskList.appendChild(li)
    })
}