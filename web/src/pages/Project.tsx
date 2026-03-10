import { useEffect, useState } from "react";
import { useParams } from "lib/router";
import { Nav } from "../components/Nav.tsx";
import { MembersPanel } from "../components/MembersPanel.tsx";
import { LabelsPanel } from "../components/LabelsPanel.tsx";
import { IssueForm } from "../components/IssueForm.tsx";
import { getList } from "../api/crud";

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
    const url = process.env.API_BASE_URL;
    const [projectName, setProjectName] = useState<string>("");
    const [members, setMembers] = useState<Member[]>([]);
    const [labels, setLabels] = useState<Label[]>([]); 
    const [issues, setIssues] = useState<Issue[]>([]);
    const { projectId } = useParams();
    const [isAddingIssue, setIsAddingIssue] = useState(false);

    async function fetchProjectData() {
        if (!projectId) return;
        const data = await getList(`${url}/projects/${projectId}/`);
        setProjectName(data.name || "No project name");
        setMembers(data.members || []);
        setLabels(data.labels || []);
        setIssues(data.issues || []);  
    }

    useEffect(() => {
        async function getProject(): Promise<void> {
            const data = await getList(`${url}/projects/${projectId}/`);
            setProjectName(data.name || "No project name");
            setMembers(data.members || []);
            setLabels(data.labels || []);
            setIssues(data.issues || []);  
        }
        if (projectId) {
            getProject();   
        }
    }, [projectId, url]);

    if (!projectId) return <div>Loading...</div>;

    return (
        <>
            <Nav />
            <h1>Project: {projectName}</h1>
                <div style={{ flex: 2 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <h2>Issues:</h2>
                        {!isAddingIssue && (
                            <button onClick={() => setIsAddingIssue(true)}>+ Add Issue</button>
                        )}
                    </div>

                    {isAddingIssue && (
                        <IssueForm 
                            projectId={projectId}
                            members={members}
                            labels={labels}
                            onSuccess={() => {
                                setIsAddingIssue(false);
                                fetchProjectData();
                            }}
                            onCancel={() => setIsAddingIssue(false)}
                        />
                    )}

                    <ul>
                        {issues.map(i => {
                            return (
                                <li key={i.id}>
                                    {i.title || "No issue title"}
                                </li>
                            )
                        })}
                    </ul>
                </div>
            <div>
                <MembersPanel projectId={projectId} members={members} setMembers={setMembers} />
                <LabelsPanel projectId={projectId} labels={labels} setLabels={setLabels} />
            </div>
        </>
    ) 
}
