import {useState} from 'react';
import {useApp} from '@/context/AppContext.jsx';
import {validateContact} from '@/shared/utils/validation.js';

function Contact() {
  const {toast} = useApp();
  const [f, setF] = useState({
    name: '',
    email: '',
    msg: '',
  });
  const [er, setEr] = useState({});
  const [ok, setOk] = useState(false);
  const go = (e) => {
    e.preventDefault();
    const x = validateContact(f);
    setEr(x);
    if (!Object.keys(x).length) {
      setOk(true);
      toast('Message sent (demo)');
    }
  };
  return (
    <section className="sec narrow">
      <h1>Contact</h1>
      {ok ? (
        <div className="glass">
          Thanks {f.name}! We will reply soon (demo form, nothing is sent).
        </div>
      ) : (
        <form className="glass form" onSubmit={go} noValidate>
          <label>
            Name
            <input
              value={f.name}
              onChange={(e) =>
                setF({
                  ...f,
                  name: e.target.value,
                })
              }
            />
            <em>{er.name}</em>
          </label>
          <label>
            Email
            <input
              value={f.email}
              onChange={(e) =>
                setF({
                  ...f,
                  email: e.target.value,
                })
              }
            />
            <em>{er.email}</em>
          </label>
          <label>
            Message
            <textarea
              rows="4"
              value={f.msg}
              onChange={(e) =>
                setF({
                  ...f,
                  msg: e.target.value,
                })
              }
            />
            <em>{er.msg}</em>
          </label>
          <button className="btn">Send</button>
        </form>
      )}
    </section>
  );
}

export default Contact;
