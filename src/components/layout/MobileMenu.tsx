import Link from 'next/link'

interface MobileMenuProps {
  items: { href: string; label: string }[]
  shopUrl: string
  onClose: () => void
}

export default function MobileMenu({ items, shopUrl, onClose }: MobileMenuProps) {
  return (
    <div className="md:hidden bg-primary border-t border-primary-light">
      <div className="px-4 py-3 space-y-2">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="block py-2 text-sm text-gray-200 hover:text-white"
            onClick={onClose}
          >
            {item.label}
          </Link>
        ))}
        <a
          href={shopUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block btn-primary text-sm text-center mt-2"
          onClick={onClose}
        >
          쇼핑몰 바로가기
        </a>
      </div>
    </div>
  )
}
