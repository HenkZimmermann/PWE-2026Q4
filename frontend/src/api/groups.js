import { apiBaseUrl } from "./config";

export async function getGroups() {
    const response = await fetch(apiBaseUrl + "/groups/all");
    if (!response.ok)
        throw new Error("Gruppen konnten nicht geladen werden.");
    
    const data = await response.json();
    if (!Array.isArray(data))
        throw new Error("Gruppen konnten nicht geladen werden.");

    return data.map(([id, name]) => ({ id, name }));
}

export async function getGroupsOverview() {
    const response = await fetch(apiBaseUrl + "/groups/overview");
    if (!response.ok)
        throw new Error("Gruppen konnten nicht geladen werden.");

    const data = await response.json();
    if (!Array.isArray(data))
        throw new Error("Gruppen konnten nicht geladen werden.");

    return data;
}

export async function getGroupById(groupId) {
    const response = await fetch(apiBaseUrl + "/groups/id/" + encodeURIComponent(groupId));
    if (!response.ok)
        throw new Error("Gruppe konnte nicht geladen werden.");

    const [id, name, category, , , description] = await response.json();
    return { id, name, category, description };
}

// Im Backend wird hier der aktuelle user automatisch als Mitglied hinzugefügt
export async function createGroup({name, category, description}) {
    const token = localStorage.getItem("accessToken");
    const response = await fetch(apiBaseUrl + "/groups/create", {
        method: "POST",
        headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({group_name: name, category, description}),
    });

    if (!response.ok)
        throw new Error("Die Gruppe konnte nicht erstellt werden.");
}

export async function deleteGroup(groupId) {
    const token = localStorage.getItem("accessToken");
    const response = await fetch(apiBaseUrl + "/groups/" + encodeURIComponent(groupId), {
        method: "DELETE",
        headers: {Authorization: `Bearer ${token}`},
    });

    if (!response.ok)
        throw new Error("Die Gruppe konnte nicht gelöscht werden.");
}

export async function getGroupMembershipStatus(groupId) {
    const token = localStorage.getItem("accessToken");
    const response = await fetch(apiBaseUrl + "/member_of/status/" + encodeURIComponent(groupId), {
        headers: {Authorization: `Bearer ${token}`},
    });

    if (!response.ok)
        throw new Error("Mitgliedsstatus konnte nicht geladen werden.");

    return response.json();
}

export async function joinGroup(groupId) {
    const token = localStorage.getItem("accessToken");
    const params = new URLSearchParams({group_id: groupId});
    const response = await fetch(apiBaseUrl + "/member_of/create?" + params, {
        method: "POST",
        headers: {Authorization: `Bearer ${token}`},
    });

    if (!response.ok)
        throw new Error("Der Gruppe konnte nicht beigetreten werden.");
}

export async function leaveGroup(groupId) {
    const token = localStorage.getItem("accessToken");
    const params = new URLSearchParams({group_id: groupId});
    const response = await fetch(apiBaseUrl + "/member_of/delete?" + params, {
        method: "DELETE",
        headers: {Authorization: `Bearer ${token}`},
    });

    if (!response.ok)
        throw new Error("Die Gruppe konnte nicht verlassen werden.");
}
