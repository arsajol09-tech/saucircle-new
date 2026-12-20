import { useParams } from 'react-router-dom'
import { MENU_ITEMS } from '../components/Layout'

export function Empty({ title, note }: { title: string; note: string }) {
  return (
    <section className="py-16 text-center">
      <h1 className="text-lg font-semibold">{title}</h1>
      <p className="mx-auto mt-2 max-w-xs text-sm text-ink/60">{note}</p>
    </section>
  )
}

export function MenuPage() {
  const { slug } = useParams()
  const label = MENU_ITEMS.find((m) => m.slug === slug)?.label ?? 'Not found'
  return <Empty title={label} note="This section is built in a later phase." />
}
