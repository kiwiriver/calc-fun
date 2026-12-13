# 🎨 Pre-Calculus Cartoon Lab

An interactive Streamlit app for learning five high-school Pre-Calculus ideas:

- **Functions:** use Function Bot to change inputs, multipliers, and constants.
- **Graphs:** explore how slope and y-intercept change a line.
- **Trigonometry:** rotate a right triangle and see sine, cosine, and tangent update.
- **Polynomials:** compare linear, quadratic, cubic, and quartic graph shapes.
- **Limits:** move an input toward a target and watch the output approach a value.

The app includes interactive sliders, Plotly graphs, explanations, and a five-question checkpoint quiz.

## Run locally

Create and activate a virtual environment:

```bash
python -m venv .venv
```

Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

macOS/Linux:

```bash
source .venv/bin/activate
```

Install dependencies and launch:

```bash
pip install -r requirements.txt
streamlit run app.py
```

## Deploy on Streamlit Community Cloud

1. Open [Streamlit Community Cloud](https://share.streamlit.io/).
2. Sign in with GitHub and choose **Create app**.
3. Select the `laundrybasketlid/calc-fun` repository and the `main` branch.
4. Set the main file path to `app.py`.
5. Select **Deploy**.

Streamlit installs the packages listed in `requirements.txt` automatically. The app theme is configured in `.streamlit/config.toml`.

## Project files

- `app.py` — Streamlit app and interactive lessons.
- `requirements.txt` — Python dependencies.
- `.streamlit/config.toml` — Streamlit theme and server settings.
- `.gitignore` — ignores local environments, caches, and secrets.
