from flask import Flask, render_template

app = Flask(__name__)

# ── Rutas ──────────────────────────────────────────
@app.route("/")
def index():
    return render_template("index.html")

# ── Punto de entrada ───────────────────────────────
if __name__ == "__main__":
    app.run(debug=True)
