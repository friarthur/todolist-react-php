import React, { useState } from 'react'
import './home.css';

const Home = () => {
    const [task, setTask] = useState("");
    const [date, setDate] = useState("");
    const [condition, setcondition] = useState("");
    const [tasks, settasks] = useState([]);

    const  addTask=()=>{
        if(task.trim() === "") return;
        setTasks([...tasks, { task, date, condition }]);
    setTask("");
    setDate("");
    setCondition("");
    };
  return (
    <div className="container mt-4 border p-3" style={{ maxWidth: "500px" }}>
      <h2 className="mb-3">To-Do List</h2>
      <h5>Adicione algo à lista!</h5>
<form action="/api/tarefas.php"
      method='POST'>
      <div id="form"  className="mb-3">
        <label>Tipo de serviço:</label>
        <input
          type="text"
          className="form-control mb-2"
          placeholder="adicione algum texto..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <label>Data:</label>
        <input
          type="date"
          className="form-control mb-2"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <label>Tipo de condição:</label>
        <input
          type="text"
          className="form-control mb-2"
          placeholder="não urgente, urgente..."
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
        />

        <button className="btn btn-primary mt-2" onClick={addTask}>
          Adicionar
        </button>
      </div>

      <hr />
</form>
      <h5>Lista de Tarefas:</h5>
      <ul className="list-group">
        {tasks.map((t, index) => (
          <li key={index} className="list-group-item">
            <strong>{t.task}</strong> - {t.date} - <em>{t.condition}</em>
          </li>
        ))}
      </ul>
    </div>

);
};

export default Home;

