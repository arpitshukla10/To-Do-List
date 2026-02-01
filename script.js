document.addEventListener("DOMContentLoaded", () => {
    const storedTask = JSON.parse(localStorage.getItem('task'))
    if (storedTask) {
        storedTask.forEach((task) => task.push(task))
        updateTaskList();
        updateStats();
    }
})


let task = [];
const saveTask = () => {
    localStorage.setItem('task', JSON.stringify(task))
}

const addTask = () => {
    const taskInput = document.getElementById('taskInput');
    const text = taskInput.value.trim();

    if (text) {
        task.push({
            text: text,
            completed: false
        });
        taskInput.value = "";
        updateTaskList();
        updateStats();
        saveTask();
    }
};
const updateTaskList = () => {
    const taskList = document.getElementById('task-list');
    taskList.innerHTML = '';

    task.forEach((t, index) => {
        const listItem = document.createElement("li");
        listItem.innerHTML = `
            <div class="taskItem">
                <div class="task ${t.completed ? 'completed' : ''}">
                    <input type="checkbox" class="checkbox" ${t.completed ? 'checked' : ''} />
                    <p>${t.text}</p>
                </div>
                <div class="icon">
                    <img src="paper.png" onclick="editTask(${index})" />
                    <img src="bin.png" onclick="deleteTask(${index})" />
                </div> 
            </div>      
        `;

        // Checkbox toggle event
        listItem.querySelector('.checkbox').addEventListener('change', () => {
            toggleTaskComplete(index);
        });

        taskList.appendChild(listItem);
        saveTask();
    });
};

const toggleTaskComplete = (index) => {
    task[index].completed = !task[index].completed;
    updateTaskList();
    updateStats();
    saveTask();
};

const deleteTask = (index) => {
    task.splice(index, 1);
    updateTaskList();
    updateStats();
    saveTask();
};

const editTask = (index) => {
    const taskInput = document.getElementById('taskInput');
    taskInput.value = task[index].text
    task.splice(index, 1)
    updateTaskList();
    updateStats();
    saveTask();
}
const updateStats = () => {
    const completeTask = task.filter(task => task.completed).length
    const totalTask = task.length;
    const progress = (completeTask / totalTask) * 100;
    const progresBar = document.getElementById("progres");
    progresBar.style.width = `${progress}%`;
    document.getElementById("number").innerText = `${completeTask}/${totalTask}`
    if (task.length && completeTask === totalTask) {
        blastconfetti();
    }
};

// Event listener to add task
document.getElementById("newTask").addEventListener('click', function(e) {
    e.preventDefault();
    addTask();
});
const blastconfetti = () => {
    const count = 200,
        defaults = {
            origin: { y: 0.7 },
        };

    function fire(particleRatio, opts) {
        confetti(
            Object.assign({}, defaults, opts, {
                particleCount: Math.floor(count * particleRatio),
            })
        );
    }

    fire(0.25, {
        spread: 26,
        startVelocity: 55,
    });

    fire(0.2, {
        spread: 60,
    });

    fire(0.35, {
        spread: 100,
        decay: 0.91,
        scalar: 0.8,
    });

    fire(0.1, {
        spread: 120,
        startVelocity: 25,
        decay: 0.92,
        scalar: 1.2,
    });

    fire(0.1, {
        spread: 120,
        startVelocity: 45,
    });
}