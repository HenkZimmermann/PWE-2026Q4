from unittest.mock import Mock, call
import pytest
from src.sections.vote import vote_service

@pytest.fixture
def connection(monkeypatch):
    conn = Mock()
    monkeypatch.setattr(vote_service, "get_db_connection", lambda: conn)
    monkeypatch.setattr(vote_service, "load_sql_file", lambda filename, caller: filename)
    return conn

@pytest.mark.parametrize(("row", "expected"), [
    ((4, -1), {"score": 4, "ownVote": -1}),
    ((0, 0), {"score": 0, "ownVote": 0}),
    (None, None),
])
def test_get_thread_vote_summary(connection, row, expected):
    cursor = connection.cursor.return_value
    cursor.fetchone.return_value = row

    assert vote_service.get_vote_summary(7, 12, "thread") == expected

    cursor.execute.assert_called_once_with("sql/get_thread_vote_summary.sql", [7, 12])
    connection.commit.assert_not_called()
    connection.close.assert_called_once()

@pytest.mark.parametrize(("direction", "filename", "params"), [
    (1, "sql/set_thread_vote.sql", [7, 1, 12]),
    (-1, "sql/set_thread_vote.sql", [7, -1, 12]),
    (0, "sql/delete_vote.sql", [7, 12]),
])
def test_set_thread_vote_writes_and_reads_summary(connection, direction, filename, params):
    cursor = connection.cursor.return_value
    cursor.fetchone.return_value = (2 + direction, direction)

    assert vote_service.set_vote(7, 12, direction, "thread") == {
        "score": 2 + direction,
        "ownVote": direction,
    }

    assert cursor.execute.call_args_list == [
        call(filename, params),
        call("sql/get_thread_vote_summary.sql", [7, 12]),
    ]
    connection.commit.assert_called_once()
    connection.close.assert_called_once()
