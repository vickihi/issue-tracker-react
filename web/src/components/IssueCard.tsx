import { useEffect, useState } from "react";
import { deleteItem, updateItem } from "../api/crud";
import "../style.css";

type Member = { id: number; name: string };
type Label = { id: number; name: string };

type Issue = {
    id: number;
    title: string;
    description: string;
    assignees: number[];
    labels: number[];
};

type IssueCardProps = {
    issue: Issue;
    members: Member[];
    labels: Label[];
    onUpdate: (updated: Issue) => void;
    onDelete: (id: number) => void;
};

export function IssueCard(
    { issue, members, labels, onUpdate, onDelete }: IssueCardProps,
) {
    const url = process.env.API_BASE_URL;
    const [isEditing, setIsEditing] = useState(false);
    const [selectedAssignees, setSelectedAssignees] = useState<number[]>(
        issue.assignees,
    );
    const [selectedLabels, setSelectedLabels] = useState<number[]>(
        issue.labels,
    );

    useEffect(() => {
        setSelectedAssignees(issue.assignees);
        setSelectedLabels(issue.labels);
    }, [issue.assignees, issue.labels]);

    function toggleAssignee(id: number) {
        setSelectedAssignees(prev =>
            prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
        );
    }

    function toggleLabel(id: number) {
        setSelectedLabels(prev =>
            prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
        );
    }

    async function handleSave() {
        await updateItem(`${url}/issues/`, issue.id, {
            assignees: selectedAssignees,
            labels: selectedLabels,
        });
        onUpdate({
            ...issue,
            assignees: selectedAssignees,
            labels: selectedLabels,
        });
        setIsEditing(false);
    }

    function handleCancel() {
        setSelectedAssignees(issue.assignees);
        setSelectedLabels(issue.labels);
        setIsEditing(false);
    }

    async function handleDelete() {
        await deleteItem(`${url}/issues/`, issue.id);
        onDelete(issue.id);
    }

    const assigneeNames = members
        .filter(m => issue.assignees.includes(m.id))
        .map(m => m.name);

    const labelNames = labels
        .filter(l => issue.labels.includes(l.id))
        .map(l => l.name);

    return (
        <li className="issue-card">
            <h3 className="issue-title">{issue.title}</h3>
            <p className="issue-description">{issue.description}</p>

            {isEditing
                ? (
                    <>
                        <div className="issue-section">
                            <strong>Assignees:</strong>
                            <div className="issue-checkbox-group">
                                {members.map(m => (
                                    <label
                                        key={m.id}
                                        className="issue-checkbox"
                                    >
                                        <input
                                            type="checkbox"
                                            checked={selectedAssignees.includes(
                                                m.id,
                                            )}
                                            onChange={() =>
                                                toggleAssignee(m.id)}
                                        />
                                        {m.name}
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div className="issue-section">
                            <strong>Labels:</strong>
                            <div className="issue-checkbox-group">
                                {labels.map(l => (
                                    <label
                                        key={l.id}
                                        className="issue-checkbox"
                                    >
                                        <input
                                            type="checkbox"
                                            checked={selectedLabels.includes(
                                                l.id,
                                            )}
                                            onChange={() => toggleLabel(l.id)}
                                        />
                                        {l.name}
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div className="issue-actions">
                            <button
                                className="issue-save-button"
                                onClick={handleSave}
                            >
                                Save
                            </button>
                            <button
                                className="issue-cancel-button"
                                onClick={handleCancel}
                            >
                                Cancel
                            </button>
                            <button
                                className="issue-delete-button"
                                onClick={handleDelete}
                            >
                                Delete
                            </button>
                        </div>
                    </>
                )
                : (
                    <>
                        <div className="issue-meta">
                            <p>
                                <strong>Assignees:</strong>{" "}
                                {assigneeNames.length
                                    ? assigneeNames.join(", ")
                                    : <em>None</em>}
                            </p>
                            <p>
                                <strong>Labels:</strong> {labelNames.length
                                    ? labelNames.join(", ")
                                    : <em>None</em>}
                            </p>
                        </div>

                        <div className="issue-actions">
                            <button
                                className="issue-edit-button"
                                onClick={() => setIsEditing(true)}
                            >
                                Edit
                            </button>
                        </div>
                    </>
                )}
        </li>
    );
}
