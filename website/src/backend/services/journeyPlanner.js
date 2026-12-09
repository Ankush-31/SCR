/**
 * Demo Journey Planner & Fare Estimator for Hassan Transit Guide.
 * Produces illustrative local travel options from the current demo routes,
 * stops, and fare slabs. Not connected to live GPS or official schedules.
 */

export function haversineKm(lat1, lng1, lat2, lng2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function calculateEstimatedFare(distanceKm, modeKey, fareSlabs) {
  const safeDist = Math.max(0.5, Number(distanceKm) || 1);

  if (modeKey === 'auto-day') {
    const extra = Math.max(0, safeDist - fareSlabs.autoDayBaseKm);
    const minFare = Math.round(fareSlabs.autoDayBase + extra * fareSlabs.autoDayPerKm);
    return {
      min: minFare,
      max: minFare + 15,
      baseLabel: `₹${fareSlabs.autoDayBase} for first ${fareSlabs.autoDayBaseKm} km`,
      rateLabel: `~₹${fareSlabs.autoDayPerKm}/km thereafter`,
    };
  }

  if (modeKey === 'auto-night') {
    const extra = Math.max(0, safeDist - fareSlabs.autoDayBaseKm);
    const dayFare = fareSlabs.autoDayBase + extra * fareSlabs.autoDayPerKm;
    const minFare = Math.round(dayFare * fareSlabs.autoNightMultiplier);
    return {
      min: minFare,
      max: minFare + 20,
      baseLabel: `${fareSlabs.autoNightMultiplier}x night estimate (10 PM–5 AM)`,
      rateLabel: 'Verify night tariff with driver before boarding',
    };
  }

  if (modeKey === 'taxi-hatch') {
    const extra = Math.max(0, safeDist - fareSlabs.taxiHatchBaseKm);
    const minFare = Math.round(fareSlabs.taxiHatchBase + extra * fareSlabs.taxiHatchPerKm);
    return {
      min: minFare,
      max: minFare + 30,
      baseLabel: `₹${fareSlabs.taxiHatchBase} for first ${fareSlabs.taxiHatchBaseKm} km`,
      rateLabel: `~₹${fareSlabs.taxiHatchPerKm}/km thereafter`,
    };
  }

  // taxi-sedan
  const extra = Math.max(0, safeDist - fareSlabs.taxiSedanBaseKm);
  const minFare = Math.round(fareSlabs.taxiSedanBase + extra * fareSlabs.taxiSedanPerKm);
  return {
    min: minFare,
    max: minFare + 45,
    baseLabel: `₹${fareSlabs.taxiSedanBase} for first ${fareSlabs.taxiSedanBaseKm} km`,
    rateLabel: `~₹${fareSlabs.taxiSedanPerKm}/km thereafter`,
  };
}

export function buildJourneyOptions({ fromStop, toStop, routes, stops, fareSlabs }) {
  if (!fromStop || !toStop || fromStop.id === toStop.id) {
    return [];
  }

  const stopMap = Object.fromEntries(stops.map((s) => [s.id, s]));
  const straightKm = haversineKm(fromStop.lat, fromStop.lng, toStop.lat, toStop.lng);
  // Road factor in urban Hassan ~1.32x straight line, minimum 1.1 km
  const roadKm = Math.max(1.1, Number((straightKm * 1.32).toFixed(1)));
  const activeRoutes = routes.filter((r) => r.active);
  const options = [];

  // 1. Direct Bus matches (forward or reverse along demo route sequence)
  activeRoutes.forEach((route) => {
    const idxFrom = route.stops.findIndex((s) => s.stopId === fromStop.id);
    const idxTo = route.stops.findIndex((s) => s.stopId === toStop.id);
    if (idxFrom !== -1 && idxTo !== -1 && idxFrom !== idxTo) {
      const start = Math.min(idxFrom, idxTo);
      const end = Math.max(idxFrom, idxTo);
      const slice = route.stops.slice(start, end + 1);
      const orderedStops = idxFrom < idxTo ? slice : [...slice].reverse();
      const rawMins = Math.abs(route.stops[idxTo].mins - route.stops[idxFrom].mins);
      const estDuration = Math.max(8, rawMins + 4);
      const estFare = Math.min(25, Math.max(10, Math.round(8 + orderedStops.length * 2.5)));

      options.push({
        id: `bus-direct-${route.id}`,
        mode: 'Bus',
        routeId: route.id,
        routeNumber: `Route ${route.number}`,
        routeName: route.name,
        boardingStop: fromStop.name,
        dropStop: toStop.name,
        durationMins: estDuration,
        fareMin: estFare,
        fareMax: estFare + 4,
        fareDisplay: `₹${estFare}–₹${estFare + 4}`,
        changes: 0,
        changesLabel: 'Direct (0 changes)',
        walkingMeters: 220,
        accessible: Boolean(route.accessible && fromStop.accessible && toStop.accessible),
        mapStops: orderedStops.map((item) => stopMap[item.stopId]).filter(Boolean),
        notes: `${route.frequency} • Demo estimate`,
      });
    }
  });

  // 2. 1-Change Bus via N.R. Circle or New KSRTC Bus Stand if no direct bus exists
  if (options.length === 0) {
    const hubs = ['nr-circle', 'new-ksrtc', 'old-bus-stand'].filter(
      (id) => id !== fromStop.id && id !== toStop.id
    );
    for (const hubId of hubs) {
      const leg1 = activeRoutes.find(
        (r) =>
          r.stops.some((s) => s.stopId === fromStop.id) &&
          r.stops.some((s) => s.stopId === hubId)
      );
      const leg2 = activeRoutes.find(
        (r) =>
          r.id !== leg1?.id &&
          r.stops.some((s) => s.stopId === hubId) &&
          r.stops.some((s) => s.stopId === toStop.id)
      );
      if (leg1 && leg2 && stopMap[hubId]) {
        const hubStop = stopMap[hubId];
        const estFare = 20;
        options.push({
          id: `bus-transfer-${leg1.id}-${leg2.id}`,
          mode: 'Bus',
          routeId: leg1.id,
          routeNumber: `Route ${leg1.number} → ${leg2.number}`,
          routeName: `${leg1.number} to ${hubStop.name}, change to ${leg2.number}`,
          boardingStop: fromStop.name,
          dropStop: toStop.name,
          durationMins: Math.round(roadKm * 6.5 + 10),
          fareMin: estFare,
          fareMax: estFare + 6,
          fareDisplay: `₹${estFare}–₹${estFare + 6}`,
          changes: 1,
          changesLabel: `1 change at ${hubStop.name}`,
          walkingMeters: 340,
          accessible: Boolean(leg1.accessible && leg2.accessible),
          mapStops: [fromStop, hubStop, toStop],
          notes: 'Includes ~6 min demo transfer buffer',
        });
        break;
      }
    }
  }

  // 3. Auto-rickshaw option
  const autoFare = calculateEstimatedFare(roadKm, 'auto-day', fareSlabs);
  options.push({
    id: `auto-${fromStop.id}-${toStop.id}`,
    mode: 'Auto',
    routeNumber: 'Local Auto-Rickshaw',
    routeName: `Direct via Hassan City Roads (~${roadKm} km)`,
    boardingStop: `${fromStop.name} Auto Stand`,
    dropStop: toStop.name,
    durationMins: Math.max(6, Math.round(roadKm * 3.4 + 3)),
    fareMin: autoFare.min,
    fareMax: autoFare.max,
    fareDisplay: `₹${autoFare.min}–₹${autoFare.max}`,
    changes: 0,
    changesLabel: 'Direct door-to-door',
    walkingMeters: 60,
    accessible: false,
    mapStops: [fromStop, toStop],
    notes: 'Confirm meter or agree fare before boarding',
  });

  // 4. Local Taxi / Cab option
  const taxiFare = calculateEstimatedFare(roadKm, 'taxi-hatch', fareSlabs);
  options.push({
    id: `taxi-${fromStop.id}-${toStop.id}`,
    mode: 'Taxi',
    routeNumber: 'Local Hatchback Taxi',
    routeName: `Direct Cab (~${roadKm} km)`,
    boardingStop: fromStop.name,
    dropStop: toStop.name,
    durationMins: Math.max(5, Math.round(roadKm * 3.0 + 3)),
    fareMin: taxiFare.min,
    fareMax: taxiFare.max,
    fareDisplay: `₹${taxiFare.min}–₹${taxiFare.max}`,
    changes: 0,
    changesLabel: 'Direct private ride',
    walkingMeters: 30,
    accessible: true,
    mapStops: [fromStop, toStop],
    notes: 'Step-free cabin luggage space • Verify fare locally',
  });

  // 5. Walking option for short hops (< 1.8 km)
  if (roadKm <= 1.8) {
    options.push({
      id: `walk-${fromStop.id}-${toStop.id}`,
      mode: 'Walk',
      routeNumber: 'Walking Route',
      routeName: `Footpath / Market Approach (~${roadKm} km)`,
      boardingStop: fromStop.name,
      dropStop: toStop.name,
      durationMins: Math.max(8, Math.round(roadKm * 13)),
      fareMin: 0,
      fareMax: 0,
      fareDisplay: '₹0 (Free)',
      changes: 0,
      changesLabel: 'Direct walk',
      walkingMeters: Math.round(roadKm * 1000),
      accessible: Boolean(fromStop.accessible && toStop.accessible),
      mapStops: [fromStop, toStop],
      notes: 'Carry water; watch roadside crossings',
    });
  }

  return options;
}
