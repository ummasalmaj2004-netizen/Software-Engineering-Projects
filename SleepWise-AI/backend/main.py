
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import joblib
import json
import pandas as pd
from pathlib import Path

# Initialize API
app = FastAPI(title="SleepWise AI API")

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# File paths
BASE_DIR = Path(__file__).resolve().parent

MODEL_PATH = BASE_DIR / "model" / "sleepwise_svm_model.joblib"
METADATA_PATH = BASE_DIR / "model" / "sleepwise_model_metadata.json"

# Load trained SVM model
model = joblib.load(MODEL_PATH)

# Load model metadata
with open(METADATA_PATH, "r") as file:
    metadata = json.load(file)

FEATURES = metadata["features"]
TARGET_LABELS = metadata["target_labels"]


@app.get("/")
def home():
    return {"message": "SleepWise AI API is running"}


@app.get("/health")
def health():
    return {
        "status": "healthy",
        "model_loaded": True
    }


@app.get("/model-info")
def model_info():
    return {
        "model_type": "SVM",
        "features": FEATURES,
        "target_labels": TARGET_LABELS
    }


@app.post("/predict")
def predict(data: dict):

    # Check required input features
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
        # Arrange inputs in the exact training order
        input_data = pd.DataFrame(
            [[data[feature] for feature in FEATURES]],
            columns=FEATURES
        )

        # Generate prediction
        prediction = model.predict(input_data)

        predicted_class = int(prediction[0])

        # Convert class number into its label
        if predicted_class >= len(TARGET_LABELS):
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
