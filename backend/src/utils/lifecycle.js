const transitions = {
  CREATED: ["APPROVED", "REVOKED"],
  APPROVED: ["SENT"],
  SENT: ["SIGNED", "REVOKED"],
  SIGNED: ["LOCKED"],
  LOCKED: [],
  REVOKED: []
};

function canTransition(current, next) {
  return transitions[current]?.includes(next);
}

module.exports = { canTransition };
