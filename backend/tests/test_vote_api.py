import pytest
from src.sections.vote import vote_routes
from src.security.jwtProvider import create_access_token

pytestmark = pytest.mark.parametrize(("path", "target"), [
    ("/threads/12/vote", "thread"),
    ("/comments/12/vote", "comment"),
])

@pytest.fixture
def auth_headers():
    token = create_access_token({"user_id": 7})
    return {"Authorization": f"Bearer {token}"}

def test_get_vote_returns_score_and_own_vote(client, monkeypatch, auth_headers, path, target):
    def get_summary(user_id, target_id, vote_target):
        assert (user_id, target_id, vote_target) == (7, 12, target)
        return {"score": 4, "ownVote": -1}

    monkeypatch.setattr(vote_routes, "get_vote_summary", get_summary)

    response = client.get(path, headers=auth_headers)

    assert response.status_code == 200
    assert response.json() == {"score": 4, "ownVote": -1}

def test_put_vote_sets_switches_and_removes_vote(client, monkeypatch, auth_headers, path, target):
    votes = {}

    def set_vote(user_id, target_id, direction, vote_target):
        assert (user_id, target_id, vote_target) == (7, 12, target)
        if direction == 0:
            votes.pop(user_id)
        else:
            votes[user_id] = direction
        return {"score": 2 + sum(votes.values()), "ownVote": votes.get(user_id, 0)}

    monkeypatch.setattr(vote_routes, "set_vote", set_vote)

    for direction, score in [(1, 3), (-1, 1), (0, 2)]:
        response = client.put(path, json={"direction": direction}, headers=auth_headers)
        assert response.status_code == 200
        assert response.json() == {"score": score, "ownVote": direction}


@pytest.mark.parametrize("direction", [-2, 2])
def test_put_vote_rejects_invalid_direction(client, monkeypatch, auth_headers, path, target, direction):
    def unexpected_write(*args):
        pytest.fail("An invalid direction must not reach the vote service")

    monkeypatch.setattr(vote_routes, "set_vote", unexpected_write)

    response = client.put(path, json={"direction": direction}, headers=auth_headers)

    assert response.status_code == 422

@pytest.mark.parametrize(("method", "body"), [("GET", None), ("PUT", {"direction": 1})])
def test_vote_requires_login(client, monkeypatch, path, target, method, body):
    def unexpected_service_call(*args):
        pytest.fail("An unauthenticated request must not reach the vote service")

    monkeypatch.setattr(vote_routes, "get_vote_summary", unexpected_service_call)
    monkeypatch.setattr(vote_routes, "set_vote", unexpected_service_call)

    response = client.request(method, path, json=body)

    assert response.status_code == 401


@pytest.mark.parametrize(("method", "body"), [("GET", None), ("PUT", {"direction": 1})])
def test_vote_returns_404_when_target_is_unavailable(client, monkeypatch, auth_headers, path, target, method, body):
    monkeypatch.setattr(vote_routes, "get_vote_summary", lambda *args: None)
    monkeypatch.setattr(vote_routes, "set_vote", lambda *args: None)

    response = client.request(method, path, json=body, headers=auth_headers)

    assert response.status_code == 404
    assert response.json() == {"detail": f"{target.capitalize()} not found"}
