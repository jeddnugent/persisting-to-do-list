import type { Task } from '../interfaces/Task';
import { useState } from 'react';
import { motion } from "motion/react";

import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import DoneIcon from '@mui/icons-material/Done';

import '../styles/TaskItem.css';

function TaskItem(props: {
	id: number;
	title: string;
	completed: boolean;
	taskUpdateHandler: Function;
	handleDeleteTask: (id: number) => void;
}) {
	const [title, setTitle] = useState(props.title);
	const [editMode, setEditMode] = useState(false);

	function editTask(event: React.MouseEvent<HTMLButtonElement>) {
		event.preventDefault();
		const task: Task = {
			id: props.id,
			title: title,
			completed: props.completed
		};

		props.taskUpdateHandler(task);
		setEditMode(false);
	}

	function handleTitleChange(event: { target: { name: string; value: string; }; }) {
		const value = event.target.value;
		setTitle(value);
	}

	function handleEditClicked() {
		setEditMode(!editMode);
	}

	function handleDeleteClicked() {
		props.handleDeleteTask(props.id);
	}


	function taskClickHandler() {
		const task: Task = {
			id: props.id,
			title: props.title,
			completed: !props.completed
		};

		props.taskUpdateHandler(task);
	}

	return (
		<div className="task-item">
			{/* using a ternary operator for edit mode to simply switiching between to not break the layout*/}
			{!editMode ? (
				<>
					<motion.div
						className="task-title-wrapper"
						onClick={taskClickHandler}
					>
						<p className="task-title">
							{props.title}
						</p>
						<motion.div
							className="strike-line"
							initial={false}
							animate={props.completed ? { scaleX: 1 } : { scaleX: 0 }}
							transition={{ duration: 0.3 }}
						/>
					</motion.div>

					<div className="button-group">
						<button onClick={handleEditClicked}><EditIcon /></button>
						<button onClick={handleDeleteClicked}><DeleteIcon /></button>
					</div>
				</>
			) : (
				<div>
					<form className="edit-form">
						<input
							type="text"
							value={title}
							onChange={handleTitleChange}
							autoFocus
						/>
						<button type="submit" onClick={editTask}><DoneIcon /></button>
					</form>
				</div>
			)}
		</div>


	);
}

export default TaskItem;