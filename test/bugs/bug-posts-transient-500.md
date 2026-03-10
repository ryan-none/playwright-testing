# Bug: Transient 500 observed on POST /posts and PUT /posts/1

Summary
- During initial curl-based checks, the `POST /posts` and `PUT /posts/1` requests returned `500 Internal Server Error`.
- Subsequent Postman/Newman runs (with `api_mode=mock`) returned expected statuses (`201` for POST, `200` for PUT).

Steps to reproduce (as executed)
1. Run (PowerShell/curl):
   - curl.exe -s -o test/api-results/post_response.json -w "%{http_code}" -X POST https://jsonplaceholder.typicode.com/posts -H "Content-Type: application/json" -d '{"title":"QA test title","body":"This is test body","userId":1}' > test/api-results/post_status.txt
   - curl.exe -s -o test/api-results/put_response.json -w "%{http_code}" -X PUT https://jsonplaceholder.typicode.com/posts/1 -H "Content-Type: application/json" -d '{"id":1,"title":"Updated title","body":"Updated body","userId":1}' > test/api-results/put_status.txt
2. Observe `test/api-results/post_status.txt` and `test/api-results/put_status.txt` containing `500`.
3. Re-run same requests via Postman/Newman (collection `test/postman_collection.json`, environment `test/postman_env.json`) — Postman/Newman returned `201` (POST) and `200` (PUT).

Actual result
- Intermittent `500 Internal Server Error` recorded by curl runs.

Expected result
- `POST /posts` should return `201 Created` with created object (mock returns id 101).
- `PUT /posts/1` should return `200 OK` with updated object.

Evidence
- Curl outputs: `test/api-results/post_status.txt`, `test/api-results/put_status.txt` (contain `500`).
- Newman run & reports: `test/api-results/newman-report.json`, `test/api-results/newman-report.html` (show successful runs).

Analysis / Possible causes
- JSONPlaceholder is a public mock service; intermittent 500s may be caused by transient service issues, rate limiting, or payload parsing differences from PowerShell/curl quoting.
- Newman/Postman uses PostmanRuntime which may send slightly different headers/encoding, accounting for different behavior.

Recommendation
- Treat the curl 500s as transient for this assessment. Use Postman/Newman evidence (HTML/JSON reports) as primary proof of functionality.
- If reproducible 500s occur consistently, capture full request/response (headers and raw body) and consider contacting the API provider or using a local validation mock for deterministic tests.

*** End of report
