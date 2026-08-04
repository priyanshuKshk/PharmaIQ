from database.db import get_connection


def get_ai_summary():

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    # Total Revenue & Units
    cursor.execute("""
        SELECT
            ROUND(SUM(units_sold * unit_price),2) AS revenue,
            SUM(units_sold) AS units
        FROM sales
    """)

    data = cursor.fetchone()

    # Top Region
    cursor.execute("""
        SELECT region
        FROM sales
        GROUP BY region
        ORDER BY SUM(units_sold * unit_price) DESC
        LIMIT 1
    """)

    region = cursor.fetchone()["region"]

    # Top Medicine
    cursor.execute("""
        SELECT medicine
        FROM sales
        GROUP BY medicine
        ORDER BY SUM(units_sold * unit_price) DESC
        LIMIT 1
    """)

    medicine = cursor.fetchone()["medicine"]

    # Top Category
    cursor.execute("""
        SELECT category
        FROM sales
        GROUP BY category
        ORDER BY SUM(units_sold * unit_price) DESC
        LIMIT 1
    """)

    category = cursor.fetchone()["category"]

    cursor.close()
    conn.close()

    return {
        "revenue": data["revenue"],
        "units": data["units"],
        "region": region,
        "medicine": medicine,
        "category": category
    }