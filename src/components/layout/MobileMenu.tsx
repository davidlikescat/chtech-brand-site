import Link from 'next/link'

interface MobileMenuProps {
  items: { href: string; label: string }[]
  onClose: () => void
}

export default function MobileMenu({ items, onClose }: MobileMenuProps) {
  return (
    <div className="md:hidden fixed inset-x-4 top-24 z-50 glass rounded-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
      <div className="px-4 py-6 space-y-4">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="block py-2 text-lg font-semibold text-text-muted hover:text-white transition-colors"
            onClick={onClose}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  )
}
