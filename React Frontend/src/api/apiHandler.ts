import axios from "axios";
import type { Task } from "../interfaces/Task";

const API_URL = "http://localhost:3000";

export const getAllTasks = () =>
	axios.get(`${API_URL}/tasks`);

export const postTask = (data: Task) =>
	axios.post(`${API_URL}/tasks`, data);

export const updateTask = (id: number, data: Task) =>
	axios.put(`${API_URL}/tasks/${id}`, data);

export const deleteTask = (id: number) =>
	axios.delete(`${API_URL}/tasks/${id}`);