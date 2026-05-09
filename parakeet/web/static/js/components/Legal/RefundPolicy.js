import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { store } from '../../store';

import HeaderLoggedIn from '../HeaderLoggedIn';
import HeaderLoggedOut from '../HeaderLoggedOut';
import Footer from '../Footer';

export default class RefundPolicy extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      loggedIn: store.getState().login.loggedIn,
    };
  }

  render() {
    return (
      <>
        <div className="home">
          {this.state.loggedIn ? <HeaderLoggedIn /> : <HeaderLoggedOut />}
          <Helmet>
            <title>Refund Policy • Learn Django & React</title>
            <meta property="og:title" content="Refund Policy • Learn Django & React" />
            <meta property="og:url" content="https://learndjangoreact.com/refund-policy" />
            <link rel="canonical" href={`https://learndjangoreact.com/refund-policy`} />
          </Helmet>
          <div className="page">
            <div className="container">
              <div className="page-legal">
                <div className="page-centered">
                  <div className="page-title">
                    <h1>Refund Policy</h1>
                  </div>
                  <div className="page-text">
                    <p><strong>All sales are final.</strong> The annual subscription to Learn Django &amp; React is sold as a one-time, non-refundable purchase.</p>

                    <h3>What you&rsquo;re buying</h3>
                    <p>A 12-month license that grants access to:</p>
                    <ol type="a">
                      <li>The private GitHub repository containing the full source for the example application;</li>
                      <li>Advanced tutorials and code walkthroughs;</li>
                      <li>The private Discord community for priority support.</li>
                    </ol>

                    <h3>Why we don&rsquo;t offer refunds</h3>
                    <p>Once your payment is processed we automatically invite your GitHub account to the private repository. At that moment you have the ability to clone, copy, or fork the entire codebase. Because the deliverable cannot be revoked from your local machine, refunds are not possible. Please make sure you understand what is included before you purchase.</p>

                    <h3>Cancellation</h3>
                    <p>You may cancel your subscription at any time from your <Link to="/account">account page</Link> or by emailing <a href="mailto:jesse@learndjangoreact.com">jesse@learndjangoreact.com</a>. Cancellation stops future renewals; it does not refund the current term.</p>

                    <h3>Chargebacks</h3>
                    <p>By completing checkout you agree not to initiate a chargeback for any reason covered by this policy. Disputes filed in violation of this policy may result in immediate termination of access and removal from the private repository and Discord.</p>

                    <h3>Exceptions</h3>
                    <p>We may, entirely at our discretion, issue a refund in cases of duplicate charges or proven technical inability to deliver access. Contact <a href="mailto:jesse@learndjangoreact.com">jesse@learndjangoreact.com</a> within 7 days of the charge.</p>

                    <h3>Questions</h3>
                    <p>If anything here is unclear, email <a href="mailto:jesse@learndjangoreact.com">jesse@learndjangoreact.com</a> <em>before</em> you purchase. We&rsquo;d rather answer questions than process disputes.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }
}
