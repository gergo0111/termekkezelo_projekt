import React, { useEffect, useState } from 'react';

type Termek = {
	id: number;
	nev: string;
	ar: number;
	raktari_darabszam: number;
	szin: string;
	ertekeles: number;
	kiadas_eve: number;
	publikalt?: boolean;
};

const COLORS = [
	{ value: 'piros', label: 'Piros' },
	{ value: 'kek', label: 'Kék' },
	{ value: 'zold', label: 'Zöld' },
	{ value: 'fekete', label: 'Fekete' },
	{ value: 'feher', label: 'Fehér' },
];

export const TermekList: React.FC = () => {
	const [termekek, setTermekek] = useState<Termek[]>([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const fetchTermekek = async () => {
		setLoading(true);
		setError(null);
		try {
			const res = await fetch('http://localhost:3000/termek');
			if (!res.ok) throw new Error(`Hiba: ${res.status}`);
			const data = await res.json();
			setTermekek(data);
		} catch (err: any) {
			setError(err?.message ?? 'Ismeretlen hiba');
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchTermekek();
	}, []);

	const patchTermek = async (id: number, partial: Partial<Termek>) => {
		try {
			const res = await fetch(`http://localhost:3000/termek/${id}`, {
				method: 'PATCH',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(partial),
			});
			if (!res.ok) throw new Error(`Hiba: ${res.status}`);
			await fetchTermekek();
		} catch (err: any) {
			setError(err?.message ?? 'Hiba a frissítéskor');
		}
	};

	const deleteTermek = async (id: number) => {
		try {
			const res = await fetch(`http://localhost:3000/termek/${id}`, { method: 'DELETE' });
			if (!res.ok) throw new Error(`Hiba: ${res.status}`);
			await fetchTermekek();
		} catch (err: any) {
			setError(err?.message ?? 'Törlési hiba');
		}
	};

	const changeStock = (t: Termek, delta: number) => {
		const newVal = Math.max(0, t.raktari_darabszam + delta);
		patchTermek(t.id, { raktari_darabszam: newVal });
	};

	const togglePublikalt = (t: Termek, val: boolean) => {
		patchTermek(t.id, { publikalt: val });
	};

	const changeColor = (t: Termek, color: string) => {
		patchTermek(t.id, { szin: color });
	};

	const setRating = (t: Termek, rating: number) => {
		patchTermek(t.id, { ertekeles: rating });
	};

	if (loading) return <div>Betöltés...</div>;
	if (error) return <div style={{ color: 'crimson' }}>{error}</div>;

	return (
		<div style={{ display: 'grid', gap: 12 }}>
			{termekek.map((t) => (
				<article key={t.id} style={{ border: '1px solid #ddd', borderRadius: 8, padding: 12 }}>
					<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
						<h3 style={{ margin: 0 }}>{t.nev} {t.publikalt ? '(Publikált)' : ''}</h3>
						<div style={{ display: 'flex', gap: 8 }}>
							<button onClick={() => changeStock(t, +1)}>+1</button>
							<button onClick={() => changeStock(t, -1)}>-1</button>
							<button onClick={() => togglePublikalt(t, !t.publikalt)}>{t.publikalt ? 'Visszavonás' : 'Publikálás'}</button>
							<button onClick={() => deleteTermek(t.id)} style={{ color: 'crimson' }}>Törlés</button>
						</div>
					</div>

					<div style={{ display: 'flex', gap: 12, marginTop: 8, flexWrap: 'wrap' }}>
						<div style={{ minWidth: 120 }}>
							<strong>Ár:</strong> {t.ar} Ft
						</div>
						<div>
							<strong>Raktár:</strong> {t.raktari_darabszam}
						</div>
						<div>
							<strong>Szín:</strong> {t.szin}
						</div>
					</div>

					<div style={{ marginTop: 8 }}>
						<strong>Értékelés:</strong>
						<div style={{ display: 'inline-block', marginLeft: 8 }}>
							{[...Array(10)].map((_, i) => {
								const idx = i + 1;
								return (
									<span key={idx} onClick={() => setRating(t, idx)} style={{ cursor: 'pointer', color: idx <= t.ertekeles ? '#f5b50a' : '#ccc', fontSize: 18 }}>
										★
									</span>
								);
							})}
							<button onClick={() => setRating(t, 0)} style={{ marginLeft: 8 }}>Nincs</button>
						</div>
					</div>

					<div style={{ marginTop: 8 }}>
						<strong>Kiadás éve:</strong> {t.kiadas_eve}
					</div>

					<div style={{ marginTop: 8 }}>
						<strong>Szín választó:</strong>
						<div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
							{COLORS.map((c) => (
								<label key={c.value} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
									<input type="radio" name={`szin-${t.id}`} value={c.value} checked={t.szin === c.value} onChange={() => changeColor(t, c.value)} />
									<span>{c.label}</span>
								</label>
							))}
						</div>
					</div>

					<div style={{ marginTop: 8 }}>
						<small style={{ color: '#666' }}>ID: {t.id}</small>
					</div>
				</article>
			))}
		</div>
	);
};

export default TermekList;
