import { useEffect, useState } from "react";
import { Link } from "lib/router";

type Project = {
    id: number;
    name: string;
    url: string;
}

export function Home() {
    const [projects, setProjects] = useState<Project[]>([]);

    useEffect(() => {
        async function getProjects(): Promise<void> {
            const res = await fetch(`${process.env.API_BASE_URL}/projects/`);  
            const data = await res.json();
            setProjects(data);
        }
        getProjects();   
    }, [])

    return (
        <>
            <h1>Homepage</h1>
            <ul>
                {projects.map(p => {
                    return (
                        <li key={p.id}>
                            <Link to={`/${p.id}`}>{p.name || "No project name"}</Link>
                        </li>
                    )
                })}
            </ul>
        </>
    ) 
}
