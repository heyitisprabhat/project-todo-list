// app.js

import Todo from "./todo.js";
import Project from "./project.js";

const projects = [];

function addProject({ name }) {
  const project = new Project({ name });
  projects.push(project);
  return project;
}

function getProjectById(id) {
  return projects.find((project) => project.id === id);
}

function addTodo(projectId, details) {
  const project = getProjectById(projectId);

  const todo = new Todo(details);
  project.todos.push(todo);

  return todo;
}

const deleteById = (arr, id) => {
  return arr.filter((obj) => obj.id !== id);
}; // return a new array with deleted object

function deleteTodo(projectId, todoId) {
  const project = getProjectById(projectId);
  project.todos = deleteById(project.todos, todoId); // now, the new array is assigned to the todos
}

function toggleComplete(projectId, todoId) {
  const project = getProjectById(projectId);

  const todo = project.todos.find((todo) => todo.id === todoId);

  todo.completed = !todo.completed;
}

export { projects, addProject, addTodo, deleteTodo, getProjectById, toggleComplete };
