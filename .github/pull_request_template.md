## Bugs Identified & Resolved

Please document each bug you found and fixed below.

### Bug 1
* **What was wrong?** *(Describe the incorrect behavior)*
  Clicking anywhere closes the modal box
* **How did you reproduce it?** *(List steps or interactions)*
  Open modal box and click anywhere
* **What was the root cause?** *(Why did it happen in the code?)*
  Event listener did not check if the click was on the backdrop itself
* **How did you fix it?** *(Explain your code change)*
  Checked if the click was on the backdrop itself before closing the modal(e.target == e.currentTarget)

### Bug 2
* **What was wrong?**
Horizontal scrollbar broke the  layout in mobile
* **How did you reproduce it?**
Resize browser window
* **What was the root cause?**
.hero-search-wrapper ---> fixed width :650px
* **How did you fix it?**
max-width :100% and width:100%

### Bug 3
* **What was wrong?**
  Category filter displayed nothing despite matching events exited 
* **How did you reproduce it?**
      Click on cateogry capsule than "All"
* **What was the root cause?**
  Event.category was compared in lowercase with uppercase category
* **How did you fix it?**
  to Compare case-insestively


### Bug 4
* **What was wrong?**
Total amount ----> NaN
* **How did you reproduce it?**
Open details modal add or subtract tickets

* **What was the root cause?**
parseInt contained non numeric character in string
* **How did you fix it?**
Stripping non digit characters before passing to parseInt

### Bug 5
* **What was wrong?**
cancelling pass was not removed sucessfully
* **How did you reproduce it?**
book a pass then cancel then refresh
* **What was the root cause?**
String and number comparison lead to conflicts
* **How did you fix it?**
convert expID to number before filtering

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
  *Write your explanation here...*
  Mobile layout crash out bug and 
  cancel booking bug
  the changes were verified after 
