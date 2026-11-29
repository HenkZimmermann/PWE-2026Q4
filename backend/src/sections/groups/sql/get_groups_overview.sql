SELECT
    g.group_id AS id,
    g.group_name AS name,
    g.category,
    g.description,

    (
        SELECT COUNT(*)
        FROM threads t
        WHERE t.group_id = g.group_id
    ) AS "threadCount",

    (
        SELECT COUNT(DISTINCT m.user_id)
        FROM member_of m
        WHERE m.group_id = g.group_id
    ) AS "memberCount"

FROM groups g
ORDER BY g.group_name ASC;
