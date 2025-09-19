import { TaskRepository } from '../../domain/TaskRepository.js';

export class InMemoryTaskRepository extends TaskRepository {
    constructor() {
        super();
        this._items = new Map();
    }

    async save(task) {
        this._items.set(task.id, task);
        return task;
    }

    async findAll() {
        return Array.from(this._items.values())
            .sort((a, b) => a.createdAt - b.createdAt);
    }

    async findById(id) {
        return this._items.get(id) ?? null;
    }

    async update(task) {
        if (!this._items.has(task.id)) throw new Error('Task not found');
        this._items.set(task.id, task);
        return task;
    }
}
