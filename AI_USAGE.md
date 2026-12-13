# AI tool use

ChatGPT was used to review the assignment brief, draft the implementation sequence, and help create the initial app structure and implementation.

## Example of a correction

The first persistence helper calculated the new favourites list from the state value passed into the function. That value could be stale if a user tapped quickly. I changed the update to a Redux Toolkit async thunk that dispatches the toggle first and persists the resulting state from `getState()`. This makes storage reflect the latest reducer result.

I reviewed the generated code and adjusted it to match the app's folder structure, typed navigation, local storage choices and the PDF's offline-first requirements. I am responsible for understanding and checking all submitted code.
