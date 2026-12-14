const test = require("node:test");
const assert = require("node:assert/strict");
const jwt = require("jsonwebtoken");
const supertest = require("supertest");
const crypto = require("crypto");

process.env.JWT_SECRET =
  "member2-test-secret-with-at-least-32-characters";
process.env.JWT_EXPIRES_IN = "1h";

const { app } = require("../src/app");
const User = require("../src/models/User");
const Session = require("../src/models/Session");
const Semester = require("../src/models/Semester");
const { initializeSemesters } =
  require("../src/services/semesterService");

const original = {
  findById: User.findById,
  sessionFindOne: Session.findOne,
  sessionDeleteOne: Session.deleteOne,
  semesterFind: Semester.find,
  semesterUpdateOne: Semester.updateOne
};

let token;
let sessionActive;
let activeTokenId;
let fakeUser;
const request = supertest(app);

function createToken(expiresIn = "1h", jti = crypto.randomUUID()) {
  return jwt.sign(
    { sub: fakeUser._id, jti },
    process.env.JWT_SECRET,
    { algorithm: "HS256", expiresIn }
  );
}

test.beforeEach(() => {
  fakeUser = {
    _id: "507f1f77bcf86cd799439011",
    fullName: "Test Student",
    email: "student@university.edu",
    currentSemester: 3,
    role: "student",
    accountStatus: "active",
    profileImage: undefined,
    availability: [],
    save: async function () { return this; }
  };
  sessionActive = true;
  token = createToken();
  activeTokenId = jwt.decode(token).jti;

  User.findById = async () => fakeUser;
  Session.findOne = async query => (
    sessionActive &&
    String(query.userId) === fakeUser._id &&
    query.tokenId === activeTokenId
      ? { tokenId: activeTokenId }
      : null
  );
  Session.deleteOne = async () => {
    sessionActive = false;
    return { deletedCount: 1 };
  };
  Semester.find = () => ({
    sort: function () { return this; },
    select: async () => Array.from({ length: 8 }, (_, index) => ({
      semesterNumber: index + 1,
      name: `Semester ${index + 1}`,
      description: `Academic semester ${index + 1}`,
      isActive: true
    }))
  });
});

test.after(() => {
  User.findById = original.findById;
  Session.findOne = original.sessionFindOne;
  Session.deleteOne = original.sessionDeleteOne;
  Semester.find = original.semesterFind;
  Semester.updateOne = original.semesterUpdateOne;
});

test("retrieves profile with valid JWT", async () => {
  const response = await request
    .get("/api/v1/users/me")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 200);
  assert.equal(response.body.data.fullName, "Test Student");
  assert.equal(response.body.data.currentSemester, 3);
  assert.equal("passwordHash" in response.body.data, false);
  assert.equal("session" in response.body.data, false);
});

test("rejects missing and invalid JWT", async () => {
  const missing = await request.get("/api/v1/users/me");
  const invalid = await request
    .get("/api/v1/users/me")
    .set("Authorization", "Bearer not-a-jwt");

  assert.equal(missing.status, 401);
  assert.equal(invalid.status, 401);
});

test("rejects expired JWT", async () => {
  const expired = createToken(-1);
  const response = await request
    .get("/api/v1/users/me")
    .set("Authorization", `Bearer ${expired}`);

  assert.equal(response.status, 401);
});

test("rejects validly signed tokens without an active matching session", async () => {
  const revokedToken = createToken("1h", "revoked-session-id");
  const response = await request
    .get("/api/v1/users/me")
    .set("Authorization", `Bearer ${revokedToken}`);

  assert.equal(response.status, 401);
});

test("updates full name and valid semesters", async () => {
  for (const semester of [5, 1, 8]) {
    const response = await request
      .patch("/api/v1/users/me")
      .set("Authorization", `Bearer ${token}`)
      .send({ currentSemester: semester });

    assert.equal(response.status, 200);
    assert.equal(response.body.data.currentSemester, semester);
  }

  const nameResponse = await request
    .patch("/api/v1/users/me")
    .set("Authorization", `Bearer ${token}`)
    .send({ fullName: "Updated Student" });

  assert.equal(nameResponse.status, 200);
  assert.equal(nameResponse.body.data.fullName, "Updated Student");
});

test("rejects invalid semester values", async () => {
  for (const semester of [0, 9, 2.5, -1, "5", null]) {
    const response = await request
      .patch("/api/v1/users/me")
      .set("Authorization", `Bearer ${token}`)
      .send({ currentSemester: semester });

    assert.equal(response.status, 400);
  }
});

test("rejects invalid full name values", async () => {
  for (const fullName of ["", "A", " ".repeat(10), 123, null]) {
    const response = await request
      .patch("/api/v1/users/me")
      .set("Authorization", `Bearer ${token}`)
      .send({ fullName });

    assert.equal(response.status, 400);
  }
});

test("rejects empty and non-object profile bodies", async () => {
  const empty = await request
    .patch("/api/v1/users/me")
    .set("Authorization", `Bearer ${token}`)
    .send({});
  const nullBody = await request
    .patch("/api/v1/users/me")
    .set("Authorization", `Bearer ${token}`)
    .set("Content-Type", "application/json")
    .send("null");
  const arrayBody = await request
    .patch("/api/v1/users/me")
    .set("Authorization", `Bearer ${token}`)
    .send([]);

  assert.equal(empty.status, 400);
  assert.equal(nullBody.status, 400);
  assert.equal(arrayBody.status, 400);
});

test("rejects protected and unexpected fields", async () => {
  for (const field of [
    { role: "admin" },
    { passwordHash: "changed" },
    { accountStatus: "suspended" },
    { otherId: "not-allowed" }
  ]) {
    const response = await request
      .patch("/api/v1/users/me")
      .set("Authorization", `Bearer ${token}`)
      .send(field);

    assert.equal(response.status, 400);
  }
});

test("lists active semesters sorted from 1 through 8", async () => {
  const response = await request
    .get("/api/v1/semesters")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 200);
  assert.equal(response.body.data.length, 8);
  assert.deepEqual(
    response.body.data.map(semester => semester.semesterNumber),
    [1, 2, 3, 4, 5, 6, 7, 8]
  );
});

test("requires authentication for semester listing", async () => {
  const response = await request.get("/api/v1/semesters");
  assert.equal(response.status, 401);
});

test("does not expose another student's profile route", async () => {
  const response = await request
    .patch("/api/v1/users/507f1f77bcf86cd799439012/me")
    .set("Authorization", `Bearer ${token}`)
    .send({ fullName: "Wrong Student" });

  assert.equal(response.status, 404);
  assert.equal(fakeUser.fullName, "Test Student");
});

test("logout deletes the active session", async () => {
  const logout = await request
    .post("/api/v1/auth/logout")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(logout.status, 200);

  const reused = await request
    .get("/api/v1/users/me")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(reused.status, 401);
});

test("rejects suspended accounts", async () => {
  fakeUser.accountStatus = "suspended";

  const response = await request
    .get("/api/v1/users/me")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 401);
});

test("returns a generic 500 response for database errors", async () => {
  User.findById = async () => {
    throw new Error("sensitive database detail");
  };

  const response = await request
    .get("/api/v1/users/me")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 500);
  assert.equal(response.body.message, "Internal server error");
  assert.equal(JSON.stringify(response.body).includes("sensitive"), false);
});

test("initializes eight semester records using idempotent upserts", async () => {
  const operations = [];
  Semester.updateOne = async (...args) => {
    operations.push(args);
    return { acknowledged: true };
  };

  await initializeSemesters();
  await initializeSemesters();

  assert.equal(operations.length, 16);
  for (const [index, [filter, update, options]] of operations.entries()) {
    const semesterNumber = (index % 8) + 1;
    assert.deepEqual(filter, { semesterNumber });
    assert.equal(update.$setOnInsert.semesterNumber, semesterNumber);
    assert.equal(options.upsert, true);
  }
});
