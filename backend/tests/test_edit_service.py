from unittest.mock import Mock
import pytest
from src.sections.comment import comment_service
from src.sections.comment.comment_model import EditCommentModel
from src.sections.thread import thread_service
from src.sections.thread.thread_model import EditThreadModel

@pytest.mark.parametrize(("service", "edit", "body", "sql_file", "params"), [
    (thread_service, thread_service.edit_thread_by_id, EditThreadModel(title="Titel", message="Neuer Text"),
     "sql/edit_thread_by_id.sql", ["Titel", "Neuer Text", 12]),
    (comment_service, comment_service.edit_comment_by_id, EditCommentModel(message="Neuer Text"),
     "sql/edit_comment_by_id.sql", ["Neuer Text", 12]),
])
@pytest.mark.parametrize(("owner", "is_admin", "expected"), [
    ((7,), False, True),
    ((8,), True, True),
    ((8,), False, False),
    (None, False, None),
])
def test_edit_checks_owner_and_updates_content(monkeypatch, service, edit, body, sql_file, params, owner, is_admin, expected):
    conn = Mock()
    cursor = conn.cursor.return_value
    cursor.fetchone.return_value = owner
    monkeypatch.setattr(service, "get_db_connection", lambda: conn)
    monkeypatch.setattr(service, "load_sql_file", lambda filename, caller: filename)

    assert edit(12, body, 7, is_admin) is expected

    if expected is True:
        assert cursor.execute.call_count == 2
        cursor.execute.assert_called_with(sql_file, params)
        conn.commit.assert_called_once()
    else:
        assert cursor.execute.call_count == 1
        conn.commit.assert_not_called()
    conn.close.assert_called_once()
