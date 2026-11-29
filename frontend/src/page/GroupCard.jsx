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
        </article>
    );
}
