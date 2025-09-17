import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import QualityDashboard from './components/QualityDashboard';
import QualityPage from './pages/QualityPage';

const App = () => {
  return (
    <Router>
      <Switch>
        <Route path="/" exact component={QualityDashboard} />
        <Route path="/quality" component={QualityPage} />
      </Switch>
    </Router>
  );
};

export default App;