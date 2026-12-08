# A5
## Authors
Names: Nishiru Giragama

Emails: giragamn@uci.edu

Note: the README template uses the word "app" to mean the "website" OR "mobile app" you build for this project.

## Project Basics
1. What framework(s) did you use?
I used Angular, with the the movie database api


2. How can we run your app? Let us know any packages that need to be installed, what folder to start in, and either what file to open or what command(s) to run.

run npm install, and then ng serve

3. How long, in hours, did it take you to complete this assignment?
I think this project took me somewhere around 20-26 hours


4. What online resources did you consult when completing this assignment? List specific URLs, and cite example queries given to any AI tools.
I used a lot of resources for reference that I used from older projects including https://angular.dev and https://developer.mozilla.org/en-US/
I also used https://developer.themoviedb.org/docs/getting-started for the API, as well as https://fonts.google.com for my limelight font. I also referenced AI for questions like "why do I keep getting an error on this" for code I was stuck on, or "what are some things I can add to make my website more accessible", which is were I got the idea to add some darker contrast colors and the skip to main content button. 


5. What classmates or other individuals did you consult as part of this assignment? What did you discuss?
I didn't consult any classmates


## Requirements
### Overall
6. How many assignment points do you believe you completed (replace the *'s with your numbers)?

12/10
- 1/1 Styling
- 1/1 Re-used Component
- 1/1 Multiple pages
- 2/2 Interactivity
- 3/3 Advanced feature
- 2/2 Use of design/ accessibility principle (1 base + 1 bonus)
- 2/2 Overall compelling submission (1 base + 1 bonus)

### Part 1: Styling
7. In a couple of sentences, describe what **styling** you applied to your app to differentiate it from your framework's default components. Make sure to point out your colors, font, and other CSS property.

My website has a pastel pink and yellow theme with darker shadows of those colors, and I used them as CSS variables in styles.css so they could stay consistent. I used the font 'limelight', which popped up when I was researching theater like fonts. I used that for the logo font, and headings. The body text uses source sans 3. The other CSS properties I used were rounded borders and dotted lines. I used rounded borders for the buttons, as well as the cards, and I used dotten lines for dividers between headers and footer, as well as the stats, and timelines.

### Part 2: Basic features
In a couple of sentences each, describe your app's ...

8. re-usable components.
My website reusable components are the header and footer, which are repeated on every page, as well as the actor cards, which are reused for each actor in the search results, with each card reciveing its own actor through an input.
It also reuses the audition card for all the logged auditions. It recieves the auditions through input, and then sends status changes and delete requests back to the page through outputs.


9. pages.
My website has a home page, study page, actor info page, and audition tracker page. The home page includes a small introduction and links to the study and audition tracking page. The study page includes an actor search and browsing page. The actor details page includes an actors career timeline, stats, and information. The audition tracker page is a portal where users can track their auditions. 


10. interactive feature(s).
On the search page, you can search the actors by name, scroll through the results, and click a card to open the actor. On the details page, you can filter the timeline, and hide appearances where the actor appears as themselves, like on talkshows. On the auditions page, you can log auditions, update an auditions status from its cards, delete auditions, search and filter, and see your live stats.


### Part 3: Advanced feature
11. What advanced feature did your app implement? In **about a paragraph**, describe the feature, making sure to justify how it meaningfully impacts the user experience.

tmdb API: My website makes four requests to TMDB with paramteres, search, popular people, person details, and combined credits. The detail page fetches the last two at the same time using forkJoin. Instead of just listing credits, the app processes them into a  timeline. It groups the roles by year. calculates the actors rough age each year, and then computes stats like first credit, years active, and age at first credit. As someone who is an asipiring actor, and has dreamed of acting their whole like, this really matters to me. I am able to see actors I admire, and how long they spent in small roles before a breakout, as well as see their starting age.

Data backup to local storage: the audition tracker saves the full list of auditions to localStorage as a json string through as AuditionStore service, and parses it back when the site loads. Every add, status update, and delete is saved, so an actor's audition history stays there even when the website is refreshed or the browser is closed. That makes the tracker useful for following up on callbacks or auditions after weeks.


### Part 4: Design & accessibility
12. In about a paragraph, describe the design or accessibility principle that your app demonstrates, making sure to justify both **WHY that principle mattered** to prioritize for your app specifically, and HOW that principle is demonstrated in your app's functionality.

Responsive design: actors often check auditions and look things up on their phones between class, auditions, or on set, so the site should work on their phone as well as on a laptop. The header stacks the logo and nav on smaller screens. the actor and audition cards use CSS grid with auto-fill, so the number of columns adjusts to screen width. The actor profile stacks the photo above the info under 600px. The auditions page moves the form above the list under 800px. The heading scales with clamp()

Accessibility: I focused on keyboard and screen reader users. A skip to main content link appears after clicking tab once. Every interactive element has a dark pink contrasting outline. Status changes are announced with aria live regions, includng search result counts, "saved ____ in ____" after logging an audtion and the filtered count of auditions. Errors use role= 'alert'. the file/tv filter buttons use aria pressed so screen readers say which one got picked. Every input has a label, and the delete and status controls have labels like delete audition for ___, instead of just delete. Actor headshots have alt text, and each actor card has a link over the card so the screen readers hear the name once instead of the entire card text. 

