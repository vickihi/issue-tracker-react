type Member = { id: number; name: string };
type Label = { id: number; name: string };

type IssueFiltersProps = {
    members: Member[];
    labels: Label[];
    searchQuery: string;
    filterAssignees: number[];
    filterLabels: number[];
    onSearchChange: (query: string) => void;
    onAssigneeToggle: (id: number) => void;
    onLabelToggle: (id: number) => void;
};

export function IssueFilters({
    members,
    labels,
    searchQuery,
    filterAssignees,
    filterLabels,
    onSearchChange,
    onAssigneeToggle,
    onLabelToggle,
}: IssueFiltersProps) {
    return (
        <div className="issue-filters">
            <div className="filter-group">
                <label htmlFor="issue-search">
                    <strong>Search Issues</strong>
                </label>
                <input
                    id="issue-search"
                    type="text"
                    placeholder="Search issues by title..."
                    value={searchQuery}
                    onChange={e => onSearchChange(e.target.value)}
                />
            </div>

            <div className="filter-group">
                <strong>Filter by Assignee:</strong>
                <div className="filter-checkboxes">
                    {members.map(m => (
                        <label key={m.id}>
                            <input
                                type="checkbox"
                                checked={filterAssignees.includes(m.id)}
                                onChange={() => onAssigneeToggle(m.id)}
                            />
                            {m.name}
                        </label>
                    ))}
                </div>
            </div>

            <div className="filter-group">
                <strong>Filter by Label:</strong>
                <div className="filter-checkboxes">
                    {labels.map(l => (
                        <label key={l.id}>
                            <input
                                type="checkbox"
                                checked={filterLabels.includes(l.id)}
                                onChange={() => onLabelToggle(l.id)}
                            />
                            {l.name}
                        </label>
                    ))}
                </div>
            </div>
        </div>
    );
}
