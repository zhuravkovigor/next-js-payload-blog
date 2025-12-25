import { LanguageSwitcher } from './LanguageSwitcher'

export default function Header() {
  return (
    <header>
      <h2>This is a header</h2>

      <LanguageSwitcher currentLocale="ru" />
    </header>
  )
}
