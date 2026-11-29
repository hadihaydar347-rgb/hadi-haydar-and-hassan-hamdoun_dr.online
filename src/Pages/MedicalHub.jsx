import React, { useState } from "react";
import "../Assests/MedicalHub.css";

const MedicalHub=()=>{

const [items, setItems] = useState([]);
const [name, setName] = useState("");
const [role, setRole] = useState("Doctor");
const [topic, setTopic] = useState("");
const [note, setNote] = useState("");

const handleSubmit = (e) => {
e.preventDefault();
if (!name.trim() || !topic.trim() || !note.trim()) return;

const newEntry = {
id: Date.now(),
name,
role,
topic,
note
    };

setItems([...items, newEntry]);
setName("");
setTopic("");
setNote("");
  
};
const handleClearAll = () => {
 setItems([]);
  };
return(
<div className="hub">
    <h1>Medical Hub</h1>

 <form className="hub-form" onSubmit={handleSubmit}>
    <input
        type="text"
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
         required
        />

<select value={role} onChange={(e) => setRole(e.target.value)}>
  <option value="Doctor">Doctor</option>
 <option value="Patient">Patient</option>
  </select>

<input
 type="text"
placeholder="Sickness or topic"
value={topic}
onChange={(e) => setTopic(e.target.value)}
 required
 />

<textarea
placeholder="Study update or discussion..."
value={note}
onChange={(e) => setNote(e.target.value)}
 required
        />

<button type="submit">Add to List</button>
       
</form>

<h2>Submitted List</h2> 
      
{items.length > 0 && (
 <button type="button" className="clear-btn" onClick={handleClearAll}>
Clear All Records
</button>
      )}
<div className="table-wrap">
<table className="hub-table">
<thead>
<tr>
<th>Name</th>
<th>Role</th>
<th>Sickness / Topic</th>
<th>Details</th>
 </tr>
</thead>
<tbody>
{items.map((item) => (
<tr key={item.id}>
<td>{item.role === "Doctor" ? `Dr. ${item.name}` : item.name}</td>
 <td>{item.role}</td>
<td>{item.topic}</td>
<td>{item.note}</td>
</tr>
))}
</tbody>
</table>
      </div></div>
  );
};


export default MedicalHub;
    

