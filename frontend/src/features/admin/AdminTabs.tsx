import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';

/** The three things the SRS asks of the Admin Panel (§2.2.7, §3.1.1). */
const TABS = ['users', 'scenarios', 'status'] as const;
/** Kept, but out of the way: tuning and the audit trail are rarely needed. */
const MORE = ['settings', 'audit'] as const;

const cls = ({ isActive }: { isActive: boolean }) => (isActive ? 'active' : undefined);

export function AdminTabs() {
  const { t } = useTranslation();
  return (
    <nav className="admin-tabs" aria-label={t('pages.admin.title')}>
      {TABS.map((k) => (
        <NavLink key={k} to={`/admin/${k}`} className={cls}>
          {t(`admin.tabs.${k}`)}
        </NavLink>
      ))}
      <span className="admin-more">
        <span className="muted">{t('admin.tabs.more')}</span>
        {MORE.map((k) => (
          <NavLink key={k} to={`/admin/${k}`} className={cls}>
            {t(`admin.tabs.${k}`)}
          </NavLink>
        ))}
      </span>
    </nav>
  );
}
