export class Task {
    constructor({ id, title, completed = false, createdAt = new Date() }) {
        if (!title || typeof title !== 'string' || !title.trim()) {
            throw new Error('Task.title is required');
        }
        this.id = id;
        this.title = title.trim();
        this.completed = Boolean(completed);
        this.createdAt = createdAt;
    }

    complete() {
        if (this.completed) return;
        this.completed = true;
    }
}
