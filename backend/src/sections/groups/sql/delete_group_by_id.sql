UPDATE comments AS reply
SET parent_comment_id = NULL
FROM comments AS parent
JOIN threads AS parent_thread ON parent_thread.thread_id = parent.thread_id
WHERE reply.parent_comment_id = parent.comment_id
  AND parent_thread.group_id = %(group_id)s
  AND reply.thread_id NOT IN (SELECT thread_id FROM threads WHERE group_id = %(group_id)s);

DELETE FROM member_of WHERE group_id = %(group_id)s;
DELETE FROM threads WHERE group_id = %(group_id)s;
DELETE FROM groups WHERE group_id = %(group_id)s RETURNING group_id;
