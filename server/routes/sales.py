from fastapi import APIRouter
from queries.sales_queries import get_sales

router = APIRouter()

@router.get("/sales")
def sales():
    return get_sales()