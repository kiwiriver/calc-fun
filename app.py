import streamlit as st
import numpy as np
import plotly.graph_objects as go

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
    st.subheader("🧠 Checkpoint Challenge")
    questions = [
        ("A function is like…", ["A number machine", "A triangle only", "A type of graph paper"], 0, "It maps an input to exactly one output."),
        ("What does slope tell you?", ["The line's steepness and direction", "The graph's color", "The x-intercept only"], 0, "Slope measures vertical change per horizontal change."),
        ("SOH in SOH-CAH-TOA means…", ["Sine = Opposite / Hypotenuse", "Sine = Adjacent / Hypotenuse", "Slope = Output / Height"], 0, "SOH is the sine ratio."),
        ("What does y = x² make?", ["A parabola", "A straight line", "A circle"], 0, "A quadratic graph is a parabola."),
        ("A limit describes…", ["A value a function approaches", "Only the largest number", "The length of a side"], 0, "Limits describe nearby behavior.")
    ]
    score = 0
    with st.form("quiz"):
        answers = []
        for i,(q,opts,correct,why) in enumerate(questions):
            answers.append(st.radio(f"{i+1}. {q}", opts, key=f"q{i}"))
        submitted = st.form_submit_button("Check my answers 🎉")
    if submitted:
        for answer, (q,opts,correct,why) in zip(answers,questions):
            if answer == opts[correct]:
                score += 1
        st.success(f"You got {score} / {len(questions)}!")
        for i,(q,opts,correct,why) in enumerate(questions):
            st.write(("✅ " if answers[i] == opts[correct] else "💡 ") + why)

st.divider()
st.markdown("### ⭐ Big picture")
st.write("Pre-Calculus connects **functions + graphs + patterns + change**. Explore one slider at a time, predict what will happen, then test your prediction!")
