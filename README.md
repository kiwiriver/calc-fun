# 🎨 Pre-Calculus Cartoon Lab

An interactive Streamlit app for learning five high-school Pre-Calculus ideas:
- Functions: an input/output machine
- Graphs: slope and y-intercept
- Trigonometry: SOH-CAH-TOA
- Polynomials and exponents: compare curve shapes
- Limits: watch a function approach a value

Includes interactive sliders, Plotly graphs, explanations, and a mini quiz.

## Run locally

```bash
python -m venv .venv
```

Windows:
```powershell
.venv\Scripts\Activate.ps1
```

macOS/Linux:
```bash
source .venv/bin/activate
```

Install and launch:
```bash
pip install -r requirements.txt
streamlit run app.py
```

## Deploy on Streamlit Community Cloud

1. Push this folder to a GitHub repository.
2. Open https://share.streamlit.io/ and sign in with GitHub.
3. Select **Create app** and choose this repository.
4. Set the main file path to `app.py`.
5. Select **Deploy**.

Streamlit reads `requirements.txt` automatically.
