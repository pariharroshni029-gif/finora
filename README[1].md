# FINORA

Personal finance and expense intelligence dashboard (BCA final-year project).

## Phase 1: design system, landing, login, registration
Files are in `src/main/resources/static/`, where Spring Boot will serve them from Phase 3.

Run: open `src/main/resources/static/index.html` in a browser (internet needed for Bootstrap and fonts).

Forms validate in the browser only. No account is created and nothing is sent until Phase 4.
localStorage holds the theme choice only, never financial data.

## Phase 2: dashboard
`dashboard.html`, `css/dashboard.css`, `js/dashboard.js`, `js/demo-data.js`.
Open `dashboard.html` directly, or use "View demo dashboard" on the login page.
All figures are demo data. It is not protected by login until Phase 4.

## Phase 3: Spring Boot and MySQL
Needs JDK 21, Maven and MySQL 8.
1. Set your own password in `database/setup.sql`, then run it: `mysql -u root -p < database/setup.sql` (in PowerShell, open `mysql -u root -p` and paste the statements).
2. Set `DB_PASSWORD` (PowerShell: `$env:DB_PASSWORD="your-password"`, macOS/Linux: `export DB_PASSWORD=your-password`). Do not commit the password.
3. `mvn spring-boot:run`
4. Open http://localhost:8080 and http://localhost:8080/api/status (expect database UP).
5. Optional: run `database/sample-data.sql` once.
6. Tests: `mvn test`

The pages still show demo data and there is no authentication yet. Run it on your own machine only.

## Phase 4: authentication
Registration, login and logout with Spring Security sessions, BCrypt hashes and CSRF protection.
`dashboard.html` now requires login. Open pages through http://localhost:8080, not as files.
Its figures are still demo data. Password reset by email is not implemented.

## Phase 5: transactions
Add, edit, delete, search, filter and page through your own transactions at `transactions.html`.
The dashboard now uses these records. Savings goals and notifications stay empty until later phases.
No database changes are needed.

## Phases 6 and 7: budgets, goals and insights
`plan.html` manages monthly category budgets and savings goals, and shows insights.
Insights are fixed rules plus a simple average forecast. No AI model is called.

## Phase 8: testing and deployment
- Test: `mvn test` (unit tests with JUnit and Mockito).
- Build: `mvn package`, then `java -jar target/finora-1.0.0.jar` with `DB_PASSWORD` set.
- Docker: `docker build -t finora .`, then run with `-p 8080:8080` and set `SPRING_DATASOURCE_URL`, `DB_USERNAME` and `DB_PASSWORD`.
- For a public server, use HTTPS and set `server.servlet.session.cookie.secure=true`.

Manual check: register, log in, add income and expenses, set a budget below your spending, add a goal, log out.

Not included: password reset by email, notification history, settings page.
