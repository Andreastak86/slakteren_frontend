const BASE_URL = process.env.NEXT_PUBLIC_API_URL!;

export type MonthlySummary = {
    year_month: string;
    revenue: number;
};

export type CountrySummary = {
    country: string;
    revenue: number;
};

export type TopProduct = {
    product: string;
    revenue: number;
};

async function fetchJSON<T>(path: string): Promise<T> {
    const res = await fetch(`${BASE_URL}${path}`, {
        next: { revalidate: 60 },
    });

    if (!res.ok) {
        console.error(`Fetch failed for ${path}`, res.status, await res.text());
        throw new Error(`Failed to fetch ${path}`);
    }

    return res.json() as Promise<T>;
}

export function getMonthlySummary() {
    return fetchJSON<MonthlySummary[]>("/summary/month");
}

export function getCountrySummary() {
    return fetchJSON<CountrySummary[]>("/summary/country");
}

export function getTopProducts(limit = 10) {
    return fetchJSON<TopProduct[]>(`/top-products?limit=${limit}`);
}
