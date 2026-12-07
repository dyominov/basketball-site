import React from "react";
import ReactDOM from "react-dom";
import App from "./App";

it("renders without crashing", () => {
  const div = document.createElement("div");
  const auth = { renewSession: () => {} };
  ReactDOM.render(<App auth={auth} history={{ replace: () => {} }} />, div);
  expect(div.textContent).toContain("Basketball");
  ReactDOM.unmountComponentAtNode(div);
});
