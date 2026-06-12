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

  const options = exam === "JEE"
    ? ["Maths", "Physics", "Chemistry"]
    : ["Biology", "Physics", "Chemistry"];

  subject.innerHTML =
    `<option value="">Select Subject</option>` +
    options.map(s => `<option value="${s}">${s}</option>`).join("");
}

/* ---------------- SORTING ---------------- */
function bubbleSort(arr) {
  let a = [...arr];
  for (let i = 0; i < a.length; i++) {
    for (let j = 0; j < a.length - 1; j++) {
      if (a[j].weight < a[j + 1].weight) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
      }
    }
  }
  return a;
}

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

  const name = document.getElementById("name").value.trim();
  const exam = document.getElementById("exam").value;
  const subject = document.getElementById("subject").value;
  const current = Number(document.getElementById("current").value);
  const target = Number(document.getElementById("target").value);
  const level = document.getElementById("level").value;

  const output = document.getElementById("output");

  /* ---------------- VALIDATION ---------------- */
  if (!name || !subject) {
    output.innerHTML = `<div class="card warn">⚠ Fill all fields</div>`;
    return;
  }

  if (isNaN(current) || isNaN(target)) {
    output.innerHTML = `<div class="card warn">⚠ Enter valid numbers</div>`;
    return;
  }

  if (current < 0 || target < 0) {
    output.innerHTML = `<div class="card warn">⚠ Scores cannot be negative</div>`;
    return;
  }

  const maxScore = exam === "NEET" ? 720 : 300;

  if (current > maxScore || target > maxScore) {
    output.innerHTML = `<div class="card warn">
      ⚠ ${exam} max score is ${maxScore}
    </div>`;
    return;
  }

  /* ---------------- DATA ---------------- */
  const topics = KNOWLEDGE_BASE[subject];

  const sorted = bubbleSort(topics);
  const mergeSorted = mergeSort([...topics]);

  const bfsPlan = sorted.map((t, i) =>
    `<div class="row"><span class="tag">Week ${i + 1}</span> ${t.topic}</div>`
  ).join("");

  const weak = topics.filter(t => t.weight < 85);

  const gap = Math.abs(target - current);

  const avg = topics.reduce((s, t) => s + t.weight, 0) / topics.length;

  const success = Math.max(30, Math.min(99,
    (avg * 0.7) + (100 - gap * 0.05)
  ));

  const topAStar = sorted.slice(0, 3).map(t => t.topic);
  const topFocus = sorted.slice(0, 2).map(t => t.topic).join(" + ");

  /* ---------------- INSIGHTS ---------------- */
  let insight = "";
  if (gap > 200) insight = "🚨 Critical Gap: Strong effort needed.";
  else if (gap > 100) insight = "⚠ High Gap: Needs structured plan.";
  else insight = "✅ Stable: Focus on revision.";

  if (level === "Beginner") {
    insight += " Start from basics.";
  }

  /* ---------------- RECOMMENDATION ENGINE ---------------- */

  const top3 = sorted.slice(0, 3);
  const weakTopics = weak.slice(0, 3);

  let studyStrategy = "";
  let dailyPlan = "";
  let revisionPlan = "";

  if (gap > 200) {
    studyStrategy = "🚨 Emergency Mode: Focus only on high-weight topics + basics.";
    dailyPlan = "3 hrs core + 2 hrs practice + 1 mock test";
    revisionPlan = "Revise formulas daily";
  } else if (gap > 100) {
    studyStrategy = "⚠ Balanced Mode: Mix strong + weak topics.";
    dailyPlan = "2 hrs strong + 2 hrs weak + 1 mock test";
    revisionPlan = "Alternate day revision";
  } else {
    studyStrategy = "✅ Optimization Mode: Focus on accuracy.";
    dailyPlan = "Revision + PYQs + mocks";
    revisionPlan = "Weekly revision cycle";
  }

  if (level === "Beginner") {
    studyStrategy += " Start with NCERT basics.";
  }

  const weakFocus = weakTopics.length
    ? weakTopics.map(t => t.topic).join(", ")
    : "No weak areas detected";

  const aiRecommendation = `
🎯 TOP PRIORITY:
${top3.map(t => "- " + t.topic).join("\n")}

⚠ WEAK FOCUS:
${weakFocus}

🔥 STRATEGY:
${studyStrategy}

📅 DAILY PLAN:
${dailyPlan}

🔁 REVISION:
${revisionPlan}

⚡ MERGE FLOW:
${mergeSorted.slice(0, 5).map(t => t.topic).join(" → ")}
`;

  /* ---------------- OUTPUT ---------------- */
  output.innerHTML = `
<div class="dashboard">

  <div class="card header">
    <h2>🎓 PathFinder AI Engine</h2>
    <p>${name} | ${exam} | ${subject} | Level: ${level}</p>
  </div>

  <div class="grid2">

    <div class="card">
      <h3>📊 Score</h3>
      <div class="big">${current} → ${target}</div>
      <p>Gap: ${gap}</p>
      <p>Avg: ${avg.toFixed(1)}</p>
    </div>

    <div class="card highlight">
      <h3>🤖 Success Model</h3>
      <div class="big">${success.toFixed(1)}%</div>
    </div>

  </div>

  <div class="card">
    <h3>📚 Learning Path</h3>
    ${bfsPlan}
  </div>

  <div class="card">
    <h3>⭐ Ranking</h3>
    ${sorted.map(t => `
      <div class="row">
        <span>${t.topic}</span>
        <b>${t.weight}</b>
      </div>
    `).join("")}
  </div>

  <div class="card">
    <h3>🧠 Weak Areas</h3>
    ${weak.length
      ? weak.map(w => `<div class="warn">⚠ ${w.topic}</div>`).join("")
      : `<div class="good">No Weak Areas</div>`
    }
  </div>

  <div class="card highlight">
    <h3>🤖 AI Insight</h3>
    <p>${insight}</p>
    <p><b>Top Focus:</b> ${topFocus}</p>
  </div>

  <div class="card highlight">
    <h3>🎯 Recommendation Engine</h3>
    <pre>${aiRecommendation}</pre>
  </div>

</div>
`;
}

/* ---------------- INIT ---------------- */
window.onload = () => {
  document.getElementById("exam").value = "JEE";
  updateSubjects();
};
