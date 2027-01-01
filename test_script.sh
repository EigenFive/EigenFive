BASE="http://127.0.0.1:8000"
JAR="/tmp/cookies.txt"
AUTH="Authorization: Bearer dev-dummy-token"
rm -f "$JAR"

# 201 register
curl -i -s -X POST "$BASE/auth/register" -H "Content-Type: application/json" -H "$AUTH" -d '{"email":"test@example.com","password":"secretpassword1","full_name":"Test User"}'

# 401 unauthenticated
curl -i -s -H "$AUTH" "$BASE/cities"

# 401 bad login
curl -i -s -X POST "$BASE/auth/login" -H "Content-Type: application/json" -H "$AUTH" -d '{"email":"test@example.com","password":"wrong"}'

# 200 login (save cookie)
curl -i -s -c "$JAR" -X POST "$BASE/auth/login" -H "Content-Type: application/json" -H "$AUTH" -d '{"email":"test@example.com","password":"secretpassword1","role":"applicant"}'

# 200 session check
curl -i -s -b "$JAR" -H "$AUTH" "$BASE/auth/me"

# 200 list cities
curl -i -s -b "$JAR" -H "$AUTH" "$BASE/cities"

# 200 checklist
curl -i -s -b "$JAR" -H "$AUTH" "$BASE/cities/darmstadt/checklist?process=anmeldung"

# 400 invalid process
curl -i -s -b "$JAR" -H "$AUTH" "$BASE/cities/darmstadt/checklist?process=invalid"

# 404 unknown city
curl -i -s -b "$JAR" -H "$AUTH" "$BASE/cities/unknown/checklist?process=anmeldung"

# 200 checklist state (if wired)
curl -i -s -b "$JAR" -H "$AUTH" "$BASE/cities/darmstadt/checklist/state?process=anmeldung"

# 204 logout + 401 after
curl -i -s -b "$JAR" -H "$AUTH" -X POST "$BASE/auth/logout"
curl -i -s -b "$JAR" -H "$AUTH" "$BASE/cities"