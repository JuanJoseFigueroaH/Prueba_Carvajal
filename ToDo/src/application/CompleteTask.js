export class CompleteTask {
    constructor(taskRepo) { this.taskRepo = taskRepo; }

    async execute({ id }) {
        const task = await this.taskRepo.findById(id);
        if (!task) throw new Error('Task not found');
        task.complete();
        await this.taskRepo.update(task);
        return task;
    }
}
