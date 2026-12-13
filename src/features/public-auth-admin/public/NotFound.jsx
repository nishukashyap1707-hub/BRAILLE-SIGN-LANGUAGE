import {Link} from 'react-router-dom';
import {BackBtn} from '@/shared/components/BackButton.jsx';
import {Empty} from '@/shared/components/PageStates.jsx';

const NotFound = () => (
  <>
    <BackBtn />
    <Empty e="🧭" t="404 — Page not found" d="This page does not exist.">
      <Link className="btn" to="/">
        Go home
      </Link>
    </Empty>
  </>
);

export default NotFound;
