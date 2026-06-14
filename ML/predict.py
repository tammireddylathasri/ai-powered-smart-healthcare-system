import pickle
import sys
from pathlib import Path


BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "model.pkl"
VECTORIZER_PATH = BASE_DIR / "vectorizer.pkl"
ENCODER_PATH = BASE_DIR / "encoder.pkl"


def main():
    if len(sys.argv) < 2 or not sys.argv[1].strip():
        print("General Physician")
        return

    symptoms = sys.argv[1].strip()

    with open(MODEL_PATH, "rb") as model_file:
        model = pickle.load(model_file)
    with open(VECTORIZER_PATH, "rb") as vectorizer_file:
        vectorizer = pickle.load(vectorizer_file)
    with open(ENCODER_PATH, "rb") as encoder_file:
        encoder = pickle.load(encoder_file)

    features = vectorizer.transform([symptoms])
    prediction = model.predict(features)
    specialization = encoder.inverse_transform(prediction)[0]
    print(specialization)


if __name__ == "__main__":
    main()
