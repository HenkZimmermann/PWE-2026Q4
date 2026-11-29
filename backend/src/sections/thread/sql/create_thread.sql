INSERT INTO threads (message, user_id, group_id, title)
VALUES (%s, %s, %s, %s) RETURNING *;
