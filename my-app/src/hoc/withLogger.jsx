import React from 'react';

/**
 * Higher Order Component (HOC) that logs when a component mounts, unmounts, or updates.
 * This demonstrates the HOC pattern for cross-cutting concerns (like logging or analytics).
 */
export function withLogger(WrappedComponent) {
  return class WithLogger extends React.Component {
    componentDidMount() {
      console.log(`[HOC Logger]: ${WrappedComponent.name || 'Component'} mounted`);
    }

    componentDidUpdate(prevProps) {
      console.log(
        `[HOC Logger]: ${WrappedComponent.name || 'Component'} updated`,
        'Previous Props:', prevProps,
        'Current Props:', this.props
      );
    }

    componentWillUnmount() {
      console.log(`[HOC Logger]: ${WrappedComponent.name || 'Component'} will unmount`);
    }

    render() {
      // Pass through all standard props
      return <WrappedComponent {...this.props} />;
    }
  };
}
