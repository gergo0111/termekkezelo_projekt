import React, { useState } from 'react';

type Props = {
	onCreated?: () => void;
};

export const NewTermek: React.FC<Props> = ({ onCreated }) => {
	const [nev, setNev] = useState('');
	const [ar, setAr] = useState('');
	const [raktariDarab, setRaktariDarab] = useState('0');
	const [szin, setSzin] = useState('');
	const [ertekeles, setErtekeles] = useState('0');
	const [kiadasEve, setKiadasEve] = useState(new Date().getFullYear().toString());
	const [publikalt, setPublikalt] = useState(false);

	const [errors, setErrors] = useState<Record<string, string>>({});
	const [submitting, setSubmitting] = useState(false);

	const validate = () => {
		const e: Record<string, string> = {};
		if (!nev.trim()) e.nev = 'A név megadása kötelező.';
		const arNum = Number(ar);
		if (!ar || Number.isNaN(arNum) || arNum <= 0) e.ar = 'Az árnak pozitív számnak kell lennie.';
		const raktNum = Number(raktariDarab);
		if (Number.isNaN(raktNum) || raktNum < 0) e.raktariDarab = 'A raktári darabszám nem lehet negatív.';
		if (!szin.trim()) e.szin = 'A szín megadása kötelező.';
		const ertNum = Number(ertekeles);
		if (Number.isNaN(ertNum) || ertNum < 0 || ertNum > 10) e.ertekeles = 'Értékelés 0 és 10 között lehet.';
		const yearNum = Number(kiadasEve);
		if (Number.isNaN(yearNum) || yearNum < 1900 || yearNum > new Date().getFullYear()) e.kiadasEve = 'Érvényes kiadási év szükséges.';
		return e;
	};

	const resetForm = () => {
		setNev('');
		setAr('');
		setRaktariDarab('0');
		setSzin('');
		setErtekeles('0');
		setKiadasEve(new Date().getFullYear().toString());
		setPublikalt(false);
		setErrors({});
	};

	const handleSubmit = async (ev: React.FormEvent) => {
		ev.preventDefault();
		const e = validate();
		setErrors(e);
		if (Object.keys(e).length > 0) return;

		const payload = {
			nev: nev.trim(),
			ar: Number(ar),
			raktari_darabszam: Number(raktariDarab),
			szin: szin.trim(),
			ertekeles: Number(ertekeles),
			kiadas_eve: Number(kiadasEve),
			publikalt: publikalt,
		};

		setSubmitting(true);
		try {
			const res = await fetch('http://localhost:3000/termek', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(payload),
			});
			if (!res.ok) {
				const text = await res.text();
				setErrors({ submit: `Szerver hiba: ${res.status} ${text}` });
				return;
			}
			resetForm();
			if (onCreated) onCreated();
		} catch (err: any) {
			setErrors({ submit: err?.message ?? 'Hálózati hiba' });
		} finally {
			setSubmitting(false);
		}
	};

	return (
		<form onSubmit={handleSubmit} style={{ display: 'grid', gap: 8, maxWidth: 700 }}>
			<label>
				Név:<br />
				<input value={nev} onChange={(e) => setNev(e.target.value)} />
				{errors.nev && <div style={{ color: 'crimson' }}>{errors.nev}</div>}
			</label>

			<label>
				Ár (Ft):<br />
				<input value={ar} onChange={(e) => setAr(e.target.value)} inputMode="numeric" />
				{errors.ar && <div style={{ color: 'crimson' }}>{errors.ar}</div>}
			</label>

			<label>
				Raktári darabszám:<br />
				<input value={raktariDarab} onChange={(e) => setRaktariDarab(e.target.value)} inputMode="numeric" />
				{errors.raktariDarab && <div style={{ color: 'crimson' }}>{errors.raktariDarab}</div>}
			</label>

			<label>
				Szín:<br />
				<input value={szin} onChange={(e) => setSzin(e.target.value)} />
				{errors.szin && <div style={{ color: 'crimson' }}>{errors.szin}</div>}
			</label>

			<label>
				Értékelés (1-10):<br />
				<input value={ertekeles} onChange={(e) => setErtekeles(e.target.value)} inputMode="numeric" />
				{errors.ertekeles && <div style={{ color: 'crimson' }}>{errors.ertekeles}</div>}
			</label>

			<label>
				Kiadás éve:<br />
				<input value={kiadasEve} onChange={(e) => setKiadasEve(e.target.value)} inputMode="numeric" />
				{errors.kiadasEve && <div style={{ color: 'crimson' }}>{errors.kiadasEve}</div>}
			</label>

			<label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
				<input type="checkbox" checked={publikalt} onChange={(e) => setPublikalt(e.target.checked)} />
				Publikált
			</label>

			{errors.submit && <div style={{ color: 'crimson' }}>{errors.submit}</div>}

			<div>
				<button type="submit" disabled={submitting}>{submitting ? 'Mentés...' : 'Hozzáad'}</button>
			</div>
		</form>
	);
};

export default NewTermek;
