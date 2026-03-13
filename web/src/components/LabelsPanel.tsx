import { useState } from "react";
import { createItem, deleteItem, updateItem } from "../api/crud";

type Label = {
    id: number;
    name: string;
};

type LabelsPanelProps = {
    projectId: string;
    labels: Label[];
    setLabels: React.Dispatch<React.SetStateAction<Label[]>>;
};

export function LabelsPanel(
    { projectId, labels, setLabels }: LabelsPanelProps,
) {
    const url = process.env.API_BASE_URL;
    const [newLabelName, setNewLabelName] = useState("");
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editingName, setEditingName] = useState("");

    async function handleCreate(): Promise<void> {
        if (!newLabelName.trim()) return;

        const data = await createItem(`${url}/labels/`, {
            name: newLabelName,
            project: parseInt(projectId),
        });

        setLabels((prev) => [...prev, data]);
        setNewLabelName("");
    }

    async function handleRename(id: number): Promise<void> {
        if (!editingName.trim()) return;

        await updateItem(`${url}/labels/`, id, { name: editingName });

        setLabels((prev) =>
            prev.map((l) => (l.id === id ? { ...l, name: editingName } : l))
        );
        setEditingId(null);
        setEditingName("");
    }

    async function handleDelete(id: number): Promise<void> {
        await deleteItem(`${url}/labels/`, id);

        setLabels((prev) => prev.filter((l) => l.id !== id));
    }

    function handleCancel() {
        setEditingId(null);
        setEditingName("");
    }

    return (
        <div className="side-panel">
            <h2>Labels</h2>
            <ul>
                {labels.map(l => {
                    return (
                        <li key={l.id}>
                            {editingId === l.id
                                ? (
                                    <>
                                        <input
                                            type="text"
                                            value={editingName}
                                            onChange={(e) =>
                                                setEditingName(e.target.value)}
                                        />
                                        <button
                                            onClick={() => handleRename(l.id)}
                                        >
                                            Save
                                        </button>
                                        <button onClick={handleCancel}>
                                            Cancel
                                        </button>
                                        <button
                                            onClick={() => handleDelete(l.id)}
                                        >
                                            Delete
                                        </button>
                                    </>
                                )
                                : (
                                    <>
                                        <span>{l.name}</span>
                                        <button
                                            onClick={() => {
                                                setEditingId(l.id);
                                                setEditingName(l.name);
                                            }}
                                        >
                                            Edit
                                        </button>
                                    </>
                                )}
                        </li>
                    );
                })}
            </ul>

            <div>
                <input
                    type="text"
                    value={newLabelName}
                    onChange={(e) => setNewLabelName(e.target.value)}
                    placeholder="Enter label name"
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            handleCreate();
                        }
                    }}
                />
                <button onClick={handleCreate}>
                    + Add
                </button>
            </div>
        </div>
    );
}
