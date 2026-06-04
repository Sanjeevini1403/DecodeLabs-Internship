from flask import Flask, request, jsonify
import mysql.connector

app = Flask(__name__)

db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="root1234567890987654321",
    database="student_management"
)

cursor = db.cursor(dictionary=True)

# Home
@app.route('/')
def home():
    return "Student Management System Connected Successfully!"


# CREATE Student
@app.route('/students', methods=['POST'])
def add_student():
    data = request.json

    query = """
    INSERT INTO students(name, email, department)
    VALUES (%s, %s, %s)
    """

    values = (
        data['name'],
        data['email'],
        data['department']
    )

    cursor.execute(query, values)
    db.commit()

    return jsonify({"message": "Student Added Successfully"})


# READ Students
@app.route('/students', methods=['GET'])
def get_students():

    cursor.execute("SELECT * FROM students")
    students = cursor.fetchall()

    return jsonify(students)


# UPDATE Student
@app.route('/students/<int:id>', methods=['PUT'])
def update_student(id):

    data = request.json

    query = """
    UPDATE students
    SET name=%s, email=%s, department=%s
    WHERE id=%s
    """

    values = (
        data['name'],
        data['email'],
        data['department'],
        id
    )

    cursor.execute(query, values)
    db.commit()

    return jsonify({"message": "Student Updated Successfully"})


# DELETE Student
@app.route('/students/<int:id>', methods=['DELETE'])
def delete_student(id):

    query = "DELETE FROM students WHERE id=%s"

    cursor.execute(query, (id,))
    db.commit()

    return jsonify({"message": "Student Deleted Successfully"})


if __name__ == "__main__":
    app.run(debug=True)