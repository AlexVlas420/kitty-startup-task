import requests
from flask import Flask

app = Flask(__name__)


@app.route("/cat_get")
def hello_world():
    try:
        resp = requests.get(
            "https://api.thecatapi.com/v1/images/search",
            timeout=10,
        )
        resp.raise_for_status()
        cat_json = resp.json()
    except Exception:
        return "", 502

    if cat_json:
        return cat_json[0].get("url", "")
    return ""


if __name__ == "__main__":
    app.run(debug=False, host="0.0.0.0", port=3000)
