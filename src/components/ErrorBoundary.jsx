import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null, info: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error("React crashed:", error, info);
    this.setState({ info });
  }

  render() {
    if (this.state.error) {
      return (
        <div style={{ padding: 24, fontFamily: "system-ui" }}>
          <h2 style={{ marginTop: 0 }}>App crashed</h2>
          <pre style={{ whiteSpace: "pre-wrap", background: "#fff3f3", padding: 12, borderRadius: 8 }}>
            {String(this.state.error)}
          </pre>
          <p style={{ color: "#555" }}>
            Open DevTools → Console for the full stack trace.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}
