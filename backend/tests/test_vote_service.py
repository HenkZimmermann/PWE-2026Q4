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
@pytest.mark.parametrize("target", ["thread", "comment"])
def test_get_vote_summary(connection, row, expected, target):
    cursor = connection.cursor.return_value
    cursor.fetchone.return_value = row

    assert vote_service.get_vote_summary(7, 12, target) == expected

    cursor.execute.assert_called_once_with(f"sql/get_{target}_vote_summary.sql", [7, 12])
    connection.commit.assert_not_called()
    connection.close.assert_called_once()

@pytest.mark.parametrize(("target", "direction", "filename", "params"), [
    ("thread", 1, "sql/set_thread_vote.sql", [7, 1, 12]),
    ("thread", -1, "sql/set_thread_vote.sql", [7, -1, 12]),
    ("thread", 0, "sql/delete_vote.sql", [7, 12]),
    ("comment", 1, "sql/set_comment_vote.sql", [7, 1, 12]),
    ("comment", -1, "sql/set_comment_vote.sql", [7, -1, 12]),
    ("comment", 0, "sql/delete_comment_vote.sql", [7, 12]),
])
def test_set_vote_writes_and_reads_summary(connection, target, direction, filename, params):
    cursor = connection.cursor.return_value
    cursor.fetchone.return_value = (2 + direction, direction)

    assert vote_service.set_vote(7, 12, direction, target) == {
        "score": 2 + direction,
        "ownVote": direction,
    }

    assert cursor.execute.call_args_list == [
        call(filename, params),
        call(f"sql/get_{target}_vote_summary.sql", [7, 12]),
    ]
    connection.commit.assert_called_once()
    connection.close.assert_called_once()
