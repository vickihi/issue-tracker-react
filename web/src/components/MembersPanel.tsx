import { useState } from "react";
import { createItem, deleteItem, updateItem } from "../api/crud";

type Member = {
    id: number;
    name: string;
};

type MembersPanelProps = {
    projectId: string;
    members: Member[];
    setMembers: React.Dispatch<React.SetStateAction<Member[]>>;
};

export function MembersPanel(
    { projectId, members, setMembers }: MembersPanelProps,
) {
    const url = process.env.API_BASE_URL;
    const [newMemberName, setNewMemberName] = useState("");
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editingName, setEditingName] = useState("");

    async function handleCreate(): Promise<void> {
        if (!newMemberName.trim()) return;

        const data = await createItem(`${url}/members/`, {
            name: newMemberName,
            project: parseInt(projectId),
        });

        setMembers((prev) => [...prev, data]);
        setNewMemberName("");
    }

    async function handleRename(id: number): Promise<void> {
        if (!editingName.trim()) return;

        await updateItem(`${url}/members/`, id, { name: editingName });

        setMembers((prev) =>
            prev.map((m) => (m.id === id ? { ...m, name: editingName } : m))
        );
        setEditingId(null);
        setEditingName("");
    }

    async function handleDelete(id: number): Promise<void> {
        await deleteItem(`${url}/members/`, id);

        setMembers((prev) => prev.filter((m) => m.id !== id));
    }

    function handleCancel() {
        setEditingId(null);
        setEditingName("");
    }

    return (
        <div className="side-panel">
            <h2>Members</h2>
            <ul>
                {members.map(m => {
                    return (
                        <li key={m.id}>
                            {editingId === m.id
                                ? (
                                    <>
                                        <input
                                            type="text"
                                            value={editingName}
                                            onChange={(e) =>
                                                setEditingName(e.target.value)}
                                        />
                                        <button
                                            className="btn-save"
                                            onClick={() => handleRename(m.id)}
                                        >
                                            Save
                                        </button>
                                        <button
                                            className="btn-cancel"
                                            onClick={handleCancel}
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            className="btn-delete"
                                            onClick={() => handleDelete(m.id)}
                                        >
                                            Delete
                                        </button>
                                    </>
                                )
                                : (
                                    <>
                                        <span>{m.name}</span>
                                        <button
                                            className="btn-edit"
                                            onClick={() => {
                                                setEditingId(m.id);
                                                setEditingName(m.name);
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
                    value={newMemberName}
                    onChange={(e) => setNewMemberName(e.target.value)}
                    placeholder="Enter member name"
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            handleCreate();
                        }
                    }}
                />
                <button className="btn-add" onClick={handleCreate}>
                    + Add
                </button>
            </div>
        </div>
    );
}
