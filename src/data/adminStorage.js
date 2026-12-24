const SIGNUPS_KEY = 'buildpropilot_signups';
const CONTACTS_KEY = 'buildpropilot_contacts';

function readList(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeList(key, list) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch {
    // Ignore storage quota errors
  }
}

export function getSignups() {
  return readList(SIGNUPS_KEY);
}

export function saveSignup({ name, email, address }) {
  const list = readList(SIGNUPS_KEY);
  const entry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: name.trim(),
    email: email.trim(),
    address: address.trim(),
    createdAt: new Date().toISOString(),
  };
  writeList(SIGNUPS_KEY, [entry, ...list]);
  return entry;
}

export function deleteSignup(id) {
  writeList(
    SIGNUPS_KEY,
    readList(SIGNUPS_KEY).filter((item) => item.id !== id)
  );
}

export function clearSignups() {
  writeList(SIGNUPS_KEY, []);
}

export function getContacts() {
  return readList(CONTACTS_KEY);
}

export function saveContact({ name, email, topic }) {
  const list = readList(CONTACTS_KEY);
  const entry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: name.trim(),
    email: email.trim(),
    topic: topic.trim(),
    createdAt: new Date().toISOString(),
  };
  writeList(CONTACTS_KEY, [entry, ...list]);
  return entry;
}

export function deleteContact(id) {
  writeList(
    CONTACTS_KEY,
    readList(CONTACTS_KEY).filter((item) => item.id !== id)
  );
}

export function clearContacts() {
  writeList(CONTACTS_KEY, []);
}
