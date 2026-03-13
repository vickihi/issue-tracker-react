import { useParams } from "lib/router";
import { useEffect, useState } from "react";
import { getList } from "../api/crud";
import { IssueCard } from "../components/IssueCard.tsx";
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
        setIssues(
            (data.issues || []).map((issue: any) => ({
                ...issue,
                assignees: issue.assignees.map((assignee: any) =>
                    typeof assignee === "object" ? assignee.id : assignee
                ),
                labels: issue.labels.map((label: any) =>
                    typeof label === "object" ? label.id : label
                ),
            })),
        );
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
                                className="add-issue-button"
                                onClick={() => setIsAddingIssue(true)}
                            >
                                + Add Issue
                            </button>
                        )}
                    </div>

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

                    <div className="issue-filters">
                        <div className="filter-group">
                            <label htmlFor="issue-search">
                                <strong>Search by title</strong>
                            </label>
                            <input
                                id="issue-search"
                                type="text"
                                placeholder="Search issues by title..."
                                value={searchQuery}
                                onChange={e => setSearchQuery(e.target.value)}
                            />
                        </div>

                        <div className="filter-group">
                            <strong>Filter by Assignee:</strong>
                            <div className="filter-checkboxes">
                                {members.map(member => (
                                    <label key={member.id}>
                                        <input
                                            type="checkbox"
                                            checked={filterAssignees.includes(
                                                member.id,
                                            )}
                                            onChange={() =>
                                                toggleFilterAssignee(member.id)}
                                        />
                                        {member.name}
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div className="filter-group">
                            <strong>Filter by Label:</strong>
                            <div className="filter-checkboxes">
                                {labels.map(label => (
                                    <label key={label.id}>
                                        <input
                                            type="checkbox"
                                            checked={filterLabels.includes(
                                                label.id,
                                            )}
                                            onChange={() =>
                                                toggleFilterLabel(label.id)}
                                        />
                                        {label.name}
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>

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
