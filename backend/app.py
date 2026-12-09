
from flask import Flask, jsonify, request
from flask_cors import CORS
from database import get_connection

app = Flask(__name__)
CORS(app)


@app.route("/")
def home():
    return "Portfolio Backend is Running!"


# GET ALL PROJECTS
@app.route("/api/projects", methods=["GET"])
def get_projects():
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    try:
        cursor.execute("SELECT * FROM projects")
        projects = cursor.fetchall()
        return jsonify(projects)
    finally:
        cursor.close()
        conn.close()


# GET PROJECT DETAILS
@app.route("/api/projects/<int:project_id>", methods=["GET"])
def get_project(project_id):
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    try:
        cursor.execute(
            "SELECT * FROM projects WHERE project_id = %s",
            (project_id,)
        )

        project = cursor.fetchone()

        if project is None:
            return jsonify({"error": "Project not found"}), 404

        return jsonify(project)
    finally:
        cursor.close()
        conn.close()


# SAVE CONTACT MESSAGE
@app.route("/api/contact", methods=["POST"])
def save_contact():
    conn = None
    cursor = None

    try:
        data = request.get_json()

        if not data:
            return jsonify({"error": "Invalid request"}), 400

        name = data.get("name")
        email = data.get("email")
        subject = data.get("subject", "")
        message = data.get("message")

        if not name or not email or not message:
            return jsonify({
                "error": "Please fill all required fields"
            }), 400

        conn = get_connection()
        cursor = conn.cursor()

        query = """
            INSERT INTO contact_messages
            (name, email, subject, message)
            VALUES (%s, %s, %s, %s)
        """

        cursor.execute(query, (name, email, subject, message))
        conn.commit()

        return jsonify({
            "message": "Message sent successfully!"
        }), 201

    except Exception as e:
        return jsonify({"error": str(e)}), 500

    finally:
        if cursor:
            cursor.close()
        if conn:
            conn.close()


if __name__ == "__main__":
    app.run(debug=True)
