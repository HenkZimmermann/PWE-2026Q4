import { useEffect, useState } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { getGroups } from "../../api/groups";
import { searchThreads } from "../../api/threads";
import { searchUsers } from "../../api/user";
import ThreadCard from "../../page/ThreadCard";
import UserCard from "../../page/UserCard";
import "./SearchSection.css";

// Anzahl zusätzlicher Treffer pro Ladevorgang
const pageSize = 10;

// Die letzten Suchen merken. Dadurch können wir beim zurückkehren wieder auf die Scrollposition zurück
const searchHistory = new Map();

function Element() {
    const {key} = useLocation();
    const [params, setParams] = useSearchParams();
    const [groups, setGroups] = useState([]);

    // Gruppen laden aus Backend
    useEffect(() => {
        getGroups()
            .then(setGroups)
            .catch((error) => console.error(error));
    }, []);

    return (
        <Search
            key={key}
            historyKey={key}
            searchTerm={(params.get("q") || "").trim()}
            searchType={params.get("type") === "users" ? "users" : "threads"}
            searchGroupId={params.get("group_id") || ""}
            groups={groups}
            onSearch={setParams}
        />
    );
}

function Search({historyKey, searchTerm, searchType, searchGroupId, groups, onSearch}) {
    const [term, setTerm] = useState(searchTerm);
    const [type, setType] = useState(searchType);
    const [groupId, setGroupId] = useState(searchGroupId);
    const [results, setResults] = useState(null);
    const [request, setRequest] = useState(() => searchHistory.get(historyKey) ?? {limit: pageSize});
    const items = searchType === "users" ? results?.users : results?.threads;

    // Suche aus der URL laden, z.B. wenn wir über Bookmark oder "zurück" auf die Seite kommen
    // Parameter werden aus übergeordnetem Element() übergeben
    useEffect(() => {
        if (!searchTerm)
            return;

        let active = true;
        const search = searchType === "users" ? searchUsers(searchTerm, request.limit) : searchThreads(searchTerm, searchGroupId, request.limit);
        search
            .then((page) => {
                if (active)
                    setResults(page);
            })
            .catch((error) => console.error(error));

        return () => {
            active = false;
        };
    }, [searchTerm, searchType, searchGroupId, request]);

    // Erst scrollen, wenn die Treffer wieder angezeigt werden
    useEffect(() => {
        if (results && request.scrollY !== undefined)
            window.scrollTo(0, request.scrollY);
    }, [results, request]);

    // Position beim Öffnen eines Treffers merken
    function rememberSearch() {
        searchHistory.set(historyKey, {
            limit: items.length,
            scrollY: window.scrollY
        });
    }

    function reloadResults() {
        setRequest(({limit}) => ({limit}));
    }

    // Callback für den Button
    function handleSearch(event) {
        event.preventDefault();

        // Haben wir überhaupt Inhalt in der Query?
        const query = term.trim();
        if (!query)
            return;

        const params = {q: query};
        if (type === "users")
            params.type = type;
        else if (groupId)
            params.group_id = groupId;
        onSearch(params);
    }

    return (
        <div className="search-section">
            <h1>Suche</h1>
            <form className="search-form" onSubmit={handleSearch}>
                <label>
                    Suchbegriff
                    <input type="search" value={term} onChange={(event) => setTerm(event.target.value)} required/>
                </label>

                <label>
                    Suchen nach
                    <select value={type} onChange={(event) => setType(event.target.value)}>
                        <option value="threads">Threads</option>
                        <option value="users">Benutzer</option>
                    </select>
                </label>
                {type === "threads" && (
                    <label>
                        Gruppe
                        <select value={groupId} onChange={(event) => setGroupId(event.target.value)}>
                            <option value="">Alle Gruppen</option>
                            {groups.map((group) => (
                                <option key={group.id} value={group.id}>{group.name}</option>
                            ))}
                        </select>
                    </label>
                )}
                <button type="submit">Suchen</button>
            </form>

            {/* Anzahl Ergebnisse */}
            {results && <p role="status">{results.totalCount} Treffer</p>}

            {searchType === "users" ? (
                <div className="search-user-results">
                    {items?.map((user) => (
                        <UserCard key={user.id} followedUser={user} onReload={reloadResults} onOpen={rememberSearch} />
                    ))}
                </div>
            ) : (
                items?.map((thread) => (
                    <ThreadCard key={thread.id} thread={thread} preview searchTerm={searchTerm} onOpen={rememberSearch} />
                ))
            )}

            {results?.hasMore && (
                <button type="button" onClick={() => setRequest({limit: items.length + pageSize})}>
                    {searchType === "users" ? "Weitere Benutzer laden" : "Weitere Beiträge laden"}
                </button>
            )}
        </div>
    );
}

export const SearchSection = {
    title: "Suche",
    icon: "🔎",
    url: "/search",
    subUrls: [
        /*{
        url: "...",
        element: <... />
        }*/
    ],
    showInSidebar: true,
    element: <Element />,
};

export default SearchSection;
