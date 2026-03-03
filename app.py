from flask import Flask, request, render_template
import pandas as pd
import numpy as np
import pickle

# Load your trained model and encoder
model = pickle.load(open('model.pkl', 'rb'))
le_college = pickle.load(open('le_college.pkl', 'rb'))
df = pd.read_csv('us_colleage_admission_data_with_price_and_college.csv')  # Ensure filename matches your saved CSV

def recommend_colleges(GPA, essayrating, lor):
    # Prepare model input
    X_input = np.array([[float(GPA), float(essayrating), float(lor)]])
    # Predict college probabilities
    probs = model.predict_proba(X_input)[0]
    top_indices = probs.argsort()[-3:][::-1]  # Top 3 colleges
    results = []
    for idx in top_indices:
        college_name = le_college.inverse_transform([idx])[0]
        college_fee = df[df['college'] == college_name]['price'].iloc[0]
        results.append({
            'College': college_name,
            'Fee (Rupees)': int(college_fee)
        })
    return results

app = Flask(__name__)

@app.route('/', methods=['GET', 'POST'])
def home():
    if request.method == 'POST':
        GPA = request.form['GPA']
        essayrating = request.form['essayrating']
        lor = request.form['lor']
        results = recommend_colleges(GPA, essayrating, lor)
        return render_template('result.html', results=results)
    return render_template('form.html')

if __name__ == '__main__':
    app.run(debug=True)
