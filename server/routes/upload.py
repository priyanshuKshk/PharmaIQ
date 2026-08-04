from fastapi import APIRouter, UploadFile, File, HTTPException
import pandas as pd
from database.db import get_connection

router = APIRouter()

REQUIRED_COLUMNS = [
    "sale_date",
    "medicine",
    "category",
    "region",
    "units_sold",
    "unit_price"
]


@router.post("/upload")
async def upload_csv(file: UploadFile = File(...)):

    if not file.filename.endswith(".csv"):
        raise HTTPException(
            status_code=400,
            detail="Please upload a CSV file."
        )

    try:

        # Read CSV
        df = pd.read_csv(file.file)

        # Validate columns
        if set(df.columns) != set(REQUIRED_COLUMNS):
            raise HTTPException(
                status_code=400,
                detail=f"""
Invalid CSV format.

Expected columns:

{REQUIRED_COLUMNS}
"""
            )

        # Remove duplicate rows
        df.drop_duplicates(inplace=True)

        # Remove empty rows
        df.dropna(inplace=True)

        # Convert Date
        df["sale_date"] = pd.to_datetime(df["sale_date"])

        # Remove invalid values
        df = df[df["units_sold"] >= 0]
        df = df[df["unit_price"] >= 0]

        conn = get_connection()
        cursor = conn.cursor()

        # Replace old dataset
        cursor.execute("TRUNCATE TABLE sales")

        sql = """
        INSERT INTO sales
        (
            sale_date,
            medicine,
            category,
            region,
            units_sold,
            unit_price
        )
        VALUES (%s,%s,%s,%s,%s,%s)
        """

        data = [
            (
                row.sale_date.date(),
                row.medicine,
                row.category,
                row.region,
                int(row.units_sold),
                float(row.unit_price)
            )
            for row in df.itertuples(index=False)
        ]

        cursor.executemany(sql, data)

        conn.commit()

        inserted_rows = cursor.rowcount

        cursor.close()
        conn.close()

        return {
            "message": "Dataset uploaded successfully.",
            "rows_inserted": inserted_rows
        }

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )