import SimpleIcons from 'react-simple-icons'
import { socials } from '../data/portfolio'

const SimpleIcon = SimpleIcons.default

function SocialLinks() {
  return (
    <div className="flex flex-wrap gap-3">
      {socials.map(({ label, href, icon: Icon, brandIcon }) => (
        <a key={label} href={href} className="social-link" aria-label={label}>
          {brandIcon ? <SimpleIcon name={brandIcon} size={18} aria-hidden="true" /> : <Icon size={18} aria-hidden="true" />}
          <span>{label}</span>
        </a>
      ))}
    </div>
  )
}

export default SocialLinks
