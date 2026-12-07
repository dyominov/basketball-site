import React from "react";
import { Route, Router } from "react-router-dom";
import Callback from "./Callback/Callback";
import Auth from "./Auth/Auth";
import history from "./history";
import { createStore, applyMiddleware } from "redux";
import { Provider } from "react-redux";
import thunk from "redux-thunk";
// Redux DevTools are only enabled in development builds, so production users
// cannot inspect or replay the application state from the browser extension.
import { composeWithDevTools } from "redux-devtools-extension/developmentOnly";
import reducers from "./store/reducers";
import ResultContainer from "./container/ResultContainer";

const auth = new Auth();

const handleAuthentication = ({ location }) => {
  if (/access_token|id_token|error/.test(location.hash)) {
    auth.handleAuthentication();
  }
};

const store = createStore(
  reducers,
  composeWithDevTools(applyMiddleware(thunk))
);

export const makeMainRoutes = () => {
  return (
    <Provider store={store}>
      <Router history={history}>
        <div>
          <Route
            path=""
            render={props => <ResultContainer auth={auth} {...props} />}
          />
          <Route
            path="/callback"
            render={props => {
              handleAuthentication(props);
              return <Callback {...props} />;
            }}
          />
        </div>
      </Router>
    </Provider>
  );
};
