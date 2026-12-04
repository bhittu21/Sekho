import { useLang } from '../i18n'

export function Footer() {
  const { t } = useLang()
  return (
    <footer className="no-print mt-auto border-t border-rule/70">
      <div className="container-app flex flex-col gap-2 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p className="text-ink-2">{t.footer.line}</p>
        <p>{t.footer.note} {t.footer.license}.</p>
      </div>
    </footer>
  )
}
