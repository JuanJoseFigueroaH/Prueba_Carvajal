export class ListTasks {
    constructor(taskRepo) { this.taskRepo = taskRepo; }
    async execute() {
        return await this.taskRepo.findAll();
    }
}
