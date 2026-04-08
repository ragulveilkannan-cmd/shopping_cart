import React, { useState } from 'react';

// Render Props Pattern demonstration
export const MouseTracker = ({ render }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event) => {
    setPosition({
      x: event.clientX,
      y: event.clientY,
    });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      style={{ height: '100%', width: '100%' }}
    >
      {render(position)}
    </div>
  );
};

// Data fetcher with render props
export class DataFetcher extends React.Component {
  state = {
    data: null,
    loading: true,
    error: null,
  };

  componentDidMount() {
    this.fetchData();
  }

  componentDidUpdate(prevProps) {
    if (prevProps.url !== this.props.url) {
      this.fetchData();
    }
  }

  fetchData = async () => {
    this.setState({ loading: true, error: null });
    try {
      const response = await fetch(this.props.url);
      const data = await response.json();
      this.setState({ data, loading: false });
    } catch (error) {
      this.setState({ error, loading: false });
    }
  };

  render() {
    return this.props.render(this.state);
  }
}

// Toggle component with render props
export const Toggle = ({ children }) => {
  const [on, setOn] = useState(false);

  const toggle = () => setOn(!on);

  return children({
    on,
    toggle,
  });
};
