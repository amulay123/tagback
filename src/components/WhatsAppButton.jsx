import { WHATSAPP_URL } from '../config.js';
import { WhatsAppIcon } from './Icons.jsx';

export default function WhatsAppButton() {
  return (
    <a className="wa-fab" href={WHATSAPP_URL} target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">
      <WhatsAppIcon size={28} />
    </a>
  );
}
