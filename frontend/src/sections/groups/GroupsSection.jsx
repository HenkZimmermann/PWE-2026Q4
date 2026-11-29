import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createGroup, deleteGroup, getGroupById, getGroupMembershipStatus, getGroupsOverview, joinGroup, leaveGroup } from "../../api/groups";
import { createThread, getThreadFeed } from "../../api/threads";
import { useUser } from "../../context/UserProvider";
import CreateGroupDialog from "../../page/CreateGroupDialog";
import CreateThreadDialog from "../../page/CreateThreadDialog";
import FloatingActionButton from "../../page/FloatingActionButton";
import GroupCard from "../../page/GroupCard";
import ThreadCard from "../../page/ThreadCard";
import "./GroupsSection.css";

// Wieviele Threads pro ladevorgange geladen werden
const feedStep = 10;

// Haupt ansicht / Card Übersicht
function Element() {
    const [groups, setGroups] = useState(null);
    const [groupsRequest, setGroupsRequest] = useState(0);
    const [showCreateForm, setShowCreateForm] = useState(false);

    useEffect(() => {
        let active = true;

        getGroupsOverview()
            .then((groups) => {
                if (active)
                    setGroups(groups);
            })
            .catch((error) => console.error(error));

        return () => {
            active = false;
        };
    }, [groupsRequest]);

    // Neue Gruppe anlegen
    async function handleCreate(group) {
        await createGroup(group);
        setGroupsRequest((request) => request + 1);
    }

    return (
        <div className="groups-section">
            <h1>Gruppen</h1>
            {/* Keine Gruppen? */}
            {groups?.length === 0 && (<p role="status">Es gibt noch keine Gruppen</p>)}
            

            {/* Gruppen Grid */}
            <div className="groups-grid">
                {groups?.map((group) => (
                    <GroupCard key={group.id} group={group} />
                ))}
            </div>

            {/* Neue Gruppe Dialog und Button */}
            {showCreateForm && (
                <CreateGroupDialog onCreate={handleCreate} onClose={() => setShowCreateForm(false)} />
            )}
            <FloatingActionButton onClick={() => setShowCreateForm(true)} content="+" />
        </div>
    );
}

// Detail Ansicht Subroute
function GroupDetail() {
    const { groupId } = useParams();
    return <GroupDetailContent key={groupId} groupId={groupId} />;
}

function GroupDetailContent({ groupId }) {
    const { user } = useUser();
    const navigate = useNavigate();
    const [group, setGroup] = useState();
    const [isMember, setIsMember] = useState(null);
    const [threads, setThreads] = useState(null);
    const [hasMore, setHasMore] = useState(false);
    const [feedRequest, setFeedRequest] = useState({limit: feedStep});
    const [showCreateForm, setShowCreateForm] = useState(false);
    const loadedGroupId = group?.id;
    const isAdmin = user.role === "Admin";

    useEffect(() => {
        let active = true;

        // Gruppe Abfragen
        getGroupById(groupId)
            .then((group) => {
                if (active)
                    setGroup(group);
            })
            .catch((error) => {
                if (active) {
                    console.error(error);
                    setGroup(null);
                }
            });

        // Mitglied Status Abfragen
        getGroupMembershipStatus(groupId)
            .then(({ isMember }) => {
                if (active)
                    setIsMember(isMember);
            })
            .catch((error) => console.error(error));

        return () => {
            active = false;
        };
    }, [groupId]);

    // Die neuesten Threads der Gruppe laden
    useEffect(() => {
        if (loadedGroupId === undefined)
            return;

        let active = true;

        getThreadFeed(feedRequest.limit, loadedGroupId)
            .then((page) => {
                if (active) {
                    setThreads(page.threads);
                    setHasMore(page.hasMore);
                }
            })
            .catch((error) => console.error(error));

        return () => {
            active = false;
        };
    }, [loadedGroupId, feedRequest]);

    function loadMoreThreads() {
        setFeedRequest({limit: threads.length + feedStep});
    }

    // Neuen Thread erstellen und den Gruppenfeed aktualisieren
    async function handleCreate({title, content, groupId}) {
        await createThread({title, content, groupId, userId: user.id});
        setFeedRequest((request) => ({limit: request.limit}));
    }

    // Beitritt
    async function handleJoin() {
        try {
            await joinGroup(groupId);
            setIsMember(true);
        } catch (error) {
            console.error(error);
        }
    }

    // Austritt
    async function handleLeave() {
        try {
            await leaveGroup(groupId);
            setIsMember(false);
        } catch (error) {
            console.error(error);
        }
    }

    async function handleDelete() {
        if (!window.confirm(`Gruppe „${group.name}“ endgültig löschen? Alle Threads, Kommentare, Votes und Mitgliedschaften dieser Gruppe werden gelöscht.`))
            return;

        try {
            await deleteGroup(group.id);
            navigate("/groups", {replace: true});
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <div className="group-detail">
            {group && (
                <header className="group-detail-header">
                    {/* Details der Gruppe */}
                    <p className="group-detail-category">{group.category}</p>
                    <h1>{group.name}</h1>
                    {group.description && <p className="group-detail-description">{group.description}</p>}

                    {(isMember !== null || isAdmin) && (
                        <div className="group-detail-membership">
                            {isMember && <span>Du bist Mitglied</span>}
                            <div className="group-detail-actions">
                                {isMember !== null && (
                                    <button
                                        className={isMember ? "group-membership-button group-membership-button-secondary" : "group-membership-button"} type="button"
                                        onClick={isMember ? handleLeave : handleJoin}>
                                        {isMember ? "Austreten" : "Beitreten"}
                                    </button>
                                )}
                                {isAdmin && (
                                    <button className="group-delete-button" type="button" onClick={handleDelete}>Gruppe löschen</button>
                                )}
                            </div>
                        </div>
                    )}
                </header>
            )}
            {threads && (
                <section aria-label="Beiträge der Gruppe">
                    {/* Keine Beiträge? */}
                    {threads.length === 0 && (
                        <p className="group-detail-empty-feed" role="status">In dieser Gruppe gibt es noch keine Beiträge.</p>
                    )}
                    
                    {/* Beiträge Anzeigen */}
                    {threads.map((thread) => (
                        <ThreadCard key={thread.id} thread={thread} preview />
                    ))}

                    {/* Mehr Threads laden */}
                    {hasMore && (
                        <button className="group-detail-load-more" type="button" onClick={loadMoreThreads}>Weitere Beiträge laden</button>
                    )}
                </section>
            )}

            {/* Threads erstellen, nur diese Gruppe erlauben */}
            {group && showCreateForm && (
                <CreateThreadDialog groups={[group]} onCreate={handleCreate} onClose={() => setShowCreateForm(false)}/>
            )}
            {group && (
                <FloatingActionButton onClick={() => setShowCreateForm(true)} content="+" />
            )}
        </div>
    );
}

export const GroupsSection = {
    title: "Gruppen",
    icon: "🗂️",
    url: "/groups",
    subUrls: [
        { url: "/groups/:groupId", element: <GroupDetail /> }
    ],
    showInSidebar: true,
    element: <Element />
};

export default GroupsSection;
