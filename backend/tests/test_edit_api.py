import pytest
from src.sections.comment import comment_routes
from src.sections.thread import thread_routes
from src.security.jwtProvider import create_access_token

@pytest.mark.parametrize(("path", "routes", "service_name", "body", "expected_fields"), [
    ("/threads/12", thread_routes, "edit_thread_by_id",
     {"title": " Titel ", "message": "Neuer Text"}, {"title": "Titel", "message": "Neuer Text"}),
    ("/comments/12", comment_routes, "edit_comment_by_id",
     {"message": "Neuer Text"}, {"message": "Neuer Text"}),
])
@pytest.mark.parametrize(("role", "result", "status_code"), [
    (3, True, 200),
    (1, True, 200),
    (3, False, 403),
    (3, None, 404),
])
def test_edit_routes_check_service_result(client, monkeypatch, path, routes, service_name, body, expected_fields, role, result, status_code):
    def edit(target_id, request, user_id, is_admin):
        assert (target_id, user_id, is_admin) == (12, 7, role == 1)
        assert request.model_dump() == expected_fields
        return result

    monkeypatch.setattr(routes, service_name, edit)
    token = create_access_token({"user_id": 7, "role": role})

    response = client.put(path, json={**body, "user_id": 99}, headers={"Authorization": f"Bearer {token}"})

    assert response.status_code == status_code


@pytest.mark.parametrize(("path", "routes", "service_name", "body"), [
    ("/threads/12", thread_routes, "edit_thread_by_id", {"title": "Titel", "message": "Neuer Text"}),
    ("/comments/12", comment_routes, "edit_comment_by_id", {"message": "Neuer Text"}),
])
def test_edit_requires_login(client, monkeypatch, path, routes, service_name, body):
    def unexpected_edit(*args):
        pytest.fail("An unauthenticated request must not reach the edit service")

    monkeypatch.setattr(routes, service_name, unexpected_edit)

    assert client.put(path, json=body).status_code == 401


@pytest.mark.parametrize(("path", "routes", "service_name", "body"), [
    ("/threads/12", thread_routes, "edit_thread_by_id", {"title": " ", "message": "Text"}),
    ("/threads/12", thread_routes, "edit_thread_by_id", {"title": "Titel", "message": " "}),
    ("/threads/12", thread_routes, "edit_thread_by_id", {"title": "a" * 256, "message": "Text"}),
    ("/comments/12", comment_routes, "edit_comment_by_id", {"message": " "}),
])
def test_edit_rejects_invalid_input(client, monkeypatch, path, routes, service_name, body):
    def unexpected_edit(*args):
        pytest.fail("An invalid request must not reach the edit service")

    monkeypatch.setattr(routes, service_name, unexpected_edit)
    token = create_access_token({"user_id": 7, "role": 3})

    response = client.put(path, json=body, headers={"Authorization": f"Bearer {token}"})

    assert response.status_code == 422
