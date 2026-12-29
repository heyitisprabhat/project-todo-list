// dom.js

import { projects, getProjectById } from "./app.js";

const projectList = document.querySelector("#project-list");

function renderProjects() {
  projectList.textContent = "";

  projects.forEach((project) => {
    const li = document.createElement("li");

    const btn = document.createElement("button");
    btn.classList.add("project-item");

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

const todoList = document.querySelector("#todo-list");

function renderTodos(projectId) {
  todoList.textContent = "";

  const project = getProjectById(projectId);
  const todos = project.todos;

  todos.forEach((todo) => {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.id = todo.id;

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

export { renderProjects, renderTodos };
