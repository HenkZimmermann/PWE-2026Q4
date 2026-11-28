INSERT INTO comments (thread_id, parent_comment_id, message, user_id)
VALUES (%s, %s, %s, %s) RETURNING *;
