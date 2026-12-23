/**
 * NPS API Client
 *
 * Provides typed access to the National Park Service API.
 * API Documentation: https://www.nps.gov/subjects/developer/api-documentation.htm
 */

const NPS_API_BASE = "https://developer.nps.gov/api/v1";

// =============================================================================
// Types
// =============================================================================

export interface NPSAlert {
  id: string;
  title: string;
  description: string;
  category: "Danger" | "Park Closure" | "Caution" | "Information";
  url: string;
  parkCode: string;
  lastIndexedDate: string;
}

export interface NPSCampground {
  id: string;
  name: string;
  description: string;
  parkCode: string;
  reservationUrl: string;
  reservationInfo: string;
  regulationsOverview: string;
  totalSites: string;
  campsites: {
    totalSites: string;
    group: string;
    horse: string;
    tentOnly: string;
    electricalHookups: string;
    rvOnly: string;
    walkBoatTo: string;
    other: string;
  };
  amenities: {
    trashRecyclingCollection: string;
    toilets: string[];
    internetConnectivity: string;
    showers: string[];
    cellPhoneReception: string;
    laundry: string;
    amphitheater: string;
    dumpStation: string;
    campStore: string;
    staffOrVolunteerHostOnsite: string;
    potableWater: string[];
    iceAvailableForSale: string;
    firewoodForSale: string;
    foodStorageLockers: string;
  };
  accessibility: {
    wheelchairAccess: string;
    internetInfo: string;
    rvAllowed: string;
    rvMaxLength: string;
    trailerMaxLength: string;
    trailerAllowed: string;
    accessRoads: string[];
    classifications: string[];
  };
  fees: Array<{
    cost: string;
    description: string;
    title: string;
  }>;
  images: Array<{
    url: string;
    altText: string;
    caption: string;
  }>;
  operatingHours: Array<{
    description: string;
    standardHours: Record<string, string>;
  }>;
  latLong: string;
  directionsOverview: string;
}

export interface NPSEvent {
  id: string;
  title: string;
  description: string;
  parkCode: string;
  dateStart: string;
  dateEnd: string;
  date?: string;
  dates: string[];
  times: Array<{
    timeStart: string;
    timeEnd: string;
  }>;
  location: string;
  types: string[];
  category: string;
  tags: string[];
  regresUrl: string;
  regresInfo: string;
  contactName: string;
  contactTelephoneNumber: string;
  contactEmailAddress: string;
  feeInfo: string;
  isRegresRequired: string;
  images: Array<{
    url: string;
    altText: string;
    caption: string;
  }>;
}

/** Raw NPS events payload uses lowercase keys such as `datestart`. */
export interface NPSEventRaw {
  id?: string;
  title?: string;
  description?: string;
  parkCode?: string;
  sitecode?: string;
  dateStart?: string;
  datestart?: string;
  dateEnd?: string;
  dateend?: string;
  date?: string;
  dates?: string[];
  times?: Array<{
    timeStart?: string;
    timestart?: string;
    timeEnd?: string;
    timeend?: string;
  }>;
  location?: string;
  types?: string[];
  category?: string;
  tags?: string[];
  regresUrl?: string;
  regresurl?: string;
  regresInfo?: string;
  regresinfo?: string;
  contactName?: string;
  contactTelephoneNumber?: string;
  contactEmailAddress?: string;
  feeInfo?: string;
  isRegresRequired?: string;
  isregresrequired?: string;
  images?: Array<{
    url: string;
    altText: string;
    caption: string;
  }>;
}

export class NPSApiError extends Error {
  constructor(message: string, options?: { cause?: unknown }) {
    super(message, options);
    this.name = 'NPSApiError';
  }
}

export interface NPSVisitorCenter {
  id: string;
  name: string;
  description: string;
  parkCode: string;
  directionsInfo: string;
  directionsUrl: string;
  addresses: Array<{
    type: string;
    line1: string;
    line2: string;
    line3: string;
    city: string;
    stateCode: string;
    postalCode: string;
  }>;
  contacts: {
    phoneNumbers: Array<{
      phoneNumber: string;
      description: string;
      extension: string;
      type: string;
    }>;
    emailAddresses: Array<{
      emailAddress: string;
      description: string;
    }>;
  };
  operatingHours: Array<{
    name: string;
    description: string;
    standardHours: {
      sunday: string;
      monday: string;
      tuesday: string;
      wednesday: string;
      thursday: string;
      friday: string;
      saturday: string;
    };
    exceptions: Array<{
      name: string;
      startDate: string;
      endDate: string;
    }>;
  }>;
  images: Array<{
    url: string;
    altText: string;
    caption: string;
  }>;
  url: string;
  latLong: string;
}

export interface NPSWebcam {
  id: string;
  title: string;
  description: string;
  parkCode: string;
  url: string;
  images: Array<{
    url: string;
    altText: string;
    caption: string;
  }>;
  status: string;
  statusMessage: string;
  isStreaming: boolean;
  tags: string[];
}

export interface NPSThingToDo {
  id: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  parkCode: string;
  url: string;
  images: Array<{
    url: string;
    altText: string;
    caption: string;
  }>;
  activities: Array<{
    id: string;
    name: string;
  }>;
  topics: Array<{
    id: string;
    name: string;
  }>;
  duration: string;
  durationDescription: string;
  accessibilityInformation: string;
  petsDescription: string;
  isReservationRequired: string;
  feeDescription: string;
  doFeesApply: string;
  arePetsPermittedWithRestrictions: string;
  location: string;
  locationDescription: string;
  season: string[];
  timeOfDay: string[];
  tags: string[];
}

export interface NPSPlace {
  id: string;
  title: string;
  listingDescription: string;
  bodyText: string;
  parkCode: string;
  url: string;
  images: Array<{
    url: string;
    altText: string;
    caption: string;
  }>;
  latLong: string;
  amenities: string[];
  isPassportStampLocation: string;
  tags: string[];
}

export interface NPSNewsRelease {
  id: string;
  title: string;
  abstract: string;
  parkCode: string;
  url: string;
  releaseDate: string;
  image: {
    url: string;
    altText: string;
    caption: string;
  };
}

interface NPSApiResponse<T> {
  total: string;
  limit: string;
  start: string;
  data: T[];
}

// =============================================================================
// API Client Class
// =============================================================================

export class NPSClient {
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  private async fetch<T>(endpoint: string, params: Record<string, string> = {}): Promise<T[]> {
    const url = new URL(`${NPS_API_BASE}${endpoint}`);
    url.searchParams.set("api_key", this.apiKey);

    for (const [key, value] of Object.entries(params)) {
      url.searchParams.set(key, value);
    }

    try {
      const response = await fetch(url.toString(), {
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        console.error(`NPS API error: ${response.status} ${response.statusText}`);
        throw new NPSApiError(`NPS API error: ${response.status} ${response.statusText}`);
      }

      const data: NPSApiResponse<T> = await response.json();
      return data.data || [];
    } catch (error) {
      if (error instanceof NPSApiError) throw error;
      console.error("NPS API fetch error:", error);
      throw new NPSApiError("NPS API fetch error", { cause: error });
    }
  }

  /**
   * Get active alerts for a park
   */
  async getAlerts(parkCode: string): Promise<NPSAlert[]> {
    return this.fetch<NPSAlert>("/alerts", {
      parkCode,
      limit: "50",
    });
  }

  /**
   * Get campgrounds for a park
   */
  async getCampgrounds(parkCode: string): Promise<NPSCampground[]> {
    return this.fetch<NPSCampground>("/campgrounds", {
      parkCode,
      limit: "50",
    });
  }

  /**
   * Get upcoming events for a park
   */
  async getEvents(parkCode: string): Promise<NPSEvent[]> {
    // Get events starting from today
    const today = new Date().toISOString().split("T")[0];

    const events = await this.fetch<NPSEventRaw>("/events", {
      parkCode,
      dateStart: today,
      limit: "20",
    });

    return events.map((event) => normalizeNPSEvent(event));
  }

  /**
   * Get visitor centers for a park
   */
  async getVisitorCenters(parkCode: string): Promise<NPSVisitorCenter[]> {
    return this.fetch<NPSVisitorCenter>("/visitorcenters", {
      parkCode,
      limit: "20",
    });
  }

  /**
   * Get webcams for a park
   */
  async getWebcams(parkCode: string): Promise<NPSWebcam[]> {
    return this.fetch<NPSWebcam>("/webcams", {
      parkCode,
      limit: "20",
    });
  }

  /**
   * Get things to do at a park
   */
  async getThingsToDo(parkCode: string): Promise<NPSThingToDo[]> {
    return this.fetch<NPSThingToDo>("/thingstodo", {
      parkCode,
      limit: "30",
    });
  }

  /**
   * Get places/points of interest at a park
   */
  async getPlaces(parkCode: string): Promise<NPSPlace[]> {
    return this.fetch<NPSPlace>("/places", {
      parkCode,
      limit: "30",
    });
  }

  /**
   * Get news releases for a park
   */
  async getNewsReleases(parkCode: string): Promise<NPSNewsRelease[]> {
    return this.fetch<NPSNewsRelease>("/newsreleases", {
      parkCode,
      limit: "10",
    });
  }
}

// =============================================================================
// Helper Functions
// =============================================================================

/**
 * Extract NPS park code from NPS URL
 * e.g., "https://www.nps.gov/yell/" -> "yell"
 */
export function extractNPSCode(npsUrl: string | null): string | null {
  if (!npsUrl) return null;

  // Match pattern: nps.gov/CODE/ or nps.gov/CODE
  const match = npsUrl.match(/nps\.gov\/([a-z]{4})\/?/i);
  return match ? match[1].toLowerCase() : null;
}

/**
 * Get alert severity level for sorting/styling
 */
export function getAlertSeverity(category: NPSAlert["category"]): number {
  const severityMap: Record<NPSAlert["category"], number> = {
    Danger: 4,
    "Park Closure": 3,
    Caution: 2,
    Information: 1,
  };
  return severityMap[category] || 0;
}

/**
 * Get color classes for alert category
 */
export function getAlertColors(category: NPSAlert["category"]): { bg: string; text: string } {
  const colorMap: Record<NPSAlert["category"], { bg: string; text: string }> = {
    Danger: { bg: "bg-red-600", text: "text-white" },
    "Park Closure": { bg: "bg-orange-500", text: "text-white" },
    Caution: { bg: "bg-yellow-400", text: "text-gray-900" },
    Information: { bg: "bg-blue-500", text: "text-white" },
  };
  return colorMap[category] || { bg: "bg-gray-500", text: "text-white" };
}

function parseISODate(value: string | undefined): Date | null {
  if (!value) return null;
  const match = value.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return null;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return Number.isNaN(date.getTime()) ? null : date;
}

function toISODate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Map the live NPS events payload (lowercase keys) onto the camelCase shape
 * used by the site. Recurring events keep the series `datestart`, so the next
 * occurrence comes from `dates` or `date`.
 */
export function normalizeNPSEvent(raw: NPSEventRaw | NPSEvent): NPSEvent {
  const rawEvent = raw as NPSEventRaw;
  const dates = Array.isArray(rawEvent.dates) ? rawEvent.dates.filter(Boolean) : [];
  const dateStart = rawEvent.dateStart || rawEvent.datestart || rawEvent.date || dates[0] || '';
  const dateEnd = rawEvent.dateEnd || rawEvent.dateend || dateStart;

  return {
    id: rawEvent.id || '',
    title: rawEvent.title || '',
    description: rawEvent.description || '',
    parkCode: rawEvent.parkCode || rawEvent.sitecode || '',
    dateStart,
    dateEnd,
    date: rawEvent.date,
    dates,
    times: (rawEvent.times || []).map((time) => ({
      timeStart: time.timeStart || time.timestart || '',
      timeEnd: time.timeEnd || time.timeend || '',
    })),
    location: rawEvent.location || '',
    types: rawEvent.types || [],
    category: rawEvent.category || '',
    tags: rawEvent.tags || [],
    regresUrl: rawEvent.regresUrl || rawEvent.regresurl || '',
    regresInfo: rawEvent.regresInfo || rawEvent.regresinfo || '',
    contactName: rawEvent.contactName || '',
    contactTelephoneNumber: rawEvent.contactTelephoneNumber || '',
    contactEmailAddress: rawEvent.contactEmailAddress || '',
    feeInfo: rawEvent.feeInfo || '',
    isRegresRequired: rawEvent.isRegresRequired || rawEvent.isregresrequired || '',
    images: rawEvent.images || [],
  };
}

/**
 * Next calendar date this event occurs, preferring the NPS `dates` array.
 */
export function getEventOccurrenceDate(event: NPSEvent | NPSEventRaw, today = new Date()): string | null {
  const normalized = normalizeNPSEvent(event);
  const todayLocal = new Date(today);
  todayLocal.setHours(0, 0, 0, 0);
  const todayISO = toISODate(todayLocal);

  const upcomingDates = (normalized.dates || [])
    .filter((value) => Boolean(parseISODate(value)) && value >= todayISO)
    .sort();
  if (upcomingDates.length > 0) {
    return upcomingDates[0];
  }

  const candidates = [normalized.date, normalized.dateStart, normalized.dateEnd];
  for (const candidate of candidates) {
    const parsed = parseISODate(candidate);
    if (parsed && parsed >= todayLocal) {
      return candidate!.slice(0, 10);
    }
  }

  const endDate = parseISODate(normalized.dateEnd);
  if (endDate && endDate >= todayLocal) {
    return todayISO;
  }

  return null;
}

/**
 * Filter and sort events to show only upcoming ones
 */
export function getUpcomingEvents(
  events: Array<NPSEvent | NPSEventRaw>,
  limit = 5,
  today = new Date()
): NPSEvent[] {
  today = new Date(today);
  today.setHours(0, 0, 0, 0);

  return events
    .map((event) => {
      const normalized = normalizeNPSEvent(event);
      const occurrence = getEventOccurrenceDate(normalized, today);
      return occurrence ? { ...normalized, dateStart: occurrence } : null;
    })
    .filter((event): event is NPSEvent => event !== null)
    .sort((a, b) => {
      const dateA = parseISODate(a.dateStart)?.getTime() ?? 0;
      const dateB = parseISODate(b.dateStart)?.getTime() ?? 0;
      return dateA - dateB;
    })
    .slice(0, limit);
}

/**
 * Format campground fee for display
 */
export function formatCampgroundFee(fees: NPSCampground["fees"]): string {
  if (!fees || fees.length === 0) return "Free";

  const mainFee = fees[0];
  const cost = parseFloat(mainFee.cost);

  if (cost === 0) return "Free";
  return `$${cost.toFixed(0)}`;
}

/**
 * Get primary amenities for campground display
 */
export function getCampgroundAmenities(amenities: NPSCampground["amenities"]): string[] {
  const result: string[] = [];

  if (amenities.toilets?.some((t) => t.toLowerCase().includes("flush"))) {
    result.push("Restrooms");
  }
  if (amenities.showers?.some((s) => s.toLowerCase() !== "none")) {
    result.push("Showers");
  }
  if (amenities.potableWater?.some((w) => w.toLowerCase() !== "no water")) {
    result.push("Water");
  }
  if (amenities.dumpStation === "Yes") {
    result.push("Dump Station");
  }
  if (amenities.campStore === "Yes") {
    result.push("Camp Store");
  }
  if (amenities.laundry === "Yes") {
    result.push("Laundry");
  }

  return result.slice(0, 4); // Limit to 4 amenities for display
}
