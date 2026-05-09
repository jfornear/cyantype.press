import { connect } from 'react-redux';
import {
  completeProfile,
} from '../../store/login/actions';
import CompleteProfile from './CompleteProfile';

function mapStateToProps(state) {
  return {
    user: state.login.user,
  };
}

const mapDispatchToProps = {
  completeProfile,
};

export default connect(mapStateToProps, mapDispatchToProps)(CompleteProfile);
