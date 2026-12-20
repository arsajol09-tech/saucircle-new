import { Link } from 'react-router-dom'
import { BellIcon, ConnectIcon, MenuIcon } from './Icons'

type Props = { onMenu: () => void; unread?: number }

export default function Header({ onMenu, unread = 0 }: Props) {
  const btn = 'relative flex h-10 w-10 items-center justify-center rounded-full text-ink hover:bg-mist'
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white pt-[env(safe-area-inset-top)]">
      <div className="mx-auto flex h-14 max-w-2xl items-center justify-between px-4">
        <Link to="/" className="text-xl font-bold tracking-tight">
          SAU <span className="text-leaf">Circle</span>
        </Link>
        <div className="flex items-center gap-1">
          <Link to="/updates" className={btn} aria-label={unread ? `Updates, ${unread} unread` : 'Updates'}>
            <BellIcon />
            {unread > 0 && (
              <span className="absolute right-1 top-1 min-w-[18px] rounded-full bg-leaf px-1 text-center text-[11px] font-semibold leading-[18px] text-white">
                {unread > 99 ? '99+' : unread}
              </span>
            )}
          </Link>
          <Link to="/connect" className={btn} aria-label="Messages"><ConnectIcon /></Link>
          <button onClick={onMenu} className={btn} aria-label="Open menu"><MenuIcon /></button>
        </div>
      </div>
    </header>
  )
}
