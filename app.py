import streamlit as st
import numpy as np
import plotly.graph_objects as go
import random

st.set_page_config(page_title="Pre-Calc Cartoon Lab", page_icon="📈", layout="wide")

st.markdown("""
<style>
.block-container {padding-top: 1.5rem; max-width: 1200px;}
.hero {padding: 1.2rem 1.5rem; border-radius: 22px; background: linear-gradient(120deg,#d9efff,#f1e4ff); color:#172554; margin-bottom:1rem;}
.hero h1 {margin:0;}
.lesson {padding: 1rem; border-radius: 18px; background:#f7f9fc; border:1px solid #dce5f0;}
.big {font-size:1.5rem; font-weight:800;}
</style>
""", unsafe_allow_html=True)

st.markdown('<div class="hero"><h1>🎨 Pre-Calculus Cartoon Lab</h1><p>Explore five big ideas by changing numbers, moving sliders, and watching graphs react.</p></div>', unsafe_allow_html=True)
st.caption("A hands-on learning playground • High-school Pre-Calculus")

tabs = st.tabs(["🤖 Functions", "📈 Graphs", "📐 Trig", "🌀 Polynomials", "🎯 Limits", "🧠 Quiz"])

def plot_xy(x, y, title, xname="x", yname="y", extra=None):
    fig = go.Figure()
    fig.add_trace(go.Scatter(x=x, y=y, mode="lines", name="function", line=dict(width=4, color="#2878d0")))
    if extra:
        for trace in extra:
            fig.add_trace(trace)
    fig.update_layout(title=title, height=420, template="plotly_white",
                      xaxis_title=xname, yaxis_title=yname,
                      margin=dict(l=20,r=20,t=55,b=20), hovermode="x unified")
    fig.update_xaxes(zeroline=True, zerolinewidth=2, zerolinecolor="#555")
    fig.update_yaxes(zeroline=True, zerolinewidth=2, zerolinecolor="#555")
    st.plotly_chart(fig, use_container_width=True)

with tabs[0]:
    st.subheader("🤖 Meet Function Bot!")
    st.write("A function is a number machine: **input → rule → output**.")
    c1, c2 = st.columns([1, 1])
    with c1:
        a = st.slider("How many times should Bot multiply?", -5, 5, 2, key="fa")
        b = st.slider("How much should Bot add?", -10, 10, 3, key="fb")
        x0 = st.slider("Choose an input (x)", -10, 10, 4, key="fx")
        y0 = a*x0+b
        st.markdown(f'<div class="lesson"><div>🟢 INPUT</div><div class="big">{x0}</div><div>⬇️ Bot applies y = {a}x + {b}</div><div>🟣 OUTPUT</div><div class="big">{y0}</div></div>', unsafe_allow_html=True)
        st.success(f"f({x0}) = {a}({x0}) + {b} = {y0}")
    with c2:
        xx = np.linspace(-10,10,300)
        plot_xy(xx, a*xx+b, f"Function Bot: y = {a}x + {b}")

with tabs[1]:
    st.subheader("📈 Graph Explorer")
    st.write("The slope controls steepness. The intercept moves the line up or down.")
    m = st.slider("Slope (m)", -5.0, 5.0, 2.0, 0.5)
    intercept = st.slider("Y-intercept (b)", -10.0, 10.0, 1.0, 0.5)
    xx = np.linspace(-10,10,300)
    plot_xy(xx, m*xx+intercept, f"Your line: y = {m}x + {intercept}")
    st.info(f"📌 Slope = {m}. For every 1 step right, y changes by {m}. The line crosses the y-axis at {intercept}.")

with tabs[2]:
    st.subheader("📐 Trig-o-Meter")
    st.write("Imagine a right triangle. Sine, cosine, and tangent describe side ratios.")
    angle = st.slider("Rotate the angle θ", 1, 89, 37)
    rad = np.deg2rad(angle)
    c1,c2 = st.columns(2)
    with c1:
        st.metric("sin(θ) = opposite / hypotenuse", f"{np.sin(rad):.3f}")
        st.metric("cos(θ) = adjacent / hypotenuse", f"{np.cos(rad):.3f}")
        st.metric("tan(θ) = opposite / adjacent", f"{np.tan(rad):.3f}")
    with c2:
        fig = go.Figure()
        fig.add_trace(go.Scatter(x=[0,1,1,0], y=[0,0,np.tan(rad),0], mode="lines+markers",
                                 fill="toself", fillcolor="rgba(150,100,240,.18)",
                                 line=dict(width=4,color="#8855cc"), name="right triangle"))
        fig.add_annotation(x=.5,y=-.12,text="adjacent = 1",showarrow=False)
        fig.add_annotation(x=1.08,y=np.tan(rad)/2,text=f"opposite = {np.tan(rad):.2f}",showarrow=False)
        fig.update_layout(height=350, template="plotly_white", title=f"Triangle angle = {angle}°",
                          xaxis=dict(range=[-.2,1.5],visible=False), yaxis=dict(range=[-.3,max(1.8,np.tan(rad)+.4)],visible=False))
        st.plotly_chart(fig,use_container_width=True)
    st.caption("SOH-CAH-TOA: Sine = Opposite/Hypotenuse, Cosine = Adjacent/Hypotenuse, Tangent = Opposite/Adjacent.")

with tabs[3]:
    st.subheader("🌀 Shape Shifter")
    st.write("Change the exponent to see how the graph shape changes.")
    power = st.selectbox("Choose a function", ["Linear: y = x", "Quadratic: y = x²", "Cubic: y = x³", "Quartic: y = x⁴"])
    p = {"Linear: y = x":1, "Quadratic: y = x²":2, "Cubic: y = x³":3, "Quartic: y = x⁴":4}[power]
    xx = np.linspace(-3,3,500)
    yy = xx**p
    plot_xy(xx, yy, power)
    st.info({1:"A line has a constant slope.",2:"A quadratic makes a U-shaped parabola.",3:"A cubic often has an S-shaped curve.",4:"A quartic can make a wider U-shaped curve."}[p])

with tabs[4]:
    st.subheader("🎯 Limit Landing")
    st.write("A limit asks: what value does the function get closer to?")
    target = st.number_input("Target x-value", value=2.0, step=0.5)
    xval = st.slider("Move x closer to the target", float(target-3), float(target+3), float(target-0.5), 0.01)
    fn = xval**2
    st.metric("Current output x²", f"{fn:.4f}")
    st.metric("Value approached when x gets close to target", f"{target**2:.4f}")
    xx = np.linspace(target-3,target+3,400)
    fig = go.Figure()
    fig.add_trace(go.Scatter(x=xx,y=xx**2,mode="lines",name="y = x²",line=dict(width=4,color="#e28b28")))
    fig.add_trace(go.Scatter(x=[xval],y=[fn],mode="markers",name="your x",marker=dict(size=13,color="#2878d0")))
    fig.add_trace(go.Scatter(x=[target],y=[target**2],mode="markers",name="target",marker=dict(size=13,color="#d64b4b",symbol="circle-open")))
    fig.update_layout(title="Watch the output approach the target value",height=400,template="plotly_white")
    st.plotly_chart(fig,use_container_width=True)
    st.caption("For f(x)=x², as x approaches 2, f(x) approaches 4.")

with tabs[5]:
    st.subheader("🧠 Level-Up Challenge")
    st.write("Choose a level, answer a fresh randomized set, and build your pre-calculus skills!")

    question_bank = {
        "🌱 Level 1 — Starter": [
            ("If f(x) = 2x + 3, what is f(4)?", ["11", "8", "14", "5"], "11", "Substitute 4: 2(4) + 3 = 11."),
            ("What is the slope of y = 5x - 2?", ["5", "-2", "2", "-5"], "5", "In y = mx + b, the slope is m."),
            ("What is the y-intercept of y = 3x + 7?", ["7", "3", "-7", "0"], "7", "The y-intercept is the constant term b."),
            ("Which graph is a quadratic?", ["y = x²", "y = 4x", "y = 8", "y = x + 1"], "y = x²", "A degree-2 function makes a parabola."),
            ("What is sin(30°)?", ["0.5", "1", "0", "√3/2"], "0.5", "The special-angle value sin(30°) is 1/2."),
            ("If x = -2, what is x²?", ["4", "-4", "-2", "2"], "4", "Squaring a negative gives a positive: (-2)² = 4."),
            ("A function assigns each input…", ["exactly one output", "two outputs", "no output ever", "a random output"], "exactly one output", "Each allowed input has exactly one output.")
        ],
        "🚀 Level 2 — Builder": [
            ("If f(x) = x² - 4, what is f(3)?", ["5", "13", "1", "-5"], "5", "f(3) = 3² - 4 = 9 - 4 = 5."),
            ("A line passes through (1, 3) and (3, 7). What is its slope?", ["2", "4", "1/2", "-2"], "2", "Slope = (7 - 3) / (3 - 1) = 4/2 = 2."),
            ("Solve 2x - 5 = 9.", ["7", "2", "14", "-7"], "7", "Add 5 to get 2x = 14, then divide by 2."),
            ("What is the period of y = sin(x) in radians?", ["2π", "π", "π/2", "4π"], "2π", "The basic sine function repeats every 2π."),
            ("Factor x² - 9.", ["(x - 3)(x + 3)", "(x - 9)(x + 1)", "(x - 3)²", "(x + 9)(x - 1)"], "(x - 3)(x + 3)", "This is a difference of squares: a² - b² = (a-b)(a+b)."),
            ("If g(x) = 3x, what is g⁻¹(x)?", ["x/3", "3/x", "x - 3", "3x"], "x/3", "Reverse multiplication by 3 using division by 3."),
            ("What is the vertex x-coordinate of y = (x - 4)² + 1?", ["4", "-4", "1", "0"], "4", "Vertex form y = (x-h)² + k has vertex (h,k).")
        ],
        "🏆 Level 3 — Challenger": [
            ("Solve x² - 5x + 6 = 0.", ["x = 2 or x = 3", "x = -2 or -3", "x = 1 or 6", "x = -1 or 6"], "x = 2 or x = 3", "Factor: (x - 2)(x - 3) = 0."),
            ("What is the amplitude of y = -4cos(2x) + 1?", ["4", "2", "1", "-4"], "4", "Amplitude is the absolute value of the coefficient: |-4| = 4."),
            ("If f(x) = 2x + 1 and g(x) = x², what is f(g(3))?", ["19", "49", "7", "37"], "19", "First g(3) = 9, then f(9) = 2(9) + 1 = 19."),
            ("Evaluate lim(x→2) (x² + 3x).", ["10", "7", "4", "13"], "10", "This polynomial is continuous, so substitute 2: 4 + 6 = 10."),
            ("What are the zeros of x² - 4x?", ["0 and 4", "0 and -4", "2 and 2", "-2 and 2"], "0 and 4", "Factor x(x - 4) = 0."),
            ("For y = 2sin(3x), what is the period?", ["2π/3", "3π", "2π", "π/3"], "2π/3", "For sin(bx), period = 2π/|b|."),
            ("If f(x) = x³, what is f⁻¹(x)?", ["∛x", "x²", "1/x³", "3x"], "∛x", "Undo cubing by taking the cube root.")
        ]
    }

    level = st.selectbox("Choose your level", list(question_bank.keys()), key="quiz_level")
    count = st.slider("Questions in this round", 3, 7, 5, key="quiz_count")
    refresh = st.button("🎲 Generate a new question set", key="new_quiz_set")

    if ("quiz_set" not in st.session_state
            or st.session_state.get("quiz_set_level") != level
            or st.session_state.get("quiz_set_count") != count
            or refresh):
        sampled = random.sample(question_bank[level], k=min(count, len(question_bank[level])))
        randomized = []
        for question, options, correct, explanation in sampled:
            shuffled_options = options.copy()
            random.shuffle(shuffled_options)
            randomized.append((question, shuffled_options, correct, explanation))
        st.session_state.quiz_set = randomized
        st.session_state.quiz_set_level = level
        st.session_state.quiz_set_count = count
        st.session_state.pop("quiz_submitted", None)

    selected_questions = st.session_state.quiz_set
    with st.form("level_quiz"):
        chosen = []
        for i, (question, options, correct, explanation) in enumerate(selected_questions):
            chosen.append(st.radio(f"{i + 1}. {question}", options, key=f"level_answer_{i}"))
        submitted = st.form_submit_button("Check my level 🎉")

    if submitted:
        score = sum(answer == q[2] for answer, q in zip(chosen, selected_questions))
        st.session_state.quiz_submitted = True
        st.session_state.quiz_score = score
        st.session_state.quiz_answers = chosen

    if st.session_state.get("quiz_submitted"):
        score = st.session_state.quiz_score
        st.success(f"🏅 You scored {score} / {len(selected_questions)}")
        st.progress(score / len(selected_questions))
        for i, (question, options, correct, explanation) in enumerate(selected_questions):
            answer = st.session_state.quiz_answers[i]
            if answer == correct:
                st.write(f"✅ **{i + 1}. Correct!** {explanation}")
            else:
                st.write(f"💡 **{i + 1}. Correct answer: {correct}.** {explanation}")
        if score == len(selected_questions):
            st.balloons()
        elif score >= len(selected_questions) * 0.6:
            st.info("Nice work! Try another randomized round or move up a level.")
        else:
            st.info("Keep practicing! Review the explanations, then generate a fresh round.")

st.divider()
st.markdown("### ⭐ Big picture")
st.write("Pre-Calculus connects **functions + graphs + patterns + change**. Explore one slider at a time, predict what will happen, then test your prediction!")
