import GooeyNav from './GooeyNav'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export default function Header() {
  return (
    <header className="relative z-10 flex justify-center px-4 py-6">
      <GooeyNav items={navItems} />
    </header>
  )
}