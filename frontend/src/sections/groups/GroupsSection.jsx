import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getGroupById, getGroupsOverview } from "../../api/groups";
import GroupCard from "../../page/GroupCard";
import "./GroupsSection.css";

function Element() {
    const [groups, setGroups] = useState(null);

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
    }, []);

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
        </div>
    );
}

function GroupDetail() {
    const { groupId } = useParams();
    const [group, setGroup] = useState();

    useEffect(() => {
        let active = true;
        setGroup(undefined);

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

        return () => {
            active = false;
        };
    }, [groupId]);

    return (
        <div className="groups-section">
            {group && (
                <div>
                    <h1>{group.name}</h1>
                    <p>{group.category}</p>
                    {group.description && <p>{group.description}</p>}
                </div>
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
