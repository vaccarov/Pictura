```
Why did the developer go broke? Because he used up all his cache
```

## Assomption:

User wants an app that show photos of vegetables.
He wants to see random sorting of vegatable, and be able to filter and search for specific one (name, color etc...)
Note that I initially made 2 tabs (see steps below), but the same result can be achieve with a better UI using action buttons on the main screen.
Also note that I fully rely on a free API in order to fetch and filter images based on keywords and image caracteristics

## Steps:

#### Already achieved

* Boilerplate typescript app
* set project configuration
* Create 2 tabs Home and search
* show placeholders images in 3 rows like instagram
* click on image shows it in a popup
* handle cache to avoid redownloading images

## Remains to be done
* Remove tabs, search can be done in one page
Add + icon on bottom right that triggers input/filters buttons
* Modal backdrop should fill the entire screen
* Slide images from the popup or use arrows
search images feature (TBD if there is an image provider that have keywords or filtering options)
pinch to zoom change the grid disposition
...

code and UI improvments:
first opening helper
lint code
clear separation of css, unification of style/colors/paddings/margins using constants
improve the design (header should disspear when scrolling down)
separate providers/contexts instead of setting them in AppNavigator
translate raw text

the Modal backdrop should fill the entire screen, instead now it's not filling the top and bottom of the screen, while homescreen allows to use this space. It's the same problem when clicking on fab button, backdrop doesn't cover all the screen