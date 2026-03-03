from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # This enables CORS so React can communicate with Flask

@app.route('/recommend', methods=['POST'])
def recommend():
    # Get the JSON data sent from React
    data = request.get_json()
    gpa = data.get('GPA')
    essay_rating = data.get('essayrating')
    lor_rating = data.get('lor')

    # Here, you would use your ML model to make a prediction
    # For now, we'll use dummy recommendations
    recommendations = [
        {"College": "Harvard University", "Fee (Rupees)": 5000000},
        {"College": "MIT", "Fee (Rupees)": 4800000},
        {"College": "Stanford University", "Fee (Rupees)": 4700000}
    ]

    return jsonify(recommendations)

if __name__ == '__main__':
    app.run(debug=True)