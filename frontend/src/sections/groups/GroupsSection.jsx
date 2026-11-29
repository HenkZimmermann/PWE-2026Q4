import { useEffect, useState } from "react";
import { getGroupsOverview } from "../../api/groups";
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

export const GroupsSection = {
    title: "Gruppen",
    icon: "🗂️",
    url: "/groups",
    subUrls: [
        /*{
        url: "...",
        element: <... />
        }*/
    ],
    showInSidebar: true,
    element: <Element />
};

export default GroupsSection;
