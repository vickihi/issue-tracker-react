import { useEffect, useState } from "react";
import { Link } from "lib/router";

type Project = {
    id: number;
    name: string;
    url: string;
}

export function Home() {
    const url = process.env.API_BASE_URL;
    const [projects, setProjects] = useState<Project[]>([]); 
    const [newProjectName, setNewProjectName] = useState("");
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editingName, setEditingName] = useState("");

    useEffect(() => {
        async function getProjects(): Promise<void> {
            const res = await fetch(`${url}/projects/`);  
            const data = await res.json();
            setProjects(data);
        }
        getProjects();   
    }, [])

    async function handleCreate(): Promise<void> {
        const res = await fetch(`${url}/projects/`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: newProjectName
            })
        })

        const data = await res.json();
        setProjects((prev) => [...prev, data]);

        setNewProjectName("");
    }

    function handleRename(id: number): void {
        fetch(`${url}/projects/${id}/`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: editingName
            })
        })

        setProjects((prev) =>
            prev.map((p) => (p.id === id ? { ...p, name: editingName } : p))
        );

        setEditingId(null);
    }

    function handleDelete(id: number): void {
        fetch(`${url}/projects/${id}/`, {
            method: "DELETE"
        })
        setProjects((prev) => prev.filter((p) => p.id !== id));
    }

    return (
        <>
            <h1>Homepage</h1>
            <div>
                <input
                    type="text"
                    value={newProjectName}               
                    onChange={(e) => setNewProjectName(e.target.value)} 
                    placeholder="Enter project name"
                />
                <button onClick={handleCreate}>
                    Create
                </button> 
            </div>

            <h2>Projects</h2>
            <ul>
                {projects.map(p => {
                    return (
                        <li key={p.id}>
                            {editingId === p.id ? (
                                <input
                                    type="text"
                                    value={editingName}
                                    onChange={(e) => setEditingName(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter") {
                                            handleRename(p.id);
                                        } 
                                    }}
                                    autoFocus
                                />
                            ) : (
                                <Link to={`/${p.id}`}>{p.name}</Link>
                            )}

                            <button 
                                onClick={() => {                         
                                    setEditingId(p.id);
                                    setEditingName(p.name);                               
                                }}
                            >
                                Edit
                            </button>
                            <button 
                                onClick={() => {handleDelete(p.id);}}
                                disabled={editingId === p.id}
                            >
                                Delete
                            </button>    
                        </li>
                    )                 
                })}
            </ul>
        </>
    ) 
}
