import React from 'react';

export default class LogoutPage extends React.Component {
  constructor (props) {
    super(props);
    this.state = {
    };
  }

  componentDidMount() {
    //console.log("LogoutPage")
    this.props.onLogOutSuccess();
  }

  render() {
    return (
      <></>
    );
  }
}
