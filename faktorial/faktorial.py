from flask import Flask, jsonify

app = Flask(__name__)

@app.route("/")
def home():
    return "Faktorial API is running"

@app.route("/factorial/<int:n>")
def factorial(n):
    result = 1
    for i in range(1, n + 1):
        result *= i
    return jsonify({
        "number": n,
        "digits": len(str(result))
    })

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
