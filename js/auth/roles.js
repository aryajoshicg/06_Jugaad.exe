/*
 * Stage 3 demo roles and explicit permissions.
 * This is a UI demonstration matrix, not an authentication boundary.
 */
var RunwayIQ = RunwayIQ || {};

RunwayIQ.DEMO_USERS = [
  { userId: "observer", displayName: "Observer", role: "Observer", flightId: null, password: "observer" },
  { userId: "atco", displayName: "Air traffic controller", role: "ATCO", flightId: null, password: "atco" },
  { userId: "admin", displayName: "Administrator", role: "Admin", flightId: null, password: "admin" }
];

RunwayIQ.ROLE_PERMISSIONS = [
  { role: "Observer", staffLevel: 0, viewBoard: true },
  { role: "ATCO", staffLevel: 1, viewBoard: true },
  { role: "Admin", staffLevel: 3, viewBoard: true }
];

RunwayIQ.STAFF_ACTION_LEVELS = [
  { action: "viewOperations", level: 1 },
  { action: "addFlight", level: 1 },
  { action: "clearFlight", level: 1 },
  { action: "goAround", level: 1 },
  { action: "declareEmergency", level: 1 },
  { action: "acknowledgeAlert", level: 1 },
  { action: "prioritizeMayday", level: 1 },
  { action: "reorderQueue", level: 1 },
  { action: "advanceSimulation", level: 3 },
  { action: "override", level: 3 },
  { action: "divert", level: 3 },
  { action: "setRunwayDirection", level: 3 },
  { action: "emergencyClose", level: 3 },
  { action: "scenario", level: 3 },
  { action: "compareStrategies", level: 3 },
  { action: "plannedClose", level: 3 },
  { action: "reopen", level: 3 },
  { action: "cancel", level: 3 },
  { action: "settings", level: 3 },
  { action: "users", level: 3 },
  { action: "export", level: 3 },
  { action: "audit", level: 3 }
];

RunwayIQ.getDemoUser = function getDemoUser(userId) {
  var i;
  for (i = 0; i < RunwayIQ.DEMO_USERS.length; i++) {
    if (RunwayIQ.DEMO_USERS[i].userId === userId) {
      return {
        userId: RunwayIQ.DEMO_USERS[i].userId,
        displayName: RunwayIQ.DEMO_USERS[i].displayName,
        role: RunwayIQ.DEMO_USERS[i].role,
        flightId: RunwayIQ.DEMO_USERS[i].flightId
      };
    }
  }
  return null;
};

RunwayIQ.normalizeDemoUsername = function normalizeDemoUsername(username) {
  var text = typeof username === "string" ? username.trim() : "";
  return text.toLowerCase();
};

/*
 * Check a demo username and password. Returns { ok, user, message }.
 */
RunwayIQ.authenticateDemoUser = function authenticateDemoUser(username, password) {
  var userId = RunwayIQ.normalizeDemoUsername(username);
  var i;
  if (userId === "" || typeof password !== "string" || password === "") {
    return { ok: false, user: null, message: "Enter a username and password." };
  }
  for (i = 0; i < RunwayIQ.DEMO_USERS.length; i++) {
    if (RunwayIQ.DEMO_USERS[i].userId === userId) {
      if (RunwayIQ.DEMO_USERS[i].password !== password) break;
      return { ok: true, user: RunwayIQ.getDemoUser(userId), message: "" };
    }
  }
  return { ok: false, user: null, message: "Wrong username or password." };
};

/*
 * The roles offered on the sign-in screen, and the demo username and
 * password each one fills in.
 */
RunwayIQ.LOGIN_ROLES = ["ATCO", "Admin"];

RunwayIQ.getDemoCredentials = function getDemoCredentials(role) {
  var i;
  for (i = 0; i < RunwayIQ.DEMO_USERS.length; i++) {
    if (RunwayIQ.DEMO_USERS[i].role === role && RunwayIQ.DEMO_USERS[i].flightId === null) {
      return { username: RunwayIQ.DEMO_USERS[i].userId, password: RunwayIQ.DEMO_USERS[i].password };
    }
  }
  return null;
};

RunwayIQ.getRolePermissions = function getRolePermissions(role) {
  var i;
  var staffLevel = -1;
  var matrix = null;
  var permissions;
  for (i = 0; i < RunwayIQ.ROLE_PERMISSIONS.length; i++) {
    if (RunwayIQ.ROLE_PERMISSIONS[i].role === role) {
      matrix = RunwayIQ.ROLE_PERMISSIONS[i];
      staffLevel = matrix.staffLevel;
    }
  }
  permissions = {
    role: role,
    viewBoard: matrix !== null && matrix.viewBoard
  };
  for (i = 0; i < RunwayIQ.STAFF_ACTION_LEVELS.length; i++) {
    permissions[RunwayIQ.STAFF_ACTION_LEVELS[i].action] =
      staffLevel >= RunwayIQ.STAFF_ACTION_LEVELS[i].level;
  }
  return permissions;
};

RunwayIQ.canRole = function canRole(role, action) {
  var permissions = RunwayIQ.getRolePermissions(role);
  return permissions[action] === true;
};
