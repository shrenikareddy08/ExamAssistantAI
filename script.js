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

/* ---------------- SORT ---------------- */
function sortTopics(topics) {
  return [...topics].sort((a, b) => b.weight - a.weight);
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

  if (!name) {
    output.innerHTML = `<div class="card warn">⚠ Enter student name</div>`;
    return;
  }

  if (!subject) {
    output.innerHTML = `<div class="card warn">⚠ Select subject</div>`;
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

  if (exam === "JEE" && (current > 300 || target > 300)) {
    output.innerHTML = `<div class="card warn">⚠ JEE max score is 300</div>`;
    return;
  }

  if (exam === "NEET" && (current > 720 || target > 720)) {
    output.innerHTML = `<div class="card warn">⚠ NEET max score is 720</div>`;
    return;
  }

  /* ---------------- DATA ---------------- */

  const topics = KNOWLEDGE_BASE[subject];

  if (!topics) {
    output.innerHTML = `<div class="card warn">⚠ Invalid subject</div>`;
    return;
  }

  const sorted = sortTopics(topics);

  const gap = target - current;

  const avg = topics.reduce((s, t) => s + t.weight, 0) / topics.length;

  const success = Math.max(0, Math.min(100, avg - gap * 0.05));

  const weak = topics.filter(t => t.weight < 85);

  const bfsPlan = sorted.map((t, i) =>
    `<div class="row"><span class="tag">Week ${i + 1}</span> ${t.topic}</div>`
  ).join("");

  const topFocus = sorted.slice(0, 2).map(t => t.topic).join(" + ");

  let insight = "";
  if (gap > 200) insight = "🚨 Critical Gap";
  else if (gap > 100) insight = "⚠ High Gap";
  else insight = "✅ Stable";

  /* ---------------- OUTPUT ---------------- */

  output.innerHTML = `
    <div class="dashboard">

      <div class="card header">
        <h2>🎓 PathFinder AI</h2>
        <p>${name} | ${exam} | ${subject} | ${level}</p>
      </div>

      <div class="grid2">

        <div class="card">
          <h3>📊 Score</h3>
          <div class="big">${current} → ${target}</div>
          <p>Gap: ${gap}</p>
          <p>Avg: ${avg.toFixed(1)}</p>
        </div>

        <div class="card highlight">
          <h3>🤖 Success</h3>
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

    </div>
  `;
}

/* ---------------- INIT ---------------- */
window.onload = () => {
  document.getElementById("exam").value = "JEE";
  updateSubjects();
};
