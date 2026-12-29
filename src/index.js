// index.js

import "./style.css";

import Todo from "./todo.js";
import Project from "./project.js";

import { projects, addProject, addTodo, deleteTodo, toggleComplete } from "./app.js";

import {renderProjects, renderTodos} from "./dom.js"



const uni = addProject({ name: "University" });
const todo = addTodo(uni.id, { title: "Essay" });
// deleteTodo(uni.id, todo.id);
console.log(uni.todos.length); // should be 0

renderProjects()
renderTodos(uni.id)

// const task = new Todo({
//   title: "Buy milk",
//   dueDate: "2026-10-28",
//   priority: "high",
// });

// const personal = new Project({ name: "Personal" });

// personal.todos.push(task);

// console.log(personal);





