import pytest
from src.sections.comment import comment_routes
from src.sections.thread import thread_routes
from src.security.jwtProvider import create_access_token


@pytest.mark.parametrize(("path", "routes", "service_name", "name"), [
    ("/threads/12", thread_routes, "delete_thread_by_id", "Thread"),
    ("/comments/12", comment_routes, "delete_comment_by_id", "Comment"),
])
@pytest.mark.parametrize(("role", "result", "status_code"), [
    (3, True, 200),
    (1, True, 200),
    (3, False, 403),
    (3, None, 404),
])
def test_delete_routes_check_service_result(
    client, monkeypatch, path, routes, service_name, name, role, result, status_code
):
    def delete(target_id, user_id, is_admin):
        assert (target_id, user_id, is_admin) == (12, 7, role == 1)
        if result is True and name == "Comment":
            return {"removed": True}
        return result

    monkeypatch.setattr(routes, service_name, delete)
    token = create_access_token({"user_id": 7, "role": role})

    response = client.delete(path, headers={"Authorization": f"Bearer {token}"})

    assert response.status_code == status_code
    if status_code == 200:
        assert response.json()["message"] == f"{name} deleted successfully"
    if status_code == 404:
        assert response.json() == {"detail": f"{name} not found"}


@pytest.mark.parametrize("removed", [True, False])
def test_delete_comment_reports_whether_comment_was_removed(client, monkeypatch, removed):
    monkeypatch.setattr(comment_routes, "delete_comment_by_id", lambda *args: {"removed": removed})
    token = create_access_token({"user_id": 7, "role": 3})

    response = client.delete("/comments/12", headers={"Authorization": f"Bearer {token}"})

    assert response.status_code == 200
    assert response.json() == {"message": "Comment deleted successfully", "removed": removed}


@pytest.mark.parametrize(("path", "routes", "service_name"), [
    ("/threads/12", thread_routes, "delete_thread_by_id"),
    ("/comments/12", comment_routes, "delete_comment_by_id"),
])
def test_delete_requires_login(client, monkeypatch, path, routes, service_name):
    def unexpected_delete(*args):
        pytest.fail("An unauthenticated request must not reach the delete service")

    monkeypatch.setattr(routes, service_name, unexpected_delete)

    assert client.delete(path).status_code == 401
