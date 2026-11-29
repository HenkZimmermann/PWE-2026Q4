import { useEffect, useRef, useState } from "react";
import "./CreateThreadDialog.css";

// Dialog ähnlich wie Thread anlegen um Gruppe anzulegen
export default function CreateGroupDialog({onCreate, onClose}) {
    const dialogRef = useRef(null);

    useEffect(() => {
        dialogRef.current.showModal();
    }, []);

    async function handleSubmit(event) {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const name = formData.get("name").trim();
        const category = formData.get("category").trim();

        try {
            await onCreate({name, category, description: formData.get("description")});
            dialogRef.current?.close();
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <dialog ref={dialogRef} className="create-thread-dialog" aria-label="Neue Gruppe" onClose={onClose}>
            <form onSubmit={handleSubmit}>
                <h2>Neue Gruppe</h2>
                <label>
                    Gruppenname
                    <input name="name" maxLength={100} required autoFocus />
                </label>
                <label>
                    Kategorie
                    <input name="category" maxLength={100} required />
                </label>
                <label>
                    Beschreibung
                    <textarea name="description" rows={4} />
                </label>
                <div className="create-thread-dialog-actions">
                    <button type="button" onClick={() => dialogRef.current.close()}>Abbrechen</button>
                    <button type="submit">Gruppe erstellen</button>
                </div>
            </form>
        </dialog>
    );
}
