BASE="http://127.0.0.1:8000"
JAR="/tmp/cookies.txt"
AUTH="Authorization: Bearer dev-dummy-token"
rm -f "$JAR"

# 201 register
curl -i -s -X POST "$BASE/auth/register" -H "Content-Type: application/json" -H "$AUTH" -d '{"email":"test@example.com","password":"secretpassword1","full_name":"Test User"}'

# 401 unauthenticated
curl -i -s -H "$AUTH" "$BASE/cities"