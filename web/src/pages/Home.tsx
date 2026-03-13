import { Link } from "lib/router";
import { useEffect, useState } from "react";
import { createItem, deleteItem, getList, updateItem } from "../api/crud";

type Project = {
    id: number;
    name: string;
    url: string;
};

export function Home() {
    const url = process.env.API_BASE_URL;
    const [projects, setProjects] = useState<Project[]>([]);
    const [newProjectName, setNewProjectName] = useState("");
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editingName, setEditingName] = useState("");

    useEffect(() => {
        async function getProjects(): Promise<void> {
            const data = await getList(`${url}/projects/`);
            setProjects(data);
        }
        getProjects();
    }, []);

    async function handleCreate(): Promise<void> {
        if (!newProjectName) return;

        const data = await createItem(`${url}/projects/`, {
            name: newProjectName,
        });
        setProjects((prev) => [...prev, data]);
        setNewProjectName("");
    }

    async function handleRename(id: number): Promise<void> {
        if (!editingName) return;

        await updateItem(`${url}/projects/`, id, { name: editingName });
        setProjects((prev) =>
            prev.map((p) => (p.id === id ? { ...p, name: editingName } : p))
        );
        setEditingId(null);
        setEditingName("");
    }

    async function handleDelete(id: number): Promise<void> {
        await deleteItem(`${url}/projects/`, id);
        setProjects((prev) => prev.filter((p) => p.id !== id));
    }

    return (
        <>
            <h1>Project Tracker</h1>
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
                            {editingId === p.id
                                ? (
                                    <input
                                        type="text"
                                        value={editingName}
                                        onChange={(e) =>
                                            setEditingName(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter") {
                                                handleRename(p.id);
                                            }
                                        }}
                                        autoFocus
                                    />
                                )
                                : <Link to={`/${p.id}`}>{p.name}</Link>}

                            <button
                                onClick={() => {
                                    setEditingId(p.id);
                                    setEditingName(p.name);
                                }}
                            >
                                Edit
                            </button>
                            <button
                                onClick={() => {
                                    handleDelete(p.id);
                                }}
                                disabled={editingId === p.id}
                            >
                                Delete
                            </button>
                        </li>
                    );
                })}
            </ul>
        </>
    );
}
