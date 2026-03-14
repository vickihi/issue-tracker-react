import { useState } from "react";

type ProjectFormProps = {
    onCreate: (name: string) => Promise<void>
};

export function ProjectForm({ onCreate }: ProjectFormProps) {
    const [name, setName] = useState("");

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (!name.trim()) return;
        await onCreate(name);
        setName("");
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={name}
                placeholder="Enter project name"
                onChange={(e) => setName(e.target.value)}
            />
            <button type="submit">Create</button>
        </form>
    );
}
