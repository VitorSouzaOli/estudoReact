import { useState } from "react";
import Tasks from "./components/Tasks";
import AddTask from "./components/AddTask";
import { v4 } from "uuid";

function App() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Estudar React",
      description: "abrir react para estudar",
      completed: false,
    },
    {
      id: 2,
      title: "Fazer exercícios",
      description: "fazer exercícios de programação",
      completed: false,
    },
    {
      id: 3,
      title: "Ler livros",
      description: "ler livros de programação",
      completed: false,
    },
  ]);

  function onTaskClick(taskId) {
    const newTasks = tasks.map((task) => {
      //Preciso atualizar a tarefa que foi clicada
      if (task.id === taskId) {
        return {
          ...task,
          isCompleted: !task.isCompleted,
        };
      }

      //Não preciso atualizar as outras tarefas
      return task;
    });
    setTasks(newTasks);
  }

  function onDeleteTaskClick(taskid) {
    const newTasks = tasks.filter((task) => task.id !== taskid);
    setTasks(newTasks);
  }

  function onAddTaskSubmit(title, description) {
    const newTask = {
      id: v4(),
      title: title,
      description: description,
      isCompleted: false,
    };
    setTasks([...tasks, newTask]); //coloca tudo o que tava antes e adiciona a nova tarefa no final do array
  }

  return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
      <div className="w-[500px] space-y-4">
        <h1 className="text-3xl text-slate-100 font-bold">
          Gerenciador de Tarefas
        </h1>
        <AddTask onAddTaskSubmit={onAddTaskSubmit} />
        <Tasks
          tasks={tasks}
          onTaskClick={onTaskClick}
          onDeleteTaskClick={onDeleteTaskClick}
        />
      </div>
    </div>
  );
}
export default App;

//nao se retorna mais de uma elemento no return
