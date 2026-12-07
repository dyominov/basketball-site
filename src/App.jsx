import React, { Component } from "react";
import { Button, Container, Navbar } from "react-bootstrap";
import "./App.css";

class App extends Component {
  goTo(route) {
    this.props.history.replace(`/${route}`);
  }

  componentDidMount() {
    const { renewSession } = this.props.auth;

    if (localStorage.getItem("isLoggedIn") === "true") {
      renewSession();
    }
  }

  render() {
    return (
      <div>
        <Navbar>
          <Container fluid>
            <Navbar.Brand>Basketball</Navbar.Brand>
            <Button
              variant="primary"
              className="btn-margin"
              onClick={this.goTo.bind(this, "result")}
            >
              Home
            </Button>
          </Container>
        </Navbar>
      </div>
    );
  }
}

export default App;
