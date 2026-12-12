// Piktogramme für Geräte – eigene, schlichte Strichzeichnungen (48 × 48, Linienfarbe = Textfarbe).
// Ein Artikel kann eins davon bekommen; angezeigt wird es nur, wenn eins ausgewählt ist.

const P = (id, name, gruppe, svg, stichworte = '') => ({ id, name, gruppe, svg, stichworte });

export const GRUPPEN = ['Kasse', 'Netzwerk & IT', 'Strom & Kabel', 'Büro & Medien', 'Kleinteile'];

export const PIKTOGRAMME = [
  // ---------------------------------------------------------------- Kasse
  P('kassen-pc', 'Kassen-PC', 'Kasse', '<rect x="10" y="8" width="16" height="32" rx="2"/><path d="M14 14h8M14 19h8"/><circle cx="18" cy="33" r="2"/><rect x="30" y="20" width="10" height="20" rx="1.5"/><path d="M33 26h4"/>', 'beetle pos computer'),
  P('aio', 'All-in-one-Kasse', 'Kasse', '<rect x="7" y="7" width="34" height="24" rx="2"/><path d="M11 27h26" opacity=".4"/><path d="M24 31v6M14 41h20"/><path d="M28 18l4 4" />', 'touch pos-pc'),
  P('monitor', 'Bildschirm', 'Kasse', '<rect x="5" y="8" width="38" height="25" rx="2"/><path d="M24 33v6M15 41h18"/>', 'display touchscreen'),
  P('touchscreen', 'Touchscreen', 'Kasse', '<rect x="5" y="8" width="38" height="25" rx="2"/><path d="M24 33v6M15 41h18"/><path d="M26 29v-9a2 2 0 0 1 4 0v5l3 1v4" />', 'touch'),
  P('kundendisplay', 'Kundendisplay', 'Kasse', '<rect x="9" y="8" width="30" height="14" rx="2"/><path d="M14 15h20"/><path d="M24 22v14M16 40h16"/>', 'customer display'),
  P('sco', 'Selbstbedienungskasse', 'Kasse', '<rect x="12" y="4" width="18" height="13" rx="1.5"/><path d="M21 17v4"/><path d="M8 21h30l-3 10H11z"/><path d="M13 31v12M33 31v12M10 43h26"/><path d="M38 24h4"/>', 'sco self checkout'),
  P('bondrucker', 'Bondrucker', 'Kasse', '<path d="M9 22h30v18H9z"/><path d="M15 22V12h18v10"/><path d="M17 12V5h14v7" opacity=".5"/><path d="M14 30h20"/><circle cx="34" cy="35" r="1.5"/>', 'drucker kassendrucker epson tm'),
  P('etikettendrucker', 'Etikettendrucker', 'Kasse', '<rect x="8" y="14" width="32" height="22" rx="3"/><path d="M14 36v6h20v-6"/><path d="M18 39h12"/><circle cx="24" cy="25" r="5"/>', 'label'),
  P('kassenschublade', 'Kassenschublade', 'Kasse', '<path d="M6 18h36v20H6z"/><path d="M6 26h36"/><path d="M20 31h8"/><path d="M10 18l4-6h20l4 6"/>', 'geldlade cash drawer'),
  P('geldwaage', 'Geldwaage', 'Kasse', '<path d="M10 32h28l-3 8H13z"/><path d="M14 32c0-6 4-10 10-10s10 4 10 10"/><circle cx="20" cy="16" r="4"/><circle cx="29" cy="14" r="4"/>', 'münzen'),
  P('ec-terminal', 'Kartenterminal', 'Kasse', '<rect x="13" y="4" width="22" height="40" rx="3"/><rect x="17" y="9" width="14" height="9" rx="1"/><path d="M18 24h2M23 24h2M28 24h2M18 29h2M23 29h2M28 29h2M18 34h2M23 34h2M28 34h2"/>', 'ec zahlung pinpad ccv ingenico verifone'),
  P('kartenleser', 'Kartenleser / RFID', 'Kasse', '<rect x="6" y="14" width="26" height="18" rx="3"/><path d="M6 20h26"/><path d="M36 16a10 10 0 0 1 0 14M40 12a16 16 0 0 1 0 22"/>', 'nfc rfid legic'),
  P('scanner', 'Kassenscanner', 'Kasse', '<path d="M6 26h36v12H6z"/><path d="M12 26V12h24v14"/><path d="M16 18h16" stroke-dasharray="2 2"/><path d="M10 32h28" opacity=".4"/>', 'magellan einbauscanner'),
  P('handscanner', 'Handscanner', 'Kasse', '<path d="M14 6h20l2 12-8 4-2 20h-8l2-20-6-4z"/><path d="M20 10h8" opacity=".5"/>', 'gryphon barcode'),
  P('ladeschale', 'Ladeschale', 'Kasse', '<path d="M10 32h28v8H10z"/><path d="M16 32V18h16v14"/><path d="M22 23l4 0-3 5h4" />', 'cradle dock'),
  P('waage', 'Waage', 'Kasse', '<path d="M6 34h36v6H6z"/><path d="M10 28h28v6"/><rect x="18" y="12" width="12" height="8" rx="1"/><path d="M24 20v8"/>', 'scale ariva mettler bizerba'),
  P('pruefgewicht', 'Prüfgewicht', 'Kasse', '<path d="M14 18h20l5 22H9z"/><circle cx="24" cy="12" r="5"/><path d="M19 32h10"/>', 'eichung gewicht kg'),
  P('ampel', 'Kassenampel / LED', 'Kasse', '<rect x="17" y="4" width="14" height="30" rx="7"/><circle cx="24" cy="12" r="3"/><circle cx="24" cy="20" r="3"/><circle cx="24" cy="28" r="3" opacity=".5"/><path d="M24 34v10"/>', 'licht led'),
  P('tastatur', 'Tastatur', 'Kasse', '<rect x="4" y="15" width="40" height="18" rx="2"/><path d="M9 21h2M14 21h2M19 21h2M24 21h2M29 21h2M34 21h4M9 27h4M16 27h16M35 27h3"/>', 'keyboard'),
  P('maus', 'Maus', 'Kasse', '<rect x="15" y="8" width="18" height="32" rx="9"/><path d="M24 8v10M15 18h18"/>', 'mouse'),

  // ---------------------------------------------------------------- Netzwerk & IT
  P('netzwerkkabel', 'Netzwerkkabel', 'Netzwerk & IT', '<path d="M16 6h16v14l-3 4H19l-3-4z"/><path d="M20 10v4M24 10v4M28 10v4"/><path d="M24 24v6c0 6-12 4-12 10v4"/>', 'patchkabel lan rj45 cat'),
  P('switch', 'Switch', 'Netzwerk & IT', '<rect x="4" y="16" width="40" height="16" rx="2"/><path d="M9 22h4v4H9zM16 22h4v4h-4zM23 22h4v4h-4zM30 22h4v4h-4z"/><circle cx="39" cy="24" r="1.5"/>', 'netzwerk huawei'),
  P('router', 'Router', 'Netzwerk & IT', '<rect x="6" y="24" width="36" height="12" rx="2"/><path d="M14 24l-3-12M34 24l3-12"/><circle cx="14" cy="30" r="1.5"/><circle cx="20" cy="30" r="1.5"/><path d="M28 30h8"/>', 'cisco'),
  P('firewall', 'Firewall', 'Netzwerk & IT', '<path d="M24 5l15 6v11c0 10-7 17-15 21C16 39 9 32 9 22V11z"/><path d="M9 20h30M9 29h29M18 11v9M30 11v9M24 20v9M16 29v9M32 29v8"/>', 'fortigate barracuda sicherheit'),
  P('accesspoint', 'WLAN-Access-Point', 'Netzwerk & IT', '<ellipse cx="24" cy="34" rx="15" ry="6"/><path d="M16 22a11 11 0 0 1 16 0M12 17a17 17 0 0 1 24 0"/><circle cx="24" cy="26" r="1.5"/>', 'wlan wifi ap'),
  P('glasfaser', 'Glasfaser', 'Netzwerk & IT', '<path d="M6 30c8 0 8-12 18-12s10 12 18 12"/><path d="M6 36c8 0 8-12 18-12s10 12 18 12" opacity=".5"/><circle cx="6" cy="30" r="2"/><circle cx="42" cy="30" r="2"/>', 'lwl ftth'),
  P('telefon', 'Telefon / TAE', 'Netzwerk & IT', '<path d="M13 8c-4 0-6 4-5 8 3 11 10 19 21 23 4 1 8-1 8-5l-6-5-4 3c-4-2-8-6-10-10l3-4z"/>', 'tae rj11 repeater'),
  P('server', 'Server', 'Netzwerk & IT', '<rect x="10" y="6" width="28" height="10" rx="1.5"/><rect x="10" y="19" width="28" height="10" rx="1.5"/><rect x="10" y="32" width="28" height="10" rx="1.5"/><path d="M15 11h2M15 24h2M15 37h2M28 11h6M28 24h6M28 37h6"/>', 'pyramid storeserver bo-pc'),
  P('thin-client', 'Thin Client / Mini-PC', 'Netzwerk & IT', '<rect x="16" y="6" width="16" height="34" rx="2"/><path d="M20 12h8"/><circle cx="24" cy="33" r="2"/><path d="M12 42h24"/>', 'hp t630 mini pc'),
  P('festplatte', 'Festplatte / SSD', 'Netzwerk & IT', '<rect x="9" y="8" width="30" height="32" rx="2"/><circle cx="24" cy="21" r="7"/><circle cx="24" cy="21" r="1.5"/><path d="M14 35h6"/>', 'hdd ssd'),
  P('hub', 'USB-Hub', 'Netzwerk & IT', '<rect x="8" y="18" width="32" height="12" rx="3"/><path d="M13 24h4M21 24h4M29 24h4"/><path d="M40 24h4"/>', 'usb hub'),
  P('kvm', 'KVM-Switch', 'Netzwerk & IT', '<rect x="6" y="20" width="36" height="12" rx="2"/><path d="M12 26h3M18 26h3M24 26h3M30 26h3"/><path d="M12 20v-6h8M36 20v-6h-8"/>', 'kvm'),

  // ---------------------------------------------------------------- Strom & Kabel
  P('netzteil', 'Netzteil', 'Strom & Kabel', '<rect x="8" y="16" width="22" height="16" rx="3"/><path d="M14 24l4-4v8l4-4"/><path d="M30 24h6c4 0 6 3 6 6v8"/>', 'power supply'),
  P('stromkabel', 'Stromkabel', 'Strom & Kabel', '<path d="M14 6v8M22 6v8"/><path d="M10 14h16v8a8 8 0 0 1-16 0z"/><path d="M18 30v4c0 6 8 6 8 0s8-6 8 0v8"/>', 'netzkabel kaltgeräte'),
  P('kabel', 'Kabel', 'Strom & Kabel', '<ellipse cx="24" cy="24" rx="16" ry="9"/><ellipse cx="24" cy="24" rx="10" ry="5"/><path d="M40 24v10h4"/>', 'kabel rolle'),
  P('usbkabel', 'USB-Kabel', 'Strom & Kabel', '<rect x="18" y="4" width="12" height="12" rx="1"/><path d="M21 8h2M25 8h2"/><path d="M16 16h16v6H16z"/><path d="M24 22v8c0 6 8 4 8 10v4"/>', 'usb'),
  P('videokabel', 'HDMI / DisplayPort', 'Strom & Kabel', '<path d="M14 8h20v8l-3 4H17l-3-4z"/><path d="M18 12h12"/><path d="M24 20v8c0 6-10 4-10 10v4"/>', 'hdmi dp dvi vga'),
  P('adapter', 'Adapter', 'Strom & Kabel', '<rect x="6" y="18" width="14" height="12" rx="2"/><rect x="28" y="18" width="14" height="12" rx="2"/><path d="M20 24h8"/><path d="M10 22v4M14 22v4M36 22h2v4h-2"/>', 'adapter kupplung'),
  P('steckdosenleiste', 'Steckdosenleiste', 'Strom & Kabel', '<rect x="4" y="18" width="40" height="12" rx="3"/><circle cx="12" cy="24" r="2.5"/><circle cx="21" cy="24" r="2.5"/><circle cx="30" cy="24" r="2.5"/><path d="M38 21v6"/>', 'mehrfachstecker'),
  P('batterie', 'Akku / Batterie', 'Strom & Kabel', '<rect x="8" y="16" width="28" height="16" rx="2"/><path d="M36 21h4v6h-4"/><path d="M13 21v6M18 21v6M23 21v6"/>', 'akku'),
  P('relais', 'Relais / Steuerbox', 'Strom & Kabel', '<rect x="10" y="12" width="28" height="24" rx="2"/><path d="M16 30l6-12 4 8 3-4 3 8"/><path d="M14 36v6M34 36v6"/>', 'controllerbox'),

  // ---------------------------------------------------------------- Büro & Medien
  P('laserdrucker', 'Bürodrucker', 'Büro & Medien', '<path d="M6 18h36v16H6z"/><path d="M12 18V8h24v10"/><path d="M12 30h24v12H12z"/><circle cx="36" cy="24" r="1.5"/>', 'laser tintenstrahl lexmark'),
  P('toner', 'Toner / Trommel', 'Büro & Medien', '<rect x="5" y="17" width="38" height="14" rx="7"/><path d="M12 17v14M36 17v14"/>', 'trommel belichtung'),
  P('papierrolle', 'Bonrolle / Papier', 'Büro & Medien', '<ellipse cx="18" cy="24" rx="8" ry="14"/><ellipse cx="18" cy="24" rx="2.5" ry="4.5"/><path d="M18 10h18c4 0 6 6 6 14s-2 14-6 14H18"/>', 'thermopapier'),
  P('headset', 'Headset', 'Büro & Medien', '<path d="M10 28v-6a14 14 0 0 1 28 0v6"/><rect x="6" y="26" width="7" height="12" rx="3"/><rect x="35" y="26" width="7" height="12" rx="3"/><path d="M38 38c0 4-6 5-10 5"/>', 'vocovo kopfhörer'),
  P('lautsprecher', 'Lautsprecher', 'Büro & Medien', '<path d="M8 19h8l10-8v26l-10-8H8z"/><path d="M32 18a9 9 0 0 1 0 12M36 13a16 16 0 0 1 0 22"/>', 'audio'),
  P('mediaplayer', 'Medienplayer', 'Büro & Medien', '<rect x="6" y="14" width="36" height="20" rx="3"/><path d="M21 19l8 5-8 5z"/>', 'player'),
  P('kamera', 'Kamera', 'Büro & Medien', '<rect x="6" y="14" width="36" height="24" rx="3"/><path d="M16 14l3-5h10l3 5"/><circle cx="24" cy="26" r="7"/>', 'top down reader cam'),
  P('tablet', 'Tablet', 'Büro & Medien', '<rect x="10" y="5" width="28" height="38" rx="3"/><path d="M21 38h6"/>', 'ipad'),
  P('mde', 'Mobiles Datengerät', 'Büro & Medien', '<rect x="13" y="4" width="22" height="40" rx="4"/><rect x="17" y="9" width="14" height="14" rx="1"/><path d="M18 29h3M23 29h3M28 29h2M18 34h3M23 34h3M28 34h2"/><path d="M20 4V1h8v3"/>', 'tc57 zebra mde'),

  // ---------------------------------------------------------------- Kleinteile
  P('schraube', 'Schrauben', 'Kleinteile', '<path d="M14 8h20l-2 6H16z"/><path d="M20 14v24l4 6 4-6V14"/><path d="M20 20l8 3M20 26l8 3M20 32l8 3"/>', 'schraube klemme'),
  P('kabelbinder', 'Kabelbinder', 'Kleinteile', '<path d="M24 6c10 0 16 8 16 18s-6 18-16 18S8 34 8 24c0-6 3-11 8-14"/><rect x="14" y="6" width="8" height="8" rx="1"/><path d="M16 10h4"/>', 'kabelbinder'),
  P('plombe', 'Plombe / Siegel', 'Kleinteile', '<circle cx="24" cy="20" r="11"/><path d="M19 20l4 4 7-8"/><path d="M18 30l-4 12 10-5 10 5-4-12"/>', 'siegel sicherungsmarke'),
  P('schloss', 'Schloss', 'Kleinteile', '<rect x="10" y="22" width="28" height="20" rx="3"/><path d="M16 22v-6a8 8 0 0 1 16 0v6"/><path d="M24 30v5"/>', 'lock'),
  P('schluessel', 'Schlüssel', 'Kleinteile', '<circle cx="16" cy="24" r="8"/><circle cx="16" cy="24" r="2.5"/><path d="M24 24h18M34 24v6M39 24v4"/>', 'key'),
  P('halterung', 'Halterung', 'Kleinteile', '<path d="M8 8v32"/><path d="M8 16h14v16H8"/><path d="M22 20h10l8 4-8 4H22"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="36" r="1.5"/>', 'vesa wandhalterung'),
  P('kleinteile', 'Kleinteile', 'Kleinteile', '<path d="M6 20h36v20H6z"/><path d="M6 20l6-8h24l6 8"/><path d="M18 28h12"/><circle cx="14" cy="16" r="2"/><circle cx="33" cy="15" r="2"/>', 'verbrauchsmaterial'),
  P('werkzeug', 'Werkzeug', 'Kleinteile', '<path d="M30 8a8 8 0 0 0-10 10L8 30a3 3 0 0 0 4 4l12-12a8 8 0 0 0 10-10l-5 5-4-1-1-4z"/>', 'werkzeug'),
  P('etikett', 'Etiketten / Aufkleber', 'Kleinteile', '<path d="M8 8h18l14 14-18 18L8 26z"/><circle cx="16" cy="16" r="3"/>', 'etikett aufkleber instandsetzerkennzeichen'),
  P('karton', 'Karton', 'Kleinteile', '<path d="M6 16l18-8 18 8v18l-18 8-18-8z"/><path d="M6 16l18 8 18-8M24 24v18"/><path d="M15 12l18 8" opacity=".5"/>', 'paket box'),
  P('gummifuss', 'Gerätefüße', 'Kleinteile', '<ellipse cx="16" cy="28" rx="8" ry="4"/><path d="M8 28v-6c0-2 4-4 8-4s8 2 8 4v6"/><ellipse cx="34" cy="24" rx="7" ry="3.5"/><path d="M27 24v-5c0-2 3-3 7-3s7 1 7 3v5"/>', 'gummi füße foot'),
  P('modul', 'Netzwerkdose / Modul', 'Kleinteile', '<rect x="12" y="8" width="24" height="32" rx="2"/><path d="M18 18h12v10l-2 2h-8l-2-2z"/><path d="M21 21v3M24 21v3M27 21v3"/>', 'keystone dose'),
];

export const PIKTO = Object.fromEntries(PIKTOGRAMME.map((p) => [p.id, p]));
