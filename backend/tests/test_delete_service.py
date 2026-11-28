from unittest.mock import Mock

import pytest
from src.sections.comment import comment_service
from src.sections.thread import thread_service


@pytest.fixture
def connection(monkeypatch):
    conn = Mock()
    for service in (thread_service, comment_service):
        monkeypatch.setattr(service, "get_db_connection", lambda: conn)
        monkeypatch.setattr(service, "load_sql_file", lambda filename, caller: filename)
    return conn


@pytest.mark.parametrize(("owner_id", "is_admin"), [(7, False), (8, True)])
def test_delete_thread_removes_thread_for_owner_or_admin(connection, owner_id, is_admin):
    cursor = connection.cursor.return_value
    cursor.fetchone.return_value = (owner_id,)

    assert thread_service.delete_thread_by_id(12, 7, is_admin) is True

    assert cursor.execute.call_count == 2
    cursor.execute.assert_called_with("sql/delete_thread_by_id.sql", [12])
    connection.commit.assert_called_once()
    connection.close.assert_called_once()


@pytest.mark.parametrize(("owner_id", "is_admin"), [(7, False), (8, True)])
@pytest.mark.parametrize(("reply_row", "sql_file", "removed"), [
    (None, "sql/delete_comment_by_id.sql", True),
    ((1,), "sql/mark_comment_deleted.sql", False),
])
def test_delete_comment_preserves_replies(connection, owner_id, is_admin, reply_row, sql_file, removed):
    cursor = connection.cursor.return_value
    cursor.fetchone.side_effect = [(owner_id,), reply_row]

    assert comment_service.delete_comment_by_id(12, 7, is_admin) == {"removed": removed}

    assert cursor.execute.call_count == 3
    cursor.execute.assert_called_with(sql_file, [12])
    connection.commit.assert_called_once()
    connection.close.assert_called_once()


@pytest.mark.parametrize("delete", [
    thread_service.delete_thread_by_id,
    comment_service.delete_comment_by_id,
])
@pytest.mark.parametrize(("owner_row", "expected"), [((8,), False), (None, None)])
def test_delete_skips_write_for_foreign_or_missing_content(connection, delete, owner_row, expected):
    cursor = connection.cursor.return_value
    cursor.fetchone.return_value = owner_row

    assert delete(12, 7, False) is expected

    assert cursor.execute.call_count == 1
    connection.commit.assert_not_called()
    connection.close.assert_called_once()
