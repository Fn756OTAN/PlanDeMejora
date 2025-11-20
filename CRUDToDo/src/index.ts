import express, { Request, Response } from 'express';

const app = express();
const PORT = 3000;

app.use(express.json());

interface Task {
  id: number;
  title: string;
  description: string;
  status: string;
  createdAt: Date;
}

let tasks: Task[] = [];
let nextId = 1;

app.get('/tasks', (req: Request, res: Response) => {
  res.json(tasks);
});

app.post('/tasks', (req: Request, res: Response) => {
  const { title, description, status = 'pendiente' } = req.body;
  if (!title || !description) {
    return res.status(400).json({ error: 'Title y description son requeridos' });
  }
  const newTask: Task = {
    id: nextId++,
    title,
    description,
    status,
    createdAt: new Date()
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

app.put('/tasks/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const { title, description, status } = req.body;
  const task = tasks.find(t => t.id === id);
  if (!task) {
    return res.status(404).json({ error: 'Tarea no encontrada' });
  }
  if (title) task.title = title;
  if (description) task.description = description;
  if (status) task.status = status;
  res.json(task);
});

app.delete('/tasks/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const index = tasks.findIndex(t => t.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Tarea no encontrada' });
  }
  tasks.splice(index, 1);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
