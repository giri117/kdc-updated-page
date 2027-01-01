function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}

export default async (request) => {
  const url = new URL(request.url);
  const latNum = Number(url.searchParams.get('lat'));
  const lonNum = Number(url.searchParams.get('lon'));

  if (
    !Number.isFinite(latNum) ||
    !Number.isFinite(lonNum) ||
    latNum < -90 ||
    latNum > 90 ||
    lonNum < -180 ||
    lonNum > 180
  ) {
    return jsonResponse({ error: 'Valid latitude and longitude are required' }, 400);
  }

  try {
    const nominatimUrl = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(
      latNum.toFixed(6)
    )}&lon=${encodeURIComponent(lonNum.toFixed(6))}&zoom=18&addressdetails=1&accept-language=en`;

    const nomRes = await fetch(nominatimUrl, {
      headers: {
        'User-Agent': 'KanakaDurgaCaterers/1.0 (kanakadurgacaterings@gmail.com)',
        Accept: 'application/json',
      },
    });

    if (nomRes.ok) {
      const data = await nomRes.json();
      const addr = data?.address || {};
      const streetParts = [addr.house_number, addr.road || addr.pedestrian || addr.residential].filter(
        Boolean
      );
      const areaParts = [
        addr.amenity || addr.building,
        streetParts.join(' '),
        addr.neighbourhood || addr.suburb || addr.quarter || addr.village || addr.town,
        addr.city || addr.state_district || addr.county,
        addr.state,
        addr.postcode,
      ]
        .map((v) => (typeof v === 'string' ? v.trim() : ''))
        .filter(Boolean);

      const deduped = areaParts.filter((part, idx, arr) => arr.indexOf(part) === idx);
      const formatted = deduped.join(', ') || data?.display_name || '';

      if (formatted) {
        return jsonResponse({ address: formatted, source: 'nominatim' });
      }
    }
  } catch (err) {
    console.warn('[Nominatim Geocode Fallback]', err instanceof Error ? err.message : 'Request failed');
  }

  try {
    const bdcUrl = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${encodeURIComponent(
      latNum.toFixed(6)
    )}&longitude=${encodeURIComponent(lonNum.toFixed(6))}&localityLanguage=en`;

    const bdcRes = await fetch(bdcUrl, { headers: { Accept: 'application/json' } });
    if (bdcRes.ok) {
      const bdc = await bdcRes.json();
      const parts = [
        bdc?.locality,
        bdc?.city && bdc.city !== bdc.locality ? bdc.city : '',
        bdc?.principalSubdivision,
        bdc?.postcode,
      ]
        .map((v) => (typeof v === 'string' ? v.trim() : ''))
        .filter(Boolean);

      if (parts.length > 0) {
        return jsonResponse({ address: parts.join(', '), source: 'bigdatacloud' });
      }
    }
  } catch (err) {
    console.warn('[BigDataCloud Geocode Fallback]', err instanceof Error ? err.message : 'Request failed');
  }

  return jsonResponse({
    address: `GPS: ${latNum.toFixed(5)}, ${lonNum.toFixed(5)}`,
    source: 'coordinates',
  });
};
