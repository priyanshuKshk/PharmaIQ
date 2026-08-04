from database.db import get_connection

def get_sales():

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("""
        SELECT
            sale_date,
            medicine,
            category,
            region,
            units_sold,
            unit_price,
            ROUND(units_sold * unit_price,2) AS revenue
        FROM sales
        ORDER BY sale_date DESC
    """)

    data = cursor.fetchall()

    cursor.close()
    conn.close()

    return data