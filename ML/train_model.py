from pathlib import Path

import joblib
import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, MultiLabelBinarizer


BASE_DIR = Path(__file__).resolve().parent
DATASET_PATH = BASE_DIR / "dataset.csv"
MODEL_PATH = BASE_DIR / "model.pkl"
SYMPTOM_ENCODER_PATH = BASE_DIR / "symptom_encoder.pkl"
LABEL_ENCODER_PATH = BASE_DIR / "label_encoder.pkl"


def parse_symptoms(value):
    return [symptom.strip().lower() for symptom in str(value).split(",") if symptom.strip()]


def evaluate_model(features, labels, label_encoder):
    stratify_labels = labels if pd.Series(labels).value_counts().min() >= 2 else None
    train_features, test_features, train_labels, test_labels = train_test_split(
        features,
        labels,
        test_size=0.25,
        random_state=42,
        stratify=stratify_labels,
    )

    evaluation_model = LogisticRegression(max_iter=1000, class_weight="balanced")
    evaluation_model.fit(train_features, train_labels)
    predictions = evaluation_model.predict(test_features)
    report_labels = sorted(set(test_labels) | set(predictions))

    print(f"Evaluation accuracy: {accuracy_score(test_labels, predictions):.2%}")
    print("Classification report:")
    print(
        classification_report(
            test_labels,
            predictions,
            labels=report_labels,
            target_names=label_encoder.inverse_transform(report_labels),
            zero_division=0,
        )
    )


def main():
    data = pd.read_csv(DATASET_PATH)
    if not {"symptoms", "specialization"}.issubset(data.columns):
        raise ValueError("dataset.csv must include symptoms and specialization columns")

    symptom_lists = data["symptoms"].apply(parse_symptoms)

    symptom_encoder = MultiLabelBinarizer()
    features = symptom_encoder.fit_transform(symptom_lists)

    label_encoder = LabelEncoder()
    labels = label_encoder.fit_transform(data["specialization"])

    evaluate_model(features, labels, label_encoder)

    model = LogisticRegression(max_iter=1000, class_weight="balanced")
    model.fit(features, labels)

    joblib.dump(model, MODEL_PATH)
    joblib.dump(symptom_encoder, SYMPTOM_ENCODER_PATH)
    joblib.dump(label_encoder, LABEL_ENCODER_PATH)

    print(f"Saved model: {MODEL_PATH}")
    print(f"Saved symptom encoder: {SYMPTOM_ENCODER_PATH}")
    print(f"Saved label encoder: {LABEL_ENCODER_PATH}")


if __name__ == "__main__":
    main()
