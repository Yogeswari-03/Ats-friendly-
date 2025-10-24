// Simple helper to calculate average percent and map to GPA (0-10)
function percentToGPA(pct){
  return Math.round((pct/10) * 100)/100;
}

module.exports = { percentToGPA };
