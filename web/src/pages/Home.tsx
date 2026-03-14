import { Link } from "lib/router";
import { useEffect, useState } from "react";
import { ProjectForm } from "../components/ProjectForm";
import { ProjectPanel } from "../components/ProjectPanel";
import { getList, createItem, updateItem, deleteItem } from "../api/crud";
import { Project } from "../types/project";


export function Home() {
    const url = process.env.API_BASE_URL;
    const [projects, setProjects] = useState<Project[]>([]); 

    useEffect(() => {
        async function getProjects(): Promise<void> {
            const data = await getList(`${url}/projects/`);
            setProjects(data);
        }
        getProjects();
    }, []);

    async function handleCreate(name: string): Promise<void> {
        if (!name.trim()) return;

        const data = await createItem(`${url}/projects/`, { name: name });
        setProjects((prev) => [...prev, data]);
    }

    async function handleRename(id: number, name: string): Promise<void> {
        if (!name.trim()) return;

        await updateItem(`${url}/projects/`, id, { name: name });
        setProjects((prev) =>
            prev.map((p) => (p.id === id ? { ...p, name: name } : p))
        );
    }

    async function handleDelete(id: number): Promise<void> {
        await deleteItem(`${url}/projects/`, id);
        setProjects((prev) => prev.filter((p) => p.id !== id));
    }

    return (
        <>
            <h1>Homepage</h1>
            <ProjectForm onCreate={handleCreate} />

            <h2>Projects</h2>
            <ProjectPanel 
                projects={projects} 
                onRename={handleRename} 
                onDelete={handleDelete} 
            />
        </>
    );
}
