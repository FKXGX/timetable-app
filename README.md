# Timetable

I built this weekly planner so I could see my next class on my phone and plan the whole week on a laptop. The layout takes inspiration from Apple Calendar, with a colour for each class and a compact day view on smaller screens.

## Try it

Open `index.html` in a browser. Start with the sample week, select a session to edit it, then switch to the day view to check the time and room. You can remove the sample entries without losing the classes you add.

## How I built it

I split the schedule into classes and weekly sessions. Each session points to a class by ID, so renaming a class updates every slot that uses it. I store start and end times in minutes, which lets the calendar position each block and check that it ends after it starts.

The markup and base layout live in `index.html`. I put the responsive styling in `style.css` and the calendar, filters and editing forms in `app.js`. There’s no build step.

The browser saves changes in local storage under `week1`. Clearing site data removes the schedule. It stays in the browser where you created it.
