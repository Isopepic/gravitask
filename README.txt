Gravitask - COMP 307, Group 19
URL: https://fall2026-comp307-group19.cs.mcgill.ca/ 

(to deploy code on the server from gravitask repo : tar --exclude=config.php --exclude=.git -czf - . | ssh fall2026-comp307 'tar -xzf - -C ~/gravitask')


Members
Ismaël [261223852]: api/advisor.php, auth.php, cook.php, login.php,
  logout.php, register.php, resolve.php, util.php; js/advisor.js,
  center.js, cook.js, orbitmath.js
Norah Njonjo [ID]: HTML pages, css/, js/api.js, calendar.js,
  login.js, register.js, orbit.js
Mauricio Letort [261095855]: api/db.php, event_add/delete/update.php,
  events.php, sql/schema.sql

Not hand written (written with an LLM, Claude), Ismaël's part
- api/advisor.php: askLLM
- api/cook.php: loadBands
- js/cook.js: the gauge (COOK_LEVELS, drawGauge)
- js/session.js
- js/calendar.js: loading saved events, Delete button
- css/style.css: .delete-btn
- js/orbit.js: dot placement using orbitmath.js
Use of LLMs for some debugging and testing

Written with the help of an LLM, Mauricio's part
- js/calendar.js: Edit button and edit form, event type choice, keeping subjects after a refresh
- js/orbit.js, css/orbit.css: click a satellite to open its card
- api/db.php: updateEvent() type fix, length checks in validateEvent()

External API: Google Gemini. Libraries: none.