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
