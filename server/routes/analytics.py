from fastapi import APIRouter
from queries.analytics_queries import (
    get_summary,
    get_monthly_sales,
    get_region_sales,
    get_medicine_sales
)

router = APIRouter()


@router.get("/analytics")
def analytics():

    return {

        "summary": get_summary(),

        "monthly_sales": get_monthly_sales(),

        "region_sales": get_region_sales(),

        "medicine_sales": get_medicine_sales()

    }