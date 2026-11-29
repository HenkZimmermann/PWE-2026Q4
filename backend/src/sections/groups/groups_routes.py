from fastapi import APIRouter, Depends, HTTPException, status
from src.security.jwtProvider import get_current_user
from src.sections.groups.groups_model import *
from src.sections.groups.groups_service import *
router = APIRouter()

@router.post("/groups/create")
def create_group_route(request: CreateGroupModel, current_user: dict = Depends(get_current_user)):
    request.group_name = request.group_name.strip()
    request.category = request.category.strip()

    try:
        group = create_group(request, current_user["user_id"])
        if not group:
            raise ValueError("Group could not be created")
        return group
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))
    
@router.delete("/groups/{group_id}")
def delete_group_route(group_id: int, current_user: dict = Depends(get_current_user)):
    if current_user["role"] != 1: # 1 = Admin
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Only admins can delete groups")

    try:
        result = delete_group_by_id(group_id)
    except Exception:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Group could not be deleted")

    if result is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Group not found")
    return {"message": "Group deleted successfully"}
    
@router.put("/groups/{group_id}")
def edit_group_route(group_id: int, request: GroupModel):
    try:
        result = edit_group_by_id(group_id, request)
        if not result:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Group not found")
        return {"message": "Group updated successfully"}
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))
    
@router.get("/groups/category/{category}")
def get_groups_by_category_route(category: str):
    try:
        groups = get_all_groups_by_Category(category)
        return groups
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))
    
@router.get("/groups/members")
def get_groups_by_members_route():
    try:
        groups = get_all_groups_order_by_members()
        return groups
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))
    
@router.get("/groups/all")
def get_all_groups_route():
    try:
        groups = get_all_groups()
        return groups
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))
    
@router.get("/groups/overview")
def get_groups_overview_route():
    try:
        groups = get_groups_overview()
        if groups is False:
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Group overview could not be loaded")
        return groups
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))

@router.get("/groups/id/{group_id}")
def get_group_by_id_route(group_id: int):
    try:
        group = get_group_by_id(group_id)
        if not group:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Group not found")
        return group
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))
    
@router.get("/groups/name/{group_name}")
def get_group_by_name_route(group_name: str):
    try:
        group = get_group_by_name(group_name)
        if not group:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Group not found")
        return group
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))
