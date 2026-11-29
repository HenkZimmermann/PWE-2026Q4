WITH created_group AS (
    INSERT INTO groups (group_name, category, description)
    VALUES (%s, %s, %s)
    RETURNING *
), creator_membership AS (
    INSERT INTO member_of (user_id, group_id)
    SELECT %s, group_id
    FROM created_group
    RETURNING group_id
)
SELECT created_group.*
FROM created_group
JOIN creator_membership USING (group_id);
