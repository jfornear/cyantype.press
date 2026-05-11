import React, { lazy, Suspense, Component } from 'react';
import { Link } from "react-router-dom";
import { store } from '../store';

const UpgradeModal = lazy(() => import('./UpgradeModal'));

const renderLoader = () => '';

class UpgradePrompt extends Component {
  constructor (props) {
    super(props);
    this.state = {
      loggedIn: store.getState().login.loggedIn,
      loggedInUsername: store.getState().login.user.username,
      loggedInUserProfile: store.getState().login.user.profile,
      showUpgradeModal: false,
    };

    this.handleOpenUpgradeModal = this.handleOpenUpgradeModal.bind(this);
    this.handleCloseUpgradeModal = this.handleCloseUpgradeModal.bind(this);
  }

  componentDidMount() {
    //console.log(localStorage.getItem('show-upgrade-modal-' + this.state.loggedInUsername))

    if (this.state.loggedIn && !this.state.loggedInUserProfile.is_pro) {
      const firstDateIsPastDayComparedToSecond = (firstDate, secondDate) => firstDate.setHours(0,0,0,0) + (86400000 * 7) - secondDate.setHours(0,0,0,0) < 0;
      const today = new Date()


      if (localStorage && !localStorage.getItem('show-upgrade-modal-' + this.state.loggedInUsername)) {
        localStorage.setItem('show-upgrade-modal-' + this.state.loggedInUsername, today);
        this.setState({
           showUpgradeModal: true,
        });
      } else if (localStorage && localStorage.getItem('show-upgrade-modal-' + this.state.loggedInUsername)) {
        const dayLastShown = new Date(localStorage.getItem('show-upgrade-modal-' + this.state.loggedInUsername))
        // const yesterday = new Date(today)
        // yesterday.setDate(yesterday.getDate() - 1)
        // console.log(firstDateIsPastDayComparedToSecond(dayLastShown, today))
        if (firstDateIsPastDayComparedToSecond(dayLastShown, today)) {
          localStorage.setItem('show-upgrade-modal-' + this.state.loggedInUsername, today);
          this.setState({
             showUpgradeModal: true,
          });
        }
      }

    }
  }

  handleOpenUpgradeModal(event) {
    if (event && event.preventDefault) event.preventDefault();
    this.setState({
      showUpgradeModal: true,
    });
  }

  handleCloseUpgradeModal(event) {
    if (event && event.preventDefault) event.preventDefault();
    this.setState({
      showUpgradeModal: false,
    });
  }

  render() {
    return (
      <>
        <UpgradeModal
          showUpgradeModal={this.state.showUpgradeModal}
          closeUpgradeModal={this.handleCloseUpgradeModal}
          openUpgradeModal={this.handleOpenUpgradeModal}
          showCancelButton={this.props.showCancelButton}
        />
      </>
    );
  }
}


export default UpgradePrompt;
