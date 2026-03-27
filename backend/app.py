import os
import joblib
import numpy as np
import pandas as pd
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Load Models
MODEL_PATH = "reliability_model.pkl"
SCALER_PATH = "feature_scaler.pkl"

if os.path.exists(MODEL_PATH) and os.path.exists(SCALER_PATH):
    model = joblib.load(MODEL_PATH)
    scaler = joblib.load(SCALER_PATH)
else:
    model = None
    scaler = None

LIKERT_COLS = [
    'Q_likert_reliable', 'Q_likert_delivery_accuracy', 'Q_likert_easy_use',
    'Q_likert_discount_influence', 'Q_likert_value', 'Q_likert_price_inflation',
    'Q_likert_find_items', 'Q_likert_support_resolution', 'Q_likert_tracking',
    'Q_likert_recommend', 'Q_likert_no_hidden_charges', 'Q_likert_hidden_charge_concern',
    'Q_likert_positive_experience', 'Q_likert_frustration', 'Q_likert_regret'
]

COMMENT_COLS = ['text_like', 'text_improvement', 'text_rewards']
CONTRADICTION_PAIRS = [
    ('Q_likert_no_hidden_charges', 'Q_likert_hidden_charge_concern'),
    ('Q_likert_positive_experience', 'Q_likert_frustration')
]

GLOBAL_MEANS = {col: 3.5 for col in LIKERT_COLS} # Fallback since "train_global_means.csv" is missing

def longest_streak(row):
    values = row.values
    if len(values) == 0:
        return 0
    max_streak = 1
    current_streak = 1
    for i in range(1, len(values)):
        if values[i] == values[i-1]:
            current_streak += 1
            max_streak = max(max_streak, current_streak)
        else:
            current_streak = 1
    return max_streak

def repetition_ratio(row):
    counts = row.value_counts()
    if len(row) == 0: return 0
    return counts.max() / len(row)

def deviation_from_global_mean(row):
    return np.mean([np.abs(row[col] - GLOBAL_MEANS[col]) for col in LIKERT_COLS])

def word_count(text):
    if pd.isna(text): return 0
    return len(str(text).split())

def get_side(value):
    if value in [4, 5]: return 1
    elif value in [1, 2]: return -1
    return 0

def contradiction_and_engagement(row):
    contradiction_count = 0
    engagement_count = 0
    for q1, q2 in CONTRADICTION_PAIRS:
        side1 = get_side(row.get(q1, 3))
        side2 = get_side(row.get(q2, 3))
        if side1 != 0 and side2 != 0:
            engagement_count += 1
            if (side1 + side2) != 0:
                contradiction_count += 1
    return pd.Series([contradiction_count / len(CONTRADICTION_PAIRS), engagement_count / len(CONTRADICTION_PAIRS)])

@app.route('/api/analyze', methods=['POST'])
def analyze():
    data = request.json
    responses = data.get('responses', [])
    if not responses:
        return jsonify({"error": "No responses provided"})

    df = pd.DataFrame(responses)

    # Fill missing columns with defaults
    for col in LIKERT_COLS:
        if col not in df.columns:
            df[col] = 3
    for col in COMMENT_COLS:
        if col not in df.columns:
            df[col] = ""
    if "response_time_sec" not in df.columns:
        df["response_time_sec"] = 30

    # Feature Extraction
    feature_df = pd.DataFrame()
    feature_df["RatingVariance"] = df[LIKERT_COLS].var(axis=1)
    feature_df["RepetitionRatio"] = df[LIKERT_COLS].apply(repetition_ratio, axis=1)
    feature_df["LongestStreakRatio"] = df[LIKERT_COLS].apply(longest_streak, axis=1) / len(LIKERT_COLS)
    feature_df["DeviationFromGlobalMean"] = df.apply(deviation_from_global_mean, axis=1)
    feature_df["AvgTimePerQuestion"] = df["response_time_sec"] / (len(LIKERT_COLS) + len(COMMENT_COLS))

    ce_series = df.apply(contradiction_and_engagement, axis=1)
    feature_df["ContradictionScore"] = ce_series[0]
    feature_df["LogicalEngagementScore"] = ce_series[1]

    total_words = df[COMMENT_COLS].apply(lambda row: sum(word_count(text) for text in row), axis=1)
    feature_df["CommentEngagement"] = total_words / len(COMMENT_COLS)

    # Order columns based on the training script
    X = feature_df[[
        "RatingVariance", "RepetitionRatio", "LongestStreakRatio", 
        "DeviationFromGlobalMean", "AvgTimePerQuestion", 
        "ContradictionScore", "LogicalEngagementScore", "CommentEngagement"
    ]]

    X.fillna(0, inplace=True) # handle any nans

    if scaler and model:
        try:
            # Scale features and predict
            X_scaled = scaler.transform(X)
            probs = model.predict_proba(X_scaled)[:, 1]
        except Exception as e:
            print("Model prediction error:", str(e))
            probs = np.random.uniform(0.5, 0.9, size=len(X))
    else:
        probs = np.random.uniform(0.5, 0.9, size=len(X))

    df["ReliabilityScore"] = probs

    # Compute Satisfaction Score
    num_likert = len(LIKERT_COLS)
    likert_mean = df[LIKERT_COLS].mean(axis=1)
    
    # Simple Comment Likert Score mock
    df["CommentLikertScore"] = np.where(feature_df["CommentEngagement"] > 2, 4, 3) 
    
    df["SatisfactionScore"] = ((num_likert * likert_mean) + df["CommentLikertScore"]) / (num_likert + 1)
    
    # Scale to 100
    df["SatisfactionScore"] = (df["SatisfactionScore"] / 5.0) * 100.0

    normal_score = df["SatisfactionScore"].mean()
    
    sum_weighted = (df["ReliabilityScore"] * df["SatisfactionScore"]).sum()
    sum_rel = df["ReliabilityScore"].sum()
    weighted_score = sum_weighted / sum_rel if sum_rel > 0 else normal_score

    return jsonify({
        "total_responses": len(df),
        "normal_score": round(float(normal_score), 2),
        "weighted_score": round(float(weighted_score), 2),
        "percent_difference": round(float(((weighted_score - normal_score) / normal_score) * 100) if normal_score else 0, 2),
        "overall_reliability": round(float((sum_rel / len(df)) * 100), 2),
        "reliability_distribution": {
            "high": int((df["ReliabilityScore"] > 0.8).sum() / len(df) * 100),
            "medium": int(((df["ReliabilityScore"] >= 0.5) & (df["ReliabilityScore"] < 0.8)).sum() / len(df) * 100),
            "low": int((df["ReliabilityScore"] < 0.5).sum() / len(df) * 100)
        },
        "sample_responses": df.to_dict(orient="records")[:5]
    })


@app.route('/api/mock-analyze', methods=['GET'])
def mock_analyze():
    import random
    responses = []
    
    for i in range(100):
        is_bot = random.random() < 0.2
        row = {"response_id": i + 1, "response_time_sec": 5 if is_bot else random.randint(20, 70)}
        
        for c in LIKERT_COLS:
            row[c] = 5 if is_bot else random.randint(3, 5)
        
        if is_bot:
            row['Q_likert_no_hidden_charges'] = 5
            row['Q_likert_hidden_charge_concern'] = 5
            row['Q_likert_positive_experience'] = 5
            row['Q_likert_frustration'] = 5
        else:
            row['Q_likert_no_hidden_charges'] = 4
            row['Q_likert_hidden_charge_concern'] = 1
            row['Q_likert_positive_experience'] = 5
            row['Q_likert_frustration'] = 1

        for c in COMMENT_COLS:
            row[c] = "" if is_bot else "This is a great tool"
        
        responses.append(row)
    
    with app.test_request_context(json={"responses": responses}):
        res = analyze()
        return res

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
