# React to TypeScript checkpoint

This folder contains TypeScript versions of the two React components from the checkpoint.

## Steps taken

1. Renamed the component files from `.jsx`/`.js` to `.tsx`, since they contain JSX and TypeScript.
2. Declared a `GreetingProps` interface so `name` is explicitly typed as a string.
3. Declared a `CounterState` interface so the class component's `count` state is explicitly typed as a number.
4. Supplied the props and state types to React's `Component` class.
5. Kept the original rendered content and added comments to explain the types and state update.

## Files

- `Greeting.tsx` — typed function component.
- `Counter.tsx` — typed class component.

These files are standalone examples. Add them to a React project configured for TypeScript to run them.
