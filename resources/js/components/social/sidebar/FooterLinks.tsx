const footerLinks = [
    { label: 'About', href: '#' },
    { label: 'Privacy', href: '#' },
    { label: 'Terms', href: '#' },
    { label: 'Help', href: '#' },
];

export default function FooterLinks() {
    return (
        <footer className="px-2">
            <div className="flex flex-wrap gap-x-3 gap-y-2">
                {footerLinks.map((link) => (
                    <a
                        key={link.label}
                        href={link.href}
                        className="text-xs text-gray-400 transition hover:text-indigo-600"
                    >
                        {link.label}
                    </a>
                ))}
            </div>

            <p className="mt-3 text-xs text-gray-400">
                © {new Date().getFullYear()} Social-App. All rights reserved.
            </p>
        </footer>
    );
}