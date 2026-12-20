import { NavLink } from 'react-router-dom'
import { CampusIcon, ConnectIcon, PostIcon, ProfileIcon, ResearchIcon } from './Icons'

type Props = { onPost: () => void }

const item = 'flex flex-1 flex-col items-center justify-center gap-0.5 py-2 text-[11px] font-medium'

export default function BottomNav({ onPost }: Props) {
  const cls = ({ isActive }: { isActive: boolean }) =>
    `${item} ${isActive ? 'text-leaf' : 'text-ink/60'}`
  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white pb-[env(safe-area-inset-bottom)]"
    >
      <div className="mx-auto flex max-w-2xl">
        <NavLink to="/" end className={cls}><CampusIcon />Campus</NavLink>
        <NavLink to="/connect" className={cls}><ConnectIcon />Connect</NavLink>
        <button onClick={onPost} className={`${item} text-ink/60`} aria-haspopup="dialog">
          <PostIcon />Post
        </button>
        <NavLink to="/research" className={cls}><ResearchIcon />Research</NavLink>
        <NavLink to="/profile" className={cls}><ProfileIcon />Profile</NavLink>
      </div>
    </nav>
  )
}
