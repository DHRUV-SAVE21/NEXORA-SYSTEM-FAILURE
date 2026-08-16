## Bugs Identified & Resolved

Please document each bug you found and fixed below.

### Bug 1 Filter Tabs-wrong filtering
* **What was wrong?** * *Filter tabs do not filter out the experiences as per their titles*  
* **How did you reproduce it?** *On the discover page starting from the all tab check all the filter tabs one by one. Every filter shows No responses match the currest criteria, refresh to check again*
* **What was the root cause?** *The category filtering logic converted the category to lowercase before comparing it with selected Category. since they were compared with differing cases the answer was always false*
* **How did you fix it?** *Removed .toLowerCase() from exp.category so both values are compared using the same capitalization and answer is returned appropriately.*

### Bug 2 Details Modal closing - wrong event handlng
* **What was wrong?** * *The details modal closes on clicking anywhere on the screen (except the save or book buttons)*
* **How did you reproduce it?** *On clicking the the details button a modal opens up showing all the details of the event, clicking on the cross in the top right closes the modal. But so does clicking anywhere on the modal*
* **What was the root cause?** *The detailsModal click listener closes the modal for every click without checking whether the click occurred directly on the modal or on the backdrop.*
* **How did you fix it?** *Added a check using e.target === e.currentTarget so closeDetailsModal() is only called when the backdrop itself is clicked.*

### Bug 3 NaN on increment or decrement of price - wrong data conversion
* **What was wrong?** *The price for the event shows NaN on inc/dec inside details modal*
* **How did you reproduce it?** *The total price should equal the experience's base price multiplied by the selected ticket quantity.*
* **What was the root cause?** *The price is stored as string with rupee symbol at the start but parseInt() cannot parse a number when the first character is a non-digit so it returns NaN. Multiplying NaN by the ticket quantity therefore produces NaN.*
* **How did you fix it?** *Removed non-digit characters from the price string before converting it to a number using replace(/[^\d]/g, '') and parseInt().*

### Bug 4 Pass Cancellation -wrong state persisting
* **What was wrong?** *Cancelled passes remain booked after refreshing*
* **How did you reproduce it?** *Cancel a booked pass, it is removed while the session is running, if it is refreshed it comes back under booked*
* **What was the root cause?** *The experienceId passed to cancelBooking() is a string, while pass.experienceId stored in the booking state is a number. The strict inequality comparison (!==) therefore treats them differently, causing the .filter() operation to keep the pass instead of removing/updating it.*
* **How did you fix it?** *Converted experienceId to a number while comparing it with pass.experienceId*

### Bug 5 Home page responsiveness
* **What was wrong?** *Resizing the browser to a mobile viewport does not wrap the herosection or the searchbar*
* **How did you reproduce it?** *The search wrapper retains a fixed width of 650px on small screens, causing it to overflow the viewport and contribute to horizontal scrolling/misalignment*
* **What was the root cause?** *The desktop .hero-search-wrapper has a fixed width of 650px, but the mobile media query did not override this width for viewports below 576px.*
* **How did you fix it?** *Added a mobile media-query rule setting .hero-search-wrapper to width: 100% !important.*

---

## Testing Checklist

Please verify that you have tested the following functionality:

- [ ] **Desktop Responsive layout** (No horizontal scrollbars or wrapping layout breakages)
- [ ] **Mobile / Tablet Responsive layout** (Hamburger navigation, search bar wrapping, and card margins are clean)
- [ ] **Search Functionality** (Search parses and dynamically updates experiences case-insensitively)
- [ ] **Filter Tabs** (Quick tags filter by category correctly in conjunction with search queries)
- [ ] **Details Modal** (Clicking a card opens details, close button / backdrop clicks function correctly)
- [ ] **Quantity Selector** (Plus / minus buttons update number and recalculate pricing correctly)
- [ ] **Persistence** (Booked passes and saved experiences survive a page refresh using localStorage)

---

## Screenshots (Optional)

Please attach before/after screenshots showing layout or UI fixes if applicable.

| Before Fix | After Fix |
| :--- | :--- |
| *Insert image* | *Insert image* |

---

## AI Usage Disclosure

* **Did you use AI coding tools while solving this challenge?**  
  [y] Yes  
  [ ] No

* **If yes, which parts did the AI assist you with, and how did you verify that the changes were correct?**  
  *I used Ai to assist me with javascript syntax. I verified the fixes by reproducing the original issues, testing the affected features after making the changes, refreshing the application to verify persistence, and testing the responsive layout at smaller viewport sizes.*
