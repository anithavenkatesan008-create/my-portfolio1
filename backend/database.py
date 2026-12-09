
import os
import mysql.connector

def get_connection():
    try:
        conn = mysql.connector.connect(
            host=os.environ.get("DB_HOST"),
            port=int(os.environ.get("DB_PORT", "4000")),
            user=os.environ.get("DB_USER"),
            password=os.environ.get("DB_PASSWORD"),
            database=os.environ.get("DB_NAME", "portfolio_db"),
            ssl_ca=os.environ.get(
                "DB_SSL_CA",
                "/etc/secrets/isrgrootx1.pem"
            ),
            ssl_verify_cert=True,
            connection_timeout=15,
            use_pure=True
        )
        return conn

    except mysql.connector.Error as e:
        print("TiDB Connection Error:", e)
        raise
