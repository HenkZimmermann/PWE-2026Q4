SELECT EXISTS (
    SELECT 1
    FROM member_of
    WHERE user_id = %s AND group_id = %s
);
