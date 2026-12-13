import Crud from '@/features/public-auth-admin/admin/Crud.jsx';
import {useLocalStorage} from '@/shared/hooks/useLocalStorage.js';

export function StoredCrud({k, title, init, cfg, pre}) {
  const [rows, setRows] = useLocalStorage(k, init);
  return <Crud title={title} rows={rows} setRows={setRows} cfg={cfg} pre={pre} />;
}
