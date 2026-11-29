SELECT
    t.thread_id,
    t.message,
    t.user_id,
    COALESCE(v.score, 0) AS votes,
    t.group_id,
    t.title,
    t.created_at
FROM threads AS t
LEFT JOIN (
    SELECT thread_id, SUM(direction) AS score
    FROM votes
    GROUP BY thread_id
) AS v ON v.thread_id = t.thread_id
ORDER BY votes DESC, t.thread_id;
