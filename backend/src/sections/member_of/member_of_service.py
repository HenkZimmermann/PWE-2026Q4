from src.utils import get_db_connection, load_sql_file

def get_group_membership_status(user_id: int, group_id: int):
    sql = load_sql_file("sql/get_group_membership_status.sql", __file__)
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute(sql, [user_id, group_id])
        membership = cursor.fetchone()
        cursor.close()
        return membership
    except Exception as e:
        print("Fehler beim Abrufen des Mitgliedsstatus: ", e)
        return False

def create_group_membership(user_id: int, group_id: int):
    sql = load_sql_file("sql/create_group_membership.sql", __file__)
    conn = get_db_connection()
    try:
        cursor = conn.cursor()
        cursor.execute(sql, {"user_id": user_id, "group_id": group_id})
        created_member = cursor.fetchone()
        conn.commit()
        cursor.close()
        return created_member
    except Exception as e:
        print("Fehler beim Erstellen des Gruppenmitglieds: ", e)
        return False
    
def delete_group_membership(user_id: int, group_id: int):
    sql = load_sql_file("sql/delete_group_membership.sql", __file__)
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute(sql, [user_id, group_id])
        conn.commit()
        cursor.close()
        return True
    except Exception as e:
        print("Fehler beim Löschen des Gruppenmitglieds: ", e)
        return False
    
def get_all_members_of_group_id(group_id: int):
    sql = load_sql_file("sql/get_all_members_of_group_id.sql", __file__)
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute(sql, [group_id])
        members = cursor.fetchall()
        cursor.close()
        return members
    except Exception as e:
        print("Fehler beim Abrufen der Gruppenmitglieder: ", e)
        return False
    
def get_memberships_from_user_id(user_id: int):
    sql = load_sql_file("sql/get_memberships_from_user_id.sql", __file__)
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute(sql, [user_id])
        memberships = cursor.fetchall()
        cursor.close()
        return memberships
    except Exception as e:
        print("Fehler beim Abrufen der Gruppenmitgliedschaften: ", e)
        return False
