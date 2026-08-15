## Bugs Identified & Resolved

Please document each bug you found and fixed below.

### Bug 1
* **What was wrong?** *(In the event block if i clicked inside it i would automatically back out)*
* **How did you reproduce it?** *(by clicking inside the event block i would automatically back out)*
* **What was the root cause?** *(there was no event lisister )*
* **How did you fix it?** *(i added an event listener so that it compared that if current event is that of the target event then only it would close the tab like clicking the background )*

### Bug 2
* **What was wrong?**(they were saying that the search bar was overlapping as its max width was 576 but in the above section where max-width was 786 there we have written width:100% so i dont know what changed)
* **How did you reproduce it?**(by using inspect and shortening the width)
* **What was the root cause?**(the width of the search bar was fixed and not taking as per the screen size)
* **How did you fix it?**(i changed the width of the search bar to 100%)

### Bug 3
* **What was wrong?**(the category filter wasn't working as i got nothing for the rest categories except All)
* **How did you reproduce it?**(by clicking on the rest categories like food,music ,arts )
* **What was the root cause?**(the selectedCategory variable was not in lowercase )
* **How did you fix it?**(i converted selectedCategory to lowercase so that it matches the category name of the event)

### Bug 4
* **What was wrong?***(even when we incremented the amount of tickets it gave price as Nan)
* **How did you reproduce it?***(by increment the quantity it gave Nan as output)
* **What was the root cause?***(in parseint it converts into number but when we take a charcater it gave nan instead)
* **How did you fix it?***(In parseint i used replace to convert the non digits into blank space and only take digits)

### Bug 5
* **What was wrong?**(the filter didnt delete any passes from the array )
* **How did you reproduce it?**(by clicking on the detlete button and then again buying some passes of the same event. i got the total passes the once that were deleted plus the once that i bought  )
* **What was the root cause?**(the filter was not able to compare the id of the experience and the id of the pass as one was a sting and other was a number so it never truly deleted it)
* **How did you fix it?**(i converted the id of the experience to number so that it matches the id of the pass)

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

for bug4 
before : ![alt text](image-1.png)
after: ![alt text](image.png)

---
for bug3
before : ![alt text](image-2.png)
after : ![alt text](image-3.png)

---
for bug5

before : ![alt text](image-4.png)
after : ![alt text](image-5.png)

## AI Usage Disclosure

* **Did you use AI coding tools while solving this challenge?**  
  [ ] Yes  yes i did use gpt as i dont completely know javascipt 
  [ ] No

* **If yes, which parts did the AI assist you with, and how did you verify that the changes were correct?**  
  *Write your explanation here...*
  i used gpt to first tell mw various functions in the js that are normally used. it gave me event listener,event building and others and how to use them. then first i opened the bugged website on local host and saw the problems. i was able to identify bug1,3,4 . then i spotted bug 5 as well. i  =only took help in js as i am not well equipped with it.
