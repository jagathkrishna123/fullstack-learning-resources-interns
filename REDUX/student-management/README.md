# Student Management (React + Redux Toolkit)

A simple student management app with Add, Update, and Delete operations.

## Run locally

```bash
npm install
npm run dev
```

## Redux concepts used

- `createSlice` — defines the student state, reducers, and actions.
- `configureStore` — creates the Redux store.
- `Provider` — makes the store available to React components.
- `useDispatch` — dispatches Redux actions.
- `useSelector` — reads student data from the store.

Student data is stored in Redux state in memory; it resets when the page is refreshed.
