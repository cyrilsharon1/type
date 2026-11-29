import React from 'react';

// Describe the props this component accepts. TypeScript will require callers
// to provide a `name` value that is a string.
interface GreetingProps {
  name: string;
}

// The props annotation makes the component's input type explicit.
const Greeting = ({ name }: GreetingProps) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;
