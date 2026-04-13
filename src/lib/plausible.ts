const PLAUSIBLE_API_KEY = import.meta.env.PLAUSIBLE_API_KEY as string | undefined;
const PLAUSIBLE_SITE_ID = import.meta.env.PLAUSIBLE_SITE_ID as string | undefined;

export interface PlausibleStats {
  visitors: number;
  pageviews: number;
  bounceRate: number;
  visitDuration: number;
}

export async function getPlausibleStats(period = '7d'): Promise<PlausibleStats | null> {
  if (!PLAUSIBLE_API_KEY || !PLAUSIBLE_SITE_ID) return null;

  try {
    const params = new URLSearchParams({
      site_id: PLAUSIBLE_SITE_ID,
      period,
      metrics: 'visitors,pageviews,bounce_rate,visit_duration',
    });

    const res = await fetch(
      `https://plausible.io/api/v1/stats/aggregate?${params}`,
      {
        headers: { Authorization: `Bearer ${PLAUSIBLE_API_KEY}` },
      }
    );

    if (!res.ok) return null;

    const json = (await res.json()) as {
      results: {
        visitors: { value: number };
        pageviews: { value: number };
        bounce_rate: { value: number };
        visit_duration: { value: number };
      };
    };

    return {
      visitors: json.results.visitors.value,
      pageviews: json.results.pageviews.value,
      bounceRate: json.results.bounce_rate.value,
      visitDuration: json.results.visit_duration.value,
    };
  } catch {
    return null;
  }
}
