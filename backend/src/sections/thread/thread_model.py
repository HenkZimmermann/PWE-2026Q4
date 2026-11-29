from pydantic import BaseModel

class CreateThreadModel(BaseModel):
    message: str
    user_id: int
    group_id: int
    title: str

class EditThreadModel(BaseModel):
    title: str
    message: str
