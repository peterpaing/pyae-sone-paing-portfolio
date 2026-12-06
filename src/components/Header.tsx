import GooeyNav from './GooeyNav'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-[3px] z-50 flex justify-center px-4 text-white">
      <GooeyNav items={navItems} />
    </header>
  )
}