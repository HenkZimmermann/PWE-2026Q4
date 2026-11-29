SELECT
    t.thread_id AS id,
    t.title,
    t.message AS content,
    t.created_at AS "publishedAt",
    t.user_id AS "authorId",
    u.username AS "authorName",
    g.group_name AS "groupName",
    COALESCE(c.comment_count, 0) AS "commentCount"
FROM threads AS t
JOIN users AS u ON u.user_id = t.user_id
JOIN groups AS g ON g.group_id = t.group_id
LEFT JOIN (
    SELECT thread_id, COUNT(*) AS comment_count
    FROM comments
    GROUP BY thread_id
) AS c ON c.thread_id = t.thread_id
WHERE (%(group_id)s::integer IS NULL OR t.group_id = %(group_id)s)
    AND (t.title ILIKE %(pattern)s OR t.message ILIKE %(pattern)s)
ORDER BY t.created_at DESC NULLS LAST, t.thread_id DESC
LIMIT %(limit)s;
