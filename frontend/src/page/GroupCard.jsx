import { Link } from "react-router-dom";
import "./GroupCard.css";

// Card Ansicht von einer Gruppe
export default function GroupCard({ group }) {
    return (
        <article className="group-card">
            {/* Gruppenname klickbar */}
            <header className="group-card-header">
                <div className="group-card-info">
                    <h2><Link to={`/groups/${group.id}`}>{group.name}</Link></h2>
                </div>
            </header>

            {/* Gruppen Statistiken */}
            <div className="group-card-stats">
                <div className="group-card-stat">
                    <strong>{group.threadCount ?? 0}</strong>
                    <span>Threads</span>
                </div>
                <div className="group-card-stat">
                    <strong>{group.memberCount ?? 0}</strong>
                    <span>Mitglieder</span>
                </div>
            </div>
        </article>
    );
}
