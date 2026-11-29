import { apiBaseUrl } from "./config";
export async function getFollows(userId,  followsUserId) {
    console.log(userId)
    console.log(followsUserId)
    const response = await fetch(apiBaseUrl+"/follows/following/"+userId+"/"+followsUserId)
    if (!response.ok) {
        throw new Error("Account konnte nicht gelöscht werden (HTTP ${response.status}).");
    }
    return response.json();
}
export async function toggelFollows(userId,  followsUserId) {
    console.log(userId)
    console.log(followsUserId)
    const response = await fetch(apiBaseUrl+"/follows/toggle/"+userId+"/"+followsUserId)
    if (!response.ok) {
        throw new Error("Status konnte nicht geändert werden (HTTP ${response.status}).");
    }
    return response.json();
}