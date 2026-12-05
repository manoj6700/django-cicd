from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "AI Scholars Backend Connected Successfully!"
    })


@app.route("/health", methods=["GET"])
def health():
    return jsonify({
        "status": "healthy"
    })


@app.route("/ask", methods=["POST"])
def ask_ai():

    data = request.get_json(silent=True) or {}

    question = data.get("question", "").strip()

    if not question:
        return jsonify({
            "error": "Please enter a question"
        }), 400

    # Demo response. Connect an AI API here for real AI answers.
    answer = (
        f"You asked: {question}. "
        "Welcome to AI Scholars! Connect an AI model "
        "to generate intelligent learning answers."
    )

    return jsonify({
        "question": question,
        "answer": answer
    })


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
