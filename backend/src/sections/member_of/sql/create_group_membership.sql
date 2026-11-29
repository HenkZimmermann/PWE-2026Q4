WITH existing_membership AS (
    SELECT *
    FROM member_of
    WHERE user_id = %(user_id)s AND group_id = %(group_id)s
    LIMIT 1
), created_membership AS (
    INSERT INTO member_of (user_id, group_id)
    SELECT %(user_id)s, %(group_id)s
    WHERE NOT EXISTS (SELECT 1 FROM existing_membership)
    RETURNING *
)
SELECT * FROM created_membership
UNION ALL
SELECT * FROM existing_membership;
