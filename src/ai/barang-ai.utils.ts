export interface ParsedBarang {
    nama: string;
    kategori: string;
    stok: number;
    harga: number;
}

export function parseAiBarang(data: any): ParsedBarang {
    const content = data?.choices?.[0]?.message?.content;

    if (typeof content !== 'string') {
        throw new Error('Respons AI kosong');
    }

    let parsed: any;

    try {
        parsed = JSON.parse(content);
    } catch {
        throw new Error('Respons AI tidak valid');
    }

    const nama =
        typeof parsed?.nama === 'string' ? parsed.nama.trim() : '';

    const kategori =
        typeof parsed?.kategori === 'string'
            ? parsed.kategori.trim()
            : '';

    const stok = parsed?.stok;
    const harga = parsed?.harga;

    if (!nama || !kategori) {
        throw new Error('Nama dan kategori barang wajib diisi');
    }

    if (
        !Number.isSafeInteger(stok) ||
        stok < 0 ||
        !Number.isSafeInteger(harga) ||
        harga < 0
    ) {
        throw new Error('Stok dan harga harus berupa angka positif');
    }

    return {
        nama: nama.slice(0, 100),
        kategori: kategori.slice(0, 100),
        stok,
        harga,
    };
}
