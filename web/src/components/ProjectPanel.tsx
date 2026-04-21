import { useState } from "react";
import { Link } from "lib/router";
import { Project } from "../types/project";


type ProjectsPanelProps = {
    projects: Project[];
    onRename: (id: number, name: string) => Promise<void>;
    onDelete: (id: number) => void;
}

export function ProjectPanel({ projects, onRename, onDelete }: ProjectsPanelProps) {
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editingName, setEditingName] = useState("");

    async function handleSave(id: number) {
        if (!editingName.trim()) return;
        await onRename(id, editingName);
        setEditingId(null);
        setEditingName("");
    }

    function handleCancel() {
        setEditingId(null);
        setEditingName("");
    }

    return (
            <ul>
                {projects.map(p => (
                    <li key={p.id}>

                        {/* render logic: editingId === p.id → show input, otherwise show link */}
                        {editingId === p.id ? (
                            <>
                                <input
                                    type="text"
                                    value={editingName}
                                    onChange={(e) => setEditingName(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter") {
                                            handleSave(p.id);
                                        }
                                    }}
                                autoFocus
                                />
                                <button onClick={() => handleSave(p.id)}>Save</button>
                                <button onClick={handleCancel}>Cancel</button>
                            </>
                        ) : (
                            <Link to={`/${p.id}`}>{p.name}</Link>
                        )}

                        {/* trigger logic: click Edit → setEditingId → re-render */}
                        {editingId !== p.id && (
                            <button
                                onClick={() => {
                                    setEditingId(p.id);
                                    setEditingName(p.name);
                                }}
                            >
                                Edit
                            </button>
                        )}

                        <button onClick={() => onDelete(p.id)}>Delete</button>
                    </li>  
                                                      
                ))}
            </ul>
    ) 
}
