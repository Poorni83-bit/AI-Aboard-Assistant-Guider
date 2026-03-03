import pandas as pd
import numpy as np

# Load your existing dataset
df = pd.read_csv('admissiondata.csv')

# Sample list of college/university names
college_names = [
    'ABC University',
    'XYZ College',
    'LMN Institute',
    'PQR University',
    'DEF College'
]

# Assign college names cyclically to the dataframe rows
df['college'] = [college_names[i % len(college_names)] for i in range(len(df))]

# Optional: Check the first few rows to confirm
print(df[['college']].head())

# Save the updated DataFrame back to CSV (overwrite the original or save as new file)
df.to_csv('admissiondata.csv', index=False)  # overwrites original

# Or save as a new file (recommended to keep original intact)
# df.to_csv('us_colleage_admission_data_with_college.csv', index=False)

print("Added 'college' column and saved the updated CSV file.")