// dom.js

import { projects, getProjectById } from "./app.js";

let currentProjectId = null;

const projectList = document.querySelector("#project-list");

function renderProjects() {
  projectList.textContent = "";

  projects.forEach((project) => {
    const li = document.createElement("li");

    const btn = document.createElement("button");
    btn.classList.add("project-item");
    btn.dataset.id = project.id;

    if (project.id === currentProjectId) btn.classList.add("active");

    const name = document.createElement("span");
    name.textContent = project.name;

    const count = document.createElement("span");
    count.classList.add("count");
    count.textContent = project.todos.length;

    btn.appendChild(name);
    btn.appendChild(count);

    li.appendChild(btn);

    projectList.appendChild(li);
  });
}

const projectTitle = document.querySelector("#project-title");
const projectMeta = document.querySelector("#project-meta");

const todoList = document.querySelector("#todo-list");

function renderTodos(projectId) {
  currentProjectId = projectId;
  
  todoList.textContent = "";

  const project = getProjectById(projectId);
  const todos = project.todos;

  projectTitle.textContent = project.name;
  projectMeta.textContent = `${todos.length} tasks`;

  todos.forEach((todo) => {
    const li = document.createElement("li");
    li.classList.add("todo-item");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.id = todo.id;
    checkbox.checked = todo.completed;

    const label = document.createElement("label");
    label.htmlFor = todo.id;
    label.classList.add("todo-title");
    label.textContent = todo.title;

    const priority = document.createElement("span");
    priority.classList.add("pill");
    priority.classList.add(`priority-${todo.priority}`);
    priority.textContent = todo.priority;

    const dueDate = document.createElement("time");
    dueDate.classList.add("due");
    dueDate.textContent = todo.dueDate;

    li.appendChild(checkbox);
    li.appendChild(label);
    li.appendChild(priority);
    li.appendChild(dueDate);

    todoList.appendChild(li);
  });
}

projectList.addEventListener("click", (event) => {
  const item = event.target.closest(".project-item");
  if (!item) return;

  currentProjectId = item.dataset.id;
  renderProjects();
  renderTodos(currentProjectId);
});

export { renderProjects, renderTodos };
