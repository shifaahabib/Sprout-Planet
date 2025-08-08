let currentActivityKey = "";

function openActivityModal(title, desc, key) {
  currentActivityKey = key;
  document.getElementById("modalTitle").innerText = title;
  document.getElementById("modalDesc").innerText = desc;
  document.getElementById("modalInput").value = "";
  document.getElementById("activityModal").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("activityModal").classList.add("hidden");
}

function saveActivityFromModal() {
  const input = document.getElementById("modalInput");
  const value = Number(input.value);

  if (value < 0 || value > 24 || isNaN(value)) {
    alert("Please enter a valid number between 0 and 24.");
    return;
  }

  // Save to localStorage
  let data = JSON.parse(localStorage.getItem("childActivity") || "{}");
  data[currentActivityKey] = value;
  localStorage.setItem("childActivity", JSON.stringify(data));

  alert(`Saved ${value} hour(s) for ${currentActivityKey}`);
  closeModal();
}
// COMMENT FUNCTIONALITY
document.getElementById("commentForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const comment = document.getElementById("comment").value.trim();
  
  if (name && comment) {
    const commentBox = document.createElement("div");
    commentBox.className = "comment-box";
    commentBox.innerHTML = `<strong>${name}</strong>: ${comment}`;
    document.getElementById("commentList").appendChild(commentBox);
    
    // Clear fields
    document.getElementById("name").value = "";
    document.getElementById("comment").value = "";
  }
});
// PRESCRIPTION FORM LOGIC
document.getElementById("prescriptionForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("childName").value;
  const report = document.getElementById("activityReport").value;
  const advice = document.getElementById("prescription").value;

  const log = document.createElement("div");
  log.className = "prescription-box";
  log.innerHTML = `
    <h4>${name}</h4>
    <p><strong>Observation:</strong> ${report}</p>
    <p><strong>Prescription:</strong> ${advice}</p>
  `;
  document.getElementById("prescriptionLog").appendChild(log);

  // Reset form
  document.getElementById("prescriptionForm").reset();
});

