import {useState} from 'react';
import {Empty} from '@/shared/components/PageStates.jsx';
import {Modal} from '@/shared/components/Modal.jsx';
import {useApp} from '@/context/AppContext.jsx';
import {DIFFICULTIES} from '@/features/public-auth-admin/admin/adminConfig.js';

function Crud({title, rows, setRows, cfg, pre}) {
  const {toast} = useApp();
  const [q, setQ] = useState('');
  const [fd, setFd] = useState('All');
  const [ed, setEd] = useState(null);
  const [del, setDel] = useState(null);
  const [er, setEr] = useState({});
  const shown = rows.filter(
    (r) =>
      (fd === 'All' || r.diff === fd) && JSON.stringify(r).toLowerCase().includes(q.toLowerCase()),
  );
  const save = (e) => {
    e.preventDefault();
    const x = {};
    cfg.fields.forEach(([k, l]) => {
      if (!String(ed[k] || '').trim()) x[k] = l + ' is required';
    });
    setEr(x);
    if (Object.keys(x).length) return toast('❌ Fix the errors');
    if (ed.id) {
      setRows(rows.map((r) => (r.id === ed.id ? ed : r)));
      toast('✅ Updated');
    } else {
      setRows([
        ...rows,
        {
          ...ed,
          id: pre + Date.now(),
        },
      ]);
      toast('✅ Created');
    }
    setEd(null);
  };
  return (
    <>
      <div className="row between">
        <h1>{title}</h1>
        <button
          className="btn"
          onClick={() => {
            setEr({});
            setEd({
              ...cfg.blank,
            });
          }}
        >
          + Add
        </button>
      </div>
      <div className="filters">
        <input
          type="search"
          aria-label="Search"
          placeholder="Search…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <select aria-label="Filter" value={fd} onChange={(e) => setFd(e.target.value)}>
          {['All', ...DIFFICULTIES].map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>
      </div>
      {shown.length ? (
        <div className="scroll">
          <table>
            <thead>
              <tr>
                {cfg.cols.map((c) => (
                  <th key={c}>{c}</th>
                ))}
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((r) => (
                <tr key={r.id}>
                  {cfg.cols.map((c) => (
                    <td key={c}>{r[c]}</td>
                  ))}
                  <td>
                    <button
                      className="btn ghost"
                      onClick={() => {
                        setEr({});
                        setEd(r);
                      }}
                    >
                      Edit
                    </button>{' '}
                    <button className="btn ghost" onClick={() => setDel(r)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <Empty t="Nothing found" d="Try different filters or add an item." />
      )}
      {ed && (
        <Modal title={ed.id ? 'Edit' : 'Add'} onClose={() => setEd(null)}>
          <form className="form" onSubmit={save} noValidate>
            {cfg.fields.map(([k, l, o]) => (
              <label key={k}>
                {l}
                {o ? (
                  <select
                    value={ed[k]}
                    onChange={(e) =>
                      setEd({
                        ...ed,
                        [k]: e.target.value,
                      })
                    }
                  >
                    {o.map((v) => (
                      <option key={v}>{v}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    value={ed[k] || ''}
                    onChange={(e) =>
                      setEd({
                        ...ed,
                        [k]: e.target.value,
                      })
                    }
                  />
                )}
                <em>{er[k]}</em>
              </label>
            ))}
            <button className="btn">Save</button>
          </form>
        </Modal>
      )}
      {del && (
        <Modal title="Delete item?" onClose={() => setDel(null)}>
          <p>This cannot be undone.</p>
          <div className="row">
            <button
              className="btn coral"
              onClick={() => {
                setRows(rows.filter((r) => r.id !== del.id));
                setDel(null);
                toast('🗑️ Deleted');
              }}
            >
              Delete
            </button>
            <button className="btn ghost" onClick={() => setDel(null)}>
              Cancel
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}

export default Crud;
