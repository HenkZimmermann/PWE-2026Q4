
import { Link } from "react-router-dom";
import { useState, useEffect} from "react"
import { useUser } from "../context/UserProvider";
import { getFollows, toggelFollows } from "../api/follows";
import { deleteUser } from "../api/user";
import "./UserCard.css";

// Initialien aus Benutername bilden (für Profilfoto auf Card)
function getInitials(username) {
    return username.trim().split(/\s+/)
        .slice(0, 2)
        .map(part => part[0])
        .join("")
        .toUpperCase();
}

// Zum anzeigen des Rollen Namens in der Card
function roleIdToName(role_id){
    let roleName;
    switch (Number(role_id)) {
        case 1:
            roleName = "Admin";
            break;
        case 2:
            roleName = "Moderator";
            break;
        case 3:
            roleName = "User";
            break;
    }
    return roleName
}

// Card für den jeweiligen User anlegen
export default function UserCard({ followedUser, onReload, onOpen }) {
    const { user } = useUser();
    const [isFollowing, setIsFollowing] = useState(null);
    const followsUserId = followedUser.id
    useEffect(() => {
        setIsFollowing(null);
        if (user.id == null || followsUserId == null) return;
    
        let cancelled = false;
        getFollows(user.id, followsUserId)
            .then((following) => {
                if (!cancelled) setIsFollowing(following);
            })
            .catch(console.error);
        return () => {
            cancelled = true;
        };
    }, [user.userId, followsUserId]);
    //Follow Status verädern
    async function onToggleFollows() {
        try {
            await toggelFollows(user.id, followsUserId);
            await onReload();
            setIsFollowing(await getFollows(user.id, followsUserId));
        } catch (error) {
            console.error("Follow Status konnte nicht geändert werden:", error);
        }
    }
    // Löschen von Benutzern
    async function onDelete(){
        if (!window.confirm("Möchtest du diesen nutzer dauerhaft löschen?")) {
            return;
        } 
        try {
            await deleteUser(followedUser.id);
            await onReload();
        } catch (error) {
        console.error("Nutzer konnte nicht gelöscht werden:", error);
        }
    }
    // Rendern der Buttons, fals user Mod oder Admin ist mit Funktion zum löschen
    function getButtons(){
        var isAllowedToDelete = false;
        if (user.roleId<3){
            isAllowedToDelete = true;
        }
        return(
            <>
                <button type="button" onClick={onToggleFollows}>{isFollowing?"➕":"➖"}</button>
                {isAllowedToDelete&&(<button type="button" onClick={onDelete}>🗑️</button>)}
            </>
        )
    }
    
    return (
        <article className="user-card">
            <header className="user-card-header">
                <div className="user-card-avatar">
                    {getInitials(followedUser.username)}
                </div>

                <div className="user-card-info">
                    <h2>
                        {/* Verlinung auf die User Stats */}
                        <Link to={`/users/${followedUser.id}`} onClick={onOpen}>{followedUser.username}</Link>
                    </h2>

                </div>
                <div className="user-card-role">
                    <strong>{roleIdToName(followedUser.role_id)}</strong>
                </div>                
                <div className="user-card-buttons">
                    {getButtons(user)}
                </div>
            </header>

            <div className="user-card-stats">
                <div className="user-card-stat">
                    <strong>{followedUser.threadCount ?? 0}</strong>
                    <span>Threads</span>
                </div>
                <div className="user-card-stat">
                    <strong>{followedUser.commentCount ?? 0}</strong>
                    <span>Kommentare</span>
                </div>
            </div>

            <footer className="user-card-group">
                <span>Aktivste Gruppe</span>
                <strong>{followedUser.mostActiveGroupName ?? "Keine Gruppe"}</strong>
            </footer>
        </article>
    );
}
