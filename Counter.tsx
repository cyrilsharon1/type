import React, { Component } from 'react';

// Define the shape of the component's state for type-safe updates and reads.
interface CounterState {
  count: number;
}

// This component has no props ({}), and its state follows CounterState.
class Counter extends Component<{}, CounterState> {
  // Initialize the state with a number, as required by CounterState.
  state: CounterState = {
    count: 0,
  };

  // Use the functional form so each click increments the latest state value.
  increment = (): void => {
    this.setState((previousState) => ({
      count: previousState.count + 1,
    }));
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
