import os
import json
import joblib
import pandas as pd

from pathlib import Path
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from supabase import create_client, Client


# Load environment variables
BASE_DIR = Path(__file__).resolve().parent
load_dotenv(BASE_DIR / ".env")


# Initialize API
app = FastAPI(title="SleepWise AI API")


# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://sleepwiseai.vercel.app",
        "https://sleepwise-j872mloia-sally4.vercel.app",
        "https://ideal-tribble-v6x9jxr4vr4q3pv7v-3000.app.github.dev",
    ],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Supabase configuration
SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_SECRET_KEY = os.getenv("SUPABASE_SECRET_KEY")

supabase: Client | None = None

if SUPABASE_URL and SUPABASE_SECRET_KEY:
    supabase = create_client(
        SUPABASE_URL,
        SUPABASE_SECRET_KEY
    )


# File paths
MODEL_PATH = BASE_DIR / "model" / "sleepwise_svm_model.joblib"
METADATA_PATH = BASE_DIR / "model" / "sleepwise_model_metadata.json"


# Load trained SVM model
model = joblib.load(MODEL_PATH)


# Load model metadata
with open(METADATA_PATH, "r") as file:
    metadata = json.load(file)


FEATURES = metadata["features"]
TARGET_LABELS = metadata["target_labels"]
# Home endpoint
@app.get("/")
def home():
    return {
        "message": "SleepWise AI API is running"
    }


# Health check endpoint
@app.get("/health")
def health():
    return {
        "status": "healthy",
        "model_loaded": True,
        "database_connected": supabase is not None
    }


# Model information endpoint
@app.get("/model-info")
def model_info():
    return {
        "model_type": "SVM",
        "features": FEATURES,
        "target_labels": TARGET_LABELS
    }


# Generate SVM prediction
def generate_prediction(data: dict):

    missing_features = [
        feature for feature in FEATURES
        if feature not in data
    ]

    if missing_features:
        raise HTTPException(
            status_code=400,
            detail=f"Missing features: {missing_features}"
        )

    try:
        input_data = pd.DataFrame(
            [[data[feature] for feature in FEATURES]],
            columns=FEATURES
        )

        prediction = model.predict(input_data)

        predicted_class = int(prediction[0])

        if not 0 <= predicted_class < len(TARGET_LABELS):
            raise ValueError("Unknown prediction class")

        predicted_label = TARGET_LABELS[predicted_class]

        return {
            "prediction": predicted_class,
            "sleep_disorder": predicted_label,
            "model": "SVM"
        }

    except (ValueError, TypeError) as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )
        # Save assessment and prediction to Supabase
@app.post("/predict")
def predict(data: dict):

    if supabase is None:
        raise HTTPException(
            status_code=503,
            detail="Database connection is not configured."
        )

    # Support both the existing flat request and the new request structure.
    feature_data = data.get("features", data)
    assessment_data = data.get("assessment", data)

    # Generate SVM prediction
    prediction_result = generate_prediction(feature_data)

    try:
        # Save assessment responses
        assessment_response = (
            supabase.table("assessments")
            .insert({
                "assessment_data": assessment_data
            })
            .execute()
        )

        if not assessment_response.data:
            raise Exception("Assessment could not be saved.")

        assessment_id = assessment_response.data[0]["id"]

        # Save prediction linked to the assessment
        prediction_response = (
            supabase.table("predictions")
            .insert({
                "assessment_id": assessment_id,
                "prediction": prediction_result["sleep_disorder"],
                "model_name": prediction_result["model"]
            })
            .execute()
        )

        if not prediction_response.data:
            raise Exception("Prediction could not be saved.")

        return {
            **prediction_result,
            "assessment_id": assessment_id,
            "saved_to_database": True
        }

    except Exception as error:
        print("Database error:", str(error))

        raise HTTPException(
            status_code=500,
            detail="Prediction was generated, but saving to the database failed."
        )