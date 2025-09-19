import { Task } from '../domain/Task.js';
import { nanoid } from 'nanoid';

export class CreateTask {
    constructor(taskRepo) { this.taskRepo = taskRepo; }

    async execute({ title }) {
        const task = new Task({ id: nanoid(), title });
        await this.taskRepo.save(task);
        return task;
    }
}
