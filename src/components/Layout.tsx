import { type ReactNode, useEffect, useState } from 'react'
import { SiteShell } from '@seoul-dengoku/shared-web-ui'
import SidebarNavigation from './Sidebar'

export default function Layout({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem('smd-theme') === 'dark' }
    catch { return false }
  })
  const theme = dark ? 'dark' : 'light'
  useEffect(() => {
    document.documentElement.dataset.suiTheme = theme
  }, [theme])

  const themeToggle = (
    <button type="button" className="theme-toggle" aria-pressed={dark} onClick={() => {
      setDark(!dark)
      try { localStorage.setItem('smd-theme', dark ? 'light' : 'dark') }
      catch { /* The toggle also works without browser storage. */ }
    }}>
      어두운 화면 <span aria-hidden="true">{dark ? '켜짐' : '꺼짐'}</span>
    </button>
  )

  return (
    <SiteShell
      site="wiki"
      theme={theme}
      brand={
        <>
          서울 지하철 왕조
          <span className="wiki-brand-sub">공식 위키</span>
        </>
      }
      homeHref="/wiki/"
      navigation={<>{themeToggle}<SidebarNavigation /></>}
      navLabel="주요 표면과 문서 분류"
      menuLabel="전체 메뉴"
      skipLabel="본문으로 건너뛰기"
      footer={<a href="/wiki/license">라이선스와 권리 안내</a>}
    >
      {children}
    </SiteShell>
  )
}
