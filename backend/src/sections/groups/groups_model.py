from pydantic import BaseModel

class CreateGroupModel(BaseModel):
    group_name: str
    category: str
    description: str = ""

class GroupModel(BaseModel):
    group_name: str
    category: str
    members: int
    system_created: bool
    description: str 
