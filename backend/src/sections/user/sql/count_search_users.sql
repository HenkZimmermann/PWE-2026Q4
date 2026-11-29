SELECT COUNT(*) AS "totalCount"
FROM users AS u
WHERE u.username ILIKE %(pattern)s;
