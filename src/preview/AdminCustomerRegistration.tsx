import { useEffect, useRef, useState } from 'react';
import { Text, View } from 'react-native';
import { Button, Field, Filters } from './Controls';
import { styles as s } from './styles';
import type { AdminRegistrationDraft, RegistrationsSource } from './registrations';

const empty: AdminRegistrationDraft = { displayName: '', type: 'PERSON', phone: '', email: '' };
export function AdminCustomerRegistration({ source, onCreated }: { source: RegistrationsSource; onCreated: (id: string) => void }) {
  const [open, setOpen] = useState(false); const [draft, setDraft] = useState(empty);
  const [review, setReview] = useState(false); const [busy, setBusy] = useState(false); const [message, setMessage] = useState('');
  const pending = useRef<AbortController | null>(null); useEffect(() => () => pending.current?.abort(), []);
  async function save() {
    if (busy) return; const controller = new AbortController(); pending.current = controller; setBusy(true); setMessage('');
    try { const result = await source.registerByAdmin(draft, controller.signal); if (!controller.signal.aborted) { setDraft(empty); setReview(false); setOpen(false); setMessage(`Invitación solicitada para ${draft.email.trim()}. Pedile al cliente que revise su correo.`); onCreated(result.id); } }
    catch (error) {
      if (controller.signal.aborted) return;
      const status = typeof error === 'object' && error !== null && 'status' in error ? error.status : undefined;
      if (status === 403) setMessage('Tu cuenta necesita permiso para enviar invitaciones.');
      else if (status === 409) setMessage('Ya hay una ficha o identidad con ese correo. Revisá el acceso desde Clientes.');
      else setMessage('No pudimos confirmar el envío del correo. Reintentá con los mismos datos para continuar el alta.');
    }
    finally { if (!controller.signal.aborted) setBusy(false); }
  }
  return <View style={s.card}><Text accessibilityRole="header" style={s.heading}>Registrar cliente</Text>
    <Text style={s.muted}>El cliente recibirá un correo para activar su cuenta. En el primer ingreso, ZITADEL le pedirá configurar el segundo factor.</Text>
    {message ? <Text accessibilityLiveRegion="polite" style={s.text}>{message}</Text> : null}
    {!open ? <Button title="Nuevo cliente" onPress={() => { setMessage(''); setOpen(true); }} /> : <>
      {review ? <><Text style={s.text}>Nombre: {draft.displayName}</Text><Text style={s.text}>Tipo: {draft.type === 'PERSON' ? 'Persona' : 'Empresa'}</Text><Text style={s.text}>Correo: {draft.email || 'Sin informar'}</Text><Text style={s.text}>Teléfono: {draft.phone || 'Sin informar'}</Text></> : <>
        <Field label="Nombre o razón comercial" value={draft.displayName} maxLength={120} onChange={displayName => setDraft({ ...draft, displayName })} />
        <Filters label="Tipo de cliente" value={draft.type} options={[{ value: 'PERSON', label: 'Persona' }, { value: 'COMPANY', label: 'Empresa' }]} onChange={type => setDraft({ ...draft, type })} />
        <Field label="Correo de acceso" value={draft.email} maxLength={254} kind="email" onChange={email => setDraft({ ...draft, email })} />
        <Field label="Teléfono (opcional)" value={draft.phone} maxLength={40} kind="phone" onChange={phone => setDraft({ ...draft, phone })} />
      </>}
      <Button title="Cancelar" disabled={busy} onPress={() => { setOpen(false); setReview(false); setMessage(''); }} />
      {review && <Button title="Volver a editar" disabled={busy} onPress={() => setReview(false)} />}
      <Button title={busy ? 'Guardando…' : review ? 'Crear cliente y enviar invitación' : 'Revisar alta'} disabled={busy || !draft.displayName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())} onPress={() => review ? void save() : setReview(true)} />
    </>}
  </View>;
}
