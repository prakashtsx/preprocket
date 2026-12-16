import { useState } from "react";
import { Boxes, Cpu, Database, Network, Table2 } from "lucide-react";
import styles from "./explorer.module.css";

const concepts = [
  {icon:Database, name:"Database Management Systems", term:"Atomicity", text:"A transaction commits all its changes together or rolls them all back."},
  {icon:Cpu, name:"Operating Systems", term:"Scheduling", text:"The scheduler picks a ready task to run when a CPU becomes available."},
  {icon:Network, name:"Computer Networks", term:"DNS", text:"A DNS lookup can translate a host name into an IP address."},
  {icon:Table2, name:"SQL", term:"INNER JOIN", text:"Return pairs of rows from two tables when the join condition is true."},
  {icon:Boxes, name:"Object-Oriented Programming", term:"Encapsulation", text:"A class can expose methods while keeping the details of its internal state private."},
];

export function Concepts() {
  const [topic, setTopic] = useState(concepts[0]);
  return (
    <>
      <h4>Concept library</h4>
      <div className="my-4 grid gap-1 lg:grid-cols-2">
        {concepts.map(({icon: Icon,name},i) => (
          <button key={name} aria-pressed={topic.name === name} onClick={() => setTopic(concepts[i])}
            className="flex items-center gap-2 rounded-lg border px-3 py-1 text-left text-sm transition-colors hover:bg-muted">
            <Icon size={17} aria-hidden="true" className="shrink-0"/>{name}
          </button>
        ))}
      </div>
      <div role="status">
        <div key={topic.name} className={styles.enter}>
          <strong>{topic.term}</strong>
          <p className="mt-1 text-sm text-muted-foreground">{topic.text}</p>
        </div>
      </div>
    </>
  );
}
