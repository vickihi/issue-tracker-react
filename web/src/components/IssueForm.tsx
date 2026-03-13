import { useState } from "react";
import { createItem } from "../api/crud";

type Member = { id: number; name: string };
type Label = { id: number; name: string };

type IssueFormProps = {
    projectId: string;
    members: Member[];
    labels: Label[];
    onSuccess: () => void;
    onCancel: () => void;
};

export function IssueForm(
    { projectId, members, labels, onSuccess, onCancel }: IssueFormProps,
) {
    const url = process.env.API_BASE_URL;

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [selectedAssignees, setSelectedAssignees] = useState<number[]>([]);
    const [selectedLabels, setSelectedLabels] = useState<number[]>([]);

    function handleAssigneeToggle(id: number) {
        setSelectedAssignees((prev) =>
            prev.includes(id)
                ? prev.filter(memberId => memberId !== id)
                : [...prev, id]
        );
    }

    function handleLabelToggle(id: number) {
        setSelectedLabels((prev) =>
            prev.includes(id)
                ? prev.filter(labelId => labelId !== id)
                : [...prev, id]
        );
    }

    async function handleSubmit(e: React.FormEvent): Promise<void> {
        e.preventDefault();
        if (!title.trim()) return;

        await createItem(`${url}/issues/`, {
            title,
            description,
            project: parseInt(projectId),
            assignees: selectedAssignees,
            labels: selectedLabels,
        });

        setTitle("");
        setDescription("");
        setSelectedAssignees([]);
        setSelectedLabels([]);
        onSuccess();
    }

    return (
        <div className="issue-form-container">
            <h3>Create New Issue</h3>
            <form onSubmit={handleSubmit} className="issue-form">
                <div className="form-group">
                    <label>Title:</label>
                    <br />
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                        className="form-input"
                    />
                </div>

                <div className="form-group">
                    <label>Description:</label>
                    <br />
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="form-textarea"
                    />
                </div>

                <div className="form-group">
                    <label>Assignees:</label>
                    <br />
                    <div className="checkbox-group">
                        {members.map(m => (
                            <label key={m.id} className="checkbox-label">
                                <input
                                    type="checkbox"
                                    checked={selectedAssignees.includes(m.id)}
                                    onChange={() =>
                                        handleAssigneeToggle(m.id)}
                                />
                                {m.name}
                            </label>
                        ))}
                    </div>
                </div>

                <div className="form-group">
                    <label>Labels:</label>
                    <br />
                    <div className="checkbox-group">
                        {labels.map(l => (
                            <label key={l.id} className="checkbox-label">
                                <input
                                    type="checkbox"
                                    checked={selectedLabels.includes(l.id)}
                                    onChange={() =>
                                        handleLabelToggle(l.id)}
                                />
                                {l.name}
                            </label>
                        ))}
                    </div>
                </div>

                <div className="form-actions">
                    <button type="submit" className="btn-save">
                        Save Issue
                    </button>
                    <button
                        type="button"
                        onClick={onCancel}
                        className="btn-cancel"
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}
