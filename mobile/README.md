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
* Modal backdrop should fill the entire screen
* Slide images from the popup
* Remove tabs, search can be done in one page
* Add + icon on bottom right that triggers search layer
* pinch to zoom change the grid disposition
* first opening helper

## Remains to be done
* Search by color

## code and UI improvments:
* lint code
* clear separation of css, unification of style/colors/* paddings/margins using constants
* separate providers/contexts instead of setting them in AppNavigator
* translate raw text
