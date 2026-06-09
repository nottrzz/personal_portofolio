export const Footer = () => (
  <footer>
    <div className="f-brand">Rosi<span>zamhari</span></div>
    <div className="f-copy">© 2024 Rosizamhari · All rights reserved</div>
    <div className="f-links">
      {['ig', 'in', 'dr', 'be', 'gh'].map(s => <a key={s} href="#" className="f-link">{s}</a>)}
    </div>
  </footer>
);