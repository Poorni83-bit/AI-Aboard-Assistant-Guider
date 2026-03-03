import pandas as pd
import numpy as np
from sklearn.preprocessing import LabelEncoder
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.impute import SimpleImputer
import pickle

# Load data
df = pd.read_csv('admissiondata.csv')

# Add synthetic college labels
college_names = ['ABC University', 'XYZ College', 'LMN Institute', 'PQR University', 'DEF College']
df['college'] = [college_names[i % len(college_names)] for i in range(len(df))]

# Add random price column
np.random.seed(42)
df['price'] = np.random.randint(200000, 500001, size=len(df))

# Label encode college column
le_college = LabelEncoder()
df['college_code'] = le_college.fit_transform(df['college'])

# Features: exact columns as in your data
feature_cols = ['GPA', 'essayrating', 'lor']

# Ensure numeric; impute missing as needed
df[feature_cols] = df[feature_cols].apply(pd.to_numeric, errors='coerce')
imputer = SimpleImputer(strategy='mean')
df[feature_cols] = imputer.fit_transform(df[feature_cols])

X = df[feature_cols]
y = df['college_code']

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

with open('model.pkl', 'wb') as f:
    pickle.dump(model, f)
with open('le_college.pkl', 'wb') as f:
    pickle.dump(le_college, f)

df.to_csv('us_colleage_admission_data_with_price_and_college.csv', index=False)
print("Training completed and files saved.")