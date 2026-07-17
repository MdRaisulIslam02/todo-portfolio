/**
 * Project: Todo Manager
 * File: TaskController.js
 * 
 * Description: 
 * Handles the core business logic for managing tasks including 
 * creation, status tracking, and progress analytics for the 
 * Nix Software project ecosystem.
 * 
 * @version 1.0.0
 * @author Raisul islam
 * @date 2026-07-17
 * 
 * Changelog:
 * - Initial implementation of Task CRUD operations.
 * - Added priority management and status categorization.
*/


//DOM Element
const input = document.getElementById('input');
const button = document.getElementById('btn');
const list = document.getElementById('listItem');
const total = document.getElementById('total');
const done = document.getElementById('done');
const pending = document.getElementById('pending');

//DOM filter Element
const ftAllBtn = document.getElementById('allBtn');
const ftCompletedBtn = document.getElementById('completedBtn');
const ftPendingBtn = document.getElementById('pendingBtn');
const search = document.getElementById('searchInput');

//DOM Footer Buttons Element
const clearCompleted = document.getElementById('clearCompleted')
const clearAll = document.getElementById('clearAll')

let editingLi = null;

//Enter a key press button
input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        button.click();
    }
});

//create a Toaster animation
function showToast(message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerText = message;
    container.appendChild(toast);

    //Remove toaster timer
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

//Updates the UI statistics for total, completed, and pending tasks.
function updateStatistics(){
    const totalTask = list.childElementCount;
    const allCheckBox = list.querySelectorAll('.check');

    let completedCount = 0;
    allCheckBox.forEach((checkbox) =>{
        if(checkbox.checked){
            completedCount++;
        }
    })

    total.innerText = totalTask;
    done.innerText = completedCount;
    pending.innerText = totalTask - completedCount;
}

//Event listener adding a new task
button.addEventListener('click', () => {
    const taskValue = input.value.trim();
    // console.log(taskValue.length);
    if (taskValue === '') {
        showToast('Please write something!');
        return;
    }

    //create a list items dom elements
    const li = document.createElement('li');
    li.innerHTML = `
        <div class="task-content">
            <input type="checkbox" class="check">
            <span>${taskValue}</span>
        </div>
        <button class="editBtn">Edit</button>
        <button class="deleteBtn">X</button>
    `;

    //js dom element
    const check = li.querySelector('.check');
    const span = li.querySelector('span');
    const deleteBtn = li.querySelector('.deleteBtn');
    const editBtn = li.querySelector('.editBtn');

    //button update mode
    if(button.innerText ==='Update' && editingLi !== null){
        const spanToUpdate = editingLi.querySelector('span');
        spanToUpdate.innerText = taskValue;

        button.innerText = 'Add';
        editingLi = null;
        showToast('Task updated successfully!');
        input.value = '';
        updateStatistics();
        return;
    }

    //checkbox check it
    check.addEventListener('change', ()=>{
        if(check.checked){
            span.classList.add('completed');
        }else{
            span.classList.remove('completed');
        }
        updateStatistics();
    })

    //delete event function
    deleteBtn.addEventListener('click', ()=>{
        if(check.checked){
            li.remove();
            showToast('Remove successfully!')
        }else{
            showToast('Please Completed the task!');
        }
        updateStatistics();
    })

    //edit event function
    editBtn.addEventListener('click', ()=>{
        input.value = span.innerText;
        button.innerText = 'Update';
        editingLi = li;
        updateStatistics();
        input.focus();
    })

    //clearCompleted task
    clearCompleted.addEventListener('click', () =>{
        const allTask = list.querySelectorAll('li');
        let removedCount = 0;;

        allTask.forEach((task) =>{
            const checkbox = task.querySelector('.check');
            if(checkbox.checked){
                task.remove();
                removedCount++;
            }
        })

        if(removedCount > 0){
            updateStatistics();
            showToast('Completed tasks cleared!');
        }else{
            showToast('No completed tasks to clear!');
        }

    })

    //clear all function 
    clearAll.addEventListener('click', () => {
        if(list.innerHTML === ''){
            showToast('Nothing to clear!');
            return;
        }

        list.innerHTML = '';
        updateStatistics();
        showToast('All tasks cleared successfully!');

    });


    //search filter option
    search.addEventListener('input', ()=>{
        const keyword = search.value.toLowerCase();
        const allTask = list.querySelectorAll('li');
        allTask.forEach((task)=>{
            const taskText = task.querySelector('span').innerText.toLowerCase();
            if (taskText.includes(keyword)) {
                task.style.display = 'flex';
            } else {
                task.style.display = 'none';
            }
        })
    })

    list.append(li);
    input.value = '';
    showToast('Task added successfully!');
    updateStatistics();

})





