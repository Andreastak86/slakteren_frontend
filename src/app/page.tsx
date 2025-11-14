// src/app/page.tsx
import {
    getMonthlySummary,
    getCountrySummary,
    getTopProducts,
    MonthlySummary,
    CountrySummary,
    TopProduct,
} from "@/lib/api";

function formatCurrency(value: number) {
    return new Intl.NumberFormat("nb-NO", {
        style: "currency",
        currency: "NOK",
        maximumFractionDigits: 0,
    }).format(value);
}

export default async function Home() {
    const [monthly, countries, topProducts]: [
        MonthlySummary[],
        CountrySummary[],
        TopProduct[]
    ] = await Promise.all([
        getMonthlySummary(),
        getCountrySummary(),
        getTopProducts(5),
    ]);

    const totalRevenue = monthly.reduce(
        (sum: number, m: MonthlySummary) => sum + m.revenue,
        0
    );

    const bestCountry = countries[0];
    const bestProduct = topProducts[0];

    return (
        <main className='min-h-screen bg-sky-50 text-slate-900'>
            {/* toppstripe i rosa/lyseblå */}
            <div className='h-1 w-full bg-gradient-to-r from-pink-400 via-sky-400 to-pink-300' />

            <div className='mx-auto max-w-5xl px-4 py-10 space-y-8'>
                <header className='space-y-3'>
                    <span className='inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-sky-700 shadow-sm border border-sky-100'>
                        <span className='h-2 w-2 rounded-full bg-pink-400' />
                        Slakteren · Data Dashboard
                    </span>

                    <div>
                        <h1 className='text-3xl sm:text-4xl font-semibold text-slate-900'>
                            Salgsoversikt med egen backend
                        </h1>
                        <p className='mt-1 text-sm text-slate-600'>
                            Data prosessert i{" "}
                            <span className='font-semibold text-pink-500'>
                                Python
                            </span>{" "}
                            og vist med{" "}
                            <span className='font-semibold text-sky-600'>
                                Next.js
                            </span>
                            . Alt hentet live fra{" "}
                            <span className='font-mono text-sky-700'>
                                slakteren-backend.onrender.com
                            </span>
                            .
                        </p>
                    </div>
                </header>

                {/* KPI-kort */}
                <section className='grid gap-4 sm:grid-cols-3'>
                    <div className='rounded-2xl border border-pink-100 bg-white p-4 shadow-sm shadow-pink-50'>
                        <p className='text-xs uppercase tracking-wide text-slate-500'>
                            Total omsetning
                        </p>
                        <p className='mt-2 text-2xl font-semibold text-slate-900'>
                            {formatCurrency(totalRevenue)}
                        </p>
                        <p className='mt-1 text-xs text-pink-500'>
                            Fiktivt tall – men ekte pipeline 💅
                        </p>
                    </div>

                    <div className='rounded-2xl border border-sky-100 bg-white p-4 shadow-sm shadow-sky-50'>
                        <p className='text-xs uppercase tracking-wide text-slate-500'>
                            Best land
                        </p>
                        <p className='mt-2 text-lg font-semibold text-slate-900'>
                            {bestCountry?.country ?? "–"}
                        </p>
                        <p className='text-sm text-sky-600'>
                            {bestCountry && formatCurrency(bestCountry.revenue)}
                        </p>
                    </div>

                    <div className='rounded-2xl border border-pink-100 bg-white p-4 shadow-sm shadow-pink-50'>
                        <p className='text-xs uppercase tracking-wide text-slate-500'>
                            Best produkt
                        </p>
                        <p className='mt-2 text-lg font-semibold text-slate-900'>
                            {bestProduct?.product ?? "–"}
                        </p>
                        <p className='text-sm text-pink-500'>
                            {bestProduct && formatCurrency(bestProduct.revenue)}
                        </p>
                    </div>
                </section>

                {/* Månedstabell */}
                <section className='space-y-3'>
                    <div className='flex items-center justify-between'>
                        <h2 className='text-lg font-semibold text-slate-900 flex items-center gap-2'>
                            Omsetning per måned
                            <span className='rounded-full bg-pink-50 px-2 py-0.5 text-[10px] font-medium text-pink-500 border border-pink-100'>
                                Aggregert i Python
                            </span>
                        </h2>
                        <p className='text-xs text-slate-500'>
                            {monthly.length} måneder med data
                        </p>
                    </div>

                    <div className='overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm'>
                        <table className='min-w-full text-sm'>
                            <thead className='bg-sky-50 text-slate-600 text-xs uppercase'>
                                <tr>
                                    <th className='px-4 py-2 text-left'>
                                        Måned
                                    </th>
                                    <th className='px-4 py-2 text-right'>
                                        Omsetning
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {monthly.map((m, idx) => (
                                    <tr
                                        key={m.year_month}
                                        className={`border-t border-slate-100 ${
                                            idx % 2 === 0
                                                ? "bg-white"
                                                : "bg-slate-50/60"
                                        } hover:bg-pink-50/60 transition-colors`}
                                    >
                                        <td className='px-4 py-2 font-mono text-slate-800'>
                                            {m.year_month}
                                        </td>
                                        <td className='px-4 py-2 text-right text-slate-900'>
                                            {formatCurrency(m.revenue)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Land-tabell */}
                <section className='space-y-3 pb-8'>
                    <h2 className='text-lg font-semibold text-slate-900 flex items-center gap-2'>
                        Omsetning per land
                        <span className='rounded-full bg-sky-50 px-2 py-0.5 text-[10px] font-medium text-sky-600 border border-sky-100'>
                            Sortert fra høyest til lavest
                        </span>
                    </h2>
                    <div className='overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm'>
                        <table className='min-w-full text-sm'>
                            <thead className='bg-sky-50 text-slate-600 text-xs uppercase'>
                                <tr>
                                    <th className='px-4 py-2 text-left'>
                                        Land
                                    </th>
                                    <th className='px-4 py-2 text-right'>
                                        Omsetning
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {countries.map((c, idx) => (
                                    <tr
                                        key={c.country}
                                        className={`border-t border-slate-100 ${
                                            idx % 2 === 0
                                                ? "bg-white"
                                                : "bg-slate-50/60"
                                        } hover:bg-sky-50/60 transition-colors`}
                                    >
                                        <td className='px-4 py-2 text-slate-900'>
                                            {c.country}
                                        </td>
                                        <td className='px-4 py-2 text-right text-slate-900'>
                                            {formatCurrency(c.revenue)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>
            </div>
        </main>
    );
}
