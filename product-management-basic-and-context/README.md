# Product Management React Examples

This project includes two versions of the same product management app:

- `src/basic/` — state and props version (App + ProductList)
- `src/context/` — Context API version (ProductProvider + App + ProductList)

## Run

```bash
npm install
npm run dev
```

The default entry point loads the Context API version. To run the basic version, change the App import in `src/main.jsx` to `./basic/App`.

Images are previewed locally with `URL.createObjectURL`; they are not uploaded to a server or persisted after refresh.
