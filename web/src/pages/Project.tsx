import { useEffect, useState } from "react";
import { useParams } from "lib/router";
import { Nav } from "../components/Nav.tsx";

type Member = { id: number, name: string };
type Label = { id: number, name: string };
type Issue = { 
    id: number, 
    title: string, 
    description: string, 
    assignees: Array<number>, 
    labels: Array<number> 
};

export function Project() {
    const [projectName, setProjectName] = useState<string>("");
    const [members, setMembers] = useState<Member[]>([]);
    const [labels, setLabels] = useState<Label[]>([]); 
    const [issues, setIssues] = useState<Issue[]>([]);
    const { projectId } = useParams();

    useEffect(() => {
        async function getProject(): Promise<void> {
            const res = await fetch(`${process.env.API_BASE_URL}/projects/${projectId}/`);    
            const data = await res.json();
            setProjectName(data.name || "No project name");
            setMembers(data.members || []);
            setLabels(data.labels || []);
            setIssues(data.issues || []);  
        }
        getProject();   
    }, [])

    return (
        <>
            <Nav />
            <h1>Project: {projectName}</h1>
            <h2>Members:</h2>
            <ul> 
                {members.map(m => {
                    return (
                        <li key={m.id}>
                            {m.name || "No member name"}
                        </li>
                    )
                })}
            </ul>
            <h2>Labels:</h2>
            <ul>
                {labels.map(l => {
                    return (
                        <li key={l.id}>
                            {l.name || "No label name"}
                        </li>
                    )
                })}
            </ul>
            <h2>Issues:</h2>
            <ul>
                {issues.map(i => {
                    return (
                        <li key={i.id}>
                            {i.title || "No issue title"}
                        </li>
                    )
                })}
            </ul>
        </>
    ) 
}
