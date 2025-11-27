/**
 * Initializes the display of the catalog and sets up the "Show More" button event.
 */
displayAllCatalogue();

/**
 * Handles the logic for displaying all catalog items.
 * Removes the class that limits the display to 3 articles and hides the "Show More" button when clicked.
 */
function displayAllCatalogue() {
  // Get the catalog list element
  const catalogueList = document.getElementById('articles-list');
  // Get the "Show More" button element
  const showMoreButton = document.getElementById('see-all-products-button');

  // Add click event listener to the "Show More" button
  showMoreButton.addEventListener('click', () => {
    // Remove the class that limits the display to 3 articles
    catalogueList.classList.remove('only-display-3-articles');
    // Hide the "Show More" button
    showMoreButton.classList.add('hidden');
  });
}
