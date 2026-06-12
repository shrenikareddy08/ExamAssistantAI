const KNOWLEDGE_BASE = {
  Maths: [
    { topic: "Limits & Differentiability", weight: 99 },
    { topic: "Integration", weight: 96 },
    { topic: "Matrices & Determinants", weight: 92 },
    { topic: "Vectors & 3D Geometry", weight: 90 },
    { topic: "Probability", weight: 86 },
    { topic: "Complex Numbers", weight: 84 },
    { topic: "Trigonometry", weight: 82 },
    { topic: "Coordinate Geometry", weight: 80 }
  ],

  Physics: [
    { topic: "Kinematics", weight: 95 },
    { topic: "Electrostatics", weight: 97 },
    { topic: "Current Electricity", weight: 93 },
    { topic: "Optics", weight: 90 },
    { topic: "Thermodynamics", weight: 88 },
    { topic: "Magnetism", weight: 86 },
    { topic: "Laws of Motion", weight: 84 },
    { topic: "Modern Physics", weight: 82 }
  ],

  Chemistry: [
    { topic: "Chemical Bonding", weight: 98 },
    { topic: "Organic Chemistry Basics", weight: 95 },
    { topic: "Hydrocarbons", weight: 92 },
    { topic: "Equilibrium", weight: 90 },
    { topic: "Electrochemistry", weight: 88 },
    { topic: "Periodic Table Trends", weight: 85 },
    { topic: "Thermodynamics", weight: 83 },
    { topic: "Coordination Compounds", weight: 80 }
  ],

  Biology: [
    { topic: "Human Physiology", weight: 98 },
    { topic: "Genetics & Evolution", weight: 96 },
    { topic: "Cell Biology", weight: 92 },
    { topic: "Ecology", weight: 90 },
    { topic: "Plant Physiology", weight: 88 },
    { topic: "Biotechnology", weight: 86 },
    { topic: "Reproduction", weight: 84 },
    { topic: "Diversity of Living World", weight: 82 }
  ]
};

/* ---------------- SUBJECT UPDATE ---------------- */
function updateSubjects() {
  const exam = document.getElementById("exam").value;
  const subject = document.getElementById("subject");

  let options = [];

  if (exam === "JEE") options = ["Maths", "Physics", "Chemistry"];
  else options = ["Biology", "Physics", "Chemistry"];

  subject.innerHTML =
    `<option value="">Select Subject</option>` +
    options.map(s => `<option value="${s}">${s}</option>`).join("");
}

/* ---------------- BUBBLE SORT ---------------- */
function bubbleSort(arr) {
  let a = [...arr];
  let steps = [];

  for (let i = 0; i < a.length; i++) {
    for (let j = 0; j < a.length - 1; j++) {
      if (a[j].weight < a[j + 1].weight) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        steps.push([...a]);
      }
    }
  }
  return steps;
}

/* ---------------- MERGE SORT ---------------- */
function mergeSort(arr) {
  if (arr.length <= 1) return arr;

  const mid = Math.floor(arr.length / 2);

  return merge(
    mergeSort(arr.slice(0, mid)),
    mergeSort(arr.slice(mid))
  );
}

function merge(left, right) {
  let res = [];

  while (left.length && right.length) {
    res.push(
      left[0].weight > right[0].weight ? left.shift() : right.shift()
    );
  }

  return res.concat(left, right);
}

/* ---------------- MAIN ENGINE ---------------- */
function generatePlan() {

  const name = document.getElementById("name").value;
  const exam = document.getElementById("exam").value;
  const subject = document.getElementById("subject").value;

  const current = Number(document.getElementById("current").value);
  const target = Number(document.getElementById("target").value);
  const level = document.getElementById("level").value;

  /* ---------------- MARKS LIMIT LOGIC ---------------- */
  const MAX_MARKS = exam === "NEET" ? 720 : 300;

  const marksInfo = `
📘 Exam: ${exam}
📊 Max Marks: ${MAX_MARKS}
`;

  /* ---------------- VALIDATION ---------------- */
  if (
    isNaN(current) || isNaN(target) ||
    current < 0 || target < 0 ||
    current > MAX_MARKS || target > MAX_MARKS
  ) {
    document.getElementById("output").innerHTML = `
      <div class="card">
        ⚠ Invalid marks input!<br><br>
        ${marksInfo}
        Marks must be between <b>0 - ${MAX_MARKS}</b>.
      </div>
    `;
    return;
  }

  const topics = KNOWLEDGE_BASE[subject] || [];

  if (!topics.length) {
    document.getElementById("output").innerHTML =
      "<div class='card'>⚠ Please select subject properly</div>";
    return;
  }

  /* A* SORT */
  const sorted = [...topics].sort((a, b) => b.weight - a.weight);

  /* BFS PLAN */
  const bfsPlan = sorted.map((t, i) =>
    `<div class="row"><span class="tag">Week ${i + 1}</span> ${t.topic}</div>`
  ).join("");

  /* DFS WEAK */
  const weak = topics.filter(t => t.weight < 85);

  /* SCORE ENGINE */
  const gap = target - current;
  const avg = topics.reduce((s, t) => s + t.weight, 0) / topics.length;

  const success = Math.max(45, Math.min(98, avg - gap * 0.10));

  /* SORTING */
  const bubbleFinal = bubbleSort([...topics]).slice(-1)[0] || topics;
  const mergeFinal = mergeSort([...topics]);

  /* ---------------- AI INSIGHTS ---------------- */
  let insight = "";
  let recommendation = "";

  if (gap > 200) {
    insight = "🚨 Critical Gap: Major improvement required.";
    recommendation = "Focus only on top weight topics daily.";
  } else if (gap > 100) {
    insight = "⚠ High Gap: Needs structured preparation.";
    recommendation = "Balance strong + weak topics every day.";
  } else {
    insight = "✅ Stable: Focus on revision & accuracy.";
    recommendation = "Solve mock tests + revise weekly.";
  }

  if (level === "Beginner") {
    recommendation += " Start with basics before PYQs.";
  }

  /* ---------------- AI ENGINE ---------------- */
  const topAStar = sorted.slice(0, 3).map(t => t.topic);
  const mergeFlow = mergeFinal.slice(0, 5).map(t => t.topic);

  const aiRecommendation = `
🎯 A* Priority Focus:
${topAStar.join(", ")}

⚡ Learning Flow (Merge Strategy):
${mergeFlow.join(" → ")}

🧠 Insight:
A* gives highest scoring topics first,
Merge Sort gives structured balanced preparation path.
`;

  const topFocus = sorted.slice(0, 2).map(t => t.topic).join(" + ");

  /* ---------------- OUTPUT ---------------- */
  document.getElementById("output").innerHTML = `
<div class="dashboard">

  <div class="card header">
    <h2>🎓 PathFinder AI Engine</h2>
    <p>${name} | ${exam} | ${subject} | Level: ${level}</p>
    <p>${marksInfo}</p>
  </div>

  <div class="grid2">

    <div class="card">
      <h3>📊 Score Intelligence</h3>
      <div class="big">${current} → ${target}</div>
      <p>Gap: ${gap}</p>
      <p>Avg Strength: ${avg.toFixed(1)}</p>
    </div>

    <div class="card highlight">
      <h3>🤖 AI Success Model</h3>
      <div class="big">${success.toFixed(1)}%</div>
    </div>

  </div>

  <div class="card">
    <h3>📚 BFS Learning Path</h3>
    ${bfsPlan}
  </div>

  <div class="card">
    <h3>⭐ A* Ranking</h3>
    ${sorted.map(t => `
      <div class="row">
        <span>${t.topic}</span>
        <b>${t.weight}</b>
      </div>
    `).join("")}
  </div>

  <div class="card">
    <h3>🧠 DFS Weak Areas</h3>
    ${weak.length
      ? weak.map(w => `<div class="warn">⚠ ${w.topic}</div>`).join("")
      : `<div class="good">No Weak Areas</div>`
    }
  </div>

  <div class="card highlight">
    <h3>🤖 AI Insights</h3>
    <p>${insight}</p>
    <p><b>Top Focus:</b> ${topFocus}</p>
  </div>

  <div class="card highlight">
    <h3>🎯 AI Recommendation Engine</h3>
    <pre>${aiRecommendation}</pre>
  </div>

  <div class="grid2">

    <div class="card">
      <h3>🐢 Bubble Sort</h3>
      <div>${bubbleFinal.map(x => x.topic).join(" → ")}</div>
    </div>

    <div class="card">
      <h3>⚡ Merge Sort</h3>
      ${mergeFinal.map((t, i) => `
        <div class="row">
          <span class="tag">#${i + 1}</span>
          ${t.topic}
        </div>
      `).join("")}
    </div>

  </div>

</div>
`;
}

/* ---------------- INIT ---------------- */
window.onload = () => {
  document.getElementById("exam").value = "JEE";
  updateSubjects();
};
