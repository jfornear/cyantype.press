import React, { Component } from 'react';

class Toast extends Component {
  _isMounted = false;

  constructor(props) {
    super(props);

    this.state = {
      dismissed: false,
      hideToast: false,
      ignoreLastFetch: false,
    };

  }

  componentDidMount() {
    this._isMounted = true;

    if (this.props.autoDismiss) {
      if (this._isMounted) {
        setTimeout(() => {
          if (this._isMounted) {
            this.setState({
              hideToast: true,
            });
          }
        }, 3000);
      }
    }
  }

  componentWillUnmount() {
    this._isMounted = false;
  }

  dismissToast = () => {
    if (this._isMounted) {
      this.setState({
        dismissed: true,
      });
    }
  }

  dismissToastDelay = () => {
    if (this._isMounted) {
      setTimeout(() => {
        if (this._isMounted) {
          this.setState({
            dismissed: true,
          });
        }
      }, 600);
    }
  }

  render() {
    const {
      dismissToast,
      props: {
        text,
        bottom,
        autoDismiss,
        imageThumb,
      },
      state: {
        dismissed,
        toastPositionTop,
        hideToast,
      }
    } = this;

    return (
      <>
        {!dismissed ?
          <>
            {autoDismiss ?
              <>
                {!hideToast &&
                  <div className="toast-container">
                    {/*<div className="toast-overlay" onClick={dismissToast}></div>*/}
                    <div className={"toast toast-bottom"}>
                      <div className="toast-inner">
                        {text}
                      </div>
                    </div>
                  </div>
                }
              </>
            :
              <div className="toast-container">
                <div className={bottom ? "toast toast-bottom" : "toast"}>
                  {/*<div className="toast-overlay" onClick={dismissToast}></div>*/}
                  <div className="toast-inner">
                    {imageThumb &&
                      <div className="toast-image-thumb" style={{'backgroundImage':'url(' + imageThumb + ')'}}></div>
                    }
                    {text}
                  </div>
                </div>
              </div>
            }
          </>
        :
          null
        }
      </>
    );
  }
}


export default Toast;
