import { Icon } from './Icons.jsx';

export default function FloatingNav({ links, activeSection }) {
  return (
    <nav className="floating-nav" aria-label="Pindah bagian undangan">
      {links.map(({ id, label, icon }) => (
        <a
          className={`floating-nav-link${activeSection === id ? ' is-active' : ''}`}
          href={`#${id}`}
          key={id}
          aria-label={`Ke bagian ${label.toLowerCase()}`}
          aria-current={activeSection === id ? 'location' : undefined}
        >
          <Icon name={icon} className={`floating-nav-icon${id === 'details' ? ' floating-nav-icon-details' : ''}`} />
          <span className="floating-nav-label">{label}</span>
        </a>
      ))}
    </nav>
  );
}
