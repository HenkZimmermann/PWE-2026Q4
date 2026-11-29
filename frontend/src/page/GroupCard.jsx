import "./UserCard.css";

// Card Ansicht von einer Gruppe
export default function GroupCard({ group }) {
    return (
        <article className="user-card">
            <header className="user-card-header">
                <div className="user-card-info">
                    <h2>{group.name}</h2>
                </div>
            </header>

            <div className="user-card-stats">
                <div className="user-card-stat">
                    <strong>{group.threadCount ?? 0}</strong>
                    <span>Threads</span>
                </div>
                <div className="user-card-stat">
                    <strong>{group.memberCount ?? 0}</strong>
                    <span>Mitglieder</span>
                </div>
            </div>
        </article>
    );
}
