import { Icon } from './Icons.jsx';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <a className="brand footer-brand" href="#home"><Icon name="heart-fill" /><span>N<span className="brand-amp">&amp;</span>R</span></a>
      <p>MADE WITH <Icon name="heart-fill" /> AND A LITTLE PIXEL MAGIC</p>
      <a href="#home" className="back-top">BACK TO TOP <Icon name="arrow-up" /></a>
    </footer>
  );
}
