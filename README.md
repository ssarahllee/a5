# A5

## Authors

Names: Sarah Lee

Emails: sarahsl7@uci.edu

Note: the README template uses the word "app" to mean the "website" OR "mobile app" you build for this project.

## Project Basics

1. What framework(s) did you use?

I used Angular as the primary framework for developing my webapp, Bookends. I also used Bootstrap 5 to create responsive grid layouts and card components, alongside custom HTML, CSS, and TypeScript.

2. How can we run your app? Let us know any packages that need to be installed, what folder to start in, and either what file to open or what command(s) to run.

First, unzip the submitted project folder.
Then, open the a5 folder in Visual Studio Code. This is the root directory containing package.json, angular.json, and the src folder.
Open the project folder in a terminal. Make sure Node.js and npm are installed. Internet connection is required to retrieve book information and cover images from the Open Library API, as well as to load the custom fonts from Google Fonts.

Install the necessary dependencies:

```bash
npm install
```

Run the Angular development server:

```bash
npx ng serve
```

Open http://localhost:4200/ in a web browser.

3. How long, in hours, did it take you to complete this assignment?

13 hours

4. What online resources did you consult when completing this assignment? List specific URLs, and cite example queries given to any AI tools.

Previous lecture slides

https://angular.dev/cli/new
https://angular.dev/cli/generate/component
https://angular.dev/tutorials/learn-angular/14-routerLink
https://openlibrary.org/dev/docs/api/search
https://www.typescriptlang.org/docs/handbook/2/objects.html
https://angular.dev/guide/http/setup
https://angular.dev/guide/http/making-requests
https://www.w3schools.com/jsref/prop_win_localstorage.asp
https://www.w3schools.com/tags/att_button_disabled.asp
https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API
https://developer.mozilla.org/en-US/docs/Web/API/Storage/setItem
https://angular.dev/api/forms/NgModel
https://fonts.google.com/selection/embed
https://www.w3schools.com/css/css3_flexbox_container.asp
https://angular.dev/api/router/RouterLinkActive
https://www.w3schools.com/bootstrap5/bootstrap_cards.php

5. What classmates or other individuals did you consult as part of this assignment? What did you discuss?

I consulted my previous partner to brainstorm ideas and to give each other feedback during class. She asked how she should make her multiple pages, and I received feedback on how to make my idea more complex.

## Requirements

### Overall

6. How many assignment points do you believe you completed (replace the \*'s with your numbers)?

11/10

- 1/1 Styling
- 1/1 Re-used Component
- 1/1 Multiple pages
- 2/2 Interactivity
- 3/3 Advanced feature
- 2/2 Use of design/ accessibility principle (1 base + 1 bonus)
- 1/2 Overall compelling submission (1 base + 1 bonus)

### Part 1: Styling

7. In a couple of sentences, describe what **styling** you applied to your app to differentiate it from your framework's default components. Make sure to point out your colors, font, and other CSS property.

I wanted Bookends to have a warm, bookstore-inspired aesthetic, so I decided on the color scheme to consist of a warm cream background with forest green accents and white book cards. I used Lora for the website name, page headings, and book titles, and DM Sans for paragraph text, navigation, buttons, text inputs, and dropdowns. Lastly, I customized the CSS properties such as border radius, spacing & margins, rounded corners, and various font weights, to establish a consistent visual identity throughout the webapp.

### Part 2: Basic features

In a couple of sentences each, describe your app's ...

8. re-usable components.

I created a reusable BookCard component that displays a book's cover image, title, author names, and publication year, so that the pages maintain consistent styling while reducing unneccesary duplicates of HTML and CSS. The component receives idividual book objects through Angular and is reused thorughout both Dicover and My Library pages.

9. pages.

Bookends consists of two pages, Discover and My Library, which users can navigate between using the navigation bar. The Discover page allows users to search for books by title, author, or genre and add books to their personal library. My Library displays the user's saved books and allows them to manage their reading progress by changing reading statuses or removing books from their collection.

10. interactive feature(s).

The user can select a cateogry (title, author, or genre) and enter a search term to retrieve the matching books, then add those books to their personal library from the search results. Once added, they can then change each book's reading status to Want to Read, Currently Reading, or Finished, and also remove books from the collection.

### Part 3: Advanced feature

11. What advanced feature did your app implement? In **about a paragraph**, describe the feature, making sure to justify how it meaningfully impacts the user experience.

My primary advanced feature is the integration of the Open Library API. Rather than displaying a predefined collection of books, Bookends retrieves real book information based on the user's search input and selected search category. I used Angular's HttpClient to send API requests depending on the parameters, and the API returns information such as book titles, authors, publication years, and cover identifiers. This feature provides a more meaningful user experience because users can explore a large collection of books based on their own interests, rather than being limited to a fixed collection. I also implemented a storage using the browser's localStorage API. When the application is refreshed, the previously saved information is retrieved and restored. This allows the user's personal reading list to be managed over an extended period of time, so that they can maintain and keep up with their reading progress/status.

### Part 4: Design & accessibility

12. In about a paragraph, describe the design or accessibility principle that your app demonstrates, making sure to justify both **WHY that principle mattered** to prioritize for your app specifically, and HOW that principle is demonstrated in your app's functionality.

Bookends prioritizes responsive web design and user experience design. Through responsive design, users can discover books on their laptops or access their personal reading lists on their phones while visiting a bookstore or library. Using Bootstrap's grid system and CSS media querues, the number of book cards per row, navigation layout, search controls, heading sizes, and spacing vary based on screen size. Regarding user experience design, I prioritized visibility of system status and error prevention by creating active & disabled buttons, which provide immediate feedback while preventing duplicate selections. I also implemented a message that informs the user when no books match their search and then encourages a different search term or category. Additionally, for better accessibility, Bookends preserves search results & changes in the library when navigating between pages, to prevent users from losing their browsing progress. These design decisions create a more consistent, efficient, and intuitive experience while reducing user confusion.
