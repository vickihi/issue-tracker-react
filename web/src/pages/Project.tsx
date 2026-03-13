import { useParams } from "lib/router";
import { useEffect, useState } from "react";
import { getList } from "../api/crud";
import { IssueCard } from "../components/IssueCard.tsx";
import { IssueFilters } from "../components/IssueFilters.tsx";
import { IssueForm } from "../components/IssueForm.tsx";
import { LabelsPanel } from "../components/LabelsPanel.tsx";
import { MembersPanel } from "../components/MembersPanel.tsx";
import { Nav } from "../components/Nav.tsx";

type Member = { id: number; name: string };
type Label = { id: number; name: string };
type Issue = {
    id: number;
    title: string;
    description: string;
    assignees: Array<number>;
    labels: Array<number>;
};

export function Project() {
    const url = process.env.API_BASE_URL;
    const [projectName, setProjectName] = useState<string>("");
    const [members, setMembers] = useState<Member[]>([]);
    const [labels, setLabels] = useState<Label[]>([]);
    const [issues, setIssues] = useState<Issue[]>([]);
    const { projectId } = useParams();
    const [isAddingIssue, setIsAddingIssue] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [filterAssignees, setFilterAssignees] = useState<number[]>([]);
    const [filterLabels, setFilterLabels] = useState<number[]>([]);

    async function fetchProjectData() {
        if (!projectId) return;
        const data = await getList(`${url}/projects/${projectId}/`);
        setProjectName(data.name || "No project name");
        setMembers(data.members || []);
        setLabels(data.labels || []);
        setIssues(data.issues || []);
    }

    useEffect(() => {
        if (projectId) {
            fetchProjectData();
        }
    }, [projectId, url]);

    function handleIssueUpdate(updated: Issue) {
        setIssues(prev =>
            prev.map(issue => issue.id === updated.id ? updated : issue)
        );
    }

    function handleIssueDelete(id: number) {
        setIssues(prev => prev.filter(issue => issue.id !== id));
    }

    function toggleFilterAssignee(id: number) {
        setFilterAssignees(prev =>
            prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
        );
    }

    function toggleFilterLabel(id: number) {
        setFilterLabels(prev =>
            prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
        );
    }

    const filteredIssues = issues.filter(issue => {
        const matchesSearch = issue.title.toLowerCase().includes(
            searchQuery.toLowerCase(),
        );
        const matchesAssignees = filterAssignees.length === 0
            || filterAssignees.every(id => issue.assignees.includes(id));
        const matchesLabels = filterLabels.length === 0
            || filterLabels.every(id => issue.labels.includes(id));
        return matchesSearch && matchesAssignees && matchesLabels;
    });

    if (!projectId) return <div>Loading...</div>;

    return (
        <>
            <Nav />
            <h1>Project: {projectName}</h1>
            <div className="project-layout">
                <div className="issues-column">
                    <div className="issues-header">
                        <h2>Issues</h2>
                        {!isAddingIssue && (
                            <button
                                className="btn-add"
                                onClick={() => setIsAddingIssue(true)}
                            >
                                + Add Issue
                            </button>
                        )}
                    </div>

                    <IssueFilters
                        members={members}
                        labels={labels}
                        searchQuery={searchQuery}
                        filterAssignees={filterAssignees}
                        filterLabels={filterLabels}
                        onSearchChange={setSearchQuery}
                        onAssigneeToggle={toggleFilterAssignee}
                        onLabelToggle={toggleFilterLabel}
                    />

                    {isAddingIssue && (
                        <IssueForm
                            projectId={projectId}
                            members={members}
                            labels={labels}
                            onSuccess={async () => {
                                setIsAddingIssue(false);
                                await fetchProjectData();
                            }}
                            onCancel={() => setIsAddingIssue(false)}
                        />
                    )}

                    <ul className="issue-list">
                        {filteredIssues.length === 0 && (
                            <p className="issue-empty">
                                No issues match your search or filters.
                            </p>
                        )}
                        {filteredIssues.map(issue => (
                            <IssueCard
                                key={issue.id}
                                issue={issue}
                                members={members}
                                labels={labels}
                                onUpdate={handleIssueUpdate}
                                onDelete={handleIssueDelete}
                            />
                        ))}
                    </ul>
                </div>

                <div className="sidebar">
                    <MembersPanel
                        projectId={projectId}
                        members={members}
                        setMembers={setMembers}
                    />
                    <LabelsPanel
                        projectId={projectId}
                        labels={labels}
                        setLabels={setLabels}
                    />
                </div>
            </div>
        </>
    );
}
