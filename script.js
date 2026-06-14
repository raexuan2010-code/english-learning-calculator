const levelHours = {
  "A1": 0,
  "A2": 120,
  "B1": 300,
  "B2": 520,
  "C1": 780,
  "C2": 1100
};

function calculatePlan() {
  const currentLevel = document.getElementById("currentLevel").value;
  const targetLevel = document.getElementById("targetLevel").value;
  const classesPerWeek = Number(document.getElementById("classesPerWeek").value);
  const minutesPerClass = Number(document.getElementById("minutesPerClass").value);
  const selfStudyHours = Number(document.getElementById("selfStudyHours").value);
  const intensity = Number(document.getElementById("intensity").value);

  const currentHours = levelHours[currentLevel];
  const targetHours = levelHours[targetLevel];

  const result = document.getElementById("result");

  if (targetHours <= currentHours) {
    result.classList.remove("hidden");
    result.innerHTML = `
      <h3>你的目標已接近目前程度</h3>
      <p>請選擇比目前程度更高的目標，或改用這個工具規劃維持與精進方向。</p>
    `;
    return;
  }

  const classHours = (classesPerWeek * minutesPerClass) / 60;
  const weeklyHours = classHours + selfStudyHours;

  if (weeklyHours <= 0) {
    result.classList.remove("hidden");
    result.innerHTML = `
      <h3>請輸入每週學習時間</h3>
      <p>至少需要設定上課或自學時間，才能產生估算。</p>
    `;
    return;
  }

  const neededHours = (targetHours - currentHours) / intensity;
  const estimatedWeeks = Math.ceil(neededHours / weeklyHours);
  const estimatedMonths = Math.ceil(estimatedWeeks / 4.3);

  let suggestion = "";
  if (weeklyHours < 3) {
    suggestion = "目前投入時間偏少，適合維持語感，但進步速度會比較慢。";
  } else if (weeklyHours < 7) {
    suggestion = "這是相對穩定的學習節奏，適合一般上班族長期進步。";
  } else {
    suggestion = "你的投入時間偏高，適合短期衝刺，但要注意不要中途疲乏。";
  }

  result.classList.remove("hidden");
  result.innerHTML = `
    <h3>你的英文學習估算結果</h3>
    <p>從 <strong>${currentLevel}</strong> 到 <strong>${targetLevel}</strong>，大約需要：</p>
    <p class="big"><strong>${estimatedWeeks} 週</strong>，約 <strong>${estimatedMonths} 個月</strong></p>
    <p>每週總學習時間：約 <strong>${weeklyHours.toFixed(1)} 小時</strong></p>
    <p>建議累積學習時數：約 <strong>${Math.round(neededHours)} 小時</strong></p>
    <hr />
    <p><strong>AI 建議：</strong>${suggestion}</p>
    <p>建議安排：每週 ${classesPerWeek} 堂課，加上 ${selfStudyHours} 小時自學；自學可以分成單字、聽力、口說錄音與句型整理。</p>
  `;
}
