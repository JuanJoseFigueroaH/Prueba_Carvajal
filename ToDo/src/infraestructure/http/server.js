import express from 'express';
import { InMemoryTaskRepository } from '../persistence/InMemoryTaskRepository.js';
import { CreateTask } from '../../application/CreateTask.js';
import { ListTasks } from '../../application/ListTasks.js';
import { CompleteTask } from '../../application/CompleteTask.js';

const app = express();
app.use(express.json());

const repo = new InMemoryTaskRepository();
const createTask = new CreateTask(repo);
const listTasks = new ListTasks(repo);
const completeTask = new CompleteTask(repo);

app.post('/tasks', async (req, res) => {
    try {
        const result = await createTask.execute({ title: req.body?.title });
        res.status(201).json(toDTO(result));
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

app.get('/tasks', async (_req, res) => {
    const tasks = await listTasks.execute();
    res.json(tasks.map(toDTO));
});

app.patch('/tasks/:id/complete', async (req, res) => {
    try {
        const result = await completeTask.execute({ id: req.params.id });
        res.json(toDTO(result));
    } catch (e) {
        res.status(404).json({ error: e.message });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ ToDo API listening on :${PORT}`));

function toDTO(task) {
    return {
        id: task.id,
        title: task.title,
        completed: task.completed,
        createdAt: task.createdAt
    };
}
